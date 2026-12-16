// Schüler meldet sich für eine Erinnerung zur Live-Masterclass an.
// POST { mc_date:'YYYY-MM-DD', topic } mit Authorization: Bearer <Access-Token>.
// Speichert die Anmeldung + schickt eine Bestätigung mit Kalender-Datei (.ics, inkl. Erinnerung).
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, kicker, absatz, karte, esc } from './_mail-design.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'no_token' });
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return res.status(500).json({ error: 'not_configured' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const { data: { user } = {}, error: uerr } = await sb.auth.getUser(token);
  if (uerr || !user) return res.status(401).json({ error: 'unauthorized' });

  const b = req.body || {};
  const mc_date = String(b.mc_date || '').slice(0, 10);
  const topic = String(b.topic || '').slice(0, 200);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(mc_date)) return res.status(400).json({ error: 'bad_date' });

  const { data: prof } = await sb.from('profiles').select('name,email').eq('id', user.id).maybeSingle();
  const email = (prof?.email || user.email || '').trim().toLowerCase();
  const name = prof?.name || '';

  try {
    await sb.from('masterclass_reminders').upsert(
      { user_id: user.id, email, name, mc_date, topic, notified: false },
      { onConflict: 'email,mc_date' }
    );
  } catch (e) { console.error('mc upsert', e); }

  let mailed = false;
  try {
    if (process.env.BREVO_API_KEY && email) {
      const r = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
          to: [{ email, name: name || undefined }],
          subject: '🔔 Erinnerung gesichert – deine Live-Masterclass',
          htmlContent: mail(name, mc_date, topic),
          attachment: [{ name: 'masterclass.ics', content: Buffer.from(buildICS(mc_date, topic), 'utf8').toString('base64') }],
        }),
      });
      mailed = r.ok;
    }
  } catch (e) { console.error('mc mail', e); }

  return res.status(200).json({ ok: true, mailed });
}

function deDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const wt = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  const mn = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'][m - 1];
  return `${wt}, ${d}. ${mn} ${y}`;
}

function buildICS(mc_date, topic) {
  const dt = mc_date.replace(/-/g, '');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const t = topic ? topic.replace(/([,;\\])/g, '\\$1') : 'Live-Masterclass';
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//deutschoderwas//Masterclass//DE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE', 'TZID:Europe/Berlin',
    'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0200', 'TZNAME:CEST', 'DTSTART:19700329T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
    'BEGIN:STANDARD', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0100', 'TZNAME:CET', 'DTSTART:19701025T030000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT', `UID:mc-${dt}@deutschoderwas-club.de`, `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Europe/Berlin:${dt}T190000`, `DTEND;TZID=Europe/Berlin:${dt}T200000`,
    `SUMMARY:Live-Masterclass: ${t}`,
    'DESCRIPTION:Deine monatliche Live-Masterclass im deutschoderwas club. Login im Schülerbereich.',
    'LOCATION:deutschoderwas club (online)',
    'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', 'DESCRIPTION:Live-Masterclass startet gleich', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
}

/* 16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js) */
function mail(name, mc_date, topic) {
  const vorname = (name || '').split(' ')[0];
  const hallo = vorname ? `Hallo ${esc(vorname)},` : 'Hallo,';
  return rahmen({
    vorschau: `Live-Masterclass am ${deDate(mc_date)} · 19:00 Uhr`,
    inhalt: kicker('Live-Masterclass')
      + titel('Du bist *dabei!* 🎉')
      + absatz(`${hallo} wir erinnern dich rechtzeitig an deine nächste Live-Masterclass:`)
      + karte(`<b>📅 ${deDate(mc_date)} · 19:00 Uhr</b>`
        + (topic ? `<br><b>Thema:</b> ${topic.replace(/[<>&]/g, '')}` : ''))
      + absatz('Wir haben dir eine Kalender-Datei angehängt – so hast du den Termin direkt im Kalender, inklusive Erinnerung. Am Tag davor bekommst du von uns nochmal eine kurze Erinnerung per Mail.')
      + absatz('Bis bald im Club 💛'),
  });
}
