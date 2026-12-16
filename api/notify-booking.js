// Buchungsbestätigung per E-Mail (Brevo).
// Wird von konto.html (Schülerbereich) direkt nach erfolgreicher Buchung aufgerufen.
// POST { class_id } + Authorization: Bearer <Supabase-Access-Token des Schülers>
import { createClient } from '@supabase/supabase-js';

import { rahmen, titel, kicker, absatz, karte, etikett, knopf, link, gruss, esc as mEsc, FARBE } from './_mail-design.js';
const FMT = new Intl.DateTimeFormat('de-DE', { timeZone:'Europe/Berlin', weekday:'long', day:'numeric', month:'long', hour:'2-digit', minute:'2-digit' });

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok:false, skipped:'BREVO_API_KEY fehlt' });

  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const { class_id } = req.body || {};
  if (!token || !class_id) return res.status(400).json({ error: 'bad_request' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  // Wer ruft an?
  const { data: { user }, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !user) return res.status(401).json({ error: 'unauthorized' });

  // Buchung verifizieren
  const { data: bk } = await sb.from('bookings').select('class_id')
    .eq('user_id', user.id).eq('class_id', class_id).eq('status', 'booked').maybeSingle();
  if (!bk) return res.status(404).json({ error: 'booking_not_found' });

  // Doppel-Mail verhindern
  const { error: logErr } = await sb.from('email_log')
    .insert({ kind: 'booking', ref: `${class_id}:${user.id}`, user_id: user.id });
  if (logErr) return res.status(200).json({ ok: true, already_sent: true });

  const [{ data: cls }, { data: prof }] = await Promise.all([
    sb.from('classes').select('title,level,topic,starts_at,zoom_link,material_pre,club').eq('id', class_id).single(),
    sb.from('profiles').select('name,email').eq('id', user.id).single(),
  ]);
  if (!cls || !prof?.email) return res.status(404).json({ error: 'data_missing' });

  // Club-Infos (Name, Emoji, Farbe) für ein klares Label in der Mail
  let club = null;
  if (cls.club) { const { data } = await sb.from('clubs').select('name,emoji,color').eq('slug', cls.club).maybeSingle(); club = data; }
  const clubName = club?.name || '';
  const clubEmoji = club?.emoji || '';
  const clubColor = club?.color || '#7ED8EA';

  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  const when = FMT.format(new Date(cls.starts_at));
  const vorname = (prof.name || '').split(' ')[0] || 'du';

  const html = brandedBookingEmail({ vorname, cls, when, site, clubName, clubEmoji, clubColor });

  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: 'Julia | deutschoderwas', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
      to: [{ email: prof.email, name: prof.name || undefined }],
      subject: `✅ Buchung bestätigt: ${cls.title} am ${when}`,
      htmlContent: html,
    }),
  });
  if (!r.ok) {
    await sb.from('email_log').delete().eq('kind', 'booking').eq('ref', `${class_id}:${user.id}`);
    return res.status(200).json({ ok: false, brevo: r.status });
  }

  // ---- Admin-Benachrichtigung an Julia (eigener Log-Eintrag, blockiert die Schüler-Mail nie) ----
  try { await notifyAdmin(sb, { type:'booking', prof:{ ...prof, id:user.id }, cls:{ ...cls, id:class_id }, when, clubName }); } catch (e) {}

  return res.status(200).json({ ok: true });
}

// Schickt Julia eine kurze Info-Mail über Buchung/Storno. Dedupe via email_log.
export async function notifyAdmin(sb, { type, prof, cls, when, clubName }) {
  if (!process.env.BREVO_API_KEY) return;
  const adminEmail = process.env.ADMIN_EMAIL || 'deutschoderwas@gmail.com';
  const kind = type === 'cancel' ? 'cancel_admin' : 'booking_admin';
  const ref = `${cls?.id || cls?.class_id || 'x'}:${prof?.id || ''}:${type}`;
  // Dedupe: gleiche Buchung/Storno nicht doppelt melden
  const { error: logErr } = await sb.from('email_log').insert({ kind, ref, user_id: prof?.id || null });
  if (logErr) return; // schon gemeldet
  const isCancel = type === 'cancel';
  const emoji = isCancel ? '⚠️' : '✅';
  const head = isCancel ? 'Stornierung' : 'Neue Buchung';
  const verb = isCancel ? 'hat storniert' : 'hat gebucht';
  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher. */
  const html = rahmen({
    vorschau: `${head}: ${cls?.title || ''} — ${prof?.name || ''}`,
    grund: 'Automatische Benachrichtigung · deutschoderwas-club.de',
    inhalt: kicker('Admin-Info · deutschoderwas club') + titel(`${emoji} ${head}`)
      + absatz(`<b>${mEsc(prof?.name || 'Ein:e Schüler:in')}</b> ${verb}${prof?.email ? ` <span style="color:${FARBE.grau}">(${mEsc(prof.email)})</span>` : ''}:`)
      + karte(`${clubName ? `<div>${etikett(clubName)}</div>` : ''}<div style="font-weight:700">${mEsc(cls?.title || '')}</div>`
        + `<div style="color:${FARBE.grau}">${mEsc(cls?.level || '')}</div>`
        + `<div style="font-weight:700">🗓️ ${mEsc(when)} Uhr</div>`),
  });
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
      to: [{ email: adminEmail, name: 'Julia' }],
      subject: `${emoji} ${head}: ${cls?.title || ''} — ${prof?.name || ''}`,
      htmlContent: html,
    }),
  });
  if (!r.ok) { await sb.from('email_log').delete().eq('kind', kind).eq('ref', ref); }
}

function brandedBookingEmail({ vorname, cls, when, site, clubName, clubEmoji, clubColor }) {
  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher. */
  const chips = [clubName, cls.level].filter(Boolean).map(etikett).join(' · ');
  const thema = cls.topic || cls.title;
  const mat = cls.material_pre ? absatz(link('Material zur Vorbereitung ansehen', cls.material_pre)) : '';
  return rahmen({
    vorschau: `Deine Stunde ist reserviert – ${cls.title} am ${when} Uhr.`,
    grund: 'Du bekommst diese Mail, weil du eine Stunde im deutschoderwas club gebucht hast.',
    inhalt: kicker('Buchung bestätigt') + titel(`Du bist dabei, *${vorname}!*`)
      + absatz('Schön, dass du dabei bist – deine Stunde ist fest für dich reserviert.')
      + karte(`${chips ? `<div>${chips}</div>` : ''}<div style="font-weight:700">${mEsc(thema)}</div><div>${mEsc(when)} Uhr</div>`)
      + knopf('Zu meinem Schülerbereich', `${site}/schuelerbereich`)
      + mat
      + absatz('Eine Stunde vorher bekommst du eine Erinnerung mit dem Link zum Klassenzimmer.')
      + absatz(`Kannst du doch nicht? Bitte ${link('storniere', `${site}/schuelerbereich`)} rechtzeitig – dann bekommt jemand anderes deinen Platz.`)
      + gruss(),
  });
}
