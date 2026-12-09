// Admin-Benachrichtigung bei Stornierung (Brevo).
// Wird von konto.html (cancelB) nach erfolgreichem cancel_booking aufgerufen.
// POST { class_id } + Authorization: Bearer <Supabase-Access-Token des Schülers>
import { createClient } from '@supabase/supabase-js';
import { notifyAdmin } from './notify-booking.js';

import { rahmen, titel, kicker, absatz, zuruf, karte, etikett, knopf, gruss, esc as mEsc, FARBE } from './_mail-design.js';
const FMT = new Intl.DateTimeFormat('de-DE', { timeZone:'Europe/Berlin', weekday:'long', day:'numeric', month:'long', hour:'2-digit', minute:'2-digit' });

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok:false, skipped:'BREVO_API_KEY fehlt' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const { class_id } = req.body || {};
  if (!token || !class_id) return res.status(400).json({ error: 'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  const { data: { user }, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !user) return res.status(401).json({ error: 'unauthorized' });

  const [{ data: cls }, { data: prof }] = await Promise.all([
    sb.from('classes').select('title,level,starts_at,club').eq('id', class_id).single(),
    sb.from('profiles').select('name,email').eq('id', user.id).single(),
  ]);
  if (!cls) return res.status(404).json({ error: 'data_missing' });

  let clubName = '';
  if (cls.club) { const { data } = await sb.from('clubs').select('name').eq('slug', cls.club).maybeSingle(); clubName = data?.name || ''; }

  const when = FMT.format(new Date(cls.starts_at));

  // 1) Bestätigung an den/die Schüler:in (einmal pro Storno via email_log)
  if (prof?.email) {
    const ref = `${class_id}:${user.id}:cancel`;
    const { error: logErr } = await sb.from('email_log').insert({ kind:'cancel_student', ref, user_id:user.id });
    if (!logErr) {
      const r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
          to: [{ email: prof.email, name: prof.name || undefined }],
          subject: `↩️ Storniert: ${cls.title} am ${when}`,
          htmlContent: studentCancelEmail({ vorname:(prof.name||'').split(' ')[0]||'du', cls, when, clubName, site:(process.env.SITE_URL||'https://www.deutschoderwas-club.de') }),
        }),
      });
      if (!r.ok) await sb.from('email_log').delete().eq('kind','cancel_student').eq('ref', ref);
    }
  }

  // 2) Admin-Benachrichtigung an Julia
  try {
    await notifyAdmin(sb, { type:'cancel', prof:{ ...prof, id:user.id }, cls:{ ...cls, id:class_id }, when, clubName });
  } catch (e) {}

  return res.status(200).json({ ok: true });
}

function studentCancelEmail({ vorname, cls, when, clubName, site }) {
  /* 09.12.2026: deutschoderwas-Maildesign – Inhalt wie vorher. */
  const chips = (clubName ? etikett(clubName, FARBE.rot, '#fff') + ' ' : '') + (cls.level ? etikett(cls.level) : '');
  return rahmen({
    vorschau: 'Deine Buchung ist storniert – die Stunde ist wieder gutgeschrieben.',
    grund: 'Du bekommst diese Mail, weil du eine Stunde im deutschoderwas club storniert hast.',
    inhalt: kicker('Stornierung bestätigt', FARBE.rot) + titel(`Alles klar, *${vorname}*`)
      + absatz('Deine Buchung wurde storniert und deine Stunde wieder gutgeschrieben.')
      + karte(`${chips ? `<div style="margin-bottom:10px">${chips}</div>` : ''}<div style="font-family:'Cabinet Grotesk','Arial Black',Arial,sans-serif;font-weight:900;font-size:20px;line-height:1.2;margin:0 0 6px">${mEsc(cls.topic || cls.title)}</div><div style="font-weight:700;text-decoration:line-through;color:${FARBE.grau}">${mEsc(when)} Uhr</div>`, FARBE.rot)
      + knopf('Neue Stunde buchen', `${site}/schuelerbereich`)
      + zuruf('Wir sehen uns bald!', FARBE.tuerkisDunkel)
      + gruss(),
  });
}
