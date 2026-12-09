// ============================================================
//  Julias 5-Minuten-Podcast — die Stimme
//
//  Holt EINEN fertigen Entwurf aus der Tabelle, spricht ihn mit
//  Julias geklonter Stimme ein, baut daraus das Mitlese-Transkript,
//  lädt MP3 und Cover hoch, setzt die Folge live — und ruft sich
//  danach selbst noch einmal auf, für die nächste Folge.
//
//  Eine Folge pro Aufruf. Damit bleibt jeder Aufruf unter einer
//  Minute, auch wenn an einem Tag vier Folgen anstehen.
//
//  ---------------------------------------------------------------
//  DAS MITLESEN
//
//  ElevenLabs kann nicht nur sprechen, sondern auch sagen, zu
//  welcher Sekunde jeder einzelne Buchstabe gesprochen wird.
//  Genau das nutzen wir: wir schneiden den Text in Sätze und
//  hängen an jeden Satz seine Anfangs- und Endsekunde. Deshalb
//  läuft der Text auf der Podcast-Seite exakt mit der Stimme mit,
//  ohne dass jemand etwas von Hand ausrichten muss.
//
//  ---------------------------------------------------------------
//  WAS PASSIERT, WENN DER SCHLÜSSEL FEHLT
//
//  Ohne ELEVENLABS_API_KEY bleibt die Folge als Entwurf liegen und
//  der Endpoint sagt ehrlich, was fehlt. Es geht nichts kaputt, und
//  sobald der Schlüssel da ist, wird alles Liegengebliebene
//  nachgeholt.
// ============================================================
import { createClient } from '@supabase/supabase-js';
import FOTOS from './_fotos.js';

/* 300 statt 60 Sekunden (24.10.2026): A2-Folgen (um 3:40) kamen durch,
   B1, B2 und C1 (5 bis 6 Minuten Ton) blieben jeden Tag ohne jede Spur
   liegen — weder live noch Fehler. Das ist das Bild, wenn Vercel den
   Aufruf nach 60 s abwürgt, während ElevenLabs noch spricht.
   Mit Fluid Compute erlaubt Vercel bis zu 300 s. Lehnt der Tarif das ab,
   scheitert nur der Build, und die alte Version bleibt live. */
export const maxDuration = 300;

const SUPA    = process.env.SUPABASE_URL;
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY;
const SITE    = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
const BUCKET  = 'podcast';

// Julias geklonte Stimme. Wird in Vercel gesetzt, sobald der Klon steht.
/* 09.12.2026, Julia: „für die PODCASTS, die wir veröffentlichen, ganz wichtig
   überall diesen ECHTEN Ton, die echte STIMME“. Deshalb KEIN Ersatz mehr durch
   eine fremde Stimme (früher ELEVEN_VOICE_F): Fehlt Julias Stimme, bleibt die
   Folge ein Entwurf (503 stimme_fehlt), statt mit falscher Stimme zu erscheinen. */
const STIMME  = process.env.ELEVEN_VOICE_JULIA || '';
const MODELL  = process.env.ELEVEN_MODEL || 'eleven_multilingual_v2';

/* Es muss klar Julia sein. Deshalb wird ihre Stimme NICHT mehr gebremst:
   Jede Abweichung von 1.0 verfremdet einen Professional Voice Clone hörbar
   (ElevenLabs: extreme Werte schaden der Qualität). Langsamer für A2 wird
   es über kürzere Sätze im Skript (generate-podcast.js, LAENGE.satz).
   Ausnahme A2 (Julia 23.10.: „A2 muss deutlicher und langsamer sein“):
   0.95 — leicht gebremst, aber nicht tiefer, sonst klingt es künstlich.
   Den Rest der Langsamkeit machen Satzbau und Pausen im Skript. */
/* Julia, 9.11.2026: "passend zum Niveau und auch vom rhytmus und der
   schnelligkeit". Vorher war nur A2 leicht gebremst, B1 bis C1 liefen
   alle gleich — man hoerte den Unterschied zwischen B1 und C1 nicht.
   Jetzt vier Stufen. Unter 0.88 faengt die Stimme an zu schleppen und
   klingt nicht mehr nach Julia; das ist die Grenze, nicht der Wunsch. */
