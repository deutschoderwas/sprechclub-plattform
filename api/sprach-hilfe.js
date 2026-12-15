// ============================================================
//  Sprach-Hilfe: Wort-Karte und Satz-Korrektur (08.12.2026)
//
//  POST { art: 'wort', wort, satz, l1, niveau }
//    -> { ok, wort, grundform, artikel, wortart, info, bedeutung,
//         uebersetzung, beispiel, beispiel_l1, familie: [...] }
//  POST { art: 'uebersetzen', text, l1 } -> { ok, uebersetzung }
//  POST { art: 'artikel', thema, niveau, interessen } -> { titel, untertitel, absaetze, fragen }
//  POST { art: 'videos' } -> { videos:[{id,titel,am}] }   (Julias YouTube-Kanal)
//  POST { art: 'untertitel', id } -> { titel, zeilen:[{t,text}] }   (alt, YouTube-Untertitel)
//  POST { art: 'mitschrift', id, titel[, teile] } -> { zeilen:[{t,text,w:[[wort,start,ende],…]}] } | { fehlt, team }
//       | { laeuft:true }  (wird gerade erstellt – in ein paar Sekunden nochmal fragen)
//       Eigene Mitschrift mit Zeit für JEDES Wort (ElevenLabs Scribe holt
//       den Ton selbst von YouTube). Einmal erstellt, für alle gespeichert
//       in der Tabelle video_mitschrift.
//       Fremde Videos (15.12.): deutsche Untertitel über Supadata (SUPADATA_API_KEY)
//       -> { fehlt, kein_dienst | keine | nicht_deutsch | grenze | fehler_dienst }
//  POST { art: 'link', url } -> { titel, quelle, absaetze }   (Text von einer Webseite)
//  POST { art: 'vereinfachen', text, niveau } -> { absaetze }
//  POST { art: 'textuebungen', text, niveau } -> { bild, richtig_falsch, luecken, gespraech }  (09.12.)
//  POST { art: 'satz', satz, kontext, l1, niveau }
//    -> { ok, richtig: bool, besser, teile: [{alt, neu}], warum }
//  Header: Authorization: Bearer <access_token>
//
//  Julia, 08.12.2026: "Wörter erkennen, Übersetzungen machen" und
//  "so professionell wie möglich … robust". Vorbild Teacher AI:
//  auf ein Wort tippen -> Karte; eigener Satz -> Korrektur mit „Warum?“.
//
//  Die Übersetzung kommt IM SATZ, nicht als Einzelwort – genau
//  daran ist die alte Übersetzung (bis 21.11.) gescheitert.
//  Gespeichert wird hier nichts.
// ============================================================
import { createClient } from '@supabase/supabase-js';
import { hatVollzugang, ZUGANG_SPALTEN } from './_zugang.js';

const MODEL = process.env.ANTHROPIC_MODEL_SCHNELL || process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-6';

const SPRACHEN = { en: 'Englisch', ru: 'Russisch', uk: 'Ukrainisch', tr: 'Türkisch', ar: 'Arabisch', fa: 'Persisch',
  es: 'Spanisch', pt: 'Portugiesisch', it: 'Italienisch', fr: 'Französisch', pl: 'Polnisch', ro: 'Rumänisch',
  bg: 'Bulgarisch', hr: 'Kroatisch', sq: 'Albanisch', cs: 'Tschechisch', hu: 'Ungarisch', el: 'Griechisch',
  ku: 'Kurdisch (Kurmandschi)', hi: 'Hindi', fil: 'Filipino', vi: 'Vietnamesisch', zh: 'Chinesisch (vereinfacht)' };

const SYSTEM = `Du bist Amanda, Deutschlehrerin im deutschoderwas club. Du hilfst erwachsenen Deutschlernenden.
Ton: klar, freundlich, knapp. Kein Gendern, keine Emojis.
Du gibst AUSSCHLIESSLICH gültiges JSON zurück, ohne Text davor oder danach.
Anführungszeichen INNERHALB von Texten schreibst du immer deutsch („…“), nie als gerades Zeichen ", sonst ist das JSON kaputt.`;

