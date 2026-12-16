// Erinnerungs-Mail am Tag VOR der Live-Masterclass an alle Angemeldeten. Wird von /api/daily (Cron) aufgerufen.
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, kicker, absatz, esc } from './_mail-design.js';

export default async function handler(req, res) {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return res.status(200).json({ skipped: 'no_db' });
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  // "Morgen" (Tag vor der Masterclass)
  const t = new Date(); t.setUTCDate(t.getUTCDate() + 1);
  const iso = t.toISOString().slice(0, 10);

  const { data: rows } = await sb.from('masterclass_reminders')
    .select('id,email,name,mc_date,topic').eq('mc_date', iso).eq('notified', false);
  if (!rows || !rows.length) return res.status(200).json({ ok: true, sent: 0 });

  let sent = 0;
  for (const r of rows) {
    try {
      if (process.env.BREVO_API_KEY && r.email) {
        await fetch('https://api.brevo.com/v3/smtp/email', {
          method: 'POST',
          headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
            to: [{ email: r.email, name: r.name || undefined }],
            subject: '⏰ Morgen: deine Live-Masterclass um 19 Uhr',
            htmlContent: mail(r.name, r.topic),
          }),
        });
      }
      await sb.from('masterclass_reminders').update({ notified: true }).eq('id', r.id);
      sent++;
    } catch (e) { console.error('mc send', e); }
  }
  return res.status(200).json({ ok: true, sent });
}

/* 16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js) */
function mail(name, topic) {
  const vorname = (name || '').split(' ')[0];
  const hallo = vorname ? `Hallo ${esc(vorname)},` : 'Hallo,';
  return rahmen({
    vorschau: 'Morgen um 19:00 Uhr startet deine Live-Masterclass.',
    inhalt: kicker('Live-Masterclass · morgen')
      + titel('Morgen ist es so *weit!* ⏰')
      + absatz(`${hallo} morgen um <b>19:00 Uhr</b> startet deine Live-Masterclass${topic ? ` zum Thema <b>${topic.replace(/[<>&]/g, '')}</b>` : ''}. Sei live dabei – wir freuen uns auf dich!`)
      + absatz('Einloggen kannst du dich wie immer im Schülerbereich. Bis morgen 💛'),
  });
}
