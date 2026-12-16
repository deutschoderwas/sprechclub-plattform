// Stripe Webhook — schreibt nach erfolgreicher Zahlung Stunden/Pass gut.
// In Stripe als Endpoint anlegen: https://www.deutschoderwas-club.de/api/stripe-webhook
// Events: checkout.session.completed, invoice.paid, customer.subscription.deleted
// Benötigt ENV: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
import Stripe from 'stripe';
import { GRUPPEN_LINK } from './_whatsapp-gruppe-mail.js';
/* Die WhatsApp-Gruppe gehoert seit dem 31.10.2026 in jede
   Begruessungsmail — Julia: "Das ist ganz wichtig." */
import { gruppeBlockHtml } from './_whatsapp-gruppe-mail.js';
import { createClient } from '@supabase/supabase-js';
import { jahresstartFakten, jahresstartKastenHtml, htmlEnt } from './_jahresstart-start.js';

// Roh-Body für die Signaturprüfung (kein JSON-Parsing durch Vercel)
import { testzeitMail } from './_testzeit-mail.js';
export const config = { api: { bodyParser: false } };

function rawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

// --- Amanda Plus: Zugangs-Mail mit Freischalt-Link (kein Club-Konto nötig) ---
const AMANDA_UNLOCK = 'https://deutschoderwas.de/amanda-plus.html?code=AMANDA-SPRECHEN-658BA4';
const AMANDA_PORTAL = 'https://billing.stripe.com/p/login/cNi8wP2DQcez5av6Yd5Rm00';

async function sendAmandaAccess(s) {
  try {
    const email = s.customer_details?.email || s.customer_email;
    if (!email) { console.error('amanda: keine E-Mail in Session', s.id); return; }
    if (!process.env.BREVO_API_KEY) { console.error('amanda: BREVO_API_KEY fehlt'); return; }
    const name = ((s.customer_details?.name || '').trim().split(' ')[0]) || '';
    const hallo = name ? `Hallo ${name},` : 'Hallo,';
    const html = `<!DOCTYPE html><html lang="de"><body style="margin:0;padding:0;background:#FFF8E0;font-family:'Inter','Segoe UI',system-ui,sans-serif;color:#1A1A1A">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8E0;padding:24px 12px">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFCF5;border:1px solid #F0E5D8;border-radius:20px;overflow:hidden">
        <tr><td style="padding:24px 32px 8px">
          <span style="font-family:'Space Grotesk','Segoe UI',sans-serif;font-weight:700;font-size:22px;color:#1A1A1A">deutsch<span style="color:#35AFD0">oderwas</span></span>
          <span style="display:block;font-size:12px;color:#6B7280;margin-top:2px">Deutsch lernen mit Spaß &amp; Leichtigkeit</span>
        </td></tr>
        <tr><td style="padding:0 32px"><div style="height:3px;background:linear-gradient(135deg,#7ED8EA,#35AFD0);border-radius:999px"></div></td></tr>
        <tr><td style="padding:22px 32px 4px">
          <span style="font-weight:700;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#DD0000">Dein Zugang ist da</span>
          <h1 style="font-family:'Space Grotesk','Segoe UI',sans-serif;font-weight:700;font-size:26px;line-height:1.2;margin:8px 0 14px;color:#1A1A1A">Zeit, mit <span style="color:#DD0000">Amanda</span> zu sprechen 🎉</h1>
          <p style="font-size:16px;line-height:1.6;margin:0 0 14px">${hallo}</p>
          <p style="font-size:16px;line-height:1.6;margin:0 0 16px">vielen Dank für dein Abo! 💛 Ab jetzt kannst du <strong>rund um die Uhr &amp; ohne Zeitlimit</strong> mit Amanda, deiner KI-Deutschtutorin, sprechen — so lange und so oft du willst.</p>
        </td></tr>
        <tr><td align="center" style="padding:6px 32px 10px">
          <a href="${AMANDA_UNLOCK}" style="display:inline-block;background:linear-gradient(135deg,#7ED8EA,#35AFD0);color:#10627A;font-weight:700;font-size:16px;text-decoration:none;padding:15px 34px;border-radius:999px">🔓 Amanda jetzt öffnen</a>
        </td></tr>
        <tr><td style="padding:8px 32px 4px">
          <p style="font-size:13px;line-height:1.6;color:#6B7280;margin:0 0 6px">Tipp: <strong>Speichere dir diese E-Mail.</strong> Über den Button kommst du <strong>jederzeit wieder</strong> zu Amanda. Monatlich kündbar — <a href="${AMANDA_PORTAL}" style="color:#35AFD0">Abo verwalten/kündigen</a>.</p>
          <p style="font-size:12px;line-height:1.5;color:#6B7280;margin:0;word-break:break-all">Falls der Button nicht geht: <a href="${AMANDA_UNLOCK}" style="color:#35AFD0">${AMANDA_UNLOCK}</a></p>
        </td></tr>
        <tr><td style="padding:16px 32px 22px">
          <p style="font-size:16px;line-height:1.6;margin:0">Viel Spaß beim Sprechen,<br><strong>Julia</strong> 💛</p>
        </td></tr>
        <tr><td style="background:#1A1A1A;padding:18px 32px;text-align:center">
          <p style="font-size:12px;line-height:1.6;color:#b9b9b9;margin:0">deutschoderwas · <a href="https://deutschoderwas.de/#impressum" style="color:#FFCE00;text-decoration:none">Impressum</a></p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [ await anLernende(email, name) ],
        subject: '🎉 Dein Zugang zu Amanda Plus',
        htmlContent: html,
      }),
    });
    if (!r.ok) console.error('amanda brevo fail', r.status, await r.text());
    else console.log('amanda access mail sent ->', email);
  } catch (e) { console.error('amanda mail err', e); }
}

// --- Abschieds-/Feedback-Mail bei Abo-Kündigung (deutschoderwas-Design) ---
/* ------------------------------------------------------------------
   Zahlt jemand anderes, gehoeren die Schueler-Mails der lernenden
   Person, nicht der zahlenden.

   Julia, 31.10.2026, ueber Tetiana Bublyk, deren Mann das Abo zahlt:
   "Es muss alles an Tetiana gehen, so dass die beiden verbunden sind."

   Stripe kennt nur die zahlende Adresse. Steht sie bei genau einem
   Profil als bezahlt_email, ist klar, wem die Mail gehoert. Zahlt
   jemand fuer zwei Leute, ist es nicht klar — dann bleibt es beim
   bisherigen Weg, lieber an die falsche als an die ungewisse Adresse.

   Die Rechnung ist bewusst ausgenommen (sendRechnung): die gehoert
   dem, von dessen Karte abgebucht wird.
------------------------------------------------------------------ */
async function anLernende(email, name) {
  const sonst = { email, name: name || undefined };
  try {
    if (!email || !process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return sonst;
    const sbL = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
    const { data } = await sbL.from('profiles')
      .select('name,email').ilike('bezahlt_email', String(email).trim()).limit(2);
    if (data && data.length === 1 && data[0].email) {
      return { email: data[0].email, name: data[0].name || undefined };
    }
  } catch (e) { console.error('anLernende', e); }
  return sonst;
}

async function sendGoodbyeMail(email, name) {
  try {
    if (!email || !process.env.BREVO_API_KEY) return;
    const esc = (s) => String(s == null ? '' : s).replace(/[<>&]/g, (c) => ({ '<':'&lt;','>':'&gt;','&':'&amp;' }[c]));
    const ff = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
    const vorname = (name || '').trim().split(' ')[0] || 'du';
    const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:0;background:#FFF8E0">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">Schade, dass du gehst – wir sehen uns hoffentlich bald wieder im Sprechclub. 💛</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8E0;padding:28px 14px"><tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fff;border-radius:24px;overflow:hidden;box-shadow:0 12px 36px rgba(26,26,26,.10)">
      <tr><td style="height:6px;line-height:6px;font-size:0;background:#1A1A1A">&nbsp;</td></tr>
      <tr><td style="height:6px;line-height:6px;font-size:0;background:#DD0000">&nbsp;</td></tr>
      <tr><td style="height:6px;line-height:6px;font-size:0;background:#FFCE00">&nbsp;</td></tr>
      <tr><td align="center" style="padding:26px 28px 4px">
        <div style="font-family:${ff};font-weight:800;font-size:15px;letter-spacing:.04em;color:#1A1A1A">deutschoderwas <span style="color:#DD0000">club</span></div>
        <div style="font-size:46px;line-height:1;margin:14px 0 4px">💛</div>
        <h1 style="margin:6px 0 0;font-family:${ff};font-size:25px;font-weight:800;color:#1A1A1A">Schade, dass du gehst</h1>
      </td></tr>
      <tr><td style="padding:10px 30px 0;font-family:${ff};font-size:15px;line-height:1.6;color:#1A1A1A">
        <p style="margin:0 0 10px">Hallo ${esc(vorname)},</p>
        <p style="margin:0 0 10px">oh schade, dass du gehst! Dein Abo ist beendet. Wir hoffen sehr, dass wir uns <b>bald wieder im Sprechclub</b> sehen. 💛</p>
        <p style="margin:0 0 10px">Du bist jederzeit herzlich willkommen zurück — die Tür steht dir immer offen.</p>
      </td></tr>
      <tr><td style="padding:8px 30px 4px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8E0;border:1px solid #F0E5D8;border-left:5px solid #7ED8EA;border-radius:16px">
          <tr><td style="padding:16px 20px;font-family:${ff};font-size:15px;line-height:1.6;color:#1A1A1A">
            <b>Magst du uns kurz Feedback geben?</b><br>
            Was hat dir gefallen, was können wir besser machen? <b>Antworte einfach auf diese E-Mail</b> — dein Feedback hilft uns riesig. 🙏
          </td></tr>
        </table>
      </td></tr>
      <tr><td style="padding:18px 30px 6px;font-family:${ff};font-size:15px;line-height:1.6;color:#1A1A1A">
        Bis hoffentlich bald,<br><b>Julia</b> &amp; das deutschoderwas-Team
      </td></tr>
      <tr><td style="padding:18px 30px 26px">
        <div style="border-top:1px solid #F0E5D8;padding-top:14px;font-family:${ff};font-size:12px;color:#9CA3AF;text-align:center">
          <a href="https://www.deutschoderwas-club.de" style="color:#9CA3AF;text-decoration:none">deutschoderwas-club.de</a> · Deutsch lernen, das Spaß macht 🇩🇪
        </div>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [ await anLernende(email, name) ],
        subject: 'Schade, dass du gehst 💛',
        htmlContent: html,
      }),
    });
    if (!r.ok) console.error('goodbye brevo fail', r.status, await r.text());
  } catch (e) { console.error('goodbye mail err', e); }
}


async function sendTestzeitStart(email, name, trialEndSek, preis, monate) {
  if (!email) return;
  await testzeitMail('start', await anLernende(email, name), { trialEndSek, preis, monate });
}

// --- Trial-Willkommens-Mail: Wahl zwischen 7 Tagen testen ODER sofort voll starten ---
const PLAN_INFO = { testpass: { h: 4, p: 79 }, gelegenheitspass: { h: 8, p: 139 }, allinclusive: { h: 12, p: 189 } };
const START_NOW_URL = 'https://www.deutschoderwas-club.de/konto.html?start=now';

async function sendTrialWelcome(s) {
  try {
    const email = s.customer_details?.email || s.customer_email;
    if (!email) { console.error('trial: keine E-Mail', s.id); return; }
    if (!process.env.BREVO_API_KEY) { console.error('trial: BREVO_API_KEY fehlt'); return; }
    const name = ((s.customer_details?.name || '').trim().split(' ')[0]) || '';
    const hallo = name ? `Hallo ${name},` : 'Hallo,';
    const plan = s.metadata?.plan || '';
    const info = PLAN_INFO[plan] || { h: parseInt(s.metadata?.stunden || '0', 10), p: 0 };
    const preisTxt = info.p ? `${info.p} €/Monat` : 'dein Monatsbeitrag';
    const html = `<!DOCTYPE html><html lang="de"><body style="margin:0;padding:0;background:#FFF8E0;font-family:'Inter','Segoe UI',system-ui,sans-serif;color:#1A1A1A">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8E0;padding:24px 12px"><tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFCF5;border:1px solid #F0E5D8;border-radius:20px;overflow:hidden">
      <tr><td style="padding:24px 32px 8px">
        <span style="font-family:'Space Grotesk','Segoe UI',sans-serif;font-weight:700;font-size:22px;color:#1A1A1A">deutsch<span style="color:#35AFD0">oderwas</span></span>
        <span style="display:block;font-size:12px;color:#6B7280;margin-top:2px">Deutsch lernen mit Spaß &amp; Leichtigkeit</span>
      </td></tr>
      <tr><td style="padding:0 32px"><div style="height:3px;background:linear-gradient(135deg,#7ED8EA,#35AFD0);border-radius:999px"></div></td></tr>
      <tr><td style="padding:22px 32px 4px">
        <span style="font-weight:700;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#DD0000">Deine Probestunde ist da</span>
        <h1 style="font-family:'Space Grotesk','Segoe UI',sans-serif;font-weight:700;font-size:26px;line-height:1.2;margin:8px 0 14px;color:#1A1A1A">Willkommen im Club 🎉</h1>
        <p style="font-size:16px;line-height:1.6;margin:0 0 12px">${hallo}</p>
        <p style="font-size:16px;line-height:1.6;margin:0 0 14px">schön, dass du dabei bist! Du hast jetzt <b>7 Tage Zeit, in Ruhe zu testen</b> – mit deiner <b>1 Gratis-Probestunde</b>. Du musst nichts weiter tun: Nach 7 Tagen startet dein Abo automatisch (${preisTxt}). Innerhalb der 7 Tage jederzeit kündbar.</p>
      </td></tr>
      <tr><td style="padding:4px 32px 4px">
        <div style="background:#F2FBFA;border:1px solid #CFEFEA;border-radius:14px;padding:16px 18px">
          <div style="font-weight:700;font-size:15px;color:#0F766E">⚡ Du willst sofort mehr als die Probestunde?</div>
          <p style="font-size:14px;line-height:1.6;margin:8px 0 14px;color:#1A1A1A">Kein Problem – starte dein Abo <b>sofort voll</b>. Die Zahlung wird dann gleich fällig und du bekommst deine <b>${info.h} Stunden + die Gratis-Probestunde sofort</b> gutgeschrieben. So kannst du direkt mehrere Stunden in dieser Woche nutzen.</p>
          <p style="text-align:center;margin:0">
            <a href="${START_NOW_URL}" style="display:inline-block;background:linear-gradient(135deg,#7ED8EA,#35AFD0);color:#10627A;font-weight:700;font-size:16px;text-decoration:none;padding:14px 30px;border-radius:999px">🚀 Jetzt voll starten</a>
          </p>
        </div>
      </td></tr>
      <tr><td style="padding:16px 32px 22px">
        <p style="font-size:15px;line-height:1.6;margin:0">Bis bald im Club &amp; viel Spaß beim Sprechen,<br><strong>Julia</strong> 💛</p>
      </td></tr>
      <tr><td style="background:#1A1A1A;padding:18px 32px;text-align:center">
        <p style="font-size:12px;line-height:1.6;color:#b9b9b9;margin:0">deutschoderwas · <a href="https://deutschoderwas.de/#impressum" style="color:#FFCE00;text-decoration:none">Impressum</a></p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [ await anLernende(email, name) ],
        subject: 'Deine Gratis-Probestunde ist da 🎉',
        htmlContent: html,
      }),
    });
    if (!r.ok) console.error('trial brevo fail', r.status, await r.text());
  } catch (e) { console.error('trial mail err', e); }
}