const LESE_BILDER = ['allgemein','amt','anzeige','apotheke','aufzug','aushang','auto','baeckerei','bahn','bibliothek','buero','bus','cafe','fahrrad','familie','fitness','friseur','handwerker','handy','hausmeister','kino','kita','mail','muell','musik','nachbar','nachbarschaft','paket','praxis','reinigung','reise','schild','schule','schwimmbad','spielplatz','sport','sprachschule','strasse','supermarkt','tier','umzug','werkstatt','wohnung','yoga','zahnarzt','zettel'];
function kurz(x, n) { return String(x == null ? '' : x).trim().slice(0, n); }
function json(t) {
  const s = t.indexOf('{'), e = t.lastIndexOf('}');
  if (s === -1 || e === -1) throw new Error('keine_json_antwort');
  const roh = t.slice(s, e + 1);
  try { return JSON.parse(roh); }
  catch (err) {
    /* 13.12.2026: Die KI schreibt oft „Wort" – deutsches Anführungszeichen unten,
       aber gerades " als Schluss. Das zerbricht das JSON. Hier reparieren. */
    const heil = roh.replace(/„([^„“"\n]{0,300})"/g, '„$1“').replace(/“([^„“"\n]{0,300})"(?=[^,:}\]\s])/g, '“$1“');
    return JSON.parse(heil);
  }
}

function promptWort(wort, satz, sprache, niveau) {
  return `Wort: "${wort}"
Satz, in dem es steht: "${satz}"
Niveau der Lernerin: ${niveau || 'B1'}
Ihre Muttersprache: ${sprache || 'keine Angabe'}

Erkläre GENAU dieses Wort in GENAU diesem Satz. Gib dieses JSON zurück:
{
  "grundform": "Grundform (Infinitiv bei Verben, Nominativ Singular bei Nomen, Grundform bei Adjektiven)",
  "artikel": "der/die/das bei Nomen, sonst leer",
  "wortart": "Nomen | Verb | Adjektiv | Adverb | Präposition | Konjunktion | Pronomen | Artikel | Partikel | Wendung",
  "info": "kurze Grammatik-Info, z. B. 'Plural: die Erinnerungen' oder 'Perfekt: hat gegessen' oder 'trennbar: an|fangen' – sonst leer",
  "bedeutung": "Bedeutung in diesem Satz, auf einfachem Deutsch, höchstens 12 Wörter",
  "uebersetzung": "${sprache ? 'Übersetzung des Wortes in diesem Satz auf ' + sprache : ''}",
  "beispiel": "ein neuer, kurzer Beispielsatz auf Deutsch mit dem Wort, passend zum Niveau",
  "beispiel_l1": "${sprache ? 'der Beispielsatz übersetzt auf ' + sprache : ''}",
  "familie": ["2 bis 4 verwandte deutsche Wörter (Wortfamilie), mit Artikel bei Nomen"]
}
Wenn es ein Teil einer festen Wendung ist (z. B. "auf jeden Fall"), erkläre die ganze Wendung und setze wortart auf "Wendung".
Gib NUR das JSON zurück.`;
}

function promptSatz(satz, kontext, niveau, sprache) {
  return `Satz der Lernerin (aus automatischer Spracherkennung): "${satz}"
${kontext ? `Amanda hatte vorher gesagt: "${kontext}"\n` : ''}Niveau: ${niveau || 'B1'}

Julia will GRÜNDLICHE Korrektur: Korrigiere ALLE Fehler, auch kleine – Artikel, Kasus, Endungen, Verbformen,
Präpositionen, Wortstellung, Wortwahl – und mache unnatürliche Formulierungen natürlicher (so, wie man es in Deutschland sagt).
NICHT als Fehler zählen: fehlende Satzzeichen, Groß-/Kleinschreibung und offensichtliche Hörfehler der Spracherkennung.
Gib dieses JSON zurück:
{
  "richtig": true oder false,
  "besser": "der ganze Satz, korrigiert (bei richtig=true: leer)",
  "teile": [{"alt": "falscher Teil wörtlich aus dem Satz", "neu": "richtiger Teil"}],
  "warum": "die Regeln kurz und einfach auf Deutsch, bei mehreren Fehlern je ein kurzer Satz (bei richtig=true: leer)",
  "warum_l1": "${sprache ? 'dieselbe Erklärung übersetzt auf ' + sprache : ''}"
}
Höchstens 6 Teile, in der Reihenfolge im Satz. Gib NUR das JSON zurück.`;
}

function promptArtikel(thema, niveau, interessen) {
  return `Schreibe einen kurzen, interessanten Lesetext auf Deutsch für eine erwachsene Deutschlernerin.
Niveau: ${niveau || 'B1'} (Wortschatz und Satzbau genau passend zu diesem Niveau).
Thema: ${thema || 'Alltag in Deutschland'}${interessen ? `\nIhre Interessen: ${interessen}` : ''}
Länge: A1/A2 ca. 150 Wörter, B1 ca. 250, B2/C1 ca. 350. 3 bis 5 Absätze. Echte, überprüfbare Fakten oder alltagsnahe Situation; nichts erfinden, was falsch sein könnte.
Gib dieses JSON zurück:
{"titel": "kurzer, neugierig machender Titel", "untertitel": "ein Satz, worum es geht", "absaetze": ["…", "…"], "fragen": ["2 bis 3 kurze Verständnisfragen"]}
Gib NUR das JSON zurück.`;
}

function promptTextUeb(text, niveau, bilder) {
  return `Hier ist ein deutscher Lesetext für Deutschlernende (Niveau ${niveau || 'B1'}).
Erstelle anschauliche Übungen NUR zu diesem Text. Alles muss im Text stehen, nichts dazuerfinden.
Gib dieses JSON zurück:
{
  "bild": "das EINE passende Wort aus dieser Liste für ein Titelbild, sonst leer: ${bilder}",
  "richtig_falsch": [{"satz": "kurze Aussage über den Text", "richtig": true}],
  "luecken": [{"satz": "ein Satz aus dem Text, ein Wort durch ___ ersetzt", "loesung": "das fehlende Wort genau wie im Text", "falsch": ["zwei passende falsche Wörter derselben Wortart"]}],
  "gespraech": ["2 offene, persönliche Fragen zum Thema für ein Gespräch"]
}
4 Aussagen bei richtig_falsch (gemischt richtig und falsch), 3 Lücken. Einfache Sprache passend zum Niveau.
Text:
${text}
Gib NUR das JSON zurück.`;
}

function promptVereinfachen(text, niveau) {
  /* 09.12.2026 (Julia: „beim Lesen muss man das Niveau ändern können“):
     nicht nur vereinfachen – auch auf ein höheres Niveau umschreiben. */
  return `Schreib diesen deutschen Text genau für Niveau ${niveau || 'B1'} (GER) um. Inhalt behalten, Absätze behalten.
Ist der Text schwerer als ${niveau || 'B1'}: kürzere Sätze, einfachere Wörter, einfachere Grammatik.
Ist er leichter: natürlichere, längere Sätze, Nebensätze, reicherer Wortschatz, passend zu ${niveau || 'B1'}.
A1/A2: sehr kurze Hauptsätze, Präsens und Perfekt, Alltagswörter. B1: Nebensätze mit weil/dass/wenn. B2/C1: auch Passiv, Konjunktiv, Fachwörter.
Gib dieses JSON zurück: {"absaetze": ["…"]}
Text:
${text}
Gib NUR das JSON zurück.`;
}

/* Link -> Text. Nur http(s), keine internen Adressen. */
async function linkLesen(roh) {
  let u;
  try { u = new URL(roh); } catch (e) { throw new Error('link_ungueltig'); }
  if (!/^https?:$/.test(u.protocol)) throw new Error('link_ungueltig');
  const h = u.hostname.toLowerCase();
  if (h === 'localhost' || h.endsWith('.local') || h.endsWith('.internal') || /^(\d+\.){3}\d+$/.test(h) || h.includes(':'))
    throw new Error('link_ungueltig');
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 9000);
  const r = await fetch(u.toString(), { redirect: 'follow', signal: ctrl.signal,
    headers: { 'user-agent': 'Mozilla/5.0 (deutschoderwas Lesehilfe)', 'accept': 'text/html' } });
  clearTimeout(t);
  if (!r.ok) throw new Error('link_nicht_erreichbar');
  const html = (await r.text()).slice(0, 800000);
  const ent = (x) => x.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n));
  const ohne = html.replace(/<(script|style|nav|footer|header|aside|form|noscript)[\s\S]*?<\/\1>/gi, ' ');
  const titel = ent(((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '')
    .replace(/<[^>]+>/g, '')).trim().slice(0, 160);
  const absaetze = [];
  ohne.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (m, inner) => {
    const t2 = ent(inner.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
    if (t2.split(' ').length >= 8) absaetze.push(t2.slice(0, 1500));
    return m;
  });
  if (!absaetze.length) throw new Error('kein_text_gefunden');
  return { titel: titel || u.hostname, quelle: u.hostname, absaetze: absaetze.slice(0, 40) };
}

