// ---------------------------------------------------------------------------
// Einmal-Mail an die Warteliste: die Community ist ab sofort buchbar.
//
// Zwei Fassungen, weil die Leute Verschiedenes wollten:
//   Community-Interessierte -> "Die Warteliste ist vorbei, du kannst sofort rein"
//   Premium-Interessierte   -> "Dein Platz fuer den 1.11. steht — bis dahin gibt
//                               es die Community schon"
//
// Sicherungen: doppelte Adressen fliegen raus, wer schon Mitglied ist bekommt
// nichts, und jede verschickte Mail wird in email_log vermerkt (kind 'wl_start').
// Ein zweiter Aufruf schickt also niemandem dieselbe Mail noch einmal.
//
// Aufruf:  POST /api/warteliste-community            -> echter Versand
//          POST /api/warteliste-community?dry=1      -> nur zeigen, wer dran waere
//          POST /api/warteliste-community?test=a@b.c -> beide Fassungen nur dorthin
// ---------------------------------------------------------------------------
import { createClient } from '@supabase/supabase-js';
import { rahmen, titel, kicker, absatz, karte, knopf as mKnopf, gruss } from './_mail-design.js';

const SITE = process.env.SITE_URL || 'https://www.deutschoderwas-club.de';
const ABSENDER = process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de';

/* 16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js). */
const KASTEN = (inhalt) => karte(inhalt);

function huelle({ eyebrow, h1, absaetze, knopf, link, ps }) {
  const text = absaetze.map((a) => a.startsWith('<table') ? a : absatz(a)).join('');
  return rahmen({
    vorschau: h1,
    inhalt: kicker(eyebrow) + titel(h1) + text + mKnopf(knopf, link)
      + (ps ? absatz(ps) : '')
      + absatz('Bis gleich!') + gruss(),
  });
}

function mailCommunity(hallo) {
  return {
    subject: 'Es ist so weit \u{1F49B} der Lernclub ist offen',
    html: huelle({
      eyebrow: 'Die Warteliste ist vorbei',
      h1: 'Der Lernclub ist offen 💛',
      absaetze: [
        hallo,
        'du stehst seit ein paar Tagen auf der Warteliste &ndash; und jetzt kann ich dir endlich schreiben: <b>der Lernclub ist offen.</b> Ab sofort, ohne Wartezeit.',
        KASTEN('Die ganze Kursbibliothek <b>A1 bis C1</b><br>Vokabeltrainer, regelm&auml;&szlig;iger Podcast und &Uuml;bungen<br><b>Community-Chat</b> mit den anderen Lernenden<br><b>Amanda</b> beantwortet dir rund um die Uhr jede Frage'),
        '<b>12 &euro; im Monat</b> bei j&auml;hrlicher Zahlung, 16 &euro; wenn du monatlich zahlst. K&uuml;ndbar, wann du willst.',
      ],
      knopf: '💛 Jetzt Mitglied werden',
      link: SITE + '/#preise',
      ps: 'Du bist in zwei Minuten drin und kannst heute noch anfangen.',
    }),
  };
}

function mailPremium(hallo) {
  return {
    subject: 'Der Sprechclub startet am 1. November – aber du musst nicht warten',
    html: huelle({
      eyebrow: 'Dein Platz ist sicher',
      h1: 'Der Sprechclub startet am 1. November',
      absaetze: [
        hallo,
        'kurze Nachricht zu deinem Platz auf der Warteliste: <b>der Sprechclub startet am 1. November.</b> Du stehst drauf, ich melde mich rechtzeitig bei dir &ndash; du musst nichts tun.',
        'Eins wollte ich dir aber schon jetzt sagen: alles, was im Sprechclub drin ist &ndash; au&szlig;er dem Sprechen am Abend &ndash; gibt es <b>ab sofort</b> im Lernclub.',
        KASTEN('Kursbibliothek <b>A1 bis C1</b>, Vokabeltrainer, Podcast<br>Community-Chat und <b>Amanda</b> rund um die Uhr<br><b>12 &euro; im Monat</b> &middot; jederzeit k&uuml;ndbar'),
        'Im November wechselst du mit einem Klick zum Sprechclub &ndash; und alles, was du bis dahin gelernt hast, bleibt.',
      ],
      knopf: '💛 Jetzt im Lernclub anfangen',
      link: SITE + '/#preise',
      ps: 'Wenn du lieber bis November wartest, ist das auch v&ouml;llig in Ordnung &ndash; dein Platz bleibt.',
    }),
  };
}

