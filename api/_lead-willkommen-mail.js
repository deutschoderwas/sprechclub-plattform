import { rahmen, titel, kicker, absatz, zuruf, karte, etikett, knopf, liste, gruss, esc as mEsc, FARBE } from './_mail-design.js';
// ============================================================
//  deutschoderwas club — die Willkommensmail für neue Leads
//
//  Wer sich einträgt, soll nicht warten, bis jemand Zeit hat.
//  Diese Mail geht sofort raus: die Türen sind offen, der
//  Frühbucherpreis läuft bis zum 31. Oktober, hier ist der Link.
//
//  Benutzt wird sie an zwei Stellen:
//    api/waitlist.js          — sofort beim Eintragen
//    api/lead-willkommen.js   — als Netz, alle zehn Minuten
//
//  email_log (kind:'lead_willkommen', ref:<lead-id oder E-Mail>)
//  sorgt dafür, dass niemand sie zweimal bekommt.
// ============================================================

const esc = (s) => String(s == null ? '' : s)
  .replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));

/* Der Fruehbucherpreis laeuft bis zum 31. Oktober 2026. Danach darf
   in dieser Mail kein Rabatt mehr stehen — sie geht automatisch an
   jeden neuen Lead, und eine Mail, die einen abgelaufenen Rabatt
   verspricht, ist ein gebrochenes Versprechen. Deshalb entscheidet
   das Datum, nicht ein Mensch. */
export const RABATT_ENDE = Date.parse('2026-11-01T00:00:00+01:00');
export const rabattLaeuft = (jetzt = Date.now()) => jetzt < RABATT_ENDE;

/* Ab dem 1. November sind die Tueren zu.

   Julia, 31.10.2026: "Am 31.10 um Mitternacht schliesse ich die
   Tueren fuer den Sprechclub ... die Willkommensmail muss dann so
   lauten, dass sich bald die Tueren fuer den Sprechclub wieder
   oeffnen, diesmal mit NOCH MEHR Live Unterricht und noch mehr
   Flexibilitaet. Solange kannst du in Ruhe die Lernplattform nutzen
   (Community Mitgliedschaft) und dann einfach upgraden, wenn ich die
   Tueren wieder oeffne."

   Ohne diese Weiche haette ab morgen jeder neue Eintrag eine Mail
   bekommen, die einen Platz anbietet, den es gerade nicht gibt —
   mit Preis und Kaufknopf. Das Datum entscheidet, nicht ein Mensch.

   WENN DIE TUEREN WIEDER AUFGEHEN: TUEREN_AUF auf das Datum setzen
   (im Dezember). Dann faellt die Mail von selbst auf die
   normale Fassung zum regulaeren Preis zurueck. Dasselbe Datum steht
   in index.html als window.TUEREN_AUF. */
/* Die Rechnung selbst steht in api/_tueren.js — eine Stelle fuer
   Kasse, Seite und Mail, damit nicht eine davon vergessen wird. */
import { tuerenZu, aktionLaeuft, AKTION_PREIS, AKTION_ALT,
         AKTION_PREIS_6M, AKTION_ALT_6M, AKTION_BIS } from './_tueren.js';
export { TUEREN_ZU_AB, TUEREN_AUF, tuerenZu } from './_tueren.js';

export function willkommenBetreff(jetzt = Date.now()) {
  /* Julia, 23.11.2026: "Ab dem 01.12 bekommt jeder eine andere
     Willkommensmail und zwar, danke, dass du dich fuer den Sprechclub
     interessierst. Wir oeffnen die Tueren mit einem schoenen Rabatt
     kurz vor Weihnachten. Bis dahin kannst du die Lernplattform
     nutzen." */
  if (tuerenZu(jetzt)) return 'Danke, dass du dich für den Sprechclub interessierst';
  /* Julia, 23.11.2026: "alle die sich auf die Warteliste eintragen ab
     heute bis zum 30.11 erhalten eine andere Willkommensmail. Sie
     bekommen die Mail: Schön, dass du dich für den Sprechclub
     interessierst. (anmelden)" */
  if (aktionLaeuft(jetzt)) return 'Schön, dass du dich für den Sprechclub interessierst';
  return 'Du musst nicht warten — der Sprechclub ist offen';
}