/* ---------- YouTube: Julias Videos + Untertitel ---------- */
const YT_HANDLE = process.env.YT_HANDLE || 'deutschoderwas';
async function holeText(url, ms) {
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), ms || 9000);
  const r = await fetch(url, { signal: ctrl.signal, headers: { 'user-agent': 'Mozilla/5.0', 'accept-language': 'de-DE,de;q=0.9' } });
  clearTimeout(t); if (!r.ok) throw new Error('yt_' + r.status); return r.text();
}
async function ytFeed(pl) {
  const x = await holeText('https://www.youtube.com/feeds/videos.xml?playlist_id=' + pl);
  const ent = (v) => v.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const out = [];
  x.replace(/<entry>([\s\S]*?)<\/entry>/g, (m, e) => {
    const id = (e.match(/<yt:videoId>([^<]+)/) || [])[1];
    const titel = ent((e.match(/<title>([^<]*)/) || [])[1] || '');
    const am = (e.match(/<published>([^<]+)/) || [])[1] || '';
    if (id) out.push({ id, titel, am });
    return m;
  });
  return out;
}
/* Julia, 08.12.2026: "bei den Videos vor allem die langen" –
   UULF… = nur lange Videos, UUSH… = nur Shorts (YouTube-Uploadlisten). */
async function ytVideos() {
  const kanal = process.env.YT_CHANNEL_ID || 'UCJKrQMXFPT172XPHJtNL8Hw';
  const rest = kanal.slice(2);
  const [lang, kurz] = await Promise.all([ytFeed('UULF' + rest).catch(() => []), ytFeed('UUSH' + rest).catch(() => [])]);
  if (!lang.length && !kurz.length) throw new Error('keine_videos');
  return { lang, kurz };
}
/* 15.12.2026: YouTubes Video-Feed fiel aus (503) – „Die Videos lassen sich
   gerade nicht laden“. Darum: jede gute Liste wird gemerkt (einstellungen
   yt_videos_cache). Fällt der Feed aus, kommt die gemerkte Liste; gibt es
   noch keine, bauen wir sie aus Julias Videos mit Mitschrift (Titel über
   YouTube-oEmbed). */
