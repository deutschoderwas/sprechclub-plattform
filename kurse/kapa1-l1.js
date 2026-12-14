// Neuer Kurs A1 · Kapitel 1: Hallo! Ich bin …
// deutschoderwas club · Pilot-Kapitel nach Kursplan_A1-C2_NEU_2026-12.md (14.12.2026)
// Aufbau wie jedes Kapitel: 1 Szene · 2 Wörter · 3 Verstehen · 4 Grammatik ·
// 5 Sprechen · 6 Schreiben · 7 Kapiteltest.
// Videos: solange "video" leer ist, zeigt die Seite einen Platzhalter mit dem Skript.
window.LEKTION = {
  meta: { kurs: 'Deutsch A1', nr: 1, kapitel: true, niveau: 'A1', titel: 'Hallo! Ich bin …', level: 'A1', bild: 'a1-l1', dauer: 'ca. 2 Std.' },

  intro: {
    text: 'In diesem Kapitel lernst du, dich auf Deutsch vorzustellen: Name, Land, Wohnort, Sprachen. Du sagst Hallo und Tschüss – und am Ende kannst du ein kurzes Kennenlern-Gespräch führen. Genau das brauchst du am ersten Tag im Kurs, bei der Arbeit oder mit den Nachbarn.',
    du_lernst: [
      'dich begrüßen und verabschieden – locker und höflich',
      'dich vorstellen: Name, Herkunft, Wohnort, Sprachen',
      'andere fragen: Wie heißt du? Woher kommst du?',
      'dein Name buchstabieren',
      'Grammatik: das Verb sein, ich/du/Sie, W-Fragen'
    ]
  },

  /* ---------- Schritt 1: Die Szene ---------- */
  szene: {
    video: '',            // MP4-URL, sobald das Rollenspiel-Video fertig ist
    titel: 'Erster Tag im Deutschkurs',
    video_skript: [
      '[Ort: heller Kursraum, Stühle im Kreis. Lena (30, Deutsche) sitzt schon da. Omar (28) kommt herein, etwas unsicher.]',
      'LENA: Hallo! Bist du auch neu hier?',
      'OMAR: Ja! Hallo. Ich bin Omar.',
      'LENA: Freut mich, Omar. Ich heiße Lena. Woher kommst du?',
      'OMAR: Ich komme aus Syrien. Und du?',
      'LENA: Ich komme aus Deutschland, aus Hagen. Aber ich wohne jetzt in Köln.',
      'OMAR: Ich wohne auch in Köln! Super.',
      '[Die Lehrerin Frau Weber kommt herein.]',
      'FRAU WEBER: Guten Morgen! Ich bin Frau Weber, Ihre Lehrerin. Wie heißen Sie?',
      'OMAR: Guten Morgen. Ich heiße Omar Haddad.',
      'FRAU WEBER: Wie bitte? Können Sie das buchstabieren?',
      'OMAR: H – A – D – D – A – D.',
      'FRAU WEBER: Danke, Herr Haddad. Herzlich willkommen!'
    ],
    dialog: {
      bild: 'a1-l1',
      situation: 'Omar ist neu im Deutschkurs. Er trifft Lena – und dann kommt die Lehrerin.',
      lines: [
        { sp: 'Lena', txt: 'Hallo! Bist du auch neu hier?' },
        { sp: 'Omar', txt: 'Ja! Hallo. Ich bin Omar.' },
        { sp: 'Lena', txt: 'Freut mich, Omar. Ich heiße Lena. Woher kommst du?' },
        { sp: 'Omar', txt: 'Ich komme aus Syrien. Und du?' },
        { sp: 'Lena', txt: 'Ich komme aus Deutschland, aus Hagen. Aber ich wohne jetzt in Köln.' },
        { sp: 'Omar', txt: 'Ich wohne auch in Köln! Super.' },
        { sp: 'Frau Weber', txt: 'Guten Morgen! Ich bin Frau Weber, Ihre Lehrerin. Wie heißen Sie?' },
        { sp: 'Omar', txt: 'Guten Morgen. Ich heiße Omar Haddad.' },
        { sp: 'Frau Weber', txt: 'Wie bitte? Können Sie das buchstabieren?' },
        { sp: 'Omar', txt: 'H – A – D – D – A – D.' },
        { sp: 'Frau Weber', txt: 'Danke, Herr Haddad. Herzlich willkommen!' }
      ]
    },
    fragen: [
      { typ: 'mc', frage: 'Woher kommt Omar?', optionen: ['aus Syrien', 'aus Deutschland', 'aus Köln'], richtig: 0, hinweis: 'Omar sagt: „Ich komme aus Syrien."' },
      { typ: 'mc', frage: 'Wo wohnen Lena und Omar?', optionen: ['in Hagen', 'in Köln', 'in Syrien'], richtig: 1, hinweis: 'Lena kommt aus Hagen, aber sie wohnt in Köln. Omar auch.' },
      { typ: 'mc', frage: 'Frau Weber sagt „Wie heißen Sie?". Warum nicht „Wie heißt du?"', optionen: ['Sie ist die Lehrerin – das ist höflich (formell).', 'Sie spricht mit vielen Personen.', 'Das ist ein Fehler.'], richtig: 0, hinweis: '„Sie" ist die höfliche Form: Lehrer, Arzt, Amt, Chef.' }
    ]
  },

  /* ---------- Schritt 2: Die Wörter ---------- */
  vokabeln: [
    { de: 'Hallo!', em: '👋', bsp: 'Hallo, Lena!', en: 'hello' },
    { de: 'Guten Morgen!', em: '🌅', bsp: 'bis ca. 10 Uhr', en: 'good morning' },
    { de: 'Guten Tag!', em: '☀️', bsp: 'höflich, am Tag', en: 'good day' },
    { de: 'Guten Abend!', em: '🌙', bsp: 'ab ca. 18 Uhr', en: 'good evening' },
    { de: 'Tschüss!', em: '👋', bsp: 'locker, zum Abschied', en: 'bye' },
    { de: 'Auf Wiedersehen!', em: '🤝', bsp: 'höflich, zum Abschied', en: 'goodbye' },
    { de: 'Freut mich!', em: '😊', bsp: 'beim Kennenlernen', en: 'nice to meet you' },
    { de: 'Wie bitte?', em: '🤔', bsp: 'Ich habe nicht verstanden.', en: 'pardon?' },
    { de: 'der Name', em: '🏷️', bsp: 'Mein Name ist Omar.', en: 'name' },
    { de: 'der Vorname', em: '🏷️', bsp: 'Mein Vorname ist Omar.', en: 'first name' },
    { de: 'der Nachname', em: '🏷️', bsp: 'Mein Nachname ist Haddad.', en: 'last name' },
    { de: 'das Land', em: '🌍', bsp: 'Aus welchem Land kommst du?', en: 'country' },
    { de: 'die Stadt', em: '🏙️', bsp: 'Köln ist eine Stadt.', en: 'city' },
    { de: 'die Sprache', em: '🗣️', bsp: 'Ich spreche zwei Sprachen.', en: 'language' },
    { de: 'der Kurs', em: '📚', bsp: 'Ich bin neu im Kurs.', en: 'course' },
    { de: 'die Lehrerin', em: '👩‍🏫', bsp: 'Frau Weber ist die Lehrerin.', en: 'teacher (f)' },
    { de: 'heißen', em: '💬', bsp: 'Ich heiße Lena.', en: 'to be called' },
    { de: 'kommen (aus)', em: '✈️', bsp: 'Ich komme aus Syrien.', en: 'to come from' },
    { de: 'wohnen (in)', em: '🏠', bsp: 'Ich wohne in Köln.', en: 'to live in' },
    { de: 'sprechen', em: '🗣️', bsp: 'Ich spreche Arabisch und Deutsch.', en: 'to speak' },
    { de: 'buchstabieren', em: '🔤', bsp: 'Können Sie das buchstabieren?', en: 'to spell' },
    { de: 'neu', em: '✨', bsp: 'Bist du auch neu hier?', en: 'new' },
    { de: 'auch', em: '➕', bsp: 'Ich wohne auch in Köln.', en: 'also' },
    { de: 'Herzlich willkommen!', em: '🎉', bsp: 'Willkommen im Kurs!', en: 'welcome' }
  ],

  /* ---------- Schritt 3: Verstehen (Hören + Lesen) ---------- */
  verstehen: {
    hoeren: {
      titel: 'Drei Menschen stellen sich vor',
      hinweis: 'Hör zu. Wer ist wer?',
      lines: [
        { sp: 'Ana', txt: 'Hallo! Ich bin Ana. Ich komme aus Brasilien und wohne in München. Ich spreche Portugiesisch, Englisch und ein bisschen Deutsch.' },
        { sp: 'Mehmet', txt: 'Guten Tag. Mein Name ist Mehmet Yılmaz. Ich komme aus der Türkei. Ich wohne in Hamburg. Ich spreche Türkisch und Deutsch.' },
        { sp: 'Olga', txt: 'Hi, ich heiße Olga. Ich komme aus der Ukraine, aus Kyjiw. Jetzt wohne ich in Leipzig. Ich spreche Ukrainisch, Russisch und Englisch.' }
      ]
    },
    lesen: {
      titel: 'Die Kursliste',
      text: 'Deutschkurs A1 · Montag, 9 Uhr · Raum 3\n\n• Omar Haddad – Syrien – wohnt in Köln – spricht Arabisch, Englisch\n• Lena Hoffmann – Deutschland – wohnt in Köln – Patin für neue Teilnehmer\n• Ana Souza – Brasilien – wohnt in Köln-Ehrenfeld – spricht Portugiesisch, Spanisch\n• Lehrerin: Frau Weber · E-Mail: weber@vhs-koeln.de'
    },
    fragen: [
      { typ: 'mc', frage: 'Hören: Wo wohnt Ana?', optionen: ['in München', 'in Hamburg', 'in Leipzig'], richtig: 0, hinweis: 'Ana: „… und wohne in München."' },
      { typ: 'mc', frage: 'Hören: Woher kommt Mehmet?', optionen: ['aus der Ukraine', 'aus der Türkei', 'aus Brasilien'], richtig: 1, hinweis: 'Mehmet: „Ich komme aus der Türkei."' },
      { typ: 'mc', frage: 'Hören: Wer spricht drei Sprachen und wohnt in Leipzig?', optionen: ['Ana', 'Mehmet', 'Olga'], richtig: 2, hinweis: 'Olga: Ukrainisch, Russisch und Englisch – in Leipzig.' },
      { typ: 'mc', frage: 'Lesen: Wann ist der Kurs?', optionen: ['Montag, 9 Uhr', 'Montag, 3 Uhr', 'Dienstag, 9 Uhr'], richtig: 0, hinweis: 'Oben steht: Montag, 9 Uhr · Raum 3.' },
      { typ: 'mc', frage: 'Lesen: Welche Sprachen spricht Ana Souza?', optionen: ['Arabisch und Englisch', 'Portugiesisch und Spanisch', 'Deutsch und Englisch'], richtig: 1, hinweis: 'Ana Souza – spricht Portugiesisch, Spanisch.' }
    ]
  },

  /* ---------- Schritt 4: Die Grammatik ---------- */
  grammatik: {
    title: 'Das Verb sein · ich, du, Sie · W-Fragen',
    video: '',            // MP4-URL „Julia erklärt" (Test-Render liegt in Videos Remotion/sprechclub-video/out)
    video_titel: 'Julia erklärt: sein, du oder Sie – und wie man fragt',
    video_skript: [
      '[Julia-Avatar, Tafel rechts. Freundlich, mittleres Tempo.]',
      'Hallo! Schön, dass du da bist. Erinnerst du dich an Omar und Lena? Lena fragt: „Bist du auch neu hier?" – und Omar sagt: „Ich bin Omar." Heute schauen wir uns dieses kleine Verb an: sein. Es ist das wichtigste Verb im Deutschen.',
      '[Tafel: ich bin · du bist · er/sie/es ist · wir sind · ihr seid · sie/Sie sind]',
      'Ich bin. Du bist. Er ist, sie ist. Wir sind, ihr seid, sie sind – und die höfliche Form: Sie sind. Sprich es einmal mit mir: Ich bin … du bist … er ist. Super.',
      'Jetzt kommt etwas sehr Deutsches: du oder Sie? Mit Freunden, Familie, Kindern und im Deutschkurs unter Teilnehmern sagst du „du". Beim Arzt, auf dem Amt, mit dem Chef oder der Lehrerin sagst du „Sie" – mit großem S. Frau Weber sagt deshalb: „Wie heißen Sie?" Mein Tipp: Wenn du unsicher bist, nimm „Sie". Das ist nie falsch.',
      '[Tafel: Wie? · Woher? · Wo? – Verb auf Position 2]',
      'Und so fragst du: Wie heißt du? Woher kommst du? Wo wohnst du? Das Fragewort steht vorne, das Verb kommt direkt danach – auf Position zwei. Immer.',
      'Kleiner Trick: Woher – da antwortest du mit „aus": Ich komme aus Syrien. Wo – da antwortest du mit „in": Ich wohne in Köln.',
      'Jetzt bist du dran! Mach die Übungen – und danach sprichst du mit Amanda. Bis gleich!'
    ],
    blocks: [
      {
        h: 'Das Verb <b>sein</b>',
        txt: 'Das wichtigste Verb im Deutschen. Es ist unregelmäßig – lern es wie einen kleinen Song.',
        table: [
          ['Person', 'sein', 'Beispiel'],
          ['ich', '<b>bin</b>', 'Ich bin Omar.'],
          ['du', '<b>bist</b>', 'Bist du neu hier?'],
          ['er / sie / es', '<b>ist</b>', 'Sie ist Lehrerin.'],
          ['wir', '<b>sind</b>', 'Wir sind im Kurs.'],
          ['ihr', '<b>seid</b>', 'Seid ihr aus Köln?'],
          ['sie / Sie', '<b>sind</b>', 'Sind Sie Frau Weber?']
        ],
        note: 'ich bin · du bist · er ist – diese drei brauchst du jeden Tag.'
      },
      {
        h: '<b>du</b> oder <b>Sie</b>?',
        table: [
          ['du (informell)', 'Sie (formell, mit großem S)'],
          ['Freunde, Familie, Kinder', 'Arzt, Amt, Chef, Lehrerin'],
          ['Wie heißt du?', 'Wie heißen Sie?'],
          ['Tschüss!', 'Auf Wiedersehen!']
        ],
        note: 'Unsicher? Nimm „Sie". Das ist nie unhöflich.'
      },
      {
        h: 'Regelmäßige Verben: heißen · kommen · wohnen',
        table: [
          ['', 'heißen', 'kommen', 'wohnen'],
          ['ich', 'heiß<b>e</b>', 'komm<b>e</b>', 'wohn<b>e</b>'],
          ['du', 'heiß<b>t</b>', 'komm<b>st</b>', 'wohn<b>st</b>'],
          ['er / sie', 'heiß<b>t</b>', 'komm<b>t</b>', 'wohn<b>t</b>'],
          ['Sie', 'heiß<b>en</b>', 'komm<b>en</b>', 'wohn<b>en</b>']
        ],
        note: 'ich → -e · du → -st · er/sie → -t · Sie → -en'
      },
      {
        h: 'W-Fragen: das Verb steht auf Position 2',
        table: [
          ['Position 1', 'Position 2 (Verb)', 'Rest', 'Antwort'],
          ['Wie', 'heißt', 'du?', 'Ich heiße Omar.'],
          ['Woher', 'kommst', 'du?', 'Ich komme <b>aus</b> Syrien.'],
          ['Wo', 'wohnst', 'du?', 'Ich wohne <b>in</b> Köln.'],
          ['Welche Sprachen', 'sprichst', 'du?', 'Ich spreche Arabisch.']
        ],
        note: 'Woher → aus · Wo → in'
      }
    ],
    uebungen: [
      { typ: 'mc', frage: 'Ich ___ Omar.', optionen: ['bin', 'bist', 'ist'], richtig: 0, hinweis: 'ich → bin' },
      { typ: 'mc', frage: '___ du auch neu hier?', optionen: ['Bin', 'Bist', 'Sind'], richtig: 1, hinweis: 'du → bist' },
      { typ: 'mc', frage: 'Frau Weber ___ die Lehrerin.', optionen: ['bin', 'ist', 'sind'], richtig: 1, hinweis: 'sie (Frau Weber) → ist' },
      { typ: 'mc', frage: 'Wir ___ im Kurs A1.', optionen: ['sind', 'seid', 'ist'], richtig: 0, hinweis: 'wir → sind' },
      { typ: 'gapbank', frage: 'Füll die Lücken mit sein.', text: 'Hallo, ich ___ Ana. ___ du Olga? – Ja, und das ___ Mehmet.', bank: ['bin', 'Bist', 'ist', 'sind'], loesung: ['bin', 'Bist', 'ist'], hinweis: 'ich bin · du bist · das ist' },
      { typ: 'mc', frage: 'Du sprichst mit dem Arzt. Was ist richtig?', optionen: ['Wie heißt du?', 'Wie heißen Sie?', 'Wie heißen du?'], richtig: 1, hinweis: 'Arzt → formell → Sie + -en' },
      { typ: 'mc', frage: 'Du sprichst mit einem Kind. Was ist richtig?', optionen: ['Woher kommst du?', 'Woher kommen Sie?', 'Woher kommt du?'], richtig: 0, hinweis: 'Kind → informell → du + -st' },
      { typ: 'match', frage: 'Welche Antwort passt zur Frage?', paare: [['Wie heißt du?', 'Ich heiße Ana.'], ['Woher kommst du?', 'Aus Brasilien.'], ['Wo wohnst du?', 'In München.'], ['Welche Sprachen sprichst du?', 'Portugiesisch und Englisch.']] },
      { typ: 'order', frage: 'Bau die Frage!', woerter: ['du', 'Woher', 'kommst'], loesung: 'Woher kommst du', hinweis: 'W-Wort auf Position 1, Verb auf Position 2.' },
      { typ: 'order', frage: 'Bau die Frage (formell)!', woerter: ['Sie', 'wohnen', 'Wo'], loesung: 'Wo wohnen Sie', hinweis: 'Wo + Verb + Sie' },
      { typ: 'mc', frage: 'Ich komme ___ Polen und wohne ___ Berlin.', optionen: ['aus · in', 'in · aus', 'aus · aus'], richtig: 0, hinweis: 'Woher → aus + Land · Wo → in + Stadt' },
      { typ: 'mc', frage: 'Er ___ Mehmet und ___ aus der Türkei.', optionen: ['heißt · kommt', 'heiße · komme', 'heißen · kommen'], richtig: 0, hinweis: 'er → -t' },
      { typ: 'type', frage: 'Schreib die Frage formell: „Wie heißt du?" →', muster: 'Wie heißen Sie?', loesung: 'Wie heißen Sie?', akzeptiert: ['^wie hei(ß|ss)en sie$'], hinweis: 'Sie + Verb mit -en' },
      { typ: 'type', frage: 'Und du? Woher kommst du? Antworte mit einem ganzen Satz.', muster: 'Ich komme aus Italien.', akzeptiert: ['^ich komme aus .+'], hinweis: 'Ich komme aus + Land.' }
    ]
  },

  /* ---------- Schritt 5: Sprechen (Amanda) ---------- */
  sprechen: {
    task: 'Du bist neu im Deutschkurs. Amanda ist eine andere Teilnehmerin. Stell dich vor (Name, Land, Wohnort, Sprachen) und frag Amanda auch: Wie heißt du? Woher kommst du? Wo wohnst du?',
    tipps: ['Hallo! Ich bin …', 'Ich komme aus … und wohne in …', 'Ich spreche … und ein bisschen Deutsch.', 'Und du? Woher kommst du?', 'Freut mich!', 'Wie bitte? Kannst du das wiederholen?']
  },

  /* ---------- Schritt 6: Schreiben ---------- */
  schreiben: {
    sorte: 'Nachricht',
    situation: 'Du bist neu im Deutschkurs. In der WhatsApp-Gruppe vom Kurs stellst du dich vor. Schreib eine kurze Nachricht an die Gruppe (ca. 30 Wörter).',
    punkte: [
      { nr: 1, was: 'Name', hinweis: 'Ich heiße … / Ich bin …' },
      { nr: 2, was: 'Land und Wohnort', hinweis: 'Ich komme aus … Ich wohne in …' },
      { nr: 3, was: 'Sprachen', hinweis: 'Ich spreche …' }
    ],
    muster: 'Hallo zusammen! Ich heiße Omar. Ich komme aus Syrien und wohne jetzt in Köln. Ich spreche Arabisch, Englisch und ein bisschen Deutsch. Ich freue mich auf den Kurs! Viele Grüße, Omar'
  },

  /* ---------- Schritt 7: Kapiteltest ---------- */
  test: [
    { typ: 'mc', frage: 'Es ist 8 Uhr morgens. Du sagst:', optionen: ['Guten Morgen!', 'Guten Abend!', 'Gute Nacht!'], richtig: 0 },
    { typ: 'mc', frage: 'Du gehst. Locker sagst du:', optionen: ['Tschüss!', 'Hallo!', 'Freut mich!'], richtig: 0 },
    { typ: 'mc', frage: 'Du hast nicht verstanden. Du sagst:', optionen: ['Wie bitte?', 'Herzlich willkommen!', 'Auf Wiedersehen!'], richtig: 0 },
    { typ: 'mc', frage: 'Ihr ___ aus Spanien?', optionen: ['seid', 'sind', 'bist'], richtig: 0 },
    { typ: 'mc', frage: 'Er ___ Lehrer.', optionen: ['ist', 'bin', 'bist'], richtig: 0 },
    { typ: 'mc', frage: 'Welche Frage ist formell?', optionen: ['Wo wohnen Sie?', 'Wo wohnst du?', 'Wo wohnt du?'], richtig: 0 },
    { typ: 'mc', frage: '___ kommst du? – Aus Marokko.', optionen: ['Woher', 'Wo', 'Wie'], richtig: 0 },
    { typ: 'mc', frage: '___ wohnst du? – In Wien.', optionen: ['Wo', 'Woher', 'Wie'], richtig: 0 },
    { typ: 'mc', frage: 'Du ___ Spanisch.', optionen: ['sprichst', 'sprechst', 'spreche'], richtig: 0, hinweis: 'sprechen ist besonders: du sprichst, er spricht.' },
    { typ: 'mc', frage: 'Was ist der Nachname von Omar Haddad?', optionen: ['Haddad', 'Omar', 'Herr'], richtig: 0 },
    { typ: 'listen', audio: 'Ich wohne in Leipzig.', frage: 'Hör zu: Was sagt die Person?', optionen: ['Ich wohne in Leipzig.', 'Ich komme aus Leipzig.', 'Ich heiße Leipzig.'], richtig: 0 },
    { typ: 'gapbank', frage: 'Ergänze.', text: 'Wie ___ Sie? – Ich ___ Weber.', bank: ['heißen', 'heiße', 'heißt'], loesung: ['heißen', 'heiße'] },
    { typ: 'order', frage: 'Bau den Satz.', woerter: ['aus', 'komme', 'Ich', 'Ghana'], loesung: 'Ich komme aus Ghana' },
    { typ: 'order', frage: 'Bau die Frage.', woerter: ['Sprachen', 'sprichst', 'Welche', 'du'], loesung: 'Welche Sprachen sprichst du' },
    { typ: 'type', frage: 'Stell dich mit einem Satz vor: Wie heißt du?', muster: 'Ich heiße Sara.', akzeptiert: ['^ich hei(ß|ss)e .+', '^ich bin .+', '^mein name ist .+'] }
  ],

  zusammenfassung: {
    kernsaetze: [
      'Hallo! / Guten Morgen! / Guten Tag! / Guten Abend!',
      'Ich heiße … / Ich bin … / Mein Name ist …',
      'Ich komme aus … und wohne in …',
      'Ich spreche … und ein bisschen Deutsch.',
      'Wie heißt du? / Wie heißen Sie?',
      'Freut mich! – Tschüss! / Auf Wiedersehen!'
    ],
    merke: [
      'ich <b>bin</b> · du <b>bist</b> · er/sie <b>ist</b> · wir <b>sind</b> · ihr <b>seid</b> · sie/Sie <b>sind</b>',
      '<b>du</b> = Freunde, Familie · <b>Sie</b> = Arzt, Amt, Chef – unsicher? Nimm „Sie".',
      'W-Frage: <b>Fragewort + Verb</b> (Position 2) + Rest',
      '<b>Woher?</b> → aus · <b>Wo?</b> → in'
    ],
    tipp: 'Stell dich heute einmal laut vor – vor dem Spiegel, beim Kochen, im Auto. Drei Sätze reichen: Name, Land, Stadt. Wer es zehnmal gesagt hat, sagt es im echten Leben ohne Nachdenken.'
  }
};
