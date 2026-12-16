// Benachrichtigt Julia (Admin), wenn ein Schüler eine Hausaufgabe einreicht –
// und korrigiert die Abgabe sofort automatisch (Text oder Sprachnachricht) und schickt sie dem Schüler (Julia 14.12.2026).
// Wird aus nachbereitung.html (dowHaEinreichen) nach erfolgreicher Abgabe aufgerufen.
// POST { class_id } + Authorization: Bearer <Supabase-Access-Token des Schülers>
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, absatz, knopf, FARBE } from './_mail-design.js';
import { autoKorrigieren } from './_ha-korrektur.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const { class_id } = req.body || {};
  if (!token || !class_id) return res.status(400).json({ ok: false, error: 'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const { data: { user }, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !user) return res.status(401).json({ ok: false, error: 'unauthorized' });

  const [{ data: cls }, { data: prof }] = await Promise.all([
    sb.from('classes').select('title,topic,level,starts_at').eq('id', class_id).maybeSingle(),
    sb.from('profiles').select('name,email').eq('id', user.id).maybeSingle(),
  ]);
  if (!cls) return res.status(404).json({ ok: false, error: 'class_not_found' });

  // Automatische Korrektur – der Schüler bekommt sie sofort per Mail
  let auto = null;
  try { auto = await autoKorrigieren(sb, class_id, user.id); } catch (e) { auto = { ok: false, error: String(e.message || e).slice(0, 200) }; }
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'brevo_missing', auto });
  const autoOk = !!(auto && auto.ok);

  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const adminEmail = process.env.ADMIN_EMAIL || 'deutschoderwas@gmail.com';
  const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
  const name = (prof && prof.name) ? prof.name : 'Ein Schüler';
  const thema = cls.topic || cls.title || 'die Stunde';
  const link = `${site}/nachbereitung.html?id=${class_id}&tab=hausaufgabe`;
  // 16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js) – Inhalt wie vorher.
  const html = rahmen({
    vorschau: `${name} hat eine Hausaufgabe zu ${thema} eingereicht`,
    inhalt: titel('📎 Neue Hausaufgabe eingereicht')
      + absatz(`<b>${esc(name)}</b> hat eine Hausaufgabe zu <b>${esc(thema)}</b>${cls.level ? ` (${esc(cls.level)})` : ''} eingereicht.`)
      + absatz(autoOk ? '✅ <b>Automatisch korrigiert und an den Schüler geschickt.</b> Du kannst die Korrektur ansehen und bei Bedarf ändern.' : '⚠️ <b>Die automatische Korrektur hat nicht geklappt</b> – bitte einmal selbst korrigieren (Knopf „Korrektur-Vorschlag“).')
      + knopf('✍️ Hausaufgabe ansehen', link)
      + absatz('Änderst du die Korrektur und schickst sie neu, bekommt der Schüler die neue Fassung.', `color:${FARBE.grau};font-size:15px`),
  });

  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: adminEmail, name: 'Julia' }],
        replyTo: (prof && prof.email) ? { email: prof.email, name } : undefined,
        subject: `${autoOk ? '✅ Hausaufgabe korrigiert' : '⚠️ Hausaufgabe eingereicht – bitte korrigieren'}: ${name} · ${thema}`,
        htmlContent: html,
      }),
    });
    return res.status(200).json({ ok: r.ok, auto });
  } catch (e) {
    return res.status(200).json({ ok: false, error: 'send_failed' });
  }
}