async function ytVideosSicher(admin) {
  try {
    const v = await ytVideos();
    await admin.from('einstellungen').upsert({ schluessel: 'yt_videos_cache', wert: JSON.stringify(v),
      notiz: 'Letzte gute Videoliste für Sehen (automatisch)', geaendert: new Date().toISOString() }, { onConflict: 'schluessel' });
    return v;
  } catch (e) {
    console.log('[sprach-hilfe] yt-feed', String(e && e.message || e).slice(0, 120));
    const { data: c } = await admin.from('einstellungen').select('wert').eq('schluessel', 'yt_videos_cache').maybeSingle();
    try { const v = JSON.parse(c && c.wert || 'null'); if (v && ((v.lang || []).length || (v.kurz || []).length)) return v; } catch (e2) {}
    const { data: rows } = await admin.from('video_mitschrift').select('video_id,titel,dauer_sek,erstellt_am')
      .eq('status', 'fertig').like('quelle', 'upload%').order('erstellt_am', { ascending: false }).limit(60);
    const liste = await Promise.all((rows || []).map(async r => {
      let titel = r.titel || '';
      if (!titel) {
        try {
          const o = await fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + r.video_id),
            { signal: AbortSignal.timeout(5000) });
          if (o.ok) titel = String((await o.json()).title || '');
        } catch (e3) {}
      }
      return { id: r.video_id, titel, am: r.erstellt_am, kurz: (+r.dauer_sek || 0) > 0 && +r.dauer_sek < 90 };
    }));
    const gut = liste.filter(x => x.titel);
    const lang = gut.filter(x => !x.kurz).map(({ id, titel, am }) => ({ id, titel, am }));
    const kurz = gut.filter(x => x.kurz).map(({ id, titel, am }) => ({ id, titel, am }));
    if (!lang.length && !kurz.length) throw e;
    return { lang, kurz };
  }
}

