// api/_testzeit-mail.js - Mails zur 3-Tage-Testzeit Sprechclub (ab 1.12.2026).
// Julia, 26.11.2026: "Das muss ganz klar vermerkt werden, so dass die Schueler
// wissen, dass sie nur 3 Tage kostenlosen Zugang haben." Darum steht das
// Abbuchungsdatum in jeder Mail ausgeschrieben, dazu der Weg zum Kuendigen.
// Unterstrich am Anfang: Vercel macht daraus keine eigene Adresse.
import Stripe from 'stripe';
import { testzeitAktiv } from './_tueren.js';

import { rahmen, titel, kicker, absatz, zuruf, karte, etikett, knopf, gruss, esc as mEsc, FARBE } from './_mail-design.js';
export const KUENDIGEN_LINK = 'https://www.deutschoderwas-club.de/konto.html#abo';
export const KUENDIGEN_PORTAL = 'https://billing.stripe.com/p/login/cNi8wP2DQcez5av6Yd5Rm00';

export function datumLang(sek) {
  try {
    return new Date(sek * 1000).toLocaleDateString('de-DE',
      { timeZone: 'Europe/Berlin', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  } catch (e) { return ''; }
}

export function testzeitMailHtml({ hallo, kicker: k, titel: t, absaetze, knopfText, knopfLink }) {
  /* 09.12.2026: deutschoderwas-Maildesign (api/_mail-design.js). Text unverändert.
     Der Hinweis „kündigen, sonst Monatsabo“ steht zusätzlich als rote Karte. */
  const istStart = /gestartet/i.test(k || '');
  return rahmen({
    vorschau: istStart ? 'Deine 3 kostenlosen Tage laufen – wichtig: vorher kündigen, wenn du nicht weitermachen willst.'
                       : 'Morgen wird abgebucht – wenn du nicht weitermachen willst, kündige heute.',
    grund: 'Du bekommst diese Mail, weil du den Sprechclub 3 Tage kostenlos testest.',
    inhalt: kicker(k, istStart ? FARBE.tuerkisDunkel : FARBE.rot) + titel(istStart ? t.replace('Sprechclub', '*Sprechclub*') : t.replace(/(\d+ €)/, '*$1*'))
      + absatz(hallo)
      + absaetze.map(x => absatz(x)).join('')
      + karte('<b>Kein Abo gewollt?</b> Dann kündige <b>innerhalb der 3 Tage</b> in deinem Schülerbereich unter „Mein Abo“ – mit wenigen Klicks. Sonst wird daraus automatisch ein Abo.', FARBE.rot, '#FDECEA')
      + knopf(knopfText, knopfLink, istStart ? 'gold' : 'rot')
      + (istStart ? zuruf('Viel Spaß beim Sprechen!', FARBE.tuerkisDunkel) : '')
      + gruss(),
  });
}


/* art: 'start' (direkt nach dem Abschluss) oder 'erinnerung' (24 h vor der Abbuchung).
   to: { email, name }   daten: { trialEndSek, preis, monate } */
export async function testzeitMail(art, to, daten) {
  try {
    if (!to || !to.email || !process.env.BREVO_API_KEY) return false;
    const vorname = ((to.name || '').trim().split(' ')[0]) || '';
    const hallo = vorname ? `Hallo ${vorname},` : 'Hallo,';
    const datum = datumLang(daten.trialEndSek);
    const preis = daten.preis || 139;
    const rhythmus = daten.monate === 6 ? 'danach alle 6 Monate' : 'danach jeden Monat';
    const start = art === 'start';
    const html = testzeitMailHtml(start ? {
      hallo,
      kicker: 'Deine 3 Tage sind gestartet',
      titel: 'Willkommen im Sprechclub!',
      absaetze: [
        /* 09.12.2026 Julia: „… dass sie 3 Tage lang den Sprechclub besuchen können und die ganze Plattform nutzen,
           nach den 3 Tagen, wenn man nicht kündigt, wird ein Abo daraus und verlängert sich jeden Monat.
           Wir hoffen, dass es dir gefällt …“ */
        `schön, dass du dabei bist! Ab jetzt kannst du <b>3 Tage lang kostenlos</b> den Sprechclub besuchen und <b>die ganze Plattform nutzen</b>: Stunden buchen, jeden Tag live sprechen, Kurse, Podcast, Vokabeltrainer und Amanda.`,
        `<b>Wichtig:</b> Wenn du in diesen 3 Tagen nicht kündigst, wird daraus am <b>${datum}</b> automatisch ein Abo. Wir buchen dann <b>${preis} &euro;</b> ab, und das Abo verlängert sich ${daten.monate === 6 ? 'jeweils alle 6 Monate' : 'jeden Monat'} – bis du kündigst.`,
        `Du willst nicht weitermachen? Dann kündige <b>vor dem ${datum}</b> in deinem Schülerbereich unter „Mein Abo“ – mit wenigen Klicks. Dann zahlst du nichts. Einen Tag vorher erinnern wir dich noch einmal per Mail.`,
        `Wir hoffen, dass es dir bei uns gefällt und du lange Mitglied bleibst – damit wir gemeinsam Deutsch sprechen! Am besten buchst du jetzt gleich deine erste Stunde.`
      ],
      knopfText: 'Erste Stunde buchen',
      knopfLink: 'https://www.deutschoderwas-club.de/konto.html#kalender'
    } : {
      hallo,
      kicker: 'Deine Testzeit endet morgen',
      titel: `Morgen buchen wir ${preis} € ab`,
      absaetze: [
        `deine 3 kostenlosen Tage im Sprechclub sind fast vorbei.`,
        `<b>Morgen, am ${datum}, buchen wir ${preis} &euro; ab</b>, ${rhythmus}.`,
        `Du willst weitermachen? Dann musst du nichts tun.`,
        `Du willst aufhören? Dann kündige jetzt, vor dem ${datum}:`
      ],
      knopfText: 'Hier kündigen',
      knopfLink: KUENDIGEN_LINK
    });
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { name: 'Julia', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        to: [ { email: to.email, name: to.name || undefined } ],
        subject: start
          ? `Deine 3 Tage Sprechclub laufen – Abbuchung am ${datum}`
          : `Morgen am ${datum}: Abbuchung ${preis} € für den Sprechclub`,
        htmlContent: html,
      }),
    });
    if (!r.ok) { console.error('testzeit mail fail', art, r.status, await r.text()); return false; }
    return true;
  } catch (e) { console.error('testzeit mail err', art, e); return false; }
}

