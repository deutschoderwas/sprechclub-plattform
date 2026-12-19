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
  /* Julius 14.12.2026: Quiz-Freebie (Felix), interaktiv. Link fürs Reel/ManyChat: deutschoderwas-club.de/f/orte */
  'orte': {
    augen:  'Dein Spickzettel zum Quiz',
    titel:  'nach, in, zu',
    zeile2: '',
    stark:  'oder bei?',
    zitat:  '„Ich fahre zu Berlin.“ – Kommt dir bekannt vor?',
    unter:  'Trag dich ein – dann kannst du sofort loslegen.',
    punkte: [
      'Merkkarten: wann nach, in, zu oder bei',
      '18 Ausdrücke für unterwegs – nach Hause, in die Schweiz, zum Arzt',
      'Mini-Übung mit Lösung – zum Ausdrucken',
    ],
    bild:   '/freebies/deutschoderwas_praepositionen-orte-1.jpg',
    datei:  '/freebies/deutschoderwas_praepositionen-orte.pdf',
    knopf:  'Schick mir den Spickzettel',
    listen: [30, 10],
  },
  /* Julius 14.12.2026: Quiz-Freebie (Felix), interaktiv. Link fürs Reel/ManyChat: deutschoderwas-club.de/f/geschenke */
  'geschenke': {
    augen:  'Dein Spickzettel zum Quiz',
    titel:  'Geschenke',
    zeile2: '',
    stark:  '& Umtausch',
    zitat:  '„Kann ich das noch umtauschen?“',
    unter:  'Trag dich ein – dann kannst du sofort loslegen.',
    punkte: [
      'Die wichtigsten Wörter: Kassenbon, Rabatt, umtauschen, verpacken',
      'Sätze für die Kasse und den Umtausch',
      'Mini-Übung mit Lösung – zum Ausdrucken',
    ],
    bild:   '/freebies/deutschoderwas_geschenke-umtauschen-1.jpg',
    datei:  '/freebies/deutschoderwas_geschenke-umtauschen.pdf',
    knopf:  'Schick mir den Spickzettel',
    listen: [30, 10],
  },
  /* Julius 14.12.2026: Quiz-Freebie (Felix), interaktiv. Link fürs Reel/ManyChat: deutschoderwas-club.de/f/dativ */
  'dativ': {
    augen:  'Dein Spickzettel zum Quiz',
    titel:  'Verben',
    zeile2: '',
    stark:  'mit Dativ',
    zitat:  '„Das gefällt mich“ – oder doch mir?',
    unter:  'Trag dich ein – dann kannst du sofort loslegen.',
    punkte: [
      'Helfen, gefallen, gehören, danken, passen – wem?',
      'Merkkarten mit Beispielsätzen',
      'Mini-Übung mit Lösung – zum Ausdrucken',
    ],
    bild:   '/freebies/deutschoderwas_verben-mit-dativ-1.jpg',
    datei:  '/freebies/deutschoderwas_verben-mit-dativ.pdf',
    knopf:  'Schick mir den Spickzettel',
    listen: [30, 10],
  },
  /* Julius 14.12.2026: Quiz-Freebie (Felix), interaktiv. Link fürs Reel/ManyChat: deutschoderwas-club.de/f/handy */
  'handy': {
    augen:  'Dein Spickzettel zum Quiz',
    titel:  'Handy & Technik',
    zeile2: '',
    stark:  'im Alltag',
    zitat:  '„Mein Akku ist leer!“',
    unter:  'Trag dich ein – dann kannst du sofort loslegen.',
    punkte: [
      'Die Wörter rund ums Handy – laden, abstürzen, aktualisieren',
      'Sätze für den Handyladen und den Alltag',
      'Mini-Übung mit Lösung – zum Ausdrucken',
    ],
    bild:   '/freebies/deutschoderwas_handy-technik-1.jpg',
    datei:  '/freebies/deutschoderwas_handy-technik.pdf',
    knopf:  'Schick mir den Spickzettel',
    listen: [30, 10],
  },
  /* Julius 14.12.2026: Quiz-Freebie (Felix), interaktiv. Link fürs Reel/ManyChat: deutschoderwas-club.de/f/werden */
  'werden': {
    augen:  'Dein Spickzettel zum Quiz',
    titel:  'Die vielen Gesichter',
    zeile2: '',
    stark:  'von werden',
    zitat:  'Ich werde müde. Ich werde fahren. Es wird gemacht.',
    unter:  'Trag dich ein – dann kannst du sofort loslegen.',
    punkte: [
      'werden als Vollverb, im Futur und im Passiv',
      'Merkkarten mit Beispielsätzen',
      'Mini-Übung mit Lösung – zum Ausdrucken',
    ],
    bild:   '/freebies/deutschoderwas_werden-1.jpg',
    datei:  '/freebies/deutschoderwas_werden.pdf',
    knopf:  'Schick mir den Spickzettel',
    listen: [30, 10],
  },
  /* Julius 14.12.2026: Quiz-Freebie (Felix), interaktiv. Link fürs Reel/ManyChat: deutschoderwas-club.de/f/advent */
  'advent': {
    augen:  'Dein Spickzettel zum Quiz',
    titel:  'Advent',
    zeile2: '',
    stark:  '& Weihnachten',
    zitat:  'Adventskranz, Plätzchen, Wichteln …',
    unter:  'Trag dich ein – dann kannst du sofort loslegen.',
    punkte: [
      'Die Wörter für die schönste Zeit des Jahres',
      'Typische Sätze für Weihnachtsmarkt und Familienfest',
      'Mini-Übung mit Lösung – zum Ausdrucken',
    ],
    bild:   '/freebies/deutschoderwas_advent-weihnachten-1.jpg',
    datei:  '/freebies/deutschoderwas_advent-weihnachten.pdf',
    knopf:  'Schick mir den Spickzettel',
    listen: [30, 10],
  },
  /* Julius 15.12.2026: Freebie „False Friends“ (Julia). Link fürs Reel/ManyChat: deutschoderwas-club.de/f/false-friends */
  'false-friends': {
    augen:  'Dein Spickzettel',
    titel:  'False Friends',
    zeile2: 'Die 18 gemeinsten',
    stark:  'falschen Freunde.',
    zitat:  '„Ich will Lehrerin bekommen.“ – Oh nein!',
    unter:  'Trag dich ein – dann kannst du sofort loslegen.',
    punkte: [
      '18 Wörter, die auf Englisch und Deutsch gleich aussehen – aber etwas anderes bedeuten',
      'Mit Merkkarten, Beispielsätzen und dem richtigen Wort',
      'Mini-Übung mit Lösung – zum Ausdrucken',
    ],
    bild:   '/freebies/deutschoderwas_false-friends-1.jpg',
    datei:  '/freebies/deutschoderwas_false-friends.pdf',
    knopf:  'Schick mir den Spickzettel',
    listen: [30, 10],
  },
  /* Julius 16.12.2026: Quiz-Spickzettel Mi 16.12. (Nr. 21). Link fürs Reel/ManyChat: deutschoderwas-club.de/f/wetter */
  'wetter': {
    augen:  'Dein Spickzettel zum Quiz',
    titel:  'Winter & Wetter',
    zeile2: 'Glatteis, Schneeregen,',
    stark:  'Schmuddelwetter.',
    zitat:  '„Ich bin so kalt!“ – Oh nein!',
    unter:  'Trag dich ein – dann kannst du sofort loslegen.',
    punkte: [
      '18 Winter-Wörter mit Beispielsätzen',
      'Typische Sätze für Smalltalk, Straße und Zuhause',
      'Mini-Übung mit Lösung – zum Ausdrucken',
    ],
    bild:   '/freebies/deutschoderwas_winter-wetter-1.jpg',
    datei:  '/freebies/deutschoderwas_winter-wetter.pdf',
    knopf:  'Schick mir den Spickzettel',
    listen: [30, 10],
  },
  /* Julius 16.12.2026: Quiz-Spickzettel Fr 18.12. (Nr. 22). Link fürs Reel/ManyChat: deutschoderwas-club.de/f/wunsch */
  'wunsch': {
    augen:  'Dein Spickzettel zum Quiz',
    titel:  'Wünsche & Bitten',
    zeile2: 'Ich hätte gern …',
    stark:  'statt „Ich will …“.',
    zitat:  '„Ich will ein Brötchen!“ – Lieber nicht.',
    unter:  'Trag dich ein – dann kannst du sofort loslegen.',
    punkte: [
      '18 freundliche Sätze mit hätte, wäre, könnte und würde',
      'Direkt → freundlich: 6 Sätze zum Vergleichen',
      'Mini-Übung mit Lösung – zum Ausdrucken',
    ],
    bild:   '/freebies/deutschoderwas_wuensche-konjunktiv-1.jpg',
    datei:  '/freebies/deutschoderwas_wuensche-konjunktiv.pdf',
    knopf:  'Schick mir den Spickzettel',
    listen: [30, 10],
  },
  /* Julius 19.12.2026: Quiz-Spickzettel Mo 21.12. (Nr. 23). Link fürs Reel/ManyChat: deutschoderwas-club.de/f/familie */
  'familie': {
    augen:  'Dein Spickzettel zum Quiz',
    titel:  'Familie & Feiertage',
    zeile2: 'Schwiegereltern, Verwandtschaft,',
    stark:  'zu Besuch sein.',
    zitat:  '„Die Schwiegereltern kommen – Hilfe!“',
    unter:  'Trag dich ein – dann kannst du sofort loslegen.',
    punkte: [
      '18 Wörter für Familie und Feiertage mit Beispielsätzen',
      'Wer ist wer? 6 Karten von Schwiegermutter bis Nichte',
      'Mini-Übung mit Lösung – zum Ausdrucken',
    ],
    bild:   '/freebies/deutschoderwas_familie-feiertage-1.jpg',
    datei:  '/freebies/deutschoderwas_familie-feiertage.pdf',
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
  augen:  'Gratis für dich',
  titel:  'Deine kostenlose Lernbibliothek',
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
  augen:  'Dein Spickzettel zum Quiz',
  titel:  'Üben, üben, üben!',
  zeile2: 'Alle Spickzettel zu unseren Quizzen –',
  stark:  'gratis für dich.',
  zitat:  '',
  unter:  'Trag dich ein – dann öffnet sich deine kostenlose Lernbibliothek. Der neueste Spickzettel steht ganz oben.',
  punkte: [
    'Merkkarten, Beispielsätze und Übungen zum Klicken',
    'Jede Woche neue Spickzettel zu den Quiz-Themen',
    'Alle Spickzettel an einem Ort – auch die älteren',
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
