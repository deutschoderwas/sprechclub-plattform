// ============================================================
//  "Deine Zahlung ist angekommen" — die Bestaetigung, die nie kam
//
//  Vom 16. bis zum 19.10.2026 war /api/stripe-webhook tot (eine Zeile
//  Muell am Dateiende). Wer in diesen drei Tagen gekauft hat, bekam
//  keine Kaufbestaetigung, keine Mitgliedschaft und keinen Zugang —
//  bis es von Hand nachgetragen wurde.
//
//  Julia, 19.10.2026: "dann kannst du denen die neue Mail schicken,
//  dass wir einen technischen Fehler hatten."
//
//  Der Ton: einmal gerade sagen, was war, und dann zur Sache. Kein
//  langes Bedauern — die Leute wollen wissen, dass ihr Platz da ist
//  und wann abgebucht wird. Genau das steht drin, mit Datum.
// ============================================================

import { rahmen, titel, absatz, karte, knopf, liste, FARBE } from './_mail-design.js';

const esc = (s) => String(s == null ? '' : s)
  .replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));

const SEITE = 'https://www.deutschoderwas-club.de';

export function nachzueglerDatum(iso) {
  try {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('de-DE', {
      timeZone: 'Europe/Berlin', day: 'numeric', month: 'long', year: 'numeric',
    });
  } catch (e) { return ''; }
}

export function nachzueglerBetreff() {
  return 'Deine Zahlung ist angekommen — und eine Entschuldigung 💛';
}

/* 16.12.2026: im schlichten Newsletter-Design (api/_mail-design.js).
   Texte unveraendert; keine farbigen Kaesten mehr, kein eigener Fuss. */
export function nachzueglerHtml(vorname, tier, gekauftAm, naechsteZahlung) {
  const vRoh = (vorname || '').trim().split(' ')[0] || 'du';
  const premium = tier !== 'community';
  const name = premium ? 'Premium' : 'Community';
  const gekauft = esc(gekauftAm || '');
  const naechste = esc(naechsteZahlung || '');

  const was = premium
    ? [`<b>Der Sprechclub startet am 1. November.</b> Dann sprichst du jeden Tag LIVE mit einem Lehrer, so oft du willst.`,
       `<b>Vorbuchen geht schon jetzt</b> — such dir deine Stunden ab dem 1. November aus.`,
       `Die ganze Lernplattform ist ab sofort offen: Kurse von A1 bis C1, Übungen, Podcast und Amanda.`]
    : [`Die ganze Lernplattform ist ab sofort offen: Kursbibliothek von A1 bis C2, Vokabeltrainer, Podcast, die Community und Amanda.`];

  return rahmen({
    vorschau: 'Deine Zahlung ist angekommen',
    titelTag: 'Deine Zahlung ist angekommen',
    inhalt:
      titel(`${vRoh}, dein Platz ist sicher.`) +
      absatz(`Deine Zahlung ${gekauft ? 'vom <strong>' + gekauft + '</strong> ' : ''}ist angekommen, und deine
      <strong>${esc(name)}-Mitgliedschaft</strong> ist aktiv.`) +
      karte(`<b>Und eine Entschuldigung dazu:</b> Bei uns gab es einen technischen Fehler, und deshalb
          hast du nach dem Kauf keine Bestätigung bekommen. Dein Geld war die ganze Zeit angekommen —
          nur unsere Nachricht an dich nicht. Das tut mir leid, und es ist behoben.`) +
      absatz('<b>Das hast du jetzt:</b>', 'margin-bottom:6px') +
      liste(was) +
      (naechste
        ? karte(`<b>Die nächste Abbuchung ist am ${naechste}.</b><br>
          <span style="color:${FARBE.grau}">Vorher wird dir nichts berechnet.</span>`)
        : '') +
      knopf('Zu deinem Bereich →', `${SEITE}/schuelerbereich`) +
      absatz(`Wenn etwas nicht stimmt oder du eine Frage hast: schreib mir einfach zurück.
      Ich lese jede Mail selbst.`) +
      absatz('Bis bald 💛<br>Julia'),
  });
}
