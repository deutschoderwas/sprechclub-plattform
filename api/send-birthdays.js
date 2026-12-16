// Automatische Geburtstags-Mail (Brevo).
// Wird täglich per Supabase pg_cron getriggert.
// Schickt allen Schülern mit heutigem Geburtstag (außer Status 'beendet' / Opt-out)
// eine gebrandete Glückwunsch-Mail. email_log (kind:'birthday', ref:'<id>:<jahr>')
// stellt sicher: max. 1 Mail pro Schüler und Jahr.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, absatz, gruss } from './_mail-design.js';

export default async function handler(req, res) {
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'BREVO_API_KEY fehlt' });
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';

  // Heutiges Datum in Europe/Berlin
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(new Date()).reduce((a, p) => (a[p.type] = p.value, a), {});
  const year = parts.year, mmdd = `${parts.month}-${parts.day}`;

  const { data: all } = await sb.from('profiles')
    .select('id,name,email,birthday,status,email_optout,is_admin,is_teacher')
    .not('birthday', 'is', null);
  const targets = (all || []).filter(p =>
    p.email && !p.email_optout && p.status !== 'beendet' &&
    typeof p.birthday === 'string' && p.birthday.slice(5) === mmdd
  );
  if (!targets.length) return res.status(200).json({ ok: true, sent: 0 });

  // schon dieses Jahr gratuliert?
  const refs = targets.map(t => `${t.id}:${year}`);
  const { data: done } = await sb.from('email_log').select('ref').eq('kind', 'birthday').in('ref', refs);
  const blocked = new Set((done || []).map(r => r.ref));

  let sent = 0, errors = 0;
  for (const p of targets) {
    const ref = `${p.id}:${year}`;
    if (blocked.has(ref)) continue;
    const { error: logErr } = await sb.from('email_log').insert({ kind: 'birthday', ref, user_id: p.id });
    if (logErr) continue;

    const vorname = (p.name || '').split(' ')[0] || 'du';
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email: p.email, name: p.name || undefined }],
        subject: `Alles Gute zum Geburtstag, ${vorname}! 🎂`,
        htmlContent: birthdayEmail({ vorname, site }),
      }),
    });
    if (r.ok) sent++; else { errors++; await sb.from('email_log').delete().eq('kind', 'birthday').eq('ref', ref); }
  }
  return res.status(200).json({ ok: true, sent, errors });
}

/* 16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js) */
function birthdayEmail({ vorname, site }) {
  return rahmen({
    vorschau: 'Herzlichen Glückwunsch zum Geburtstag! 🎂💛',
    inhalt: titel(`🎂 Alles Gute, ${vorname}!`)
      + absatz('Heute ist dein Tag – und das ganze deutschoderwas-Team gratuliert dir von Herzen zum Geburtstag! 🥳')
      + absatz('Wir wünschen dir ein wunderbares neues Lebensjahr voller Freude, Gesundheit und natürlich vieler schöner Momente beim Deutschlernen. 💛')
      + absatz('Feier schön – wir sehen uns im Club!')
      + gruss(),
  });
}