async function ytUntertitel(id) {
  if (!/^[\w-]{11}$/.test(id)) throw new Error('video_ungueltig');
  const h = await holeText('https://www.youtube.com/watch?v=' + id + '&hl=de');
  const m = h.match(/"captionTracks":(\[.*?\])/);
  const titel = ((h.match(/<title>([^<]*)<\/title>/) || [])[1] || '').replace(/ - YouTube$/, '');
  if (!m) return { titel, zeilen: [] };
  let spuren = [];
  try { spuren = JSON.parse(m[1].replace(/\\u0026/g, '&')); } catch (e) { return { titel, zeilen: [] }; }
  const spur = spuren.find(s => /^de/.test(s.languageCode) && s.kind !== 'asr') || spuren.find(s => /^de/.test(s.languageCode)) || null;
  if (!spur) return { titel, zeilen: [] };
  const xml = await holeText(spur.baseUrl);
  const ent = (v) => v.replace(/&amp;#39;|&#39;/g, "'").replace(/&amp;quot;|&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\n/g, ' ');
  const zeilen = [];
  xml.replace(/<text start="([\d.]+)"[^>]*>([\s\S]*?)<\/text>/g, (mm, st, tx) => {
    const t = ent(tx.replace(/<[^>]+>/g, '')).trim(); if (t) zeilen.push({ t: Math.round(+st), text: t }); return mm;
  });
  return { titel, zeilen: zeilen.slice(0, 1500), automatisch: spur.kind === 'asr' };
}

/* ---------- Eigene Video-Mitschrift (09.12.2026) ----------
   Julia: „wie Teacher AI – LIVE Mitschrift von den Videos, und wenn
   man auf das Wort klickt, erscheint die Bedeutung“.
   YouTube gibt den Ton weder unserem Server noch ElevenLabs heraus
   (Live-Test 09.12.: „Failed to download … upstream 400“). Darum:
   Das Team lädt die Video-Datei EINMAL auf der Video-Seite hoch. Der
   Browser löst den Ton heraus (16 kHz mono WAV, in Stücken à 20 Min.,
   jedes < 50 MB) und legt ihn in den privaten Speicher „video-ton“.
   Hier holt ElevenLabs Scribe die Stücke über signierte Links, jedes
   Wort bekommt seine Zeit, alles wird in video_mitschrift gespeichert
   und die Tonstücke werden wieder gelöscht. Kosten ca. 0,40 $ pro
   Stunde Ton, einmal pro Video. */
const MIT_LAEUFT_MS = 6 * 60 * 1000;   // so lange gilt „wird erstellt“
const TEIL_SEK = 20 * 60;              // Länge eines Tonstücks (muss zu sehen.js passen)

function zeilenAusWoertern(words) {
  const ws = (words || []).filter(w => w && w.type === 'word' && String(w.text || '').trim() && w.start != null);
  const zeilen = []; let akt = null;
  ws.forEach((w, i) => {
    const text = String(w.text).trim();
    const s = Math.round(+w.start * 100) / 100, e = Math.round(+(w.end != null ? w.end : w.start) * 100) / 100;
    const vorher = ws[i - 1];
    const pause = vorher ? s - (+vorher.end || +vorher.start) : 0;
    if (!akt || pause > 1.2 || akt.w.length >= 16
      || (akt.w.length >= 4 && /[.!?…]["»“]?$/.test(akt.w[akt.w.length - 1][0]))) {
      akt = { t: s, w: [] }; zeilen.push(akt);
    }
    akt.w.push([text, s, e]);
  });
  return zeilen.map(z => ({ t: z.t, text: z.w.map(x => x[0]).join(' '), w: z.w })).slice(0, 4000);
}

async function scribeUrl(url) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) throw new Error('eleven_key_missing');
  let letzter = '';
  for (const modell of ['scribe_v2', 'scribe_v1']) {
    const fd = new FormData();
    fd.append('model_id', modell);
    fd.append('source_url', url);
    fd.append('language_code', 'de');
    fd.append('timestamps_granularity', 'word');
    fd.append('tag_audio_events', 'false');
    const r = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {
      method: 'POST', headers: { 'xi-api-key': key }, body: fd, signal: AbortSignal.timeout(280000),
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok && Array.isArray(j.words)) return { words: j.words, sprache: j.language_code || '', dauer: +j.audio_duration_secs || 0, modell };
    letzter = r.status + ' ' + JSON.stringify(j).slice(0, 240);
    if (!(r.status === 400 || r.status === 422) || !/model/i.test(letzter)) break;   // nur bei unbekanntem Modell das nächste probieren
  }
  throw new Error('scribe ' + letzter);
}

/* ---------- Fremde Videos: Mitschrift über Supadata (15.12.2026) ----------
   Julia: „Wenn ich ein beliebiges Video einfüge, zeigt er nicht LIVE
   die Wörter.“ YouTube gibt Ton und Untertitel nicht an unseren Server
   heraus (Test 14.12.). Darum holt ein Dienst (Supadata) die deutschen
   Untertitel, die das Video schon hat (1 Credit pro Video, nur einmal –
   danach für alle gespeichert). Die Zeit kommt pro Satzstück; die
   Wörter darin verteilen wir nach Länge, damit sie mitleuchten.
   Ohne SUPADATA_API_KEY bleibt alles wie vorher. */
const FREMD_PRO_TAG = 5;                    // neue fremde Videos pro Person und Tag
const JOB_GILT_MS = 55 * 60 * 1000;         // Supadata hebt Ergebnisse 1 Std. auf

function zeilenAusSegmenten(content) {
  const words = [];
  (Array.isArray(content) ? content : []).forEach(seg => {
    const txt = String(seg && seg.text || '').replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();
    if (!txt) return;
    const st = (+seg.offset || 0) / 1000, du = Math.max(0.3, (+seg.duration || 0) / 1000);
    const ws = txt.split(' '), ges = ws.reduce((x, w) => x + w.length + 1, 0);
    let pos = 0;
    ws.forEach(w => {
      const a = st + du * pos / ges; pos += w.length + 1;
      words.push({ type: 'word', text: w, start: a, end: st + du * pos / ges });
    });
  });
  return zeilenAusWoertern(words);
}

async function supadata(pfad) {
  const r = await fetch('https://api.supadata.ai/v1/' + pfad, {
    headers: { 'x-api-key': process.env.SUPADATA_API_KEY }, signal: AbortSignal.timeout(60000) });
  const j = await r.json().catch(() => ({}));
  return { status: r.status, j };
}

/* Ergebnis von Supadata in die Tabelle schreiben */
async function supadataFertig(admin, id, titel, j) {
  const lang = String(j.lang || '');
  const zeilen = /^de/i.test(lang) ? zeilenAusSegmenten(j.content) : [];
  if (!zeilen.length) {
    await admin.from('video_mitschrift').update({ status: 'keine', zeilen: null, sprache: lang || null,
      quelle: /^de/i.test(lang) || !lang ? 'supadata-leer' : 'supadata-nicht-deutsch', aktualisiert_am: new Date().toISOString() }).eq('video_id', id);
    return { fehlt: true, keine: true, nicht_deutsch: !!lang && !/^de/i.test(lang) };
  }
  const letzte = zeilen[zeilen.length - 1], ende = letzte.w[letzte.w.length - 1][2];
  await admin.from('video_mitschrift').update({ status: 'fertig', zeilen, sprache: lang, dauer_sek: Math.round(ende) || null,
    quelle: 'supadata', aktualisiert_am: new Date().toISOString() }).eq('video_id', id);
  return { titel, zeilen, quelle: 'supadata', automatisch: true };
}

async function fremdMitschrift(admin, uid, id, titel, da) {
  if (!process.env.SUPADATA_API_KEY) return { fehlt: true, kein_dienst: true };
  /* Läuft schon ein Auftrag (lange Videos)? Dann nur nachfragen. */
  if (da && da.status === 'laeuft' && /^supadata-job:/.test(da.quelle || '')) {
    const { status, j } = await supadata('transcript/' + encodeURIComponent(da.quelle.slice(13)));
    if (status === 200 && j.status === 'completed') return supadataFertig(admin, id, titel || da.titel, j);
    if (status === 200 && (j.status === 'queued' || j.status === 'active')) return { laeuft: true };
    await admin.from('video_mitschrift').update({ status: 'keine', quelle: 'supadata-fehler', aktualisiert_am: new Date().toISOString() }).eq('video_id', id);
    return { fehlt: true, keine: true };
  }
  /* Sparbremse: jede Person höchstens FREMD_PRO_TAG neue Videos am Tag (Team frei) */
  if (!(await istTeam(admin, uid))) {
    const { count } = await admin.from('video_mitschrift').select('video_id', { count: 'exact', head: true })
      .eq('erstellt_von', uid).like('quelle', 'supadata%').gte('erstellt_am', new Date(Date.now() - 864e5).toISOString());
    if ((count || 0) >= FREMD_PRO_TAG) return { fehlt: true, grenze: true };
  }
  const jetzt = new Date().toISOString();
  await admin.from('video_mitschrift').upsert({ video_id: id, titel: titel || null, status: 'laeuft', zeilen: null,
    quelle: 'supadata-start', erstellt_von: uid, erstellt_am: jetzt, aktualisiert_am: jetzt }, { onConflict: 'video_id' });
  try {
    const { status, j } = await supadata('transcript?url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id) + '&lang=de&mode=native');
    if (status === 202 && j.jobId) {
      await admin.from('video_mitschrift').update({ quelle: 'supadata-job:' + j.jobId, aktualisiert_am: new Date().toISOString() }).eq('video_id', id);
      return { laeuft: true };
    }
    if (status === 200) return supadataFertig(admin, id, titel, j);
    if (status === 206 || status === 404 || status === 403) {
      await admin.from('video_mitschrift').update({ status: 'keine', quelle: 'supadata-' + status, aktualisiert_am: new Date().toISOString() }).eq('video_id', id);
      return { fehlt: true, keine: true };
    }
    throw new Error('supadata ' + status + ' ' + JSON.stringify(j).slice(0, 200));
  } catch (e) {
    console.log('[sprach-hilfe] supadata', id, String(e && e.message || e).slice(0, 300));
    await admin.from('video_mitschrift').delete().eq('video_id', id).eq('status', 'laeuft');   // später nochmal versuchen
    return { fehlt: true, fehler_dienst: true };
  }
}

async function istTeam(admin, uid) {
  const { data } = await admin.from('profiles').select('is_admin,is_teacher').eq('id', uid).maybeSingle();
  return !!(data && (data.is_admin || data.is_teacher));
}

async function videoMitschrift(admin, uid, id, titel, teile) {
  if (!/^[\w-]{11}$/.test(id)) throw new Error('video_ungueltig');
  const { data: da } = await admin.from('video_mitschrift').select('status,zeilen,titel,quelle,erstellt_am,aktualisiert_am').eq('video_id', id).maybeSingle();
  const fertig = da && da.status === 'fertig' && Array.isArray(da.zeilen) && da.zeilen.length;
  if (fertig && !teile) return { titel: da.titel || titel, zeilen: da.zeilen, quelle: da.quelle || 'scribe',
    automatisch: /^supadata/.test(da.quelle || '') };
  if (!teile && da && da.status === 'keine') return { fehlt: true, keine: true, nicht_deutsch: da.quelle === 'supadata-nicht-deutsch' };
  if (!teile && da && da.status === 'laeuft' && /^supadata-job:/.test(da.quelle || '')
    && Date.now() - new Date(da.erstellt_am).getTime() < JOB_GILT_MS) return fremdMitschrift(admin, uid, id, titel, da);
  if (da && da.status === 'laeuft' && Date.now() - new Date(da.aktualisiert_am || da.erstellt_am).getTime() < MIT_LAEUFT_MS) {
    return { laeuft: true };
  }
  if (!teile) return fremdMitschrift(admin, uid, id, titel, null);   // noch nichts da – Untertitel über Supadata holen
  const team = await istTeam(admin, uid);
  if (!team) return { fehlt: true, team: false };

  /* Hochgeladene Tonstücke mitschreiben lassen */
  const n = Math.max(1, Math.min(12, Math.floor(+teile || 0)));
  const jetzt = new Date().toISOString();
  await admin.from('video_mitschrift').upsert({ video_id: id, titel: titel || null, status: 'laeuft', erstellt_von: uid,
    erstellt_am: jetzt, aktualisiert_am: jetzt }, { onConflict: 'video_id' });
  const pfade = Array.from({ length: n }, (_, i) => id + '/teil-' + i + '.wav');
  try {
    const { data: links, error: le } = await admin.storage.from('video-ton').createSignedUrls(pfade, 3600);
    if (le || !links || links.length !== n || links.some(l => !l.signedUrl)) throw new Error('ton_fehlt ' + (le ? le.message : ''));
    const ergebnisse = await Promise.all(links.map(l => scribeUrl(l.signedUrl)));
    const alle = [];
    ergebnisse.forEach((er, i) => {
      const ab = i * TEIL_SEK;
      er.words.forEach(w => alle.push(Object.assign({}, w, {
        start: w.start != null ? +w.start + ab : null, end: w.end != null ? +w.end + ab : null })));
    });
    const zeilen = zeilenAusWoertern(alle);
    if (!zeilen.length) throw new Error('scribe_leer');
    const dauer = ergebnisse.reduce((s, e) => s + (e.dauer || 0), 0);
    await admin.from('video_mitschrift').update({ status: 'fertig', zeilen, sprache: ergebnisse[0].sprache, dauer_sek: dauer || null,
      quelle: 'upload-' + ergebnisse[0].modell, aktualisiert_am: new Date().toISOString() }).eq('video_id', id);
    await admin.storage.from('video-ton').remove(pfade).catch(() => {});
    return { titel, zeilen, quelle: 'upload-' + ergebnisse[0].modell };
  } catch (e) {
    console.log('[sprach-hilfe] mitschrift', id, String(e && e.message || e).slice(0, 300));
    if (fertig) {   // alte Mitschrift behalten
      await admin.from('video_mitschrift').update({ status: 'fertig', aktualisiert_am: new Date().toISOString() }).eq('video_id', id);
    } else {
      await admin.from('video_mitschrift').delete().eq('video_id', id).eq('status', 'laeuft');
    }
    return { fehler: String(e && e.message || e).slice(0, 160), team: true };
  }
}

function promptUeb(text, sprache) {
  return `Übersetze diesen deutschen Text natürlich und genau auf ${sprache}. Gib dieses JSON zurück:
{"uebersetzung": "…"}
Text: "${text}"
Gib NUR das JSON zurück.`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(503).json({ error: 'nicht_eingerichtet' });
  const url = process.env.SUPABASE_URL, service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) return res.status(500).json({ error: 'supabase_env_missing' });

  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'no_token' });
  const admin = createClient(url, service);
  const { data: ures, error: uerr } = await admin.auth.getUser(token);
  if (uerr || !ures?.user) return res.status(401).json({ error: 'invalid_token' });
  const uid = ures.user.id;
  const { data: prof } = await admin.from('profiles').select(ZUGANG_SPALTEN).eq('id', uid).single();
  if (!(await hatVollzugang(admin, uid, prof))) return res.status(402).json({ error: 'kein_zugang' });

  const art = String(req.body?.art || '');
  const niveau = kurz(req.body?.niveau, 4);
  const l1 = kurz(req.body?.l1, 4).toLowerCase();
  const sprache = SPRACHEN[l1] || '';

  let p, maxTok;
  if (art === 'wort') {
    const wort = kurz(req.body?.wort, 60).replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
    const satz = kurz(req.body?.satz, 400);
    if (!wort) return res.status(400).json({ error: 'kein_wort' });
    p = promptWort(wort, satz, sprache, niveau); maxTok = 500;
  } else if (art === 'satz') {
    const satz = kurz(req.body?.satz, 500);
    if (satz.split(/\s+/).length < 2) return res.status(200).json({ ok: true, richtig: true, besser: '', teile: [], warum: '' });
    p = promptSatz(satz, kurz(req.body?.kontext, 400), niveau, sprache); maxTok = 700;
  } else if (art === 'videos') {
    try { const v = await ytVideosSicher(admin); return res.status(200).json({ ok: true, lang: v.lang, kurz: v.kurz, videos: v.lang.concat(v.kurz) }); }
    catch (e) { return res.status(502).json({ error: String(e.message || 'yt_fehler') }); }
  } else if (art === 'untertitel') {
    try { return res.status(200).json({ ok: true, ...(await ytUntertitel(kurz(req.body?.id, 20))) }); }
    catch (e) { return res.status(502).json({ error: String(e.message || 'yt_fehler') }); }
  } else if (art === 'mitschrift') {
    try { return res.status(200).json({ ok: true, ...(await videoMitschrift(admin, uid, kurz(req.body?.id, 20), kurz(req.body?.titel, 200), req.body?.teile)) }); }
    catch (e) { return res.status(502).json({ error: String(e.message || 'mitschrift_fehler') }); }
  } else if (art === 'link') {
    try { return res.status(200).json({ ok: true, ...(await linkLesen(kurz(req.body?.url, 600))) }); }
    catch (e) { return res.status(400).json({ error: String(e.message || 'link_fehler') }); }
  } else if (art === 'artikel') {
    p = promptArtikel(kurz(req.body?.thema, 120), niveau, kurz(req.body?.interessen, 200)); maxTok = 1600;
  } else if (art === 'textuebungen') {
    const text = kurz(req.body?.text, 5000);
    if (!text) return res.status(400).json({ error: 'kein_text' });
    p = promptTextUeb(text, niveau, LESE_BILDER.join(', ')); maxTok = 1400;
  } else if (art === 'vereinfachen') {
    const text = kurz(req.body?.text, 6000);
    if (!text) return res.status(400).json({ error: 'kein_text' });
    p = promptVereinfachen(text, niveau); maxTok = 2500;
  } else if (art === 'uebersetzen') {
    const text = kurz(req.body?.text, 1200);
    if (!text || !sprache) return res.status(400).json({ error: 'kein_text_oder_sprache' });
    p = promptUeb(text, sprache); maxTok = 900;
  } else {
    return res.status(400).json({ error: 'art_unbekannt' });
  }

  /* 09.12.2026: In den Logs scheiterten Antworten an kaputtem JSON
     (gerade " mitten im Text). Dann einmal neu fragen statt Fehler. */
  const frage = async (inhalt) => {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: MODEL, max_tokens: maxTok, system: SYSTEM, messages: [{ role: 'user', content: inhalt }] }),
    });
    const j = await r.json();
    if (!r.ok) {
      console.log('[sprach-hilfe] anthropic', r.status, JSON.stringify(j).slice(0, 300));
      const e = new Error('ki_fehler'); e.ki = true; throw e;
    }
    return json((j.content || []).map(c => c.text || '').join(''));
  };
  try {
    let a;
    try { a = await frage(p); }
    catch (e1) {
      if (e1.ki) return res.status(502).json({ error: 'ki_fehler' });
      console.log('[sprach-hilfe] json kaputt, neuer Versuch:', String(e1.message).slice(0, 120));
      a = await frage(p + '\n\nWICHTIG: Gib streng gültiges JSON zurück. Innerhalb von Texten nur „ “ als Anführungszeichen, nie ".');
    }
    if (art === 'wort') {
      return res.status(200).json({
        ok: true, wort: kurz(req.body?.wort, 60),
        grundform: kurz(a.grundform, 60), artikel: kurz(a.artikel, 3), wortart: kurz(a.wortart, 20),
        info: kurz(a.info, 120), bedeutung: kurz(a.bedeutung, 160),
        uebersetzung: sprache ? kurz(a.uebersetzung, 120) : '',
        beispiel: kurz(a.beispiel, 200), beispiel_l1: sprache ? kurz(a.beispiel_l1, 220) : '',
        familie: (Array.isArray(a.familie) ? a.familie : []).slice(0, 4).map(x => kurz(x, 40)).filter(Boolean),
      });
    }
    if (art === 'artikel') return res.status(200).json({ ok: true, titel: kurz(a.titel, 140), untertitel: kurz(a.untertitel, 200),
      absaetze: (Array.isArray(a.absaetze) ? a.absaetze : []).slice(0, 8).map(x => kurz(x, 1500)).filter(Boolean),
      fragen: (Array.isArray(a.fragen) ? a.fragen : []).slice(0, 3).map(x => kurz(x, 200)) });
    if (art === 'textuebungen') {
      const bild = kurz(a.bild, 30).toLowerCase();
      return res.status(200).json({ ok: true, bild: LESE_BILDER.includes(bild) ? bild : '',
        richtig_falsch: (Array.isArray(a.richtig_falsch) ? a.richtig_falsch : []).slice(0, 5)
          .map(x => ({ satz: kurz(x && x.satz, 220), richtig: !!(x && x.richtig === true) })).filter(x => x.satz),
        luecken: (Array.isArray(a.luecken) ? a.luecken : []).slice(0, 4)
          .map(x => ({ satz: kurz(x && x.satz, 300), loesung: kurz(x && x.loesung, 40),
            falsch: (Array.isArray(x && x.falsch) ? x.falsch : []).slice(0, 2).map(w => kurz(w, 40)).filter(Boolean) }))
          .filter(x => x.satz.includes('___') && x.loesung && x.falsch.length),
        gespraech: (Array.isArray(a.gespraech) ? a.gespraech : []).slice(0, 3).map(x => kurz(x, 200)).filter(Boolean) });
    }
    if (art === 'vereinfachen') return res.status(200).json({ ok: true,
      absaetze: (Array.isArray(a.absaetze) ? a.absaetze : []).slice(0, 40).map(x => kurz(x, 1500)).filter(Boolean) });
    if (art === 'uebersetzen') return res.status(200).json({ ok: true, uebersetzung: kurz(a.uebersetzung, 2000) });
    const richtig = a.richtig === true || !kurz(a.besser, 500);
    return res.status(200).json({
      ok: true, richtig,
      besser: richtig ? '' : kurz(a.besser, 500),
      teile: richtig ? [] : (Array.isArray(a.teile) ? a.teile : []).slice(0, 6)
        .map(t => ({ alt: kurz(t.alt, 120), neu: kurz(t.neu, 120) })).filter(t => t.alt || t.neu),
      warum: richtig ? '' : kurz(a.warum, 600),
      warum_l1: (richtig || !sprache) ? '' : kurz(a.warum_l1, 700),
    });
  } catch (e) {
    console.log('[sprach-hilfe] fehler', String(e && e.message || e).slice(0, 200));
    return res.status(500).json({ error: 'fehlgeschlagen' });
  }
}