async function schicke(email, name, brief) {
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: 'deutschoderwas club', email: ABSENDER },
      replyTo: { name: 'Julia', email: ABSENDER },
      to: [{ email, name: name || undefined }],
      subject: brief.subject,
      htmlContent: brief.html,
    }),
  });
  if (!r.ok) { console.error('wl brevo', email, r.status, await r.text()); return false; }
  return true;
}


/* ---------------------------------------------------------------------------
   STILLGELEGT seit dem 31.10.2026.

   Diese Rundmail war fuer EINEN Tag gedacht: "die Community ist jetzt
   offen". Sie ist gelaufen. Liegen geblieben ist eine Adresse ohne
   jede Pruefung — kein Schluessel, kein Admin-Token, nicht einmal eine
   Methodenpruefung. Ein einziger Aufruf von aussen haette ab dem
   1.11. an 207 Menschen geschrieben, der Club sei offen, waehrend die
   Tueren zu sind.

   Darum steht hier jetzt ein Riegel statt einer Bedingung: nicht "wenn
   ein Schluessel gesetzt ist", denn ein leerer Schluessel macht so
   eine Pruefung wirkungslos. Zum Wiederverwenden den Schalter unten
   auf false setzen UND vorher eine echte Zugangspruefung einbauen.
--------------------------------------------------------------------------- */
const STILLGELEGT = true;
export default async function handler(req, res) {
  if (STILLGELEGT) return res.status(410).json({ ok: false,
    grund: 'stillgelegt',
    hinweis: 'Diese einmalige Rundmail ist gelaufen und bewusst abgeschaltet. Siehe Kommentar in api/warteliste-community.js.' });

  if (!process.env.BREVO_API_KEY) return res.status(200).json({ ok: false, skipped: 'BREVO_API_KEY fehlt' });
  const sb = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

  const test = String(req.query.test || '').trim().toLowerCase();
  const trocken = String(req.query.dry || '') === '1';

  // Testlauf: beide Fassungen gehen nur an die eine Adresse.
  if (test) {
    const a = await schicke(test, 'Julia', mailCommunity('Hallo Julia,'));
    const b = await schicke(test, 'Julia', mailPremium('Hallo Julia,'));
    return res.status(200).json({ ok: true, test, community: a, premium: b });
  }

  const { data: leads } = await sb.from('leads').select('id,name,email,tarif').order('created_at');
  const { data: schon } = await sb.from('email_log').select('ref').eq('kind', 'wl_start');
  const gesendet = new Set((schon || []).map((z) => String(z.ref || '').toLowerCase()));

  // Wer schon Mitglied ist, bekommt keine Werbung fuer das, was er hat.
  const { data: mitglieder } = await sb.from('profiles').select('email,tier');
  const istMitglied = new Set(
    (mitglieder || []).filter((p) => ['community', 'premium', 'premium_plus'].includes(p.tier || ''))
      .map((p) => String(p.email || '').toLowerCase())
  );

  const gesehen = new Set();
  const ziele = [];
  for (const l of leads || []) {
    const mail = String(l.email || '').trim().toLowerCase();
    if (!mail || !mail.includes('@')) continue;
    if (gesehen.has(mail)) continue;            // dieselbe Adresse steht mehrfach drin
    gesehen.add(mail);
    if (gesendet.has(mail)) continue;           // hat die Mail schon bekommen
    if (istMitglied.has(mail)) continue;        // ist schon dabei
    const t = String(l.tarif || '').toLowerCase();
    // "Premium / Community" zaehlt als Community — die kann sie sofort haben.
    const fassung = t.includes('community') ? 'community' : 'premium';
    ziele.push({ email: mail, name: (l.name || '').trim(), fassung });
  }

  if (trocken) {
    return res.status(200).json({
      ok: true, dry: true, anzahl: ziele.length,
      community: ziele.filter((z) => z.fassung === 'community').map((z) => z.email),
      premium: ziele.filter((z) => z.fassung === 'premium').map((z) => z.email),
    });
  }

  let ok = 0, fehler = 0;
  for (const z of ziele) {
    const vorname = (z.name.split(/\s+/)[0] || '').trim();
    const hallo = vorname ? `Hallo ${vorname},` : 'Hallo,';
    const brief = z.fassung === 'community' ? mailCommunity(hallo) : mailPremium(hallo);
    const gut = await schicke(z.email, z.name, brief);
    if (gut) {
      ok++;
      await sb.from('email_log').insert({ kind: 'wl_start', ref: z.email });
    } else fehler++;
    await new Promise((w) => setTimeout(w, 120));   // Brevo nicht ueberfahren
  }
  return res.status(200).json({ ok: true, gesendet: ok, fehler, gesamt: ziele.length });
}
