// ============================================================
//  Die Freebie-Liste — die EINZIGE Stelle, die du anfassen musst
//
//  Julia, 7.11.2026: "Ich brauche eben eine kurze Seite, die aufgeht,
//  wenn ich ein Freebie geben möchte die ein Wort kommentieren, so
//  dass sie die Email eintragen und dafür ein freebie bekommen."
//
//  SO LEGST DU EIN NEUES FREEBIE AN:
//
//    1. Die PDF-Datei in den Ordner  freebies/  legen,
//       zum Beispiel  freebies/der-die-das.pdf
//    2. Hier unten einen Eintrag dazuschreiben — den von "sos"
//       abschreiben und die Zeilen ändern reicht.
//    3. Der Link, den du auf Instagram schickst, heißt dann
//          deutschoderwas-club.de/f/DEIN-SCHLÜSSEL
//
//  Mehr ist nicht nötig. Die Seite baut sich aus diesem Eintrag.
//
//  Der Schlüssel (links vor dem Doppelpunkt) steht im Link. Nur
//  Kleinbuchstaben, Zahlen und Bindestriche — keine Umlaute, keine
//  Leerzeichen, sonst bricht der Link.
// ============================================================

export const FREEBIES = {

  'sos': {
    augen:  'Für den Moment, in dem dir die Worte fehlen',
    titel:  'SOS!',
    zeile2: '50 Sätze fürs',
    stark:  'echte Leben.',
    zitat:  '„Ich kann Deutsch. Aber gerade ist alles weg.“',
    unter:  'Kennst du? Dann ist das hier für dich.',
    punkte: [
      'Nachfragen, bestellen, widersprechen — 50 Sätze von A2 bis C1',
      'Mit englischer Übersetzung und der lockeren Alltagsvariante',
      'Zum Ausfüllen: abhaken, was du schon benutzt hast',
    ],
    bild:   '/freebies/vorschau/sos.jpg',   // erste Seite des Heftes, sieht man auf /freebies
    datei:  '/freebies/sos-alltag.pdf',
    knopf:  'Schick mir die 50 Sätze',
    liste:  0,        // 0 = BREVO_FREEBIE_LIST_ID, sonst Liste 14 (Sprechclub Interessenten)
  },

  'telefon': {
    augen:  'Für den Anruf, den du seit Tagen aufschiebst',
    titel:  'Telefonieren',
    zeile2: '20 Sätze für',
    stark:  'jeden Anruf.',
    zitat:  '„Schreiben kann ich. Aber wenn das Telefon klingelt, lege ich lieber auf.“',
    unter:  'Kennst du? Dann ist das hier für dich.',
    punkte: [
      'Arzt, Amt, Vermieter, Mailbox — Wort für Wort, was du sagen kannst',
      'Mit englischer Übersetzung und der lockeren Alltagsvariante',
      'Ein ganzer Anruf zum Mitlesen — vom „Guten Tag“ bis zum Auflegen',
      'Mit Buchstabiertafel, damit dein Name am Telefon ankommt',
    ],
    bild:   '/freebies/vorschau/telefon.jpg',
    datei:  '/freebies/telefon-anruf.pdf',
    knopf:  'Schick mir die 20 Sätze',
    liste:  0,
  },
  /* Julia, 07.12.2026: Spickzettel zum YouTube-Video „Dezember-Stress“.
     Link fuer Videobeschreibung/Insta: deutschoderwas-club.de/f/dezember
     Listen wie bei der Bibliothek: 30 Freebie Abonnenten + 10 Newsletter. */
  'dezember': {
    augen:  'Spickzettel zum YouTube-Video',
    titel:  'Dezember-Stress',
    zeile2: 'Alle Wörter aus dem Video',
    stark:  'zum Mitlernen.',
    zitat:  '„Das machen wir noch vor Weihnachten!“',
    unter:  'Du hast es im Video gehört? Hier hast du alles zum Nachlesen.',
    punkte: [
      '43 Wörter und 15 Sätze, die du im Dezember überall hörst',
      'In der Reihenfolge vom Video – mit Zeitstempel zum Hinspringen',
      'Mit englischer Übersetzung und Platz für deine eigenen Notizen',
    ],
    bild:   '/freebies/vorschau/dezember-stress.jpg',
    datei:  '/freebies/deutschoderwas_dezember-stress.pdf',
    knopf:  'Schick mir den Spickzettel',
    listen: [30, 10],
  },
};

/* Julia, 06.12.2026: Die Freebie-Bibliothek (/freebie-bibliothek) –
   einmal eintragen, alle Spickzettel frei. Steht bewusst NICHT in
   FREEBIES, damit sie auf /freebies nicht als einzelnes Heft auftaucht.
   Die Mail schickt den Link zur Bibliothek, ?frei=1 schaltet sie dort
   auch auf einem anderen Geraet frei. Listen (Julia 06.12.): 30 =
   "Freebie Abonnenten" + 10 = Newsletter (die Seite sagt beim Eintragen,
   dass der Newsletter dazugehoert). NICHT 14 – das sind Sprechclub-
   Interessenten. */
export const BIBLIOTHEK = {
  augen:  'Freebie-Bibliothek',
  titel:  'Deine Freebie-Bibliothek',
  zeile2: 'ist freigeschaltet',
  stark:  '',
  zitat:  '', unter: '', punkte: [], bild: '',
  datei:  '/freebie-bibliothek?frei=1',
  knopf:  'Gratis freischalten',
  listen: [30, 10],
};

/* Julia, 14.12.2026: festes Codewort „ÜBEN“ für alle Quiz-Freebies.
   Link: deutschoderwas-club.de/f/ueben – Eintragen schaltet die ganze
   Bibliothek frei (neueste oben, mit NEU). Listen wie Bibliothek. */
export const UEBEN = {
  augen:  'Dein Freebie zum Quiz',
  titel:  'Üben, üben, üben!',
  zeile2: 'Alle Spickzettel zu unseren Quizzen –',
  stark:  'gratis für dich.',
  zitat:  '',
  unter:  'Trag dich ein – dann öffnet sich die Freebie-Bibliothek. Das neueste Freebie steht ganz oben.',
  punkte: [
    'Merkkarten, Beispielsätze und Übungen zum Klicken',
    'Jede Woche neue Freebies zu den Quiz-Themen',
    'Alle Freebies an einem Ort – auch die älteren',
  ],
  bild:   '/freebies/deutschoderwas_praepositionen-orte-1.jpg',
  datei:  '/freebie-bibliothek?frei=1',
  knopf:  'Gratis freischalten',
  listen: [30, 10],
};

/* Wird ein Schlüssel benutzt, den es hier nicht gibt, zeigt die Seite
   das hier. Besser eine freundliche Seite als eine leere. */
export const UNBEKANNT = {
  augen:  '',
  titel:  'Hm.',
  zeile2: 'Diesen Link',
  stark:  'gibt es nicht.',
  zitat:  '',
  unter:  'Da hat sich etwas verlaufen. Schreib uns kurz, welches Material du gesucht hast — wir schicken es dir.',
  punkte: [],
  bild:   '',
  datei:  '',
  knopf:  '',
  liste:  0,
};

export function freebieVon(schluessel) {
  const k = String(schluessel || '').trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(FREEBIES, k) ? FREEBIES[k] : null;
}