const TEMPO = { A2: 0.90, B1: 0.96, B2: 1.0, C1: 1.04 };

/* Stabilität je Niveau: Höher = gleichmäßiger und deutlicher betont,
   weniger Schwankung. Für A2 genau richtig; ab B1 darf die Stimme
   lebendiger klingen. Über 0.65 würde es monoton. */
const STABIL = { A2: 0.66, B1: 0.58, B2: 0.5, C1: 0.45 };

// Die Farben der Niveau-Punkte auf der Podcast-Seite.
const FARBE = {
  A2: ['#5AC8E0', '#2E9BB8'],
  B1: ['#F0C64A', '#D19B18'],
  B2: ['#E8695A', '#C6402F'],
  C1: ['#9B7BD4', '#6F4FB0']
};

// ---------------------------------------------------------------
//  Text in Sätze schneiden
// ---------------------------------------------------------------
function inSaetze(text) {
  const roh = text.replace(/\s+/g, ' ').trim();
  const teile = roh.match(/[^.!?…]+[.!?…]+["»']?\s*|[^.!?…]+$/g) || [roh];
  const out = [];
  for (let s of teile) {
    s = s.trim();
    if (!s) continue;
    // Sehr lange Sätze am Komma teilen, damit keine Zeile die halbe Seite füllt.
    if (s.length > 170) {
      const st = s.split(/(?<=,)\s+/);
      let puffer = '';
      for (const t of st) {
        if ((puffer + ' ' + t).trim().length > 170 && puffer) { out.push(puffer.trim()); puffer = t; }
        else puffer = (puffer + ' ' + t).trim();
      }
      if (puffer) out.push(puffer.trim());
    } else if (out.length && s.length < 12 && !/[?!]$/.test(s)) {
      // Winzige Fetzen an den Satz davor hängen. Kurze Fragen und
      // Ausrufe bleiben eigene Zeilen — die will man beim Mitlesen sehen.
      out[out.length - 1] += ' ' + s;
    } else out.push(s);
  }
  return out;
}

// ---------------------------------------------------------------
//  Wortzeiten innerhalb eines Satzes
//
//  Der Bereich von..bis zeigt auf die Buchstaben dieses Satzes in der
//  Liste von ElevenLabs. Wir laufen ihn Wort für Wort ab: Beim ersten
//  Buchstaben eines Wortes steht die Startzeit, beim letzten die
//  Endzeit. Leerzeichen trennen.
// ---------------------------------------------------------------
function worteMitZeit(satz, zeichen, start, ende, von, bis) {
  if (!zeichen.length || von < 0 || bis < von) return [];
  const worte = [];
  let aktuell = '', wT = null, wE = null;

  for (let i = von; i <= bis && i < zeichen.length; i++) {
    const c = zeichen[i] || '';
    if (/\s/.test(c)) {
      if (aktuell) { worte.push({ x: aktuell, t: +Number(wT || 0).toFixed(2), e: +Number(wE || 0).toFixed(2) }); }
      aktuell = ''; wT = null; wE = null;
      continue;
    }
    if (!aktuell) wT = start[i];
    aktuell += c;
    wE = ende[i];
  }
  if (aktuell) worte.push({ x: aktuell, t: +Number(wT || 0).toFixed(2), e: +Number(wE || 0).toFixed(2) });

  // Nur behalten, wenn die Wörter auch zum Satz passen — sonst lieber
  // gar keine Wortzeiten als falsche.
  const ausSatz = satz.split(/\s+/).filter(Boolean).length;
  if (!worte.length || Math.abs(worte.length - ausSatz) > 2) return [];
  return worte;
}

// ---------------------------------------------------------------
//  Sätze + Buchstaben-Zeitstempel -> Mitlese-Transkript
// ---------------------------------------------------------------
function transkriptBauen(text, alignment) {
  const saetze = inSaetze(text);
  const zeichen = (alignment && alignment.characters) || [];
  const start   = (alignment && alignment.character_start_times_seconds) || [];
  const ende    = (alignment && alignment.character_end_times_seconds) || [];
  const gesamt  = ende.length ? ende[ende.length - 1] : 0;

  if (!zeichen.length) {
    // Notfall: gleichmäßig verteilen, damit das Mitlesen wenigstens grob passt.
    const proZeichen = gesamt / Math.max(1, text.length);
    let pos = 0;
    return saetze.map(x => {
      const t = pos * proZeichen; pos += x.length + 1;
      return { t: +t.toFixed(2), e: +(pos * proZeichen).toFixed(2), x };
    });
  }

  // Zeiger läuft durch die Zeichenliste von ElevenLabs und sucht
  // jeden Satz der Reihe nach. Leerzeichen werden übersprungen,
  // damit kleine Abweichungen nichts kaputt machen.
  let i = 0;
  const norm = c => (c || '').replace(/\s/g, '');
  const out = [];

  for (const satz of saetze) {
    const ziel = norm(satz);
    let gefunden = 0, von = -1, bis = -1;
    while (i < zeichen.length && gefunden < ziel.length) {
      const c = norm(zeichen[i]);
      if (c) {
        if (von === -1) von = i;
        if (c === ziel[gefunden]) gefunden++;
        else if (c === ziel[0]) gefunden = 1;
        bis = i;
      }
      i++;
    }
    const t = von >= 0 ? start[von] : (out.length ? out[out.length - 1].e : 0);
    const e = bis >= 0 ? ende[bis] : gesamt;
    out.push({
      t: +Number(t || 0).toFixed(2),
      e: +Number(e || 0).toFixed(2),
      x: satz,
      // Wortzeiten fürs Mitlesen: Beim Hören soll das Wort leuchten,
      // das gerade gesprochen wird — nicht nur der Satz. ElevenLabs
      // liefert die Zeit je Buchstabe, daraus lässt sich das genau
      // ableiten. Fällt es aus, rechnet die Seite es aus der
      // Satzdauer, dann sitzt es ungefähr statt genau.
      w: worteMitZeit(satz, zeichen, start, ende, von, bis)
    });
  }

  // Lücken schließen, damit die Zeile nicht kurz "aus" ist.
  for (let k = 0; k < out.length - 1; k++) if (out[k].e < out[k + 1].t) out[k].e = out[k + 1].t;
  if (out.length) out[out.length - 1].e = Math.max(out[out.length - 1].e, gesamt);
  return out;
}

// ---------------------------------------------------------------
//  Cover: schlicht, im Farbton des Niveaus, mit dem Titel
// ---------------------------------------------------------------
/* ------------------------------------------------------------------
   Ein echtes Foto statt der Textkarte

   Julia will echte Bilder auf den Kacheln, keine gezeichneten und keine
   Schriftkarten. Die Plattform hat rund 280 echte Fotos (Unsplash, freie
   Lizenz) unter bilder/wort, bilder/beruf und bilder/thema, und ihre
   Dateinamen sind deutsche Stichwoerter. bau/foto-index.py schreibt diese
   Namen nach api/_fotos.js, damit die Funktion auf Vercel sie kennt, ohne
   im Dateisystem nachzusehen.

   Gesucht wird in Titel, Thema und den Woertern des Tages. Zusammen-
   setzungen zaehlen mit: "Pfandflasche" findet "flasche", "Krankmeldung"
   findet "krank". Das laengste Stichwort gewinnt, weil es am genauesten
   ist. Findet sich nichts, bleibt es bei der Textkarte — lieber keine
   Illustration als eine falsche.

   schon: die Fotos, die an diesem Tag schon vergeben sind. Vier Folgen am
   selben Tag sollen nicht dasselbe Bild bekommen.
   ------------------------------------------------------------------ */
function flach(t) {
  return String(t || '').toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
}

function fotoFinden(folge, schon) {
  const woerter = Array.isArray(folge.woerter)
    ? folge.woerter.map(w => (w && (w.w || w.wort)) || '').join(' ') : '';
  const zerlegen = t => new Set(flach(t).split(/[^a-z0-9]+/).filter(x => x.length >= 4));
  const kern = zerlegen([folge.titel, folge.thema].join(' '));      // worum es geht
  const alle = zerlegen([folge.titel, folge.thema, woerter].join(' ')); // dazu die Woerter des Tages
  if (!alle.size) return null;

  /* Zwei Durchgaenge, und der erste ist der wichtige.

     1. Das Stichwort steht als eigenes Wort da — in Titel, Thema ODER in
        den Woertern des Tages. "die Kasse" findet kasse.jpg.
     2. Nur wenn gar nichts passt: das Stichwort steckt vorn oder hinten in
        einem zusammengesetzten Wort — "Krankmeldung" findet krank. Dafuer
        zaehlen aber NUR Titel und Thema, nicht die Woerter des Tages, und
        das Stichwort braucht mindestens fuenf Buchstaben.

        Beides ist mit Absicht so eng. Ohne die Laenge findet "Automat" das
        Wort "Auto", und auf der Kachel steht ein Auto, wo es um Pfand geht.
        Und ohne die Beschraenkung auf Titel und Thema haette die Folge zum
        9. November ueber das Vokabel "Erinnerungskultur" ein jubelndes
        Opernpublikum bekommen. Eine Vokabel am Rand darf nicht bestimmen,
        was das Bild der Folge ist.

     Innerhalb eines Durchgangs gewinnt das laengste Stichwort, weil es das
     genauere ist. Ueber die Durchgaenge hinweg gewinnt immer der erste.
     Passt nichts, bleibt die Textkarte: lieber keine Illustration als eine
     falsche. */
  let genau = null, teil = null;
  for (const f of FOTOS) {
    const w = flach(f.w);
    if (w.length < 4) continue;
    if (schon && schon.has(f.p)) continue;
    if (alle.has(w)) {
      if (!genau || w.length > flach(genau.w).length) genau = f;
      continue;
    }
    if (w.length < 5) continue;
    let steckt = false;
    for (const t of kern) {
      if (t.length <= w.length) continue;
      if (t.startsWith(w) || t.endsWith(w)) { steckt = true; break; }
    }
    if (steckt && (!teil || w.length > flach(teil.w).length)) teil = f;
  }
  const treffer = genau || teil;
  return treffer ? treffer.p : null;
}

function coverSvg(level, titel, tag) {
  const [a, b] = FARBE[level] || FARBE.A2;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  /* Titel auf hoechstens drei Zeilen umbrechen.

     Vorher brach die Schleife ab, sobald zwei Zeilen voll waren - der
     Rest des Titels fiel einfach weg. Auf der Kachel vom 20.11.2026
     stand deshalb "Auf Raten kaufen - aber mit" und das Wort "Regeln"
     nirgends. Ein halber Satz sieht nicht nach Absicht aus, sondern
     nach kaputt.

     Jetzt werden erst alle Zeilen gebaut; passt der Titel nicht in
     drei, endet die dritte mit einem Auslassungszeichen. */
  const zeilen = [];
  let z = '';
  for (const wort of String(titel).split(/\s+/)) {
    const probe = (z ? z + ' ' : '') + wort;
    if (probe.length > 16 && z) { zeilen.push(z); z = wort; } else z = probe;
  }
  if (z) zeilen.push(z);
  const sichtbar = zeilen.slice(0, 3);
  if (zeilen.length > 3 && sichtbar.length === 3) {
    sichtbar[2] = sichtbar[2].replace(/[\s\u2013\u2014-]+$/, '') + ' \u2026';
  }
  const text = sichtbar.map((z, i) =>
    `<text x="46" y="${372 + i * 54}" font-family="Verdana,DejaVu Sans,sans-serif" font-size="44" font-weight="700" fill="#fff">${esc(z)}</text>`
  ).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
<rect width="600" height="600" fill="url(#g)"/>
<circle cx="500" cy="120" r="150" fill="#fff" opacity=".10"/>
<text x="46" y="70" font-family="Verdana,DejaVu Sans,sans-serif" font-size="24" font-weight="700" fill="#fff" opacity=".85">deutschoderwas</text>
<rect x="42" y="104" width="118" height="62" rx="18" fill="#1A1A1A" opacity=".82"/>
<text x="101" y="147" text-anchor="middle" font-family="Verdana,DejaVu Sans,sans-serif" font-size="34" font-weight="700" fill="#fff">${esc(level)}</text>
${text}
<text x="46" y="552" font-family="Verdana,DejaVu Sans,sans-serif" font-size="21" fill="#fff" opacity=".8">${esc(tag)} · 5 Minuten Deutsch</text>
</svg>`;
}

// ---------------------------------------------------------------
//  Ist die Stimme tot — oder nur diese eine Folge kaputt?
//  401 = Schlüssel ungültig oder Abo weg (subscription_required),
//  402 = nicht bezahlt, 403/429 mit quota = Kontingent aufgebraucht.
//  Der Vermerk wird auch von generate-podcast.js gelesen.
// ---------------------------------------------------------------
const STIMME_TOT = 'STIMME_TOT';
function stimmeTot(status, text) {
  if (status === 401 || status === 402) return true;
  return (status === 403 || status === 429) && /quota|subscription|credits|payment/i.test(text || '');
}

// ---------------------------------------------------------------
//  Handler
// ---------------------------------------------------------------
export default async function handler(req, res) {
  if (!SUPA || !SERVICE) return res.status(500).json({ error: 'supabase_fehlt' });

  const geheim = process.env.CRON_SECRET;
  const erlaubt = !geheim
    || req.headers['x-vercel-cron']
    || req.headers['x-intern'] === geheim
    || (req.query && req.query.key === geheim);
  if (!erlaubt) return res.status(401).json({ error: 'nicht_erlaubt' });

  const schluessel = process.env.ELEVENLABS_API_KEY;
  if (!schluessel) return res.status(503).json({ error: 'eleven_key_fehlt', info: 'Entwürfe bleiben liegen und werden nachgeholt, sobald der Schlüssel gesetzt ist.' });
  if (!STIMME) return res.status(503).json({ error: 'stimme_fehlt', info: 'ELEVEN_VOICE_JULIA in Vercel setzen.' });

  const db = createClient(SUPA, SERVICE, { auth: { persistSession: false } });

  /* Nur nachsehen, was offen ist, ohne etwas zu tun: ?stand=1
     Ohne das merkt niemand, dass die Schlange steht. */
  if (req.query && req.query.stand) {
    const { data: offen } = await db.from('podcasts')
      .select('id,datum,level,status,fehler')
      .neq('status', 'live').order('datum', { ascending: false }).limit(50);
    return res.status(200).json({ ok: true, offen: offen || [] });
  }

  /* Ältester Entwurf zuerst — aber nur aus den letzten Tagen.
     Vorher stand hier kein Zeitfilter, und das hatte zwei Folgen:
     Ein Entwurf, der einmal nicht durchlief, stand ab da für immer
     vorn in der Schlange und blockierte alles dahinter. Und würde man
     ihn irgendwann doch abarbeiten, ginge zwei Wochen alter Inhalt
     ohne Nachfrage live. Beides will man nicht.
     Altes holt man deshalb bewusst nach: ?tage=30 */
  const tage = Math.max(1, Math.min(365, Number((req.query && req.query.tage) || 3)));
  const ab = new Date(Date.now() - tage * 86400000).toISOString().slice(0, 10);
  const nur = req.query && req.query.id;
  /* Reihenfolge (Julia, 24.10.2026: „B1–C1 bitte vorrangig machen“):
     erst B1, B2, C1 — innerhalb davon das älteste Datum zuerst —,
     A2 kommt zuletzt dran. Vorher lief es nach Datum, dann Niveau, und
     weil A2 alphabetisch vorne steht, war A2 jeden Tag die einzige Folge,
     die durchkam. */
  const RANG = { B1: 0, B2: 1, C1: 2, A2: 3 };
  let q = db.from('podcasts').select('*').eq('status', 'entwurf').gte('datum', ab)
            .order('datum').order('level').limit(60);
  if (nur) q = db.from('podcasts').select('*').eq('id', nur).limit(1);
  const { data: alle, error } = await q;
  const data = (alle || []).slice().sort((x, y) =>
    ((RANG[x.level] ?? 9) - (RANG[y.level] ?? 9)) || String(x.datum).localeCompare(String(y.datum)));
  if (error) return res.status(500).json({ error: error.message });
  if (!data || !data.length) {
    /* Ehrlich mitzählen, was älter ist als das Fenster — sonst sieht
       „nichts offen“ nach Ordnung aus, obwohl noch Entwürfe liegen. */
    const { count } = await db.from('podcasts')
      .select('id', { count: 'exact', head: true }).eq('status', 'entwurf').lt('datum', ab);
    /* Nichts mehr offen heisst: der Tag ist fertig vertont. Genau
       jetzt gehoert die Ankuendigung in den Chat - nicht um 7 Uhr,
       wenn der Ton noch gar nicht da ist. Der Endpunkt legt je Tag nur
       einen Beitrag an, mehrfaches Aufrufen schadet also nicht. */
    try {
      await fetch(SITE + '/api/podcast-ankuendigen', {
        headers: { 'x-intern': geheim || '' }, signal: AbortSignal.timeout(8000)
      });
    } catch (e) { /* die Ankuendigung darf den Lauf nicht aufhalten */ }
    return res.status(200).json({ ok: true, info: 'nichts offen', aeltere_entwuerfe: count || 0 });
  }

  const folge = data[0];
  const roh = (folge.transkript && folge.transkript[0] && folge.transkript[0].roh) || '';
  if (!roh) {
    await db.from('podcasts').update({ status: 'fehler', fehler: 'kein Skripttext' }).eq('id', folge.id);
    return res.status(200).json({ ok: false, id: folge.id, error: 'kein Skripttext' });
  }

  try {
    // --- Sprechen lassen, mit Zeitstempeln ---
    const r = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${STIMME}/with-timestamps?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: { 'xi-api-key': schluessel, 'content-type': 'application/json' },
        body: JSON.stringify({
          text: roh,
          model_id: MODELL,
          /* So nah an Julia wie möglich (Stand 23.10.2026, nach der
             ElevenLabs-Anleitung für Klone):
             - style 0: „Stil-Übertreibung“ legt eine Interpretation über
               die Stimme und macht sie instabiler — ElevenLabs rät, ihn
               immer auf 0 zu lassen. Vorher 0.25.
             - similarity 0.92: so dicht am Original wie möglich. Geht nur,
               weil der Profi-Klon aus sauberen Aufnahmen trainiert ist;
               bei verrauschtem Material würde man Rauschen mitkopieren.
             - stability 0.5: der empfohlene Ausgangswert. Darunter wird
               es unberechenbar, darüber monoton.
             - speaker boost an: zieht den Klang zusätzlich zum Original. */
          voice_settings: {
            stability: STABIL[folge.level] || 0.5,
            similarity_boost: 0.92,
            style: 0,
            use_speaker_boost: true,
            speed: TEMPO[folge.level] || 1.0
          }
        })
      }
    );
    if (!r.ok) {
      const antwort = (await r.text()).slice(0, 300);
      /* Stimme tot: Abo abgelaufen, Kontingent leer oder Schlüssel ungültig.
         Dann liegt es NICHT an dieser Folge. Bis 23.10.2026 wurde sie trotzdem
         auf „fehler“ gesetzt — so ist jeden Tag eine fertige Folge verbrannt,
         die nach dem Bezahlen nie nachgeholt worden wäre. Jetzt bleibt sie
         Entwurf, bekommt nur den Vermerk STIMME_TOT, und der Generator sieht
         daran, dass er keine neuen Entwürfe stapeln soll. */
      if (stimmeTot(r.status, antwort)) {
        await db.from('podcasts').update({ fehler: STIMME_TOT + ': ElevenLabs ' + r.status + ' ' + antwort.slice(0, 200) }).eq('id', folge.id);
        return res.status(503).json({ error: 'stimme_tot', status: r.status, id: folge.id,
          info: 'ElevenLabs nimmt keine Aufträge an. Folge bleibt Entwurf und wird nachgeholt, sobald die Stimme wieder geht.' });
      }
      throw new Error('ElevenLabs ' + r.status + ' ' + antwort);
    }
    const j = await r.json();

    const mp3 = Buffer.from(j.audio_base64, 'base64');
    const transkript = transkriptBauen(roh, j.alignment || j.normalized_alignment);
    const sek = transkript.length ? transkript[transkript.length - 1].e : 0;

    // --- MP3 hochladen ---
    const pfad = `${folge.datum}/${folge.level.toLowerCase()}.mp3`;
    const up = await db.storage.from(BUCKET).upload(pfad, mp3, { contentType: 'audio/mpeg', upsert: true });
    if (up.error) throw new Error('Upload MP3: ' + up.error.message);

    // --- Cover hochladen ---
    const tag = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][new Date(folge.datum + 'T12:00:00Z').getUTCDay()];
    const cPfad = `${folge.datum}/${folge.level.toLowerCase()}.svg`;
    await db.storage.from(BUCKET).upload(cPfad, Buffer.from(coverSvg(folge.level, folge.titel, tag), 'utf8'),
      { contentType: 'image/svg+xml', upsert: true });

    const url = p => `${SUPA}/storage/v1/object/public/${BUCKET}/${p}`;

    /* Welche Fotos hat dieser Tag schon? Vier Folgen, vier Bilder. */
    const schon = new Set();
    try {
      const { data: gleicherTag } = await db.from('podcasts')
        .select('id,bild').eq('datum', folge.datum).neq('id', folge.id);
      (gleicherTag || []).forEach(x => { if (x.bild && x.bild.startsWith('/')) schon.add(x.bild); });
    } catch (e) { /* ohne diese Liste geht es auch, nur weniger schoen */ }
    const foto = fotoFinden(folge, schon);

    const { error: uErr } = await db.from('podcasts').update({
      datei: url(pfad),
      bild: foto || url(cPfad),
      transkript,
      dauer_sek: sek,
      /* Erst runden, dann teilen. Andersherum wurden aus 359,6
         Sekunden "5:60" statt "6:00" - gesehen am 23.11.2026 auf der
         Podcast-Seite. */
      dauer: Math.floor(Math.round(sek) / 60) + ':' + String(Math.round(sek) % 60).padStart(2, '0'),
      stimme: STIMME,
      status: 'live',
      fehler: null
    }).eq('id', folge.id);
    if (uErr) throw new Error('Speichern: ' + uErr.message);

    /* Nächste Folge anstoßen.
       Bis 24.10.2026 stand hier fetch() OHNE await, direkt vor dem
       return. Vercel friert die Funktion ein, sobald die Antwort raus
       ist — der Anstoß ging oft gar nicht mehr los, und die Kette riss
       nach einer Folge ab. Jetzt wird bis zu acht Sekunden gewartet,
       bis der nächste Aufruf angenommen ist; dass er danach selbst
       länger läuft und hier abbricht, ist gewollt. */
    try {
      await fetch(SITE + '/api/podcast-audio', {
        method: 'POST',
        headers: { 'x-intern': geheim || '' },
        signal: AbortSignal.timeout(8000)
      });
    } catch (e) { /* Zeitüberschreitung ist hier der Normalfall */ }

    return res.status(200).json({ ok: true, id: folge.id, dauer: Math.round(sek), saetze: transkript.length });
  } catch (err) {
    const meldung = String(err && err.message || err).slice(0, 400);
    await db.from('podcasts').update({ status: 'fehler', fehler: meldung }).eq('id', folge.id);
    return res.status(500).json({ error: meldung, id: folge.id });
  }
}
