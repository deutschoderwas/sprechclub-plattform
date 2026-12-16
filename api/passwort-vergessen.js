// ============================================================
//  Passwort vergessen — über Brevo statt über Supabase
//
//  Warum es diesen Endpunkt gibt: Die Mails, die Supabase selbst
//  verschickt, kommen nicht zuverlässig an. Genau daran ist am
//  4. September eine Kundin gescheitert, die bezahlt hatte und
//  zwei Tage nicht hineinkam — ihre Bestätigungsmail kam nie.
//
//  Dasselbe gilt für „Passwort vergessen“. Der Weg lief über
//  sb.auth.resetPasswordForEmail, also über denselben Mailweg, und
//  wäre beim nächsten Mal genauso still gescheitert. Nur merkt es
//  dann niemand, weil die Seite trotzdem „Link verschickt“ sagt.
//
//  Deshalb hier: Der Link wird über die Admin-Schnittstelle erzeugt
//  und über Brevo verschickt — denselben Weg, über den auch alle
//  anderen Mails der Plattform gehen und der nachweislich ankommt.
//
//  POST { email } -> { ok: true, gesendet: boolean }
//  Ob es die Adresse gibt, verrät die Antwort bewusst nicht.
// ============================================================
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, absatz, knopf, link, FARBE } from './_mail-design.js';

const SITE = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });

  const email = String((req.body || {}).email || '').trim().toLowerCase();
  if (!email || !email.includes('@')) return res.status(400).json({ error: 'bad_email' });

  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY || !process.env.BREVO_API_KEY)
    return res.status(200).json({ ok: true, gesendet: false, grund: 'nicht_konfiguriert' });

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false } });

  try {
    /* Den Namen holen, damit die Mail nicht „Hallo du“ sagt, wenn wir
       es besser wissen. Fehlt das Profil, ist das kein Grund abzubrechen. */
    let vorname = 'du';
    try {
      const { data: prof } = await sb.from('profiles').select('name').ilike('email', email).maybeSingle();
      if (prof && prof.name) vorname = String(prof.name).split(' ')[0];
    } catch (e) { /* egal */ }

    const { data: link, error: lErr } = await sb.auth.admin.generateLink({
      type: 'recovery', email, options: { redirectTo: SITE + '/passwort.html' },
    });
    const ziel = link && link.properties && link.properties.action_link;
    /* Kein Konto zu dieser Adresse: nach außen sieht das genauso aus
       wie ein Erfolg. Sonst kann man damit Adressen abfragen. */
    if (lErr || !ziel) return res.status(200).json({ ok: true, gesendet: false });

    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'Julia | deutschoderwas', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email }],
        subject: 'Dein neues Passwort für den Club 🔐',
        htmlContent: mailHtml({ vorname, ziel }),
      }),
    });
    if (!r.ok) {
      console.error('passwort-vergessen: Brevo', r.status, (await r.text()).slice(0, 200));
      return res.status(200).json({ ok: true, gesendet: false, grund: 'mail_fehlgeschlagen' });
    }
    return res.status(200).json({ ok: true, gesendet: true });
  } catch (e) {
    console.error('passwort-vergessen', e);
    return res.status(200).json({ ok: true, gesendet: false, grund: 'unerwartet' });
  }
}

/* 16.12.2026: im schlichten Newsletter-Design (api/_mail-design.js).
   Texte unveraendert; der eigene Impressum-Fuss entfaellt, rahmen()
   bringt ihn mit. */
export function mailHtml({ vorname, ziel }) {
  const klein = `font-size:15px;color:${FARBE.grau}`;
  return rahmen({
    vorschau: 'Du hast ein neues Passwort angefordert.',
    titelTag: 'Dein neues Passwort',
    inhalt:
      titel(`Hallo ${vorname}, hier ist dein Link`) +
      absatz('Du hast ein neues Passwort angefordert. Klick auf den Knopf, setz dir ein neues — und danach bist du wieder drin.') +
      knopf('🔐 Neues Passwort setzen', ziel) +
      absatz(`Der Link gilt nur eine begrenzte Zeit. Wenn er abgelaufen ist, fordere auf
     ${link('deutschoderwas-club.de', SITE)} einfach einen neuen an.`, klein) +
      absatz('Du hast das nicht angefordert? Dann ignorier diese Mail einfach — es ändert sich nichts.', klein) +
      absatz('Bis gleich im Club!<br><b>Julia</b>'),
  });
}
