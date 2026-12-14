// Sicherheitsnetz für die automatische Hausaufgaben-Korrektur (Julia 14.12.2026).
// Korrigiert Abgaben, die noch keine Korrektur haben (z. B. wenn der Aufruf beim Einreichen abgebrochen ist).
// Aufruf: täglich aus /api/daily (x-intern) für die letzten 2 Tage,
// oder von Julia/Admin mit ?tage=40 für ältere Abgaben (Bearer-Token eines Admins).
import { createClient } from '@supabase/supabase-js';
import { autoKorrigieren, sammelMails } from './_ha-korrektur.js';
export const maxDuration = 300;

export default async function handler(req, res) {
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  let erlaubt = !!process.env.CRON_SECRET && req.headers['x-intern'] === process.env.CRON_SECRET;
  if (!erlaubt) {
    const token = (req.headers.authorization || '').replace('Bearer ', '');
    if (token) {
      const { data: { user } } = await sb.auth.getUser(token);
      if (user) { const { data: me } = await sb.from('profiles').select('is_admin').eq('id', user.id).maybeSingle(); erlaubt = !!(me && me.is_admin); }
    }
  }
  if (!erlaubt) return res.status(401).json({ ok: false, error: 'unauthorized' });

  // Nachholen mit Sammel-Mail: erst ?sammel=1 (ohne Einzel-Mails) so oft, bis bearbeitet=0, dann ?sammelmail=<ISO-Startzeit>
  if (req.query && req.query.sammelmail) return res.status(200).json(await sammelMails(sb, String(req.query.sammelmail)));
  const sammel = !!(req.query && req.query.sammel);
  const tage = Math.min(Math.max(parseInt((req.query && req.query.tage) || '2', 10) || 2, 1), 60);
  const max = Math.min(parseInt((req.query && req.query.max) || '8', 10) || 8, 15);
  const seit = new Date(Date.now() - tage * 86400000).toISOString();
  const bis = new Date(Date.now() - 5 * 60000).toISOString();   // frische Abgaben macht das Einreichen selbst
  const { data: rows, error } = await sb.from('hausaufgaben_abgaben')
    .select('class_id,user_id,updated_at,korrigiert_at,text,medien_pfad')
    .is('korrigiert_at', null).gte('updated_at', seit).lte('updated_at', bis).order('updated_at').limit(max);
  if (error) return res.status(500).json({ ok: false, error: error.message });
  const ergebnis = [];
  const t0 = Date.now();
  for (const r of rows || []) {
    if (!(String(r.text || '').trim() || r.medien_pfad)) continue;
    if (Date.now() - t0 > 240000) break;
    try { ergebnis.push({ class_id: r.class_id, user_id: r.user_id, ...(await autoKorrigieren(sb, r.class_id, r.user_id, { mail: !sammel })) }); }
    catch (e) { ergebnis.push({ class_id: r.class_id, user_id: r.user_id, ok: false, error: String(e.message || e).slice(0, 160) }); }
  }
  return res.status(200).json({ ok: true, tage, bearbeitet: ergebnis.length, ergebnis });
}
