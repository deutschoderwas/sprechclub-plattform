// Stunden-Erinnerung per E-Mail (Brevo) – "~1 Stunde vorher".
// Wird stündlich getriggert (Supabase pg_cron -> pg_net POST auf diese Route).
// Fenster: alle gebuchten Stunden, die in den nächsten ~90 Minuten beginnen.
// email_log (kind:'reminder') sorgt dafür, dass jede Buchung genau EINE Erinnerung bekommt.
import { createClient } from '@supabase/supabase-js';
import { erinnerungenSenden } from './_testzeit-mail.js';

import { rahmen, titel, kicker, absatz, zuruf, karte, etikett, knopf, link, gruss, esc as mEsc } from './_mail-design.js';
const FMT = new Intl.DateTimeFormat('de-DE', { timeZone:'Europe/Berlin', weekday:'long', hour:'2-digit', minute:'2-digit' });

export default async function handler(req, res) {
  /* Testzeit Sprechclub (ab 1.12.2026): Erinnerung 24 h vor der Abbuchung.
     Haengt hier dran, weil dieser Lauf schon stuendlich kommt. Vor dem
     1.12. tut erinnerungenSenden() nichts. Fehler stoeren den Rest nicht. */
  try { await erinnerungenSenden(); } catch (e) { console.error('testzeit erinnerung', e); }
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok:false, skipped:'BREVO_API_KEY fehlt' });
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';

  const now = new Date();
  const until = new Date(now.getTime() + 90 * 60 * 1000); // nächste ~90 Min

  const { data: cls } = await sb.from('classes')
    .select('id,title,level,topic,starts_at,zoom_link,material_pre,club')
    .gt('starts_at', now.toISOString()).lt('starts_at', until.toISOString())
    .eq('is_cancelled', false);
  if (!cls?.length) return res.status(200).json({ ok: true, sent: 0 });

  const { data: bks } = await sb.from('bookings')
    .select('class_id,user_id').in('class_id', cls.map(c => c.id)).eq('status', 'booked');
  if (!bks?.length) return res.status(200).json({ ok: true, sent: 0 });

  const { data: profs } = await sb.from('profiles')
    .select('id,name,email,email_optout').in('id', [...new Set(bks.map(b => b.user_id))]);
  const pmap = Object.fromEntries((profs || []).map(p => [p.id, p]));
  const cmap = Object.fromEntries(cls.map(c => [c.id, c]));

  // Club-Infos (Name, Emoji, Farbe) einmal laden
  const { data: clubs } = await sb.from('clubs').select('slug,name,emoji,color');
  const clubmap = Object.fromEntries((clubs || []).map(c => [c.slug, c]));

  let sent = 0, errors = 0;
  for (const b of bks) {
    const p = pmap[b.user_id], c = cmap[b.class_id];
    if (!p?.email || p.email_optout || !c) continue;

    const ref = `${b.class_id}:${b.user_id}`;
    const { error: logErr } = await sb.from('email_log').insert({ kind: 'reminder', ref, user_id: b.user_id });
    if (logErr) continue; // schon erinnert

    const when = FMT.format(new Date(c.starts_at));
    const vorname = (p.name || '').split(' ')[0] || 'du';
    const club = clubmap[c.club] || null;
    const html = brandedReminderEmail({
      vorname, cls: c, when, site,
      clubName: club?.name || '', clubEmoji: club?.emoji || '', clubColor: club?.color || '#7ED8EA',
    });

    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'Julia | deutschoderwas', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: p.email, name: p.name || undefined }],
        subject: `⏰ Gleich geht's los: ${c.title} – ${when} Uhr`,
        htmlContent: html,
      }),
    });
    if (r.ok) sent++; else { errors++; await sb.from('email_log').delete().eq('kind','reminder').eq('ref', ref); }
  }
  return res.status(200).json({ ok: true, sent, errors });
}

function brandedReminderEmail({ vorname, cls, when, site, clubName, clubEmoji, clubColor }) {
  /* 16.12.2026: schlicht wie der Newsletter (api/_mail-design.js) – Inhalt wie vorher.
     Knopf führt direkt in den Klassenraum dieser Stunde (seit 31.10.2026). */
  const raumUrl = site + '/klassenraum.html?stunde=' + encodeURIComponent(cls.id) + '&titel=' + encodeURIComponent(cls.title || '');
  const chips = [clubName, cls.level].filter(Boolean).map(etikett).join(' · ');
  const thema = cls.topic || cls.title;
  const mat = cls.material_pre ? absatz(`Noch kurz vorbereiten? ${link('Material ansehen', cls.material_pre)} – 5 Minuten reichen.`) : '';
  return rahmen({
    vorschau: `In etwa einer Stunde geht es los – hier ist dein Link zum Klassenzimmer.`,
    grund: 'Du bekommst diese Mail, weil du diese Stunde gebucht hast.',
    inhalt: kicker('Gleich geht es los') + titel(`Gleich *sprechen* wir, ${vorname}!`)
      + absatz('Deine Stunde beginnt in etwa einer Stunde – sei pünktlich dabei.')
      + karte(`${chips ? `<div>${chips}</div>` : ''}<div style="font-weight:700">${mEsc(thema)}</div><div>${mEsc(when)} Uhr</div>`)
      + knopf('Jetzt zum Klassenzimmer', raumUrl)
      + zuruf('Kamera an, Mikro an – los geht’s!')
      + mat
      + gruss(),
  });
}
