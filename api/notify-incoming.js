// E-Mail-Benachrichtigung an das Team, wenn ein Schueler eine Nachricht schreibt (Brevo).
// Wird von konto.html nach dem Senden einer Schueler-Nachricht aufgerufen.
// POST { user_id, body } + Authorization: Bearer <Schueler-Access-Token>.
// replyTo = Schueler-E-Mail, damit Julia direkt aus dem Postfach antworten kann.
// Empfaenger = alle Profile mit is_admin = true.
// ENV: BREVO_API_KEY, BREVO_SENDER_EMAIL, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE_URL.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, kicker, absatz, karte, knopf, esc, FARBE } from './_mail-design.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'no_brevo' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  let { user_id, body } = req.body || {};
  body = (body || '').toString().slice(0, 2000);
  if (!token || !user_id || !body.trim()) return res.status(400).json({ error: 'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  // Absender verifizieren: Token muss zum user_id passen
  const { data: { user }, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !user || user.id !== user_id) return res.status(401).json({ error: 'unauthorized' });

  const { data: student } = await sb.from('profiles').select('name,email').eq('id', user_id).maybeSingle();
  const { data: admins } = await sb.from('profiles').select('email').eq('is_admin', true);
  const to = (admins || []).filter((a) => a.email && a.email.includes('@')).map((a) => ({ email: a.email }));
  if (!to.length) return res.status(200).json({ ok: true, sent: 0 });

  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const name = (student && student.name) || 'Ein Mitglied';
  const studentEmail = student && student.email;
  const ok = await sendToTeam({ to, name, studentEmail, body, site });
  return res.status(200).json({ ok });
}

async function sendToTeam({ to, name, studentEmail, body, site }) {
  try {
    /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher. */
    const html = rahmen({
      vorschau: `Neue Nachricht von ${name}`,
      grund: 'Posteingang · deutschoderwas club',
      inhalt: kicker('Neue Nachricht') + titel(`${name} hat dir geschrieben ✉️`)
        + karte(esc(body).slice(0, 1500))
        + (studentEmail ? absatz(`Von: <b>${esc(name)}</b> &middot; ${esc(studentEmail)}`, `font-size:15px;color:${FARBE.grau}`) : '')
        + absatz(`<b>Du kannst direkt auf diese E-Mail antworten</b> &ndash; deine Antwort geht dann an ${esc(name)}. Oder antworte im Club:`)
        + knopf('💬 Im Admin antworten', `${site}/admin.html`),
    });
    const payload = {
      sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
      to,
      subject: `Neue Nachricht von ${name}`,
      htmlContent: html,
    };
    if (studentEmail) payload.replyTo = { name, email: studentEmail };
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!r.ok) { console.error('notify-incoming brevo', r.status, await r.text()); return false; }
    return true;
  } catch (e) { console.error('notify-incoming', e); return false; }
}
