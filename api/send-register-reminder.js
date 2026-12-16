// Erinnerung an alle, die bezahlt, aber noch KEIN Konto angelegt haben (erst zahlen, dann registrieren).
// Läuft über /api/daily (Cron). Verschickt max. 1 Erinnerung pro Kauf.
import { createClient } from '@supabase/supabase-js';
import { rahmen, kicker, titel, absatz, knopf, FARBE } from './_mail-design.js';

export default async function handler(req, res) {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return res.status(200).json({ skipped: 'no_db' });
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
  // Die Willkommens-Mail geht seit dem Webhook-Fix sofort beim Kauf raus.
  // Dieser Cron ist nur noch das Sicherheitsnetz — 20 Minuten reichen als Puffer,
  // damit niemand doppelt angeschrieben wird, der gerade selbst registriert.
  const cutoff = new Date(Date.now() - 20 * 60 * 1000).toISOString();

  const { data: rows } = await sb.from('pending_purchases')
    .select('id,email,plan,applied,reg_reminded,created_at')
    .eq('applied', false).eq('reg_reminded', false).lt('created_at', cutoff).limit(200);
  if (!rows || !rows.length) return res.status(200).json({ ok: true, sent: 0 });

  let sent = 0;
  for (const r of rows) {
    if (!r.email) { await sb.from('pending_purchases').update({ reg_reminded: true }).eq('id', r.id); continue; }
    // Existiert schon ein Konto? -> nichts schicken, nur markieren
    const { data: prof } = await sb.from('profiles').select('id').ilike('email', r.email).maybeSingle();
    if (prof) { await sb.from('pending_purchases').update({ reg_reminded: true }).eq('id', r.id); continue; }
    try {
      if (process.env.BREVO_API_KEY) {
        await fetch('https://api.brevo.com/v3/smtp/email', {
          method: 'POST',
          headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
            to: [{ email: r.email }],
            subject: '🔓 Nur noch 1 Schritt: registrier dich für deinen Zugang',
            htmlContent: mail(site, r.email),
          }),
        });
      }
      await sb.from('pending_purchases').update({ reg_reminded: true }).eq('id', r.id);
      sent++;
    } catch (e) { console.error('reg-reminder', e); }
  }
  return res.status(200).json({ ok: true, sent });
}

/* 16.12.2026: im schlichten Newsletter-Design (api/_mail-design.js).
   Texte unveraendert; kein Farbstreifen, kein Schatten, kein Verlauf. */
export function mail(site, email) {
  const url = site + '/index.html?register=1';
  return rahmen({
    vorschau: 'Deine Zahlung ist da – super! 🎉',
    titelTag: 'Nur noch 1 Schritt',
    inhalt:
      kicker('Willkommen im Club') +
      titel('Nur noch 1 Schritt 🔓') +
      absatz('Deine Zahlung ist da – super! 🎉 Damit du deine ganze Lernplattform nutzen kannst, musst du dir nur noch ein Konto anlegen.') +
      absatz(`Wichtig: Registrier dich mit <b>genau dieser E-Mail-Adresse</b> (${String(email).replace(/[<>&]/g,'')}) – dann wird deine Mitgliedschaft automatisch erkannt und freigeschaltet.`) +
      knopf('Jetzt registrieren & loslegen', url) +
      absatz('Schon registriert? Dann ignorier diese Mail einfach. 💛', `font-size:15px;color:${FARBE.grau}`),
  });
}
