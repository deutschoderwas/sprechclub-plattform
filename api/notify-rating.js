// Schickt Julia eine E-Mail, sobald eine Stunden-Bewertung gespeichert wird.
// Wird automatisch von einem DB-Trigger auf der Tabelle "ratings" aufgerufen (pg_net -> POST).
// POST { ratingId }.  Speichern passiert schon im Schülerbereich; hier nur die Benachrichtigung.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, kicker, absatz, karte, esc, FARBE } from './_mail-design.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'BREVO_API_KEY fehlt' });

  const { ratingId } = req.body || {};
  if (!ratingId) return res.status(400).json({ ok: false, error: 'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  const { data: r } = await sb.from('ratings').select('user_id,class_id,stars,comment').eq('id', ratingId).maybeSingle();
  if (!r) return res.status(200).json({ ok: false, error: 'not_found' });

  const [{ data: prof }, { data: cls }] = await Promise.all([
    sb.from('profiles').select('name,email').eq('id', r.user_id).maybeSingle(),
    sb.from('classes').select('title,topic,level,starts_at').eq('id', r.class_id).maybeSingle(),
  ]);

  const html = ratingMail({ prof: prof || {}, cls: cls || {}, stars: r.stars, comment: r.comment });
  const rr = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
      to: [{ email: process.env.ADMIN_EMAIL || 'deutschoderwas@gmail.com', name: 'Julia' }],
      replyTo: (prof && prof.email) ? { email: prof.email, name: prof.name || undefined } : undefined,
      subject: `⭐ Neue Bewertung (${r.stars}/5): ${(cls && (cls.topic || cls.title)) || 'Stunde'}`,
      htmlContent: html,
    }),
  });

  return res.status(200).json({ ok: rr.ok });
}

function ratingMail({ prof, cls, stars, comment }) {
  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher. */
  const sterne = '★'.repeat(stars) + '☆'.repeat(5 - stars);
  const wann = cls.starts_at ? new Date(cls.starts_at).toLocaleString('de-DE', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) + ' Uhr' : '';
  return rahmen({
    vorschau: `Neue Stunden-Bewertung: ${stars}/5`,
    grund: 'Antworte einfach auf diese Mail, um der Person zu schreiben · deutschoderwas-club.de',
    inhalt: kicker('deutschoderwas club · Bewertung') + titel('⭐ Neue Stunden-Bewertung')
      + absatz(`<span style="font-size:28px;letter-spacing:3px;color:${FARBE.gold}">${sterne}</span> <span style="color:${FARBE.grau}">${stars}/5</span>`)
      + absatz(`<b>Stunde:</b> ${esc(cls.topic || cls.title || '—')}${cls.level ? ` (${esc(cls.level)})` : ''}${wann ? `<br><b>Wann:</b> ${esc(wann)}` : ''}<br>`
        + `<b>Von:</b> ${esc(prof.name || prof.email || 'Schüler:in')}`)
      + (comment ? karte(`<i>„${esc(comment)}"</i>`) : ''),
  });
}
