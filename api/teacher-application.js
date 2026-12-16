// Lehrer-Bewerbung: schickt Julia jede Bewerbung als E-Mail (Brevo).
// Wird von der Hauptseite (deutschoderwas.de) UND der Clubseite genutzt -> CORS offen.
// POST { name, email, phone?, experience, availability?, message? }
// Kein Login nötig; nichts wird gespeichert, nur Mail an Admin (Antwort geht an Bewerber).
import { rahmen, titel, kicker, esc, FARBE } from './_mail-design.js';

export default async function handler(req, res) {
  // CORS: Aufruf auch von deutschoderwas.de erlauben
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'BREVO_API_KEY fehlt' });

  const b = req.body || {};
  const name = String(b.name || '').trim().slice(0, 120);
  const email = String(b.email || '').trim().toLowerCase().slice(0, 160);
  const phone = String(b.phone || '').trim().slice(0, 60);
  const experience = String(b.experience || '').trim().slice(0, 4000);
  const availability = String(b.availability || '').trim().slice(0, 1000);
  const message = String(b.message || '').trim().slice(0, 4000);

  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !experience) {
    return res.status(400).json({ ok: false, error: 'bad_request' });
  }

  const html = applicationMail({ name, email, phone, experience, availability, message });

  let ok = false;
  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas · Bewerbung', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: process.env.ADMIN_EMAIL || 'deutschoderwas@gmail.com', name: 'Julia' }],
        replyTo: { email, name: name || undefined },
        subject: `👩‍🏫 Neue Lehrer-Bewerbung: ${name}`,
        htmlContent: html,
      }),
    });
    ok = r.ok;
  } catch (e) { ok = false; }

  return res.status(200).json({ ok });
}

function applicationMail({ name, email, phone, experience, availability, message }) {
  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher. */
  const nl = (s) => esc(s).replace(/\n/g, '<br>');
  const row = (label, val) => val ? `<tr><td style="padding:8px 0;border-bottom:1px solid #E5E7EB;font-size:16px;line-height:1.55;color:${FARBE.ink}"><b style="color:${FARBE.grau}">${label}:</b><br>${nl(val)}</td></tr>` : '';
  return rahmen({
    vorschau: `Neue Lehrer-Bewerbung von ${name}`,
    grund: `Antworte einfach auf diese Mail, um ${name} direkt zu schreiben.`,
    inhalt: kicker('deutschoderwas · Lehrer-Bewerbung') + titel(`👩‍🏫 Neue Bewerbung von ${name}`)
      + `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px 0;font-family:Inter,'Segoe UI',Helvetica,Arial,sans-serif">
          ${row('Name', name)}
          ${row('E-Mail', email)}
          ${row('Telefon', phone)}
          ${row('Erfahrung / Qualifikation', experience)}
          ${row('Verfügbarkeit', availability)}
          ${row('Nachricht', message)}
        </table>`,
  });
}