// Zahlungsbestätigung bei echter Abbuchung (invoice.paid): erkennt den ECHTEN Tarif aus den Abo-Metadaten.
/* Der Club ist eine Webseite, aber auf dem Handy fuehlt er sich wie eine
   App an, sobald man ihn auf den Startbildschirm legt: eigenes Symbol,
   kein Browserrahmen, ein Tippen statt Adresse eintippen. Wer das
   einmal gemacht hat, kommt deutlich oefter zurueck - deshalb steht der
   Hinweis in jeder Willkommensmail, fuer iPhone und Android getrennt. */
const APP_BLOCK = `
      <tr><td style="padding:16px 32px 4px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F2FBFD;border:1px solid #C7E9F1;border-radius:16px">
          <tr><td style="padding:16px 18px">
            <p style="margin:0 0 8px;font-weight:700;font-size:15.5px;color:#1A1A1A">&#128241; Leg dir den Club auf den Startbildschirm</p>
            <p style="margin:0 0 10px;font-size:14.5px;line-height:1.6;color:#3f4650">Dann hast du ihn wie eine App: eigenes Symbol, kein Browserrahmen, ein Tippen und du bist drin.</p>
            <p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#3f4650"><b>iPhone:</b> Seite in Safari &ouml;ffnen, unten auf das Teilen-Symbol tippen, dann <b>&bdquo;Zum Home-Bildschirm&ldquo;</b>.</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#3f4650"><b>Android:</b> Seite in Chrome &ouml;ffnen, oben rechts auf die drei Punkte, dann <b>&bdquo;App installieren&ldquo;</b> oder &bdquo;Zum Startbildschirm hinzuf&uuml;gen&ldquo;.</p>
          </td></tr>
        </table>
      </td></tr>`;

