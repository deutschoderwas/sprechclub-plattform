// Willkommens-Mail bei Selbst-Registrierung: erklärt, was man im Club bekommt + wie man startet.
// POST { email, name }. Wird von index.html/live.html nach sb.auth.signUp aufgerufen.
// Nur 1x pro E-Mail (Dedupe via email_log kind='welcome', ref=email). ENV: BREVO_API_KEY, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
/* Die WhatsApp-Gruppe gehoert seit dem 31.10.2026 in jede
   Begruessungsmail — Julia: "Das ist ganz wichtig." */
import { createClient } from '@supabase/supabase-js';
import { gruppeBlockHtml } from './_whatsapp-gruppe-mail.js';
import { rahmen, kicker, titel, absatz, karte, knopf, gruss, esc } from './_mail-design.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });
  let { email, name } = req.body || {};
  email = (email || '').trim().toLowerCase();
  name = (name || '').trim();
  if (!email || !email.includes('@')) return res.status(400).json({ error: 'bad_email' });
  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'no_brevo' });

  try {
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
      const { data: prev } = await sb.from('email_log').select('id').eq('kind', 'welcome').eq('ref', email).limit(1);
      if (prev && prev.length) return res.status(200).json({ ok: true, already: true });
      const sent = await sendWelcome(email, name);
      if (sent) { try { await sb.from('email_log').insert({ kind: 'welcome', ref: email }); } catch (e) {} }
      return res.status(200).json({ ok: sent });
    }
  } catch (e) { console.error('welcome dedupe', e); }

  const sent = await sendWelcome(email, name);
  return res.status(200).json({ ok: sent });
}

async function sendWelcome(email, name) {
  try {
    const vorname = (name || '').split(' ')[0] || '';
    const hallo = vorname ? `Hallo ${vorname},` : 'Hallo,';
    /* 16.12.2026: im schlichten Newsletter-Design (api/_mail-design.js).
       Texte unveraendert; keine farbigen Kaesten, kein dunkler Fuss. */
    const html = welcomeHtml(hallo);
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email, name: name || undefined }],
        subject: 'Willkommen bei deutschoderwas 🎉 – das bekommst du bei uns',
        htmlContent: html,
      }),
    });
    if (!r.ok) { console.error('welcome brevo', r.status, await r.text()); return false; }
    return true;
  } catch (e) { console.error('welcome send', e); return false; }
}

export function welcomeHtml(hallo) {
  return rahmen({
    vorschau: 'Schön, dass du da bist! 🎉',
    titelTag: 'Willkommen bei deutschoderwas',
    inhalt:
      kicker('Willkommen im Club') +
      titel('Schön, dass du da bist! 🎉') +
      absatz(`${esc(hallo)} willkommen bei deutschoderwas. Hier lernst du Deutsch so, dass du endlich <b>frei &amp; ohne Angst sprichst</b>. Das bekommst du bei uns:`) +
      absatz(
        '🗣️ <b>LIVE-Unterricht mit echter Lehrkraft</b> in kleinen Gruppen (A2–C1)<br>' +
        '📚 <b>Lernplattform</b> – üben rund um die Uhr<br>' +
        '🤖 <b>Amanda</b> – deine KI-Tutorin, 24/7 zum Sprechen<br>' +
        '👥 <b>Community</b> – Austausch &amp; Motivation') +
      karte('<b>⚡ So startest du</b><br>Sichere dir deine <b>Gratis-Probestunde</b> oder wähle dein Stundenpaket – danach kannst du sofort deine erste LIVE-Stunde buchen.') +
      knopf('🚀 Jetzt Probestunde sichern', 'https://www.deutschoderwas-club.de/#preise') +
      gruppeBlockHtml() +
      karte('<b>&#128241; Leg dir den Club auf den Startbildschirm</b><br>' +
        'Dann hast du ihn wie eine App: eigenes Symbol, kein Browserrahmen, ein Tippen und du bist drin.<br><br>' +
        '<b>iPhone:</b> Seite in Safari &ouml;ffnen, unten auf das Teilen-Symbol tippen, dann <b>&bdquo;Zum Home-Bildschirm&ldquo;</b>.<br>' +
        '<b>Android:</b> Seite in Chrome &ouml;ffnen, oben rechts auf die drei Punkte, dann <b>&bdquo;App installieren&ldquo;</b> oder &bdquo;Zum Startbildschirm hinzuf&uuml;gen&ldquo;.') +
      absatz('Bis bald im Club &amp; viel Spaß beim Deutschlernen,') +
      gruss(),
  });
}
