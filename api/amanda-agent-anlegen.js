// ============================================================
//  deutschoderwas club — Amandas Agenten anlegen
//
//  Einmal aufrufen, fertig. Der Server legt bei ElevenLabs den
//  Sprech-Agenten an, gibt ihm Julias Stimme und Amandas
//  Haltung, und merkt sich die Kennung in der Datenbank.
//
//  POST  + Header: Authorization: Bearer <access_token>
//        { neu:true }  legt auch dann neu an, wenn schon einer da ist
//
//  ---------------------------------------------------------------
//  WARUM DAS HIER LAEUFT UND NICHT IRGENDWO SONST
//
//  Der ElevenLabs-Schluessel steht als Umgebungsvariable in Vercel.
//  Er soll dort bleiben — niemand muss ihn kopieren, herumschicken
//  oder jemandem vorlesen. Deshalb macht die Arbeit der Server, der
//  ihn ohnehin schon hat.
//
//  Nur Julia darf das aufrufen (is_admin). Ein zweiter Aufruf legt
//  keinen zweiten Agenten an, sondern meldet den vorhandenen — es
//  sei denn, man will es ausdruecklich.
// ============================================================
import { createClient } from '@supabase/supabase-js';
import { bauplan as agentBauplan, STAND } from './_amanda-agent.js';

const SUPA    = process.env.SUPABASE_URL;
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY;
const KEY     = process.env.ELEVENLABS_API_KEY;
const STIMME  = process.env.ELEVEN_VOICE_JULIA || process.env.ELEVEN_VOICE_F || '';
const MODELL  = process.env.ELEVEN_AGENT_LLM || 'claude-sonnet-4-5';
const TTSMOD  = process.env.ELEVEN_AGENT_TTS || 'eleven_flash_v2_5';

const SCHLUESSEL = 'amanda_agent_id';

/* Amandas Haltung, ihr erster Satz und der Bauplan stehen seit dem
   15.12.2026 in api/_amanda-agent.js – dieselbe Quelle, aus der
   api/amanda-stimme.js den Agenten selbst auffrischt. */
function bauplan() { return agentBauplan(STIMME, MODELL, TTSMOD); }

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });

  const fehlt = [];
  if (!KEY) fehlt.push('ELEVENLABS_API_KEY');
  if (!STIMME) fehlt.push('ELEVEN_VOICE_JULIA');
  if (fehlt.length) return res.status(503).json({ error: 'nicht_eingerichtet', fehlt });
  if (!SUPA || !SERVICE) return res.status(500).json({ error: 'supabase_env_missing' });

  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json({ error: 'no_token' });

  const admin = createClient(SUPA, SERVICE);
  const { data: ures, error: uerr } = await admin.auth.getUser(token);
  if (uerr || !ures?.user) return res.status(401).json({ error: 'invalid_token' });

  const { data: prof } = await admin
    .from('profiles').select('is_admin').eq('id', ures.user.id).single();
  if (!prof?.is_admin) return res.status(403).json({ error: 'nur_admin' });

  // Schon einer da? Dann nicht noch einmal — ausser man will es.
  const { data: vorhanden } = await admin
    .from('einstellungen').select('wert').eq('schluessel', SCHLUESSEL).single();

  /* Der Agent lebt bei ElevenLabs, seine Anweisung liegt dort fest.
     Aendern wir Amandas Haltung hier im Code, merkt der bestehende
     Agent davon nichts — er muesste sonst geloescht und neu angelegt
     werden. Deshalb kann dieselbe Seite ihn auch aktualisieren. */
  if (vorhanden?.wert && req.body?.aktualisieren) {
    try {
      const r = await fetch('https://api.elevenlabs.io/v1/convai/agents/' + vorhanden.wert, {
        method: 'PATCH',
        headers: { 'xi-api-key': KEY, 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify(bauplan()),
      });
      const t = await r.text();
      if (!r.ok) return res.status(502).json({ error: 'eleven_fehler', status: r.status, detail: t.slice(0, 600) });
      try {
        await admin.from('einstellungen').upsert({ schluessel: 'amanda_agent_stand', wert: STAND,
          notiz: 'Agent hat Anweisung ' + STAND, geaendert: new Date().toISOString() });
      } catch (e) {}
      return res.status(200).json({ ok: true, aktualisiert: true, agent_id: vorhanden.wert, stand: STAND });
    } catch (e) {
      return res.status(502).json({ error: 'aktualisieren_fehlgeschlagen', detail: String(e.message || e).slice(0, 300) });
    }
  }

  if (vorhanden?.wert && !req.body?.neu) {
    return res.status(200).json({
      ok: true, schon_da: true, agent_id: vorhanden.wert,
      hinweis: 'Es gibt bereits einen Agenten. Mit { "aktualisieren": true } bekommt er Amandas neue Anweisung, mit { "neu": true } legst du einen zweiten an.',
    });
  }

  // ---- Anlegen ------------------------------------------------------
  let agentId;
  try {
    const r = await fetch('https://api.elevenlabs.io/v1/convai/agents/create', {
      method: 'POST',
      headers: { 'xi-api-key': KEY, 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(bauplan()),
    });
    const t = await r.text();
    if (!r.ok) {
      return res.status(502).json({
        error: 'eleven_fehler', status: r.status, detail: t.slice(0, 600),
      });
    }
    const j = JSON.parse(t);
    agentId = j.agent_id || j.agentId;
    if (!agentId) return res.status(502).json({ error: 'keine_agent_id', detail: t.slice(0, 300) });
  } catch (e) {
    return res.status(502).json({ error: 'anlegen_fehlgeschlagen', detail: String(e.message || e).slice(0, 300) });
  }

  // ---- Merken -------------------------------------------------------
  try {
    await admin.from('einstellungen').upsert({
      schluessel: SCHLUESSEL,
      wert: agentId,
      notiz: 'Amandas Sprech-Agent bei ElevenLabs. Angelegt von api/amanda-agent-anlegen.js.',
      geaendert: new Date().toISOString(),
    });
  } catch (e) {
    return res.status(200).json({
      ok: true, agent_id: agentId,
      warnung: 'Agent angelegt, aber nicht gespeichert. Trag ELEVEN_AGENT_ID in Vercel ein: ' + agentId,
    });
  }

  return res.status(200).json({
    ok: true, agent_id: agentId, stimme: STIMME, modell: MODELL,
    hinweis: 'Amanda kann jetzt sprechen. Nichts weiter zu tun.',
  });
}