async function sendPaymentMail(sub, inv) {
  try {
    const userId = sub.metadata?.userId;
    const stunden = parseInt(sub.metadata?.stunden || '0', 10);
    const tier = String(sub.metadata?.tier || '');
    /* Premium und Premium Plus sind Mitgliedschaften mit unbegrenztem
       Buchen ab dem Starttag — keine Stundenpakete. Bis zum 13.10.2026
       stand in dieser Mail trotzdem "8 LIVE-Stunden", weil der Plan
       intern stunden:8 trug. 27 Leute haben diese falsche Mail
       bekommen. */
    const abo = /premium/.test(tier);
    const community = tier === 'community';
    /* Jahresstart (Dez. 2026): eigenes Startdatum am Abo (metadata.start_ab). */
    const startAbMeta = String(sub.metadata?.start_ab || '');
    const abDatum = startAbMeta === '2027-01-02' ? '2. Januar 2027'
      : (tier === 'premiumplus' ? '1. Februar 2027' : '1. November 2026');
    /* Laeuft der Unterricht schon? Fuer Premium seit dem 1. November,
       fuer Premium Plus ab dem 1. Februar 2027.

       Julia, 23.11.2026: "was bekommen die Leute fuer eine Nachricht,
       wenn sie das Abo bezahlen?" - bis heute stand in dieser Mail
       "Dein Unterricht startet am 1. November 2026" und "Ab dann
       buchst du...". Wer in der Black Week kauft, liest also ein
       Datum, das drei Wochen zurueckliegt, und denkt, er muesse
       warten - dabei kann er sofort buchen. */
    const startTs = startAbMeta
      ? Date.parse(startAbMeta + 'T00:00:00+01:00')
      : (tier === 'premiumplus'
        ? Date.parse('2027-02-01T00:00:00+01:00')
        : Date.parse('2026-11-01T00:00:00+01:00'));
    const laeuftSchon = Date.now() >= startTs;
    /* Julia, 18.10.2026: "die Leute haben keine bestaetigung, dass sie
       erst am 01.12 zahlen muessen. Ich will nicht, dass ihnen im
       November Geld abgebucht wird."

       Abgebucht wird im November auch nichts — laufzeitAbStart() hat
       die Laufzeit auf den 1. November geschoben, die erste Abbuchung
       liegt damit beim Monatsabo auf dem 1. Dezember 2026 und beim
       Jahresabo auf dem 1. November 2027. Schwarz auf weiss stand das
       aber nirgends. Jetzt steht es in der Kaufbestaetigung, mit dem
       echten Datum aus der Subscription statt einer Behauptung. */
    const naechsteAbbuchung = (() => {
      const sek = (sub && (sub.trial_end || sub.current_period_end
        || (sub.items && sub.items.data && sub.items.data[0] && sub.items.data[0].current_period_end))) || null;
      if (!sek) return '';
      try {
        return new Date(sek * 1000).toLocaleDateString('de-DE',
          { timeZone: 'Europe/Berlin', day: 'numeric', month: 'long', year: 'numeric' });
      } catch (e) { return ''; }
    })();
    /* 16.10.2026: Hier stand "if (!userId || (!stunden && !abo)) return".
       Community hat stunden:0 und faellt nicht unter /premium/ - jedes
       Community-Mitglied stand nach dem Kauf also ohne ein Wort da.
       Nachgesehen: 20 Konten mit tier 'community', kein einziges mit
       einer Bestaetigung. /api/welcome, das die Luecke haette fuellen
       koennen, wird seit Juli von keiner Seite mehr aufgerufen. */
    if (!userId || (!stunden && !abo && !community)) return; // z. B. Amanda -> keine Mail
    const email = inv.customer_email; if (!email) return;
    if (!process.env.BREVO_API_KEY) return;
    const name = ((inv.customer_name || '').trim().split(' ')[0]) || '';
    const hallo = name ? `Hallo ${name},` : 'Hallo,';
    const plan = sub.metadata?.plan || '';
    const PL = { testpass: 'Ab und zu Pass', gelegenheitspass: 'Gelegenheitspass', allinclusive: 'Profi-Pass' };
    const label = PL[plan] || 'Mitgliedschaft';
    const PORTAL = 'https://billing.stripe.com/p/login/cNi8wP2DQcez5av6Yd5Rm00';
    const BOOK = 'https://www.deutschoderwas-club.de/schuelerbereich#kalender';
    /* Gleicher Aufbau wie Willkommens- und Erinnerungsmail (Julia,
       16.10.2026: "ja einheitlich"): kurze Begruessung, Kaesten, ein
       Knopf, ein Satz zum Schluss. Drei Faelle, weil drei verschiedene
       Dinge gekauft werden koennen. */
    const kopf = abo ? 'Du bist dabei!' : (community ? 'Willkommen in der Community!' : `Deine ${stunden} Stunden sind da!`);
    const kasten1 = (abo && startAbMeta && !laeuftSchon) ? jahresstartKastenHtml(plan) : abo
      ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#A7F3D0;border-radius:14px;margin-bottom:12px">
          <tr><td style="padding:16px 18px">
            <div style="font-family:'Space Grotesk','Segoe UI',sans-serif;font-weight:700;font-size:17px;color:#06403A;margin-bottom:4px">${laeuftSchon ? '&#128483;&#65039; Du kannst sofort buchen' : '&#128197; Dein Unterricht startet am ' + abDatum}</div>
            <div style="font-size:15px;line-height:1.55;color:#06403A">${laeuftSchon
              ? 'Der Sprechclub l&auml;uft t&auml;glich von Montag bis Sonntag &ndash; <b>jeden Tag eine Stunde</b>. Such dir im Stundenplan eine aus; die erste kann heute sein. Die ganze Lernplattform ist inklusive.'
              : 'Ab dann buchst du so viele Stunden, wie du willst &ndash; ohne Guthaben, ohne Limit. Deine Pl&auml;tze kannst du dir <b>schon jetzt</b> im Stundenplan reservieren.'}</div>
            ${naechsteAbbuchung ? `<div style="font-size:15px;line-height:1.55;color:#06403A;margin-top:10px;padding-top:10px;border-top:1px solid rgba(6,64,58,.18)">Bezahlt hast du schon &ndash; das n&auml;chste Mal erst am <b>${naechsteAbbuchung}</b>.${(laeuftSchon || startAbMeta) ? '' : ' <b>Im November wird nichts abgebucht.</b>'}</div>` : ''}
          </td></tr></table>`
      : (community
      ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#A7F3D0;border-radius:14px;margin-bottom:12px">
          <tr><td style="padding:16px 18px">
            <div style="font-family:'Space Grotesk','Segoe UI',sans-serif;font-weight:700;font-size:17px;color:#06403A;margin-bottom:4px">&#9989; Die Lernplattform ist ab sofort offen</div>
            <div style="font-size:15px;line-height:1.55;color:#06403A">Kurse von A1 bis C1, &Uuml;bungen, regelm&auml;&szlig;iger Podcast und Amanda, mit der du sprechen kannst, wann du willst.</div>
          </td></tr></table>`
      : `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#A7F3D0;border-radius:14px;margin-bottom:12px">
          <tr><td style="padding:16px 18px">
            <div style="font-family:'Space Grotesk','Segoe UI',sans-serif;font-weight:700;font-size:17px;color:#06403A;margin-bottom:4px">&#127919; ${stunden} LIVE-Stunden sind auf deinem Konto</div>
            <div style="font-size:15px;line-height:1.55;color:#06403A">Such dir im Stundenplan aus, worauf du Lust hast, und buch deine erste Stunde.</div>
          </td></tr></table>`);
    const kasten2 = community
      ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border:1px solid #F0E5D8;border-radius:14px;margin-bottom:18px">
          <tr><td style="padding:14px 18px">
            <div style="font-weight:700;font-size:15.5px;margin-bottom:3px">&#128172; Live-Stunden sind in der Community nicht dabei</div>
            <div style="font-size:14.5px;line-height:1.55;color:#6B7280">Wenn du im Sprechclub mitreden willst, wechselst du jederzeit auf Premium.</div>
          </td></tr></table>`
      : `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFFFFF;border:1px solid #F0E5D8;border-radius:14px;margin-bottom:18px">
          <tr><td style="padding:14px 18px">
            <div style="font-weight:700;font-size:15.5px;margin-bottom:3px">&#9989; Die Lernplattform ist sofort offen</div>
            <div style="font-size:14.5px;line-height:1.55;color:#6B7280">Kurse von A1 bis C1, &Uuml;bungen, regelm&auml;&szlig;iger Podcast und Amanda, mit der du sprechen kannst, wann du willst.</div>
          </td></tr></table>`;
    const knopf = community ? 'Zur Lernplattform'
      : (abo ? (laeuftSchon ? 'Jetzt erste Stunde buchen' : 'Stundenplan ansehen') : 'Jetzt Stunde buchen');
    const ziel = community ? 'https://www.deutschoderwas-club.de/schuelerbereich' : BOOK;
    const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${kopf}</title></head>
<body style="margin:0;padding:0;background:#FFF8E0;font-family:'Inter','Segoe UI',system-ui,sans-serif;color:#1A1A1A">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF8E0;padding:26px 12px"><tr><td align="center">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#FFFCF5;border:1px solid #F0E5D8;border-radius:20px;overflow:hidden">

  <tr><td style="padding:24px 30px 0">
    <span style="font-family:'Space Grotesk','Segoe UI',sans-serif;font-weight:700;font-size:20px">deutsch<span style="color:#14B8A6">oderwas</span></span>
  </td></tr>

  <tr><td style="padding:16px 30px 0">
    <span style="font-weight:600;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#DD0000">Zahlung angekommen</span>
    <h1 style="font-family:'Space Grotesk','Segoe UI',sans-serif;font-weight:700;font-size:26px;line-height:1.25;margin:8px 0 12px">${kopf}</h1>
    <p style="font-size:16px;line-height:1.65;margin:0 0 18px">${hallo} sch&ouml;n, dass du dabei bist. Das Wichtigste auf einen Blick:</p>
  </td></tr>

  <tr><td style="padding:0 30px">
    ${kasten1}
    ${kasten2}
  </td></tr>

  <tr><td align="center" style="padding:0 30px 18px">
    <a href="${ziel}" style="display:inline-block;background:#2DD4BF;color:#06403A;font-weight:700;font-size:16.5px;text-decoration:none;padding:15px 34px;border-radius:999px">${knopf}</a>
  </td></tr>

  <tr><td style="padding:0 30px 10px">
    <p style="font-size:13.5px;line-height:1.6;color:#6B7280;margin:0">
      <b>Dein Tarif:</b> ${label} &middot; ${abo ? (laeuftSchon ? 'jeden Tag eine Stunde, ab sofort' : 'jeden Tag eine Stunde ab ' + abDatum) : (community ? 'Lernplattform, ohne Live-Stunden' : stunden + ' LIVE-Stunden / Monat')}<br>
      Dein Abo verl&auml;ngert sich automatisch &ndash; jederzeit k&uuml;ndbar. <a href="${PORTAL}" style="color:#0F766E">Abo verwalten</a>
    </p>
  </td></tr>

  <tr><td style="padding:0 30px 16px">${(abo || community) ? gruppeBlockHtml() : ''}</td></tr>

  ${APP_BLOCK}

  <tr><td style="padding:10px 30px 24px">
    <p style="font-size:15.5px;line-height:1.65;margin:0">
      Fragen? Antworte einfach auf diese Mail. Wir lesen alle Nachrichten und beantworten sie.<br>
      <b>Julia &amp; Team</b> &#128156;
    </p>
  </td></tr>

  <tr><td style="background:#1A1A1A;padding:18px 30px">
    <p style="font-size:11.5px;line-height:1.6;color:#b9b9b9;margin:0">
      deutschoderwas &middot; Julia Karackov &middot; Wiesenstra&szlig;e 38, 58119 Hagen, Deutschland &middot; deutschoderwas@gmail.com &middot; USt-ID: DE676677898
    </p>
  </td></tr>

</table></td></tr></table></body></html>`;
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [ await anLernende(email, name) ],
        subject: abo ? 'Du bist dabei 🎉 – deine Mitgliedschaft ist da'
          : (community ? 'Willkommen in der Community 🎉' : 'Zahlung erfolgreich 🎉 – deine Stunden sind da!'),
        htmlContent: html,
      }),
    });
    if (!r.ok) console.error('payment brevo', r.status, await r.text());
  } catch (e) { console.error('payment mail', e); }
}

