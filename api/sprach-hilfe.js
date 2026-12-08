// ============================================================
//  Sprach-Hilfe: Wort-Karte und Satz-Korrektur (08.12.2026)
//
//  POST { art: 'wort', wort, satz, l1, niveau }
//    -> { ok, wort, grundform, artikel, wortart, info, bedeutung,
//         uebersetzung, beispiel, beispiel_l1, familie: [...] }
//  POST { art: 'uebersetzen', text, l1 } -> { ok, uebersetzung }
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
Du gibst AUSSCHLIESSLICH gültiges JSON zurück, ohne Text davor oder danach.`;

function kurz(x, n) { return String(x == null ? '' : x).trim().slice(0, n); }
function json(t) {
  const s = t.indexOf('{'), e = t.lastIndexOf('}');
  if (s === -1 || e === -1) throw new Error('keine_json_antwort');
  return JSON.parse(t.slice(s, e + 1));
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
  } else if (art === 'uebersetzen') {
    const text = kurz(req.body?.text, 1200);
    if (!text || !sprache) return res.status(400).json({ error: 'kein_text_oder_sprache' });
    p = promptUeb(text, sprache); maxTok = 900;
  } else {
    return res.status(400).json({ error: 'art_unbekannt' });
  }

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: MODEL, max_tokens: maxTok, system: SYSTEM, messages: [{ role: 'user', content: p }] }),
    });
    const j = await r.json();
    if (!r.ok) {
      console.log('[sprach-hilfe] anthropic', r.status, JSON.stringify(j).slice(0, 300));
      return res.status(502).json({ error: 'ki_fehler' });
    }
    const a = json((j.content || []).map(c => c.text || '').join(''));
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