export function willkommenHtml(vorname, jetzt = Date.now()) {
  /* 09.12.2026: deutschoderwas-Maildesign. Nur noch zwei Fassungen:
     Tueren zu (Warteliste) und Tueren offen (3 Tage testen). Die alten
     Fassungen „Start 1. November“ / Black Week / Oktober-Rabatt sind
     vorbei und standen sonst ab dem 10.12. wieder in der Mail. */
  const v = vorname || 'du';
  const zu = tuerenZu(jetzt);
  const lernclub = karte(`<b>${zu ? 'Bis dahin musst du nicht warten:' : 'Die ganze Lernplattform ist dabei:'}</b> Kurse von A1 bis C1, Übungen, Podcast, Vokabeltrainer und Amanda, mit der du sprechen kannst, wann du willst.${zu ? ' Das ist der <b>Lernclub</b> für 16&nbsp;€ im Monat, monatlich kündbar – wenn die Türen aufgehen, wechselst du mit einem Klick zum Sprechclub.' : ''}`, FARBE.tuerkis, FARBE.soft);
  if (zu) return rahmen({
    vorschau: 'Du stehst auf der Liste – wir sagen dir Bescheid, sobald die Anmeldung wieder offen ist.',
    grund: 'Du bekommst diese Mail, weil du dich auf die Warteliste für den Sprechclub eingetragen hast. Keine weiteren Mails? Antworte kurz mit „Stopp“.',
    inhalt: kicker('Warteliste Sprechclub') + titel(`Schön, dass du da bist, *${v}!*`) + zuruf('Du stehst auf der Liste!')
      + absatz('Die Anmeldung für den Sprechclub ist immer nur für eine bestimmte Zeit offen, weil wir begrenzte Plätze haben. <b>Wir sagen dir rechtzeitig Bescheid</b>, damit du deinen Platz sicher bekommst – du musst nichts weiter tun.')
      + karte('<b style="font-size:16px">Das erwartet dich im Sprechclub</b>' + liste(['Jeden Tag live sprechen – Montag bis Sonntag', 'Kleine Gruppen mit echten Lehrern', 'Mitschrift und Nachbereitung nach jeder Stunde', '3 Tage kostenlos testen']), FARBE.rot)
      + lernclub + knopf('Lernclub ansehen', 'https://www.deutschoderwas-club.de/preise') + gruss(),
  });
  return rahmen({
    vorschau: 'Der Sprechclub ist offen – teste ihn 3 Tage kostenlos.',
    grund: 'Du bekommst diese Mail, weil du dich für den Sprechclub eingetragen hast. Keine weiteren Mails? Antworte kurz mit „Stopp“.',
    inhalt: kicker('Sprechclub') + titel(`Schön, dass du da bist, ${v}. Jetzt wird *gesprochen!*`)
      + absatz('Du musst nicht warten: Die Anmeldung ist offen. Sobald du dabei bist, kannst du deine erste Stunde <b>sofort buchen</b>.')
      + karte('<b style="font-size:16px">So läuft der Sprechclub</b>' + liste(['Jeden Tag live sprechen – Montag bis Sonntag, du suchst dir die Zeit aus', 'Kleine Gruppen mit echten Lehrern', '<b>3 Tage kostenlos testen</b>, danach 139&nbsp;€ im Monat, monatlich kündbar']), FARBE.rot)
      + lernclub + knopf('Sprechclub 3 Tage testen', 'https://www.deutschoderwas-club.de/preise', 'rot') + gruss(),
  });
}

/* Schickt die Mail genau einmal. `ref` ist die Lead-Nummer, sonst die
   Adresse — email_log laesst keinen zweiten Eintrag zu, und ohne
   Eintrag geht keine Mail raus. */
/* Jeder Mensch auf der Liste gehoert auch in Brevo - sonst erreicht
   ihn die naechste Rundmail nicht. Ueber api/waitlist.js passiert das
   schon beim Eintragen; dieser Weg hier faengt alle anderen ab: aus
   dem Google-Formular nachgetragene, von Hand angelegte, importierte. */
