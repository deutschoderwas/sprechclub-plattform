// ============================================================
//  _anleitung-buchen-mail.js — "So buchst du deine Stunden"
//
//  Julia, 31.10.2026: "Jeder, der Premium hat, muss jetzt eine E-Mail
//  bekommen, und zwar wie man den Unterricht bucht und wo man den
//  gebuchten Unterricht findet (eine kleine Anleitung)."
//
//  Geschrieben in ganzen Saetzen — Julia, 29.10.2026: "Ganze Sätze
//  bitte, denn die Leute lernen doch Deutsch, also müssen sie auch
//  ganze Sätze gestellt bekommen." Keine Stichworte, keine Abkuerzungen.
//
//  Die Namen in der Anleitung sind die, die wirklich in der Oberflaeche
//  stehen: "Wochenplan" zum Buchen, "Meine Stunden" fuer das Gebuchte,
//  "Klassenraum" zum Beitreten. Nachgesehen in konto.html, damit die
//  Anleitung niemanden an eine Stelle schickt, die es nicht gibt.
// ============================================================

import { rahmen, titel, absatz, karte, knopf, link, gruss } from './_mail-design.js';

const SITE = 'https://www.deutschoderwas-club.de';

function vornameVon(name, email) {
  const n = String(name || '').trim();
  if (n) return n.split(/\s+/)[0];
  return String(email || '').split('@')[0] || 'du';
}
const E = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function anleitungBetreff() {
  return 'So buchst du deine Stunden im Sprechclub';
}

/* Die Bilder liegen im Projekt unter /anleitung/ und werden von der
   Seite ausgeliefert. Als Datei angehaengt oder als data-URL
   eingebettet wuerden sie in den meisten Postfaechern gar nicht
   erscheinen — Gmail wirft eingebettete Bilddaten heraus.
   16.12.2026: schlichtes Newsletter-Design (api/_mail-design.js) —
   Bilder ohne Rahmen, Schritte als normale Absaetze. */
function bild(datei, alt, breite) {
  const b = breite || 520;
  return `<p style="margin:2px 0 18px 0"><img src="${SITE}/anleitung/${datei}" alt="${E(alt)}" width="${b}"
         style="display:block;width:100%;max-width:${b}px;height:auto;border:0"></p>`;
}

function schritt(nummer, ueberschrift, text) {
  return absatz(`<b>${nummer}. ${ueberschrift}</b><br>${text}`);
}

export function anleitungHtml(name, email) {
  const v = E(vornameVon(name, email));
  /* Der Knopf fuehrt direkt in den Wochenplan, nicht auf die
     Startseite des Schuelerbereichs. Julia, 31.10.2026: "Und jetzt
     erste Stunde buchen für wohin?" — Genau: wer auf der
     Startseite landet, muss den Weg aus Schritt 1 noch einmal
     selbst gehen, obwohl der Knopf ihn abkuerzen sollte.
     #kalender ist die Ansicht, die im Menue "Wochenplan" heisst;
     nachgesehen, sie oeffnet wirklich die Wochenuebersicht. */
  return rahmen({
    vorschau: 'Wochenplan öffnen, Stunde anklicken, buchen. Mehr ist es nicht.',
    titelTag: 'So buchst du deine Stunden',
    inhalt:
      titel('So buchst du deine Stunden') +
      absatz(`Hallo ${v}, ab Sonntag, dem 1. November, l&auml;uft der Sprechclub. Du bist im Sprechclub dabei, also kannst du so viele
      Stunden besuchen, wie du m&ouml;chtest &mdash; es wird dir nichts abgezogen, du suchst dir
      einfach aus, wann du sprechen willst. Hier steht in vier Schritten, wie es geht.`) +

      schritt(1, 'Melde dich an und &ouml;ffne den Wochenplan',
        'Du gehst auf ' + link('deutschoderwas-club.de', SITE + '/schuelerbereich') + ' '
        + 'und meldest dich an. Links im Men&uuml; klappst du <b>Sprechclub</b> auf und gehst auf <b>Wochenplan</b>. Dort stehen alle Stunden '
        + 'der kommenden Tage, jeden Tag von Montag bis Sonntag.') +

      bild('buchen-1-menue.png', 'Das Menue: Sprechclub mit Wochenplan, Meine Stunden und Materialien', 300) +

      schritt(2, 'Such dir eine Stunde aus und tippe auf &bdquo;Buchen&ldquo;',
        'Bei jeder Stunde siehst du den Tag, die Uhrzeit und das Thema. Wenn dir eine gef&auml;llt, '
        + 'tippst du auf <b>Buchen</b>. Mehr ist es nicht. Du kannst dir ruhig mehrere Stunden in der '
        + 'Woche nehmen &mdash; sprich so oft du magst.') +

      bild('buchen-2-stunden.png', 'Drei Stunden im Wochenplan, jede mit einem Knopf Buchen') +

      schritt(3, 'Deine gebuchten Stunden stehen unter &bdquo;Meine Stunden&ldquo;',
        'Alles, was du gebucht hast, findest du im Men&uuml; unter <b>Meine Stunden</b>. Dort siehst du '
        + 'auf einen Blick, wann du als N&auml;chstes dran bist. Wenn es doch nicht passt, kannst du bis '
        + '<b>zwei Stunden vor Beginn</b> wieder stornieren &mdash; einfach, damit der Platz frei wird.') +

      schritt(4, 'Zur Stunde gehst du in den Klassenraum',
        'Kurz vor der Stunde erscheint bei dem Termin der Knopf <b>Klassenraum</b>. Du tippst darauf '
        + 'und bist drin, direkt im Browser. Du brauchst nichts zu installieren.') +

      karte(`<b>Du musst an nichts denken</b><br>
          Eine Stunde vor dem Unterricht bekommst du von uns eine E-Mail mit dem Link, der dich direkt
          in deinen Klassenraum bringt. Und jeden Sonntagabend schicken wir dir eine &Uuml;bersicht,
          welche Stunden du f&uuml;r die neue Woche gebucht hast.`) +

      knopf('Jetzt erste Stunde buchen', `${SITE}/schuelerbereich#kalender`) +

      absatz(`Wenn etwas nicht klappt oder du eine Frage hast, antworte einfach auf diese E-Mail.
    Wir lesen alle Nachrichten und beantworten sie.`) +

      absatz('Bis bald im Club,') +
      gruss(),
  });
}