// ---------------------------------------------------------------------------
// Rechnung / Zahlungsbeleg. Geht bei JEDER bezahlten Rechnung raus, also auch
// bei jeder Verlaengerung — wer zahlt, bekommt einen Beleg. Die Rechnung
// selbst liegt bei Stripe; wir verschicken die Zusammenfassung und die zwei
// Links darauf (ansehen und PDF).
// ---------------------------------------------------------------------------
async function sendRechnung(inv, email, sub) {
  try {
    if (!inv || !email || !process.env.BREVO_API_KEY) return false;
    const cent = inv.amount_paid || 0;
    const waehrung = (inv.currency || 'eur').toUpperCase();
    const betrag = (cent / 100).toLocaleString('de-DE', { style: 'currency', currency: waehrung });
    const sek = (inv.status_transitions && inv.status_transitions.paid_at) || inv.created;
    const datum = new Date(sek * 1000).toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric' });
    const nr = inv.number || inv.id;
    const web = inv.hosted_invoice_url || '';
    const pdf = inv.invoice_pdf || '';
    const posten = ((inv.lines && inv.lines.data) || [])
      .map(l => (l.description || '').trim()).filter(Boolean)[0] || 'Mitgliedschaft';
    const name = ((inv.customer_name || '').trim().split(' ')[0]) || '';
    const hallo = name ? `Hallo ${name},` : 'Hallo,';
    const zeile = (k, v) => `<tr><td style="padding:7px 0;font-size:14px;color:#6B7280">${k}</td>`
      + `<td style="padding:7px 0;font-size:14px;text-align:right;font-weight:600">${v}</td></tr>`;
    const knopf = (href, txt, haupt) => href
      ? `<a href="${href}" style="display:inline-block;margin:4px 6px 0 0;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:700;font-size:15px;`
        + (haupt ? 'background:linear-gradient(135deg,#7ED8EA,#35AFD0);color:#10627A' : 'background:#fff;color:#1A1A1A;border:1.5px solid #E0D8C6')
        + `">${txt}</a>` : '';
    /* Jahresstart: bei der ersten Rechnung Start und naechste Abbuchung dazu. */
    const jsF = (sub && sub.metadata && sub.metadata.start_ab && inv.billing_reason === 'subscription_create')
      ? jahresstartFakten(sub.metadata.plan) : null;
    const jsBeleg = jsF ? zeile('Dein Sprechclub startet am', jsF.start)
      + zeile(htmlEnt('Nächste Abbuchung'), jsF.naechste + ' <span style="font-weight:400;color:#6B7280">(' + htmlEnt(jsF.danach) + ')</span>') : '';
    const html = `<!DOCTYPE html><html lang="de"><body style="margin:0;background:#FFF8E0;font-family:'Inter','Segoe UI',system-ui,sans-serif;color:#1A1A1A">
  <table role="presentation" width="100%" style="padding:24px 12px"><tr><td align="center">
    <table role="presentation" width="600" style="max-width:600px;width:100%;background:#FFFCF5;border:1px solid #F0E5D8;border-radius:20px;overflow:hidden">
      <tr><td style="padding:24px 32px 8px">
        <span style="font-weight:700;font-size:22px">deutsch<span style="color:#35AFD0">oderwas</span></span>
      </td></tr>
      <tr><td style="padding:0 32px"><div style="height:3px;background:linear-gradient(135deg,#7ED8EA,#35AFD0);border-radius:999px"></div></td></tr>
      <tr><td style="padding:22px 32px 4px">
        <span style="font-weight:700;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#DD0000">Beleg</span>
        <h1 style="font-size:24px;line-height:1.25;margin:8px 0 14px">Deine Rechnung &uuml;ber ${betrag}</h1>
        <p style="font-size:16px;line-height:1.6;margin:0 0 16px">${hallo}</p>
        <p style="font-size:16px;line-height:1.6;margin:0 0 16px">danke dir &#128153; Hier ist dein Beleg &ndash; du kannst ihn dir jederzeit als PDF herunterladen.</p>
        <table role="presentation" width="100%" style="border-top:1px solid #F0E5D8;border-bottom:1px solid #F0E5D8;margin:6px 0 14px">
          ${zeile('Rechnungsnummer', nr)}
          ${zeile('Datum', datum)}
          ${zeile('Leistung', posten)}
          ${zeile('Betrag', `<span style="font-size:16px">${betrag}</span>`)}
          ${jsBeleg}
        </table>
      </td></tr>
      <tr><td style="padding:0 32px 6px">${knopf(pdf, '&#128196; Rechnung als PDF', true)}${knopf(web, 'Im Browser ansehen', false)}</td></tr>
      <tr><td style="padding:14px 32px 22px">
        <p style="font-size:13px;line-height:1.6;color:#6B7280;margin:0 0 12px">Dein Abo verl&auml;ngert sich automatisch und ist jederzeit k&uuml;ndbar.</p>
        <p style="font-size:16px;line-height:1.6;margin:0">Bis bald!<br><strong>Julia</strong> &#128153;</p>
      </td></tr>
      <tr><td style="background:#1A1A1A;padding:18px 32px;text-align:center">
        <p style="font-size:12px;line-height:1.6;color:#b9b9b9;margin:0">deutschoderwas &middot; <a href="https://deutschoderwas.de/#impressum" style="color:#FFCE00;text-decoration:none">Impressum</a></p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [{ email, name: inv.customer_name || undefined }],
        subject: `Deine Rechnung ${nr} \u00fcber ${betrag}`,
        htmlContent: html,
      }),
    });
    if (!r.ok) { console.error('rechnung brevo', r.status, await r.text()); return false; }
    return true;
  } catch (e) { console.error('rechnung mail', e); return false; }
}

// Julia bekommt jede Mitglieder-Mail als Blindkopie — so sieht sie sofort,
// dass jemand Neues da ist und die Zugangsdaten bekommen hat.
const JULIA = process.env.JULIA_EMAIL || 'deutschoderwas@gmail.com';

// Sofort-Mail, wenn jemand bezahlt hat, aber noch kein Konto hat.
// Frueher kam die erst am naechsten Morgen ueber den Tages-Cron — zu spaet.
async function sendRegisterNow(email, jsPlan) {
  try {
    if (!email || !process.env.BREVO_API_KEY) return false;
    const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
    const ff = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
    const url = site + '/index.html?register=1';
    const safe = String(email).replace(/[<>&]/g, '');
    const html = `<!DOCTYPE html><html lang="de"><body style="margin:0;background:#FFF8E0;font-family:${ff}">
  <table role="presentation" width="100%" style="padding:24px 14px"><tr><td align="center">
    <table role="presentation" width="100%" style="max-width:560px;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 8px 26px rgba(0,0,0,.08)">
      <tr><td style="height:6px;background:linear-gradient(90deg,#DD0000 0 33%,#FFCE00 33% 66%,#7ED8EA 66% 100%)"></td></tr>
      <tr><td style="padding:26px 30px 6px">
        <div style="font-size:13px;font-weight:800;letter-spacing:.04em;color:#0F766E;text-transform:uppercase">Willkommen im Club</div>
        <h1 style="margin:8px 0 6px;font-size:23px;color:#1A1A1A">Nur noch 1 Schritt &#128275;</h1>
        <p style="font-size:16px;line-height:1.6;color:#1A1A1A;margin:8px 0 4px">Deine Zahlung ist da &ndash; super! &#127881; Damit du die ganze Lernplattform nutzen kannst, legst du dir jetzt noch schnell ein Konto an.</p>
        <p style="font-size:15px;line-height:1.6;color:#5B6A70;margin:8px 0 0">Wichtig: Registrier dich mit <b>genau dieser E-Mail-Adresse</b> (${safe}) &ndash; dann wird deine Mitgliedschaft automatisch erkannt und freigeschaltet.</p>
      </td></tr>
      ${jsPlan ? `<tr><td style="padding:12px 30px 0">${jahresstartKastenHtml(jsPlan)}</td></tr>` : ''}
      <tr><td style="padding:14px 30px 8px" align="center">
        <a href="${url}" style="display:inline-block;background:linear-gradient(135deg,#7ED8EA,#35AFD0);color:#10627A;font-weight:800;font-size:16px;text-decoration:none;padding:14px 30px;border-radius:999px">Jetzt registrieren &amp; loslegen</a>
      </td></tr>
      <tr><td style="padding:12px 30px 26px;font-size:12px;color:#9CA3AF">Schon registriert? Dann ignorier diese Mail einfach. &#128153; &middot; deutschoderwas club</td></tr>
    </table>
  </td></tr></table></body></html>`;
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [ await anLernende(email) ],
        bcc: [{ email: JULIA }],
        subject: '\u{1F513} Nur noch 1 Schritt: registrier dich für deinen Zugang',
        htmlContent: html,
      }),
    });
    if (!r.ok) { console.error('registerNow brevo', r.status, await r.text()); return false; }
    return true;
  } catch (e) { console.error('sendRegisterNow', e); return false; }
}

// Community hat keine LIVE-Stunden — sendPaymentMail steigt bei stunden=0 aus.
// Darum eine eigene Bestaetigung, sonst hoert ein Community-Mitglied nach der Zahlung gar nichts.
async function sendCommunityWelcome(email, name, abDatum) {
  try {
    if (!email || !process.env.BREVO_API_KEY) return;
    const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
    const vorname = ((name || '').trim().split(' ')[0]) || '';
    const hallo = vorname ? `Hallo ${vorname},` : 'Hallo,';
    const start = abDatum
      ? `<div style="background:#fff;border-left:4px solid #FFCE00;border-radius:10px;padding:10px 14px;margin:6px 0;font-size:14px"><b>Dein Start:</b> ${abDatum}</div>`
      : '<div style="background:#fff;border-left:4px solid #7ED8EA;border-radius:10px;padding:10px 14px;margin:6px 0;font-size:14px"><b>Ab sofort freigeschaltet</b> &ndash; du kannst direkt loslegen.</div>';
    const PORTAL = 'https://billing.stripe.com/p/login/cNi8wP2DQcez5av6Yd5Rm00';
    const html = `<!DOCTYPE html><html lang="de"><body style="margin:0;background:#FFF8E0;font-family:'Inter','Segoe UI',system-ui,sans-serif;color:#1A1A1A">
  <table role="presentation" width="100%" style="padding:24px 12px"><tr><td align="center">
    <table role="presentation" width="600" style="max-width:600px;width:100%;background:#FFFCF5;border:1px solid #F0E5D8;border-radius:20px;overflow:hidden">
      <tr><td style="padding:24px 32px 8px">
        <span style="font-weight:700;font-size:22px">deutsch<span style="color:#35AFD0">oderwas</span></span>
      </td></tr>
      <tr><td style="padding:0 32px"><div style="height:3px;background:linear-gradient(135deg,#7ED8EA,#35AFD0);border-radius:999px"></div></td></tr>
      <tr><td style="padding:22px 32px 4px">
        <span style="font-weight:700;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#DD0000">Zahlung erfolgreich</span>
        <h1 style="font-size:26px;line-height:1.2;margin:8px 0 14px">Willkommen in der Community! &#127881;</h1>
        <p style="font-size:16px;line-height:1.6;margin:0 0 12px">${hallo}</p>
        <p style="font-size:16px;line-height:1.6;margin:0 0 14px">deine Zahlung ist angekommen &ndash; wie sch&ouml;n, dass du dabei bist! &#128153; Dir steht jetzt die ganze Lernplattform offen: Kursbibliothek von A1 bis C2, Vokabeltrainer, regelm&auml;&szlig;iger Podcast, die Community und Amanda rund um die Uhr.</p>
        ${start}
      </td></tr>
      <tr><td align="center" style="padding:14px 32px 4px">
        <a href="${site}/schuelerbereich" style="display:inline-block;background:linear-gradient(135deg,#7ED8EA,#35AFD0);color:#10627A;font-weight:700;font-size:16px;text-decoration:none;padding:14px 30px;border-radius:999px">Zum Sch&uuml;lerbereich</a>
      </td></tr>
      <tr><td style="padding:12px 32px 4px">
        <p style="font-size:13px;line-height:1.6;color:#6B7280;margin:0">Deine Mitgliedschaft verl&auml;ngert sich automatisch &ndash; jederzeit k&uuml;ndbar. <a href="${PORTAL}" style="color:#35AFD0">Mitgliedschaft verwalten</a></p>
      </td></tr>
      <tr><td style="padding:0 32px 16px">${gruppeBlockHtml()}</td></tr>
      ${APP_BLOCK}
      <tr><td style="padding:14px 32px 22px">
        <p style="font-size:16px;line-height:1.6;margin:0">Viel Freude beim Lernen!<br><strong>Julia</strong> &#128153;</p>
      </td></tr>
      <tr><td style="background:#1A1A1A;padding:18px 32px;text-align:center">
        <p style="font-size:12px;color:#b9b9b9;margin:0">deutschoderwas &middot; <a href="https://deutschoderwas.de/#impressum" style="color:#FFCE00;text-decoration:none">Impressum</a></p>
      </td></tr>
    </table>
  </td></tr></table></body></html>`;
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [ await anLernende(email, vorname) ],
        bcc: [{ email: JULIA }],
        subject: 'Willkommen in der Community \u{1F389}',
        htmlContent: html,
      }),
    });
    if (!r.ok) console.error('communityWelcome brevo', r.status, await r.text());
  } catch (e) { console.error('sendCommunityWelcome', e); }
}

/* Erste echte Abbuchung nach den 3 Gratis-Tagen? Stripe nennt sie
   subscription_cycle wie jede Verlaengerung. Wir erkennen sie daran,
   dass die Rechnung rund um das Ende der Testzeit entsteht. */
function ersteNachTest(sub, inv) {
  const te = sub && sub.trial_end;
  if (!te || !inv || inv.billing_reason !== 'subscription_cycle') return false;
  /* NUR echte 3-Tage-Testzeit (create-checkout setzt metadata.testzeit).
     Wichtig: Auch die Fruehbucher (Abbuchung auf 01.12. verschoben) und
     von Hand verschobene Abos haben ein trial_end — die sollen die
     normale "weiterhin im Club"-Mail bekommen. */
  if (!(sub.metadata && sub.metadata.testzeit)) return false;
  const d = (Number(inv.created) || 0) - te;
  return d > -86400 && d < 4 * 86400;
}

async function sendVerlaengerung(email, name, tier, inv, nachTest) {
  try {
    if (!email || !process.env.BREVO_API_KEY) return;
    const site = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
    const vorname = ((name || '').trim().split(' ')[0]) || '';
    const hallo = vorname ? `Hallo ${vorname},` : 'Hallo,';
    const cent = Number(inv && inv.amount_paid) || 0;
    /* Das Eurozeichen als HTML-Entitaet: die Mail traegt keinen
       Zeichensatz im Kopf, ein direktes Zeichen kam als Salat an. */
    const waehrung = String((inv && inv.currency) || 'eur').toLowerCase();
    const zeichen = (waehrung === 'eur') ? '&euro;' : waehrung.toUpperCase();
    const betrag = cent ? ((cent / 100).toFixed(2).replace('.', ',') + ' ' + zeichen) : '';
    const PORTAL = 'https://billing.stripe.com/p/login/cNi8wP2DQcez5av6Yd5Rm00';
    const istPremium = (tier === 'premium');
    const summe = betrag
      ? `<div style="background:#fff;border-left:4px solid #7ED8EA;border-radius:10px;padding:10px 14px;margin:6px 0;font-size:14px"><b>Gezahlt:</b> ${betrag}</div>`
      : '';
    const nutzen = istPremium
      ? `<p style="font-size:16px;line-height:1.6;margin:0 0 14px">Nutz sie auch diesen Monat: die ganze Lernplattform von A1 bis C2, Vokabeltrainer, regelm&auml;&szlig;iger Podcast, die Community und Amanda rund um die Uhr. Und vor allem der <b>Sprechclub</b> &ndash; t&auml;glich von Montag bis Sonntag. Such dir im Wochenplan eine Stunde aus und sprich.</p>`
      : `<p style="font-size:16px;line-height:1.6;margin:0 0 14px">Nutz sie auch diesen Monat: die Kursbibliothek von A1 bis C2, der Vokabeltrainer, der t&auml;gliche Podcast, die Community und Amanda rund um die Uhr &ndash; alles ist f&uuml;r dich offen.</p>`;
    const knopf = istPremium
      ? `<a href="${site}/schuelerbereich#kalender" style="display:inline-block;background:linear-gradient(135deg,#7ED8EA,#35AFD0);color:#10627A;font-weight:700;font-size:16px;text-decoration:none;padding:14px 30px;border-radius:999px">Stunde im Sprechclub aussuchen</a>`
      : `<a href="${site}/schuelerbereich" style="display:inline-block;background:linear-gradient(135deg,#7ED8EA,#35AFD0);color:#10627A;font-weight:700;font-size:16px;text-decoration:none;padding:14px 30px;border-radius:999px">Zum Sch&uuml;lerbereich</a>`;
    const kopf = nachTest
      ? `<span style="font-weight:700;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#DD0000">Willkommen im Club</span>
        <h1 style="font-size:26px;line-height:1.2;margin:8px 0 14px">Sch&ouml;n, dass du nach dem Test dabeibleibst &#128153;</h1>`
      : `<span style="font-weight:700;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#DD0000">Mitgliedschaft verl&auml;ngert</span>
        <h1 style="font-size:26px;line-height:1.2;margin:8px 0 14px">Danke, dass du weiterhin im Club bist &#128153;</h1>`;
    const einleitung = nachTest
      ? `<p style="font-size:16px;line-height:1.6;margin:0 0 14px">deine 3 Testtage sind vorbei &ndash; und du bleibst. Das freut uns sehr! Es ist sch&ouml;n, dass du dein Deutsch auf diese Weise verbessern m&ouml;chtest und am Ball bleibst.</p>`
      : `<p style="font-size:16px;line-height:1.6;margin:0 0 14px">danke, dass du weiterhin im Club bist! Es ist sch&ouml;n, dass du dein Deutsch auf diese Weise verbessern m&ouml;chtest und am Ball bleibst.</p>`;
    const html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"></head><body style="margin:0;background:#FFF8E0;font-family:'Inter','Segoe UI',system-ui,sans-serif;color:#1A1A1A">
  <table role="presentation" width="100%" style="padding:24px 12px"><tr><td align="center">
    <table role="presentation" width="600" style="max-width:600px;width:100%;background:#FFFCF5;border:1px solid #F0E5D8;border-radius:20px;overflow:hidden">
      <tr><td style="padding:24px 32px 8px">
        <span style="font-weight:700;font-size:22px">deutsch<span style="color:#35AFD0">oderwas</span></span>
      </td></tr>
      <tr><td style="padding:0 32px"><div style="height:3px;background:linear-gradient(135deg,#7ED8EA,#35AFD0);border-radius:999px"></div></td></tr>
      <tr><td style="padding:22px 32px 4px">
        ${kopf}
        <p style="font-size:16px;line-height:1.6;margin:0 0 12px">${hallo}</p>
        ${einleitung}
        <p style="font-size:16px;line-height:1.6;margin:0 0 14px">Deine Zahlung ist angekommen, die Rechnung hast du in einer eigenen Mail bekommen. Du musst nichts weiter tun.</p>
        ${summe}
        <div style="background:#E9FBF7;border:1px solid #BDEFE5;border-radius:14px;padding:14px 16px;margin:14px 0">
          <p style="font-size:15px;line-height:1.6;margin:0 0 10px"><b>Denk an unsere WhatsApp-Gruppe!</b> Falls du noch nicht drin bist, komm gern dazu &ndash; dort gibt es Infos, Tipps und Austausch mit den anderen.</p>
          <a href="${GRUPPEN_LINK}" style="display:inline-block;background:#2DD4BF;color:#06403A;font-weight:700;font-size:15px;text-decoration:none;padding:11px 22px;border-radius:999px">Zur WhatsApp-Gruppe</a>
        </div>
        <p style="font-size:16px;line-height:1.6;margin:0 0 14px">Ansonsten: Viel Spa&szlig; im Unterricht! Und wenn du Fragen hast, melde dich sofort bei uns &ndash; antworte einfach auf diese Mail.</p>
      </td></tr>
      <tr><td align="center" style="padding:14px 32px 4px">${knopf}</td></tr>
      <tr><td style="padding:12px 32px 4px">
        <p style="font-size:13px;line-height:1.6;color:#6B7280;margin:0">Deine Mitgliedschaft verl&auml;ngert sich automatisch &ndash; jederzeit k&uuml;ndbar. <a href="${PORTAL}" style="color:#35AFD0">Mitgliedschaft verwalten</a></p>
      </td></tr>
      <tr><td style="padding:14px 32px 22px">
        <p style="font-size:16px;line-height:1.6;margin:0">Bis bald!<br><strong>Julia</strong> &#128153;</p>
      </td></tr>
      <tr><td style="background:#1A1A1A;padding:18px 32px;text-align:center">
        <p style="font-size:12px;color:#b9b9b9;margin:0">deutschoderwas &middot; <a href="https://deutschoderwas.de/#impressum" style="color:#FFCE00;text-decoration:none">Impressum</a></p>
      </td></tr>
    </table>
  </td></tr></table></body></html>`;
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [ await anLernende(email, vorname) ],
        subject: nachTest ? 'Schön, dass du dabeibleibst 💙' : 'Danke, dass du weiterhin im Club bist 💙',
        htmlContent: html,
      }),
    });
    if (!r.ok) console.error('verlaengerung brevo', r.status, await r.text());
  } catch (e) { console.error('sendVerlaengerung', e); }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return res.status(500).json({ error: 'stripe_not_configured' });
  }
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  let event;
  try {
    const raw = await rawBody(req);
    event = stripe.webhooks.constructEvent(raw, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET);
  } catch (e) {
    console.error('webhook signature', e.message);
    return res.status(400).send(`Webhook Error: ${e.message}`);
  }

  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  // Stunden gutschreiben — idempotent über credit_log.stripe_session_id (dedupeKey).
  /* ohneGuthaben: Nur Altschueler rechnen noch mit Credits ab. Wer eine
     Mitgliedschaft hat (Community, Premium, Premium Plus), bucht nicht
     ueber Guthaben — Premium ab tier_ab unbegrenzt, Community gar nicht
     live. Trotzdem braucht der Aufruf passDays, denn daran haengt
     pass_until und damit der Zugang zur Lernplattform. Deshalb nimmt
     grant jetzt change=0 an und setzt dann nur den Pass.
     (13.10.2026 — vorher bekamen eingeloggte Premium-Kaeufer hier
     8 Stunden Guthaben und konnten damit im Oktober buchen.) */
  async function grant(userId, change, reason, dedupeKey, passDays) {
    if (!userId) return;
    if (!change && !passDays) return;
    const { data: exists } = await sb.from('credit_log').select('id').eq('stripe_session_id', dedupeKey).maybeSingle();
    if (exists) return; // schon verbucht
    await sb.from('credit_log').insert({ user_id: userId, change: change || 0, reason, stripe_session_id: dedupeKey });
    const { data: p } = await sb.from('profiles').select('credits,pass_until').eq('id', userId).maybeSingle();
    const patch = {};
    if (change) patch.credits = (p?.credits || 0) + change;
    if (passDays) {
      const base = (p?.pass_until && new Date(p.pass_until) > new Date()) ? new Date(p.pass_until) : new Date();
      base.setDate(base.getDate() + passDays);
      patch.pass_until = base.toISOString();
    }
    await sb.from('profiles').update(patch).eq('id', userId);
  }

  // ---- Vorverkauf: Zugang erst ab einem Datum, Laufzeit beginnt dann ----
  /* MUSS mit START_AB in api/create-checkout.js uebereinstimmen.
     Hier stand bis zuletzt fuer beide der 01.09.2026 — ein Datum aus der
     Vergangenheit. Dadurch blieb tier_ab leer, die fertige Vorverkaufs-
     Karte mit dem Countdown erschien nie, und die Monatsstunden liefen
     31 Tage nach dem Kauf ab statt ab dem Starttag.
     community: null = ab sofort nutzbar. */
  const START_AB = { community: null, premium: '2026-11-01', premiumplus: '2027-02-01' };
  /* Mitternacht in Berlin, ohne Sommerzeit-Falle. Der 1. November liegt
     in der Winterzeit; mit festem '+02:00' war Mitternacht eine Stunde zu
     frueh und die naechste Abbuchung landete am 30.11. um 23 Uhr. */
  function berlinMitternacht(iso){
    for (const versatz of ['+01:00', '+02:00']) {
      const d = new Date(iso + 'T00:00:00' + versatz);
      const gezeigt = new Intl.DateTimeFormat('sv-SE', {
        timeZone: 'Europe/Berlin', dateStyle: 'short', timeStyle: 'short'
      }).format(d);
      if (gezeigt === iso + ' 00:00') return d;
    }
    return new Date(iso + 'T00:00:00+01:00');
  }
  function startDatum(tier){
    const d = START_AB[tier];
    if (!d) return null;
    return (berlinMitternacht(d) > new Date()) ? d : null;
  }
  function tageBis(iso){
    if (!iso) return 0;
    const ms = berlinMitternacht(iso) - new Date();
    return ms > 0 ? Math.ceil(ms / 86400000) : 0;
  }
  // Wer schon Unterricht hat, wird NICHT ausgesperrt: Bestandsschueler bekommen
  // kein Startdatum und sehen ab der Sekunde des Kaufs alles wie bisher.
  // Nur wirklich neue Mitglieder sehen den Countdown.
  async function startFuer(userId, tier, eigenesIso) {
    /* eigenesIso: Startdatum direkt am Abo (Jahresstart, metadata.start_ab). */
    const iso = (eigenesIso && berlinMitternacht(eigenesIso) > new Date()) ? eigenesIso : startDatum(tier);
    if (!iso || !userId) return iso;
    try {
      const { data: p } = await sb.from('profiles')
        .select('status, credits, pass_until, tier, tier_ab').eq('id', userId).maybeSingle();
      if (!p) return iso;
      /* Jahresstart: das Startdatum gilt fuer alle - auch fuer Lernclub-
         Mitglieder. Nur wer schon Sprechclub ohne Startdatum hat, bleibt offen. */
      if (eigenesIso && iso === eigenesIso) return (p.tier === 'premium' && !p.tier_ab) ? null : iso;
      const hatSchonZugang =
        (p.credits || 0) > 0 ||
        (p.pass_until && new Date(p.pass_until) > new Date()) ||
        (p.tier && !p.tier_ab) ||
        p.status === 'aktiv' || p.status === 'urlaub' || p.status === 'pause';
      return hatSchonZugang ? null : iso;
    } catch (e) { return iso; }
  }

  /* Einen Monat bzw. ein Jahr weiter — auf dem Datum gerechnet, nicht auf
     dem Zeitstempel. setMonth() auf einem 31. rutscht in den uebernaechsten
     Monat: aus dem 31.10. plus ein Monat wurde der 2. Dezember statt des
     1. Dezember. Hier kommt aus 2026-11-01 sauber 2026-12-01 bzw. fuer das
     Jahresabo 2027-11-01. */
  /* anzahl: interval_count (Halbjahr = 6 Monate). Vorher immer 1 - aus
     einem Halbjahr ab 02.01. waere die naechste Abbuchung am 02.02. geworden. */
  function einePeriodeSpaeter(iso, interval, anzahl){
    const [j, m, t] = iso.split('-').map(Number);
    const n = Math.max(1, Number(anzahl) || 1);
    const mm = m - 1 + n;
    const [J, M] = (interval === 'year')
      ? [j + n, m]
      : [j + Math.floor(mm / 12), (mm % 12) + 1];
    return J + '-' + String(M).padStart(2, '0') + '-' + String(t).padStart(2, '0');
  }

  // Erste Rechnung ist bezahlt -> naechste Abbuchung erst eine Periode NACH dem Starttag.
  async function laufzeitAbStart(sub, iso){
    if (!sub || !iso) return;
    try {
      const start = berlinMitternacht(iso);
      if (start <= new Date()) return;
      const rec = sub.items?.data?.[0]?.price?.recurring || {};
      const interval = rec.interval || 'month';
      const ende = berlinMitternacht(einePeriodeSpaeter(iso, interval, rec.interval_count));
      const jetztEnde = sub.current_period_end ? new Date(sub.current_period_end * 1000) : null;
      if (jetztEnde && ende <= jetztEnde) return;   // nichts zu verschieben
      await stripe.subscriptions.update(sub.id, {
        trial_end: Math.floor(ende.getTime() / 1000),
        proration_behavior: 'none',
      });
    } catch (e) { console.error('laufzeit-ab-start', e && e.message); }
  }

  /* Wer als Community-Mitglied auf Premium wechselt, kauft bei Stripe ein
     ZWEITES Abo — einen Tarifwechsel gibt es hier nicht. Ohne diese Zeilen
     laeuft das alte Community-Abo einfach weiter, und die Person zahlt ab
     dem naechsten Monat 16 Euro PLUS 49 Euro. Premium enthaelt Community
     vollstaendig, das alte Abo hat also keinen Zweck mehr.

     Gekuendigt wird zum Periodenende (cancel_at_period_end), nicht sofort:
     der laufende Monat ist bezahlt und bleibt bestehen. Nichts wird
     erstattet, nichts abgeschnitten.

     Vorsicht an zwei Stellen: das gerade bezahlte Premium-Abo selbst darf
     es nie treffen (deshalb ausserSub), und ein schon gekuendigtes Abo
     wird nicht noch einmal angefasst. */
  /* Welche Stufe steckt in einem Stripe-Abo?

     Julia, 10.11.2026: "immer wenn schueler von community auf premium
     wechseln, dann verschwindet community automatisch und sie ist dann
     premium ... fuer die Zukunft muss das automatisch laufen."

     Das lief schon - aber nur fuer Abos, die ueber die Kasse der Webseite
     entstanden sind. Die tragen `metadata.tier`. Legt jemand ein Abo von
     Hand im Stripe-Dashboard an, hat es keine metadata, und dann war der
     ganze Automatismus blind: die Stufe wurde nicht gesetzt, und das alte
     Community-Abo lief weiter. Genau das ist bei Yulia Svechinskaya
     passiert.

     Darum wird die Stufe jetzt auch am Preis abgelesen: am Spitznamen des
     Preises, an seiner eigenen metadata und am Namen des Produkts. Findet
     sich nichts davon, wird NICHT geraten - dann bleibt die Stufe leer und
     der Fall faellt im Tagesbericht auf. Raten waere hier teuer: aus 16
     Euro versehentlich Premium zu machen kostet Julia Geld.

     Damit das greift, muessen die Stripe-Produkte oder -Preise das Wort
     "Premium" bzw. "Community" im Namen tragen. Das tun sie ohnehin. */
  async function stufeVonAbo(sub) {
    const ausMeta = String((sub && sub.metadata && sub.metadata.tier) || '').toLowerCase();
    if (ausMeta) return ausMeta;
    try {
      const preis = sub && sub.items && sub.items.data && sub.items.data[0] && sub.items.data[0].price;
      if (!preis) return '';
      const texte = [preis.nickname, preis.metadata && preis.metadata.tier];
      if (preis.product && typeof preis.product === 'string') {
        try {
          const prod = await stripe.products.retrieve(preis.product);
          texte.push(prod && prod.name, prod && prod.metadata && prod.metadata.tier);
        } catch (e) { /* ohne Produktnamen geht es auch */ }
      } else if (preis.product && preis.product.name) {
        texte.push(preis.product.name);
      }
      const alles = texte.filter(Boolean).join(' ').toLowerCase();
      if (/premium\s*plus|premiumplus/.test(alles)) return 'premiumplus';
      if (/premium/.test(alles))  return 'premium';
      if (/community|basis/.test(alles)) return 'community';
    } catch (e) { console.error('stufe-von-abo', e && e.message); }
    return '';
  }

  async function altesCommunityAboBeenden(kundeId, ausserSub){
    if (!kundeId) return;
    try {
      const liste = await stripe.subscriptions.list({ customer: kundeId, status: 'active', limit: 20 });
      for (const a of (liste.data || [])) {
        if (a.id === ausserSub) continue;
        if ((await stufeVonAbo(a)) !== 'community') continue;
        if (a.cancel_at_period_end) continue;
        await stripe.subscriptions.update(a.id, { cancel_at_period_end: true });
        console.log('community-abo zum Periodenende gekuendigt:', a.id, 'wegen Premium', ausserSub);
      }
    } catch (e) { console.error('altes-community-abo', e && e.message); }
  }

  // Stripe-Kundennummer am Profil merken — wird fürs Kündigungs-Portal gebraucht.
  // Kauf per E-Mail parken, wenn (noch) kein Konto existiert -> wird bei Registrierung gutgeschrieben.
  async function addPending(sb2, email, stunden, plan, makeStatus, isTrial, ref) {
    if (!email || (!stunden && !makeStatus)) return; // Community: stunden=0, aber makeStatus vorhanden -> trotzdem parken
    try {
      const { data: ex } = await sb2.from('pending_purchases').select('id').eq('stripe_ref', ref).maybeSingle();
      if (ex) return;
      const { data: neu } = await sb2.from('pending_purchases')
        .insert({ email, stunden, plan: plan || null, make_status: makeStatus || null, is_trial: !!isTrial, stripe_ref: ref })
        .select('id').maybeSingle();
      // Sofort Bescheid geben statt bis zum naechsten Morgen zu warten.
      const ok = await sendRegisterNow(email, /:jahresstart$/.test(String(plan || '')) ? String(plan).replace(/:jahresstart$/, '') : null);
      if (ok && neu && neu.id) {
        await sb2.from('pending_purchases').update({ reg_reminded: true }).eq('id', neu.id);
      }
    } catch (e) { console.error('addPending', e); }
  }

  async function saveCustomer(userId, customerId) {
    if (!userId || !customerId) return;
    try { await sb.from('profiles').update({ stripe_customer_id: customerId }).eq('id', userId); }
    catch (e) { console.error('saveCustomer', e); }
  }

  /* Testzeit Sprechclub starten: Zugang sofort (tier premium, aktiv),
     Merker "trial:" fuer "nur einmal pro Person", Start-Mail mit dem
     Abbuchungsdatum. (Die Leiste im Schuelerbereich fragt Stripe selbst.) */
  async function testzeitStart(s, userId, buyerEmail) {
    try {
      let trialEnd = null, preis = 139, monate = 1, name = s.customer_details?.name || '';
      if (s.subscription) {
        try {
          const sub = await stripe.subscriptions.retrieve(s.subscription);
          trialEnd = sub.trial_end || null;
          const it = sub.items && sub.items.data && sub.items.data[0];
          if (it && it.price && it.price.unit_amount) preis = Math.round(it.price.unit_amount / 100);
          if (it && it.price && it.price.recurring && it.price.recurring.interval_count) monate = it.price.recurring.interval_count;
        } catch (e) { console.error('testzeit sub', e && e.message); }
      }
      if (!trialEnd) trialEnd = Math.floor(Date.now() / 1000) + 3 * 86400;
      if (userId) {
        const dk = 'trial_' + s.id;
        const { data: ex } = await sb.from('credit_log').select('id').eq('stripe_session_id', dk).maybeSingle();
        if (ex) return;   // Ereignis doppelt zugestellt
        await sb.from('credit_log').insert({ user_id: userId, change: 0, reason: 'trial:' + (s.metadata?.plan || 'premium_month'), stripe_session_id: dk });
        await sb.from('profiles').update({ tier: 'premium', status: 'aktiv', tier_ab: null }).eq('id', userId);
        const { data: pr } = await sb.from('profiles').select('email,name').eq('id', userId).maybeSingle();
        if (pr && pr.name) name = pr.name;
        if (!buyerEmail && pr) buyerEmail = pr.email;
      }
      await sendTestzeitStart(buyerEmail, name, trialEnd, preis, monate);
    } catch (e) { console.error('testzeitStart', e); }
  }

  try {
    if (event.type === 'checkout.session.completed') {
      const s = event.data.object;
      let userId = s.client_reference_id || s.metadata?.userId;

      /* Kurskauf aus der Kursbibliothek. Die Kasse dafuer legt
         api/create-checkout.js mit metadata.kurs_id an. Gratiskurse und
         Mitglieder werden dort direkt freigeschaltet und kommen hier
         gar nicht an — hier landet nur der echte Einmalkauf. */
      if (s.metadata?.kurs_id) {
        const kursUser = userId || s.metadata?.user_id;
        if (!kursUser) {
          console.error('Kurskauf ohne Nutzer', s.id, s.metadata?.kurs_slug);
          return res.status(200).json({ received: true, kurs: 'ohne_nutzer' });
        }
        const { error } = await sb.rpc('grant_enrollment', {
          p_user_id: kursUser,
          p_course_id: s.metadata.kurs_id,
          p_source: 'kauf',
          p_session: s.id,
        });
        if (error) console.error('grant_enrollment', error.message);
        return res.status(200).json({ received: true, kurs: s.metadata.kurs_slug || s.metadata.kurs_id });
      }

      // Amanda Plus (über Stripe-Payment-Link, kein Club-Konto): Zugangs-Mail senden & fertig.
      const isAmanda = s.metadata?.product === 'amanda'
        || (!userId && !s.metadata?.plan && (s.amount_total === 999 || s.amount_subtotal === 999));
      if (isAmanda) {
        await sendAmandaAccess(s);
        return res.status(200).json({ received: true, amanda: true });
      }

      // E-Mail-basierte Zuordnung: die Zahlung gehoert zu der E-Mail aus dem Checkout (nicht zwingend die eingeloggte Person).
      const buyerEmail = (s.customer_details?.email || s.customer_email || '').trim().toLowerCase();
      if (buyerEmail) {
        const { data: bp } = await sb.from('profiles').select('id').ilike('email', buyerEmail).maybeSingle();
        if (bp) {
          userId = bp.id;
        } else {
          if (s.mode === 'payment') {
            await addPending(sb, buyerEmail, parseInt(s.metadata?.credits || '0', 10), s.metadata?.plan, 'aktiv', false, 'cs_' + s.id);
          } else if (s.mode === 'subscription' && s.metadata?.testzeit) {
            /* Testzeit Sprechclub, noch ohne Konto: als Mitglied parken
               (Stunden 0, Status aktiv) - apply_pending_purchases macht beim
               Registrieren tier=premium daraus und merkt sich das Testzeit-Ende. */
            await addPending(sb, buyerEmail, 0, s.metadata?.plan, 'aktiv', true, 'trial_' + s.id);
            await testzeitStart(s, null, buyerEmail);
          } else if (s.mode === 'subscription' && s.metadata?.trial === '1') {
            await addPending(sb, buyerEmail, 1, s.metadata?.plan, 'probeschuler', true, 'trial_' + s.id);
          }
          return res.status(200).json({ received: true, pending: buyerEmail });
        }
      }

      if (s.mode === 'payment') {
        // Einmalkauf (Spar Pass): volle Stunden sofort
        const credits = parseInt(s.metadata?.credits || '0', 10);
        await grant(userId, credits, 'kauf:' + (s.metadata?.plan || 'paket'), 'cs_' + s.id, null);
      } else if (s.mode === 'subscription') {
        await saveCustomer(userId, s.customer);   // Kundennummer fürs Kündigungs-Portal merken
        // Probestunde nur EINMAL pro Person: nur gutschreiben, wenn dieser Checkout eine Testphase hatte.
        if (s.metadata?.testzeit) {
          await testzeitStart(s, userId, buyerEmail);
        } else if (s.metadata?.trial === '1') {
          await grant(userId, 1, 'trial:' + (s.metadata?.plan || 'abo'), 'trial_' + s.id, 7);
          await sendTrialWelcome(s);
          // Probeschüler markieren + Vermerk: woher (Stripe-Probestunde) & welches Paket er möchte
          if (userId) {
            const PLAN_LABEL = { testpass:'Ab und zu Pass (4 Std/Monat)', gelegenheitspass:'Gelegenheitspass (8 Std/Monat)', allinclusive:'Profi-Pass (12 Std/Monat)' };
            const planLbl = PLAN_LABEL[s.metadata?.plan] || (s.metadata?.plan || 'Abo');
            const note = '🎟️ Probeschüler · interessiert an: ' + planLbl + ' · Probestunde über Stripe gestartet (Karte hinterlegt) · ' + new Date().toLocaleDateString('de-DE');
            const { data: pr } = await sb.from('profiles').select('notes').eq('id', userId).maybeSingle();
            const patch = { status: 'probeschuler' };
            if (!pr || !(pr.notes || '').includes('Probeschüler')) {
              patch.notes = ((pr && pr.notes) ? pr.notes + '\n' : '') + note;
            }
            await sb.from('profiles').update(patch).eq('id', userId);
          }
        }
        // Ohne Trial (Rückkehrer:in): keine Gratis-Probestunde — die Monatsstunden kommen über invoice.paid.
      }
    } else if (event.type === 'invoice.paid') {
      const inv = event.data.object;
      /* Frueher galt hier nur amount_paid > 0. Das hat die 0-Euro-Rechnung
         der Testphase uebersprungen — richtig — aber eben auch jede
         Rechnung, die durch einen Gutschein ueber 100 % auf null faellt.
         Die Person hatte dann ein laufendes Abo bei Stripe und auf der
         Plattform keinen Tarif, keine Stunden, keine Mail.
         Jetzt zaehlt nicht der Betrag, sondern ob es eine Testphase ist:
         eine Abo-Rechnung ohne Testphase wird verbucht, auch bei 0 Euro. */
      const istProbe = (inv.billing_reason === 'subscription_create'
                        && (inv.amount_due || 0) === 0
                        && !(inv.discount || (inv.total_discount_amounts || []).length));
      if (((inv.amount_paid || 0) > 0 || !istProbe) && inv.subscription) {
        let sub = await stripe.subscriptions.retrieve(inv.subscription);
        const stunden = parseInt(sub.metadata?.stunden || '0', 10);
        /* Premium-Vorverkauf: Wer vor dem 1.11.2026 bucht, zahlt sofort (damit feststeht,
           wie viele Anmeldungen es gibt). Die Laufzeit zaehlt aber erst ab 1.11. —
           die naechste Abbuchung kommt also erst am 1.12.2026 (Jahresabo: 1.11.2027).
           Gilt fuer ALLE Premium-Kaeufer, auch Bestandsmitglieder und Kaeufer ohne Konto,
           deshalb hier vor jeder anderen Verzweigung. Nach dem 1.11. passiert nichts. */
        if ((sub.metadata?.tier || '') === 'premium') await laufzeitAbStart(sub, '2026-11-01');
        /* Jahresstart: jetzt bezahlt, Laufzeit ab 02.01.2027 - naechste Abbuchung
           02.02. (Monat) bzw. 02.07. (6 Monate). Vor der Mail, damit dort das
           richtige Datum steht; darum danach frisch laden. Gilt fuer alle
           Kaeufer, auch ohne Konto (deshalb vor der pending-Verzweigung). */
        if (sub.metadata?.start_ab && inv.billing_reason === 'subscription_create') {
          await laufzeitAbStart(sub, sub.metadata.start_ab);
          try { sub = await stripe.subscriptions.retrieve(inv.subscription); } catch (e) {}
        }
        let userId = sub.metadata?.userId;
        const plan = sub.metadata?.plan || 'abo';
        let invEmail = (inv.customer_email || '').trim().toLowerCase();
        if (!invEmail && inv.customer) { try { const c = await stripe.customers.retrieve(inv.customer); invEmail = (c.email || '').trim().toLowerCase(); } catch (e) {} }
        // Beleg zuerst: wer bezahlt hat, bekommt seine Rechnung — auch dann,
        // wenn es noch kein Konto zu der Adresse gibt.
        if (invEmail) await sendRechnung(inv, invEmail, sub);
        if (invEmail) {
          const { data: ip } = await sb.from('profiles').select('id').ilike('email', invEmail).maybeSingle();
          if (ip) { userId = ip.id; }
          else { await addPending(sb, invEmail, stunden, sub.metadata?.start_ab ? plan + ':jahresstart' : plan, 'aktiv', false, 'inv_' + inv.id);   /* :jahresstart -> apply_pending_purchases setzt tier_ab 2027-01-02 */ return res.status(200).json({ received: true, pending: invEmail }); }
        }
        await saveCustomer(userId, inv.customer);   // Kundennummer merken
        const tier = await stufeVonAbo(sub);
        if (tier === 'community') {
          // Community: ganze Plattform frei (status=aktiv), ABER keine Live-Stunden & kein pass_until (kein Buchen).
          const dk = 'inv_' + inv.id;
          const { data: cex } = await sb.from('credit_log').select('id').eq('stripe_session_id', dk).maybeSingle();
          /* "Erste Zahlung" hing frueher an der Rechnungsnummer. Die ist aber
             jeden Monat eine neue, also war jede Verlaengerung eine "erste
             Zahlung" und die Willkommensmail ging jeden Monat erneut raus.
             Stripe sagt es selbst: subscription_create steht nur auf der
             allerersten Rechnung eines Abos, jede Verlaengerung ist
             subscription_cycle. (cex bleibt als Schutz gegen doppelt
             zugestellte Ereignisse derselben Rechnung.) */
          const ersteZahlung = (inv.billing_reason === 'subscription_create');
          if (!cex) await sb.from('credit_log').insert({ user_id: userId, change: 0, reason: 'abo:' + plan, stripe_session_id: dk });
          const abCom = await startFuer(userId, 'community');
          await sb.from('profiles').update({ status: 'aktiv', tier: 'community', tier_ab: abCom }).eq('id', userId);
          await laufzeitAbStart(sub, abCom);
          /* Beim ersten Mal begruessen. Bei jeder Verlaengerung stattdessen
             eine Zahlungsbestaetigung, die daran erinnert, die Plattform
             auch wirklich zu nutzen. */
          const { data: cp } = await sb.from('profiles').select('email,name').eq('id', userId).maybeSingle();
          if (ersteZahlung) {
            await sendCommunityWelcome((cp && cp.email) || invEmail, cp && cp.name, abCom);
          } else {
            await sendVerlaengerung((cp && cp.email) || invEmail, cp && cp.name, 'community', inv, ersteNachTest(sub, inv));
          }
        } else {
          // Premium + alte Pässe: Stunden gutschreiben (grant setzt auch pass_until fürs Buchen).
          // Beim Vorverkauf laufen die Stunden erst ab dem Starttag ab (Wartezeit wird draufgelegt).
          const abPrem = (tier === 'premium') ? await startFuer(userId, 'premium', sub.metadata?.start_ab) : null;
          /* Mitgliedschaft: kein Guthaben, nur der Pass. Altpaesse
             (testpass, gelegenheitspass, allinclusive, sparpass) haben
             kein tier und bekommen ihre Stunden wie bisher. */
          const istAbo = /premium/.test(String(tier || ''));
          /* Wie lange gilt der Pass? Frueher immer 31 Tage. Das stimmt
             beim Monatsabo und ist beim Halbjahresabo falsch: wer fuer
             sechs Monate bezahlt hat, haette nach einem Monat einen
             abgelaufenen pass_until. Der Zugang haengt zwar am tier und
             nicht am Pass, aber eine Zahl, die nicht stimmt, wandert
             frueher oder spaeter in eine Anzeige oder eine Mail.
             Darum nehmen wir die Periode, die Stripe selbst nennt. */
          const periodeEnde = sub && (sub.current_period_end
            || (sub.items && sub.items.data && sub.items.data[0] && sub.items.data[0].current_period_end));
          const passTage = (() => {
            if (!periodeEnde) return 31;
            const t = Math.ceil((periodeEnde * 1000 - Date.now()) / 86400000);
            return t > 31 ? t + 1 : 31;
          })();
          await grant(userId, istAbo ? 0 : stunden, 'abo:' + plan, 'inv_' + inv.id, passTage + tageBis(abPrem));
          /* Premium beim ersten Mal: die gewohnte Stunden-Mail. Ab der ersten
             Verlaengerung stattdessen die Zahlungsbestaetigung mit dem Hinweis,
             sich im Wochenplan eine Stunde auszusuchen. Alte Paesse behalten
             ihre Stunden-Mail, dort ist sie die eigentliche Nachricht. */
          if (tier === 'premium' && inv.billing_reason !== 'subscription_create') {
            const { data: pp } = await sb.from('profiles').select('email,name').eq('id', userId).maybeSingle();
            await sendVerlaengerung((pp && pp.email) || invEmail, pp && pp.name, 'premium', inv, ersteNachTest(sub, inv));
          } else {
            await sendPaymentMail(sub, inv);
          }
          if (tier === 'premium') {
            await sb.from('profiles').update({ status: 'aktiv', tier: 'premium', tier_ab: abPrem }).eq('id', userId);
            await laufzeitAbStart(sub, abPrem);
            await altesCommunityAboBeenden(inv.customer, sub.id);
          } else if (userId) {
            // Aus Probeschüler wird zahlendes Mitglied -> Status auf aktiv (nur wenn vorher Probeschüler)
            const { data: pr } = await sb.from('profiles').select('status').eq('id', userId).maybeSingle();
            if (pr && pr.status === 'probeschuler') {
              await sb.from('profiles').update({ status: 'aktiv' }).eq('id', userId);
            }
          }
        }
      }
    } else if (event.type === 'customer.subscription.deleted') {
      // Abo ist tatsächlich beendet (zum Periodenende): ALLE gesammelten Stunden verfallen -> 0.
      const sub = event.data.object;
      /* 12.12.2026: Doppelt abgeschlossene Abos (z. B. zweimal auf „Bezahlen“
         nach einem Fehler) werden mit metadata.duplikat=1 storniert. Dann
         darf hier NICHTS am Profil passieren – das echte Abo laeuft weiter. */
      const istDuplikat = sub.metadata?.duplikat === '1';
      if (istDuplikat) console.log('doppeltes Abo storniert, Profil bleibt unberuehrt:', sub.id);
      let userId = istDuplikat ? null : sub.metadata?.userId;

      /* Wer die Mitgliedschaft kauft, BEVOR er ein Konto hat, steht in
         pending_purchases — in der Subscription steht dann keine userId,
         und dieser Zweig lief früher ins Leere: Die Person blieb auf
         „aktiv" und behielt den Zugang. Deshalb hier zwei Auswege:
         erst über die Stripe-Kundennummer, dann über die E-Mail. */
      if (!istDuplikat && !userId && sub.customer) {
        const { data: viaKunde } = await sb.from('profiles')
          .select('id').eq('stripe_customer_id', sub.customer).maybeSingle();
        if (viaKunde) userId = viaKunde.id;
      }
      if (!istDuplikat && !userId && sub.customer && process.env.STRIPE_SECRET_KEY) {
        try {
          const kunde = await stripe.customers.retrieve(sub.customer);
          const mail = kunde && kunde.email;
          if (mail) {
            const { data: viaMail } = await sb.from('profiles')
              .select('id').ilike('email', mail).maybeSingle();
            if (viaMail) {
              userId = viaMail.id;
              /* Nur setzen, wenn noch keine Kundennummer da ist – sonst
                 ueberschreibt ein zweiter Stripe-Kunde mit derselben Mail
                 die Nummer des laufenden Abos. */
              await sb.from('profiles').update({ stripe_customer_id: sub.customer }).eq('id', userId).is('stripe_customer_id', null);
            }
          }
        } catch (e) { console.error('kunde nachschlagen', e && e.message); }
      }

      if (userId) {
        const dk = 'subdel_' + sub.id;
        const { data: already } = await sb.from('credit_log').select('id').eq('stripe_session_id', dk).maybeSingle();
        if (!already) {
          const { data: p } = await sb.from('profiles').select('credits,email,name,pass_until').eq('id', userId).maybeSingle();
          const cur = p?.credits || 0;
          if (cur > 0) {
            await sb.from('credit_log').insert({ user_id: userId, change: -cur, reason: 'abo_gekuendigt_verfall', stripe_session_id: dk });
          }
          // Guthaben auf 0, Mitgliedschaft beenden
          /* Frueher stand hier: nur schliessen, wenn sub.metadata.tier
             'community' oder 'premium' ist. Bei Premium Plus, bei den
             alten Paessen und bei jedem von Hand in Stripe angelegten
             Abo fehlt dieses Feld — die Person blieb dann auf 'aktiv'
             und behielt den vollen Zugang, obwohl sie gekuendigt hatte.
             Jetzt gilt Julias Regel ohne Ausnahme: Zugang nur, solange
             ein gueltiges Abo oder Guthaben da ist.

             Zwei Gruende sprechen weiter dagegen zu schliessen, und die
             werden vorher geprueft: ein ZWEITES laufendes Abo (wer vom
             Monats- aufs Jahresabo wechselt, kuendigt das alte) und ein
             Pass, der noch laeuft. */
          let nochGueltig = null;
          if (p?.pass_until && new Date(p.pass_until) > new Date()) {
            nochGueltig = 'pass_until ' + String(p.pass_until).slice(0, 10);
          }
          if (!nochGueltig && sub.customer && process.env.STRIPE_SECRET_KEY) {
            try {
              const andere = await stripe.subscriptions.list({ customer: sub.customer, status: 'all', limit: 20 });
              const lebt = (andere.data || []).find(a =>
                a.id !== sub.id && ['active', 'trialing', 'past_due'].includes(a.status));
              if (lebt) nochGueltig = 'zweites Abo ' + lebt.id + ' (' + lebt.status + ')';
            } catch (e) { console.error('zweitabo pruefen', e && e.message); }
          }
          /* Auch bei ANDEREN Stripe-Kunden mit derselben E-Mail nachsehen
             (dieselbe Person kann zwei Kundennummern haben). */
          if (!nochGueltig && p?.email && process.env.STRIPE_SECRET_KEY) {
            try {
              const kunden = await stripe.customers.list({ email: p.email, limit: 10 });
              for (const k of (kunden.data || [])) {
                if (k.id === sub.customer) continue;
                const subs = await stripe.subscriptions.list({ customer: k.id, status: 'all', limit: 20 });
                const lebt = (subs.data || []).find(a => ['active', 'trialing', 'past_due'].includes(a.status));
                if (lebt) { nochGueltig = 'Abo bei anderem Kunden ' + lebt.id + ' (' + lebt.status + ')'; break; }
              }
            } catch (e) { console.error('zweitkunde pruefen', e && e.message); }
          }

          const endPatch = nochGueltig
            ? {}
            /* 12.12.: 'inaktiv' ist in profiles nicht erlaubt (profiles_status_chk) –
               das Schliessen scheiterte deshalb still. So wie der Abgleich auch: 'gekuendigt'. */
            : { credits: 0, pass_until: new Date().toISOString(), status: 'gekuendigt', tier: null };
          if (nochGueltig) console.log('abo beendet, Zugang bleibt:', nochGueltig);
          if (Object.keys(endPatch).length) {
            const { error: eErr } = await sb.from('profiles').update(endPatch).eq('id', userId);
            if (eErr) console.error('zugang schliessen', eErr.message);
            else await sb.from('zugang_log').insert({
              user_id: userId, email: p?.email, aktion: 'zugang_geschlossen',
              grund: 'Abo gekuendigt (Stripe: customer.subscription.deleted)',
              vorher: { credits: cur, pass_until: p?.pass_until || null }, nachher: endPatch
            });
          }
          // „Schade, dass du gehst" – Abschieds-/Feedback-Mail
          if (!nochGueltig && p?.email) await sendGoodbyeMail(p.email, p.name);
        }
      }
    }
  } catch (e) {
    console.error('webhook handler', e);
    return res.status(500).json({ error: String(e.message || e) }); // Stripe wiederholt dann
  }

  return res.status(200).json({ received: true });
}