export async function brevoListe(lead) {
  if (!process.env.BREVO_API_KEY) return false;
  const email = String(lead && lead.email || '').trim().toLowerCase();
  if (!email) return false;
  /* Fuer 83 der 186 Leads war hier 0 herausgekommen, weil weder
     BREVO_WAITLIST_LIST_ID noch BREVO_LIST_ID gesetzt sind. Der
     Kontakt wurde dann ohne Liste angelegt — in Brevo vorhanden,
     aber von keiner Kampagne erreichbar. Deshalb steht die Liste
     jetzt als Standard im Code; die Einstellung kann sie weiter
     ueberschreiben, aber sie muss nicht mehr da sein.
     14 = "Sprechclub Interessenten". */
  const LISTE_STANDARD = 14;
  const liste = Number(process.env.BREVO_WAITLIST_LIST_ID || process.env.BREVO_LIST_ID || LISTE_STANDARD);
  const name = String(lead.name || '').trim();
  const vorname = (name.split(/\s+/)[0] || name) || email.split('@')[0];
  try {
    const r = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        updateEnabled: true,
        attributes: Object.assign(
          { VORNAME: vorname, NAME: name || vorname, QUELLE: String(lead.quelle || 'warteliste') },
          lead.niveau ? { NIVEAU: lead.niveau } : {},
          lead.whatsapp ? { WHATSAPP: String(lead.whatsapp).replace(/\D/g, '') } : {}
        ),
        listIds: liste ? [liste] : undefined,
      }),
    });
    return r.ok || r.status === 204;
  } catch (e) { return false; }
}

export async function willkommenSenden(sb, lead) {
  const email = String(lead && lead.email || '').trim().toLowerCase();
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, grund: 'keine_adresse' };
  if (!process.env.BREVO_API_KEY) return { ok: false, grund: 'kein_brevo_schluessel' };

  /* Als Kennzeichen dient die Adresse, nicht die Lead-Nummer: wer sich
     zweimal eintraegt — einmal auf der Seite, einmal im Formular —
     bekommt die Mail trotzdem nur ein einziges Mal. */
  const ref = email.slice(0, 120);
  /* Steht in der Lead-Liste schon ein mail_at, hat die Person bereits
     eine Mail von uns - dann nichts schicken, egal was im Log steht. */
  try {
    const { data: da } = await sb.from('leads').select('mail_at').ilike('email', email).not('mail_at', 'is', null).limit(1);
    if (da && da.length) return { ok: false, grund: 'schon_geschickt' };
  } catch (e) { /* im Zweifel weiter - das Log faengt Doppelte ohnehin ab */ }
  const { error: logErr } = await sb.from('email_log').insert({ kind: 'lead_willkommen', ref });
  if (logErr) return { ok: false, grund: 'schon_geschickt' };

  const vorname = (String(lead.name || '').trim().split(/\s+/)[0]) || email.split('@')[0];

  /* Erst auf die Liste, dann die Mail. Wer die Willkommensmail bekommt,
     soll auch die naechste Rundmail bekommen. */
  await brevoListe(lead);

  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sender: { name: 'Julia · deutschoderwas club', email: process.env.BREVO_SENDER_EMAIL || 'deutschlernen@deutschoderwas.de' },
        replyTo: { email: process.env.ADMIN_EMAIL || 'deutschoderwas@gmail.com', name: 'Julia' },
        to: [{ email, name: String(lead.name || vorname).slice(0, 120) }],
        subject: willkommenBetreff(),
        htmlContent: willkommenHtml(vorname),
      }),
    });
    if (!r.ok) {
      /* Ging die Mail nicht raus, darf der Eintrag nicht stehen bleiben —
         sonst versucht es das Netz nachher nie wieder. */
      await sb.from('email_log').delete().eq('kind', 'lead_willkommen').eq('ref', ref);
      const t = await r.text();
      return { ok: false, grund: 'brevo_' + r.status, detail: t.slice(0, 160) };
    }
  } catch (e) {
    await sb.from('email_log').delete().eq('kind', 'lead_willkommen').eq('ref', ref);
    return { ok: false, grund: 'netz', detail: String(e).slice(0, 160) };
  }
  /* Zwei Markierungen, die nichts voneinander wissen, verschicken
     dieselbe Mail zweimal - genau das ist am 01.10. passiert. Deshalb
     setzt der Versand jetzt BEIDE: den Eintrag in email_log und
     leads.mail_at. */
  try { await sb.from('leads').update({ mail_at: new Date().toISOString() }).ilike('email', email); }
  catch (e) { /* die Mail ist raus, das Log steht - mehr muss nicht klappen */ }
  return { ok: true };
}
