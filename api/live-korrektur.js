// ============================================================
//  deutschoderwas club — Live-Korrektur im Klassenraum
//
//  Julia, 08.12.2026: „Es muss in den Gruppen also im Klassenzimmer
//  selbst etwas geben, was das Gesprochene hört und korrigiert.“
//  Erste Stufe (Julia: „Nummer 4 erstmal“): Die KI schlägt vor, die
//  Lehrkraft entscheidet mit einem Klick, was an die Tafel kommt.
//
//  GET  ?stunde=<id>          -> { token }   Einmal-Schlüssel für die
//       Spracherkennung (ElevenLabs Scribe Realtime, 15 Min. gültig,
//       nur einmal verwendbar). Der echte ElevenLabs-Schlüssel bleibt
//       auf dem Server.
//  POST { stunde, text }      -> { fehler:[{falsch,richtig,warum,art}] }
//       prüft einen gesprochenen Satz auf echte Fehler.
//
//  Beides nur mit Anmeldung (Authorization: Bearer <access_token>)
//  und nur für gebuchte Schüler dieser Stunde oder das Team.
//  Es wird NICHTS gespeichert – weder Ton noch Text.
// ============================================================
import { createClient } from '@supabase/supabase-js';

const MODEL = process.env.ANTHROPIC_MODEL_LIVE || process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-6';

const SYSTEM = `Du bist die Korrektur-Hilfe einer Deutschlehrerin im Online-Sprechclub von „deutschoderwas“.
Du bekommst EINEN Satz, den ein Deutschlernender gerade GESPROCHEN hat (automatisch mitgeschrieben, daher ohne saubere Satzzeichen).
Du gibst AUSSCHLIESSLICH gültiges JSON zurück, ohne Text davor oder danach.`;

function prompt(text) {
  return `Gesprochener Satz: «${text}»

Finde nur ECHTE Grammatik- oder Wortfehler, die eine Lehrerin an der Tafel korrigieren würde:
Satzstellung (Verb an Position 2, Verb am Ende im Nebensatz), Kasus/Endungen, Artikel, Präpositionen,
Perfekt mit haben/sein, Verbformen, falsches Wort.

KEINE Fehler sind: Füllwörter (äh, ähm), Wiederholungen, Selbstkorrekturen, abgebrochene Sätze,
fehlende Satzzeichen, Groß-/Kleinschreibung, Umgangssprache („ne“, „hab“, „was“ statt „etwas“), Namen.
Wenn du nicht sicher bist, ob es ein Fehler ist oder nur falsch mitgeschrieben wurde: weglassen.

Gib höchstens 2 Fehler zurück, die wichtigsten zuerst:
{"fehler":[{"falsch":"das falsche Stück, wörtlich aus dem Satz (kurz, 1–6 Wörter)","richtig":"dasselbe Stück korrigiert","warum":"Regel in max. 8 einfachen Wörtern","art":"Satzstellung|Endung|Artikel|Präposition|Perfekt|Verbform|Wort"}]}
Kein Fehler: {"fehler":[]}`;
}

function jsonAus(t) {
  const s = t.indexOf('{'), e = t.lastIndexOf('}');
  if (s < 0 || e < 0) return { fehler: [] };
  try { return JSON.parse(t.slice(s, e + 1)); } catch (_) { return { fehler: [] }; }
}

// kleine Bremse gegen Dauerfeuer (pro Server-Instanz)
const zuletzt = new Map();

export default async function handler(req, res) {
  const url = process.env.SUPABASE_URL, service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) return res.status(500).json({ error: 'supabase_env_missing' });

  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'no_token' });
  const sb = createClient(url, service);
  const { data: u, error: ue } = await sb.auth.getUser(token);
  if (ue || !u?.user) return res.status(401).json({ error: 'invalid_token' });
  const uid = u.user.id;

  const stunde = String((req.method === 'GET' ? req.query?.stunde : req.body?.stunde) || '').trim();
  if (!/^[0-9a-f-]{36}$/i.test(stunde)) return res.status(400).json({ error: 'stunde_fehlt' });

  // Darf diese Person? Gebucht für diese Stunde – oder Team.
  const [{ data: prof }, { data: buchung }] = await Promise.all([
    sb.from('profiles').select('is_admin,is_teacher').eq('id', uid).maybeSingle(),
    sb.from('bookings').select('id').eq('class_id', stunde).eq('user_id', uid).eq('status', 'booked').limit(1).maybeSingle(),
  ]);
  const team = !!(prof && (prof.is_admin || prof.is_teacher));
  if (!team && !buchung) return res.status(403).json({ error: 'nicht_gebucht' });

  // ---- Einmal-Schlüssel für die Spracherkennung ----
  if (req.method === 'GET') {
    const key = process.env.ELEVENLABS_API_KEY;
    if (!key) return res.status(500).json({ error: 'eleven_key_missing' });
    const r = await fetch('https://api.elevenlabs.io/v1/single-use-token/realtime_scribe', {
      method: 'POST', headers: { 'xi-api-key': key },
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.token) return res.status(502).json({ error: 'eleven_token', detail: JSON.stringify(j).slice(0, 200) });
    return res.status(200).json({ token: j.token });
  }

  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });

  const text = String(req.body?.text || '').replace(/\s+/g, ' ').trim().slice(0, 600);
  if (text.split(' ').length < 3) return res.status(200).json({ fehler: [] });

  const jetzt = Date.now();
  if (jetzt - (zuletzt.get(uid) || 0) < 1500) return res.status(200).json({ fehler: [], gebremst: true });
  zuletzt.set(uid, jetzt);

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(500).json({ error: 'anthropic_key_missing' });
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: MODEL, max_tokens: 300, system: SYSTEM, messages: [{ role: 'user', content: prompt(text) }] }),
    });
    if (!r.ok) return res.status(502).json({ error: 'anthropic_error', detail: (await r.text()).slice(0, 300) });
    const j = await r.json();
    const out = jsonAus((j.content || []).map((c) => c.text || '').join(''));
    const fehler = (Array.isArray(out.fehler) ? out.fehler : [])
      .filter((f) => f && f.falsch && f.richtig && String(f.falsch).trim() !== String(f.richtig).trim())
      .slice(0, 2)
      .map((f) => ({
        falsch: String(f.falsch).slice(0, 80), richtig: String(f.richtig).slice(0, 80),
        warum: String(f.warum || '').slice(0, 90), art: String(f.art || '').slice(0, 20),
      }));
    return res.status(200).json({ fehler });
  } catch (e) {
    return res.status(500).json({ error: String((e && e.message) || e).slice(0, 200) });
  }
}