/* Erinnerung 24 Stunden vor der ersten Abbuchung. Laeuft stuendlich mit
   api/send-reminders (dort ganz oben aufgerufen) und ist zusaetzlich unter
   /api/testzeit-erinnerung erreichbar. Jede Person bekommt sie genau einmal
   (Merker testzeit_erinnert=1 in den Abo-Metadaten bei Stripe). Wer schon
   gekuendigt hat, bekommt nichts. Vor dem 1.12.2026 passiert gar nichts. */
export async function erinnerungenSenden() {
  const ergebnis = { geprueft: 0, gesendet: 0, uebersprungen: 0 };
  if (!testzeitAktiv() || !process.env.STRIPE_SECRET_KEY) return ergebnis;
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const jetzt = Math.floor(Date.now() / 1000);
  const FENSTER = 25 * 3600;
  for await (const sub of stripe.subscriptions.list({ status: 'trialing', limit: 100 })) {
    ergebnis.geprueft++;
    const md = sub.metadata || {};
    if (!md.testzeit || md.testzeit_erinnert === '1') continue;
    if (sub.cancel_at_period_end || sub.cancel_at) { ergebnis.uebersprungen++; continue; }
    const rest = (sub.trial_end || 0) - jetzt;
    if (rest <= 0 || rest > FENSTER) continue;
    let email = '', name = '';
    try {
      const kunde = await stripe.customers.retrieve(sub.customer);
      email = kunde && kunde.email; name = (kunde && kunde.name) || '';
    } catch (e) { console.error('testzeit kunde', e && e.message); }
    const it = sub.items && sub.items.data && sub.items.data[0];
    const preis = (it && it.price && it.price.unit_amount) ? Math.round(it.price.unit_amount / 100) : 139;
    const monate = (it && it.price && it.price.recurring && it.price.recurring.interval_count) || 1;
    if (await testzeitMail('erinnerung', { email, name }, { trialEndSek: sub.trial_end, preis, monate })) {
      await stripe.subscriptions.update(sub.id, { metadata: { testzeit_erinnert: '1' } });
      ergebnis.gesendet++;
    }
  }
  return ergebnis;
}
