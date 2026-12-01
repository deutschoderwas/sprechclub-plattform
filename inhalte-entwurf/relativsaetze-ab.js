/* Oskar · Grammatikfokus „Relativsätze“ · A2·B1 · v2 01.12.2026
   Julia 08:08: „erstmal eine klare Regel, aber visuell … dann Schritt für Schritt Übungen zu den jeweiligen
   Regeln und SOFORT Sprechansätze … aufbauend … sich gegenseitig Fragen stellen“ + 90-Sek-Challenge und
   Dialog Frage-Antwort am Ende. */
stufe('relativsaetze','ab',{
 "titel": "Relativsätze",
 "emoji": "🔎",
 "bereich": "Grammatikfokus",
 "grammatik": true,
 "intro": "Personen, Dinge und Orte genauer beschreiben – Regel für Regel, mit Übung und sofort sprechen.",
 "titelBild": "bilder/landeskunde/dialekte-rp-nachbar.webp",
 "titelZuruf": "Wer ist das?",
 "start": {
  "bild": "bilder/landeskunde/dialekte-rp-nachbar.webp",
  "frage": "Zwei Sätze – oder einer?",
  "s1": "Das ist ein Mann.",
  "s2": "<b>Er</b> wohnt nebenan.",
  "neu": [
   [
    "der Mann",
    "nomen"
   ],
   [
    ",",
    "komma"
   ],
   [
    "der",
    "pron"
   ],
   "nebenan",
   [
    "wohnt",
    "verb"
   ]
  ],
  "aufloesung": "Aus zwei Sätzen wird ein Satz. „Er“ wird zu „der“, und das Verb „wohnt“ rutscht ans Ende. So beschreibt man genauer, WER gemeint ist – das ist ein Relativsatz."
 },
 "wozu": {
  "titel": "Wo benutzt man Relativsätze?",
  "karten": [
   {
    "bild": "bilder/landeskunde/puenktlich-rp-freunde.webp",
    "t": "Personen vorstellen",
    "bsp": "Das ist meine Kollegin, <b>die</b> aus Spanien kommt."
   },
   {
    "bild": "bilder/thema/wohnen.jpg",
    "t": "Dinge und Orte genau beschreiben",
    "bsp": "Ich suche eine Wohnung, <b>die</b> einen Balkon hat."
   },
   {
    "bild": "bilder/thema/einkaufen.jpg",
    "t": "Wort vergessen? Umschreiben!",
    "bsp": "Ich suche das Ding, <b>mit dem</b> man Dosen öffnet."
   }
  ]
 },
 "bloecke": [
  {
   "titel": "Der Bauplan",
   "kurz": "Ein Relativsatz beschreibt ein Nomen genauer. Er steht <b>direkt hinter dem Nomen</b>, beginnt mit <b>Komma + der/die/das</b> – und das <b>Verb steht am Ende</b>.",
   "bau": {
    "s1": "Ich habe eine Freundin.",
    "s2": "<b>Sie</b> kocht sehr gut.",
    "neu": [
     "Ich habe",
     [
      "eine Freundin",
      "nomen"
     ],
     [
      ",",
      "komma"
     ],
     [
      "die",
      "pron"
     ],
     "sehr gut",
     [
      "kocht",
      "verb"
     ]
    ]
   },
   "merk": "Komma auf – der/die/das – Verb ans Ende!",
   "uebung": {
    "titel": "Macht aus zwei Sätzen einen",
    "hinweis": "Welcher Satz ist richtig gebaut? Lest laut, dann tippt.",
    "items": [
     {
      "s": "Das ist der Bus. Er fährt zum Bahnhof. → Das ist der Bus, ___",
      "o": [
       "der zum Bahnhof fährt.",
       "der fährt zum Bahnhof.",
       "fährt der zum Bahnhof."
      ],
      "r": 0,
      "w": "Das Verb „fährt“ steht ganz am Ende.",
      "bild": "bilder/landeskunde/puenktlich-sim-bus.webp"
     },
     {
      "s": "Ich kenne eine Frau. Sie spricht fünf Sprachen. → Ich kenne eine Frau, ___",
      "o": [
       "die spricht fünf Sprachen.",
       "die fünf Sprachen spricht.",
       "sie fünf Sprachen spricht."
      ],
      "r": 1,
      "w": "„sie“ wird zu „die“ – und „spricht“ geht ans Ende.",
      "bild": "bilder/landeskunde/puenktlich-rp-uni.webp"
     },
     {
      "s": "Das ist ein Café. Es hat bis Mitternacht offen. → Das ist ein Café, ___",
      "o": [
       "das bis Mitternacht offen hat.",
       "es bis Mitternacht offen hat.",
       "das hat bis Mitternacht offen."
      ],
      "r": 0,
      "w": "„es“ → „das“, Verb „hat“ ans Ende.",
      "bild": "bilder/landeskunde/puenktlich-sim-cafe.webp"
     },
     {
      "s": "Ich habe einen Nachbarn. Er hat drei Hunde. → Ich habe einen Nachbarn, ___",
      "o": [
       "der drei Hunde hat.",
       "der hat drei Hunde.",
       "er drei Hunde hat."
      ],
      "r": 0,
      "w": "„er“ → „der“, und „hat“ geht ans Ende.",
      "bild": "bilder/landeskunde/dialekte-rp-nachbar.webp"
     },
     {
      "s": "Das ist die Bäckerei. Sie öffnet um 6 Uhr. → Das ist die Bäckerei, ___",
      "o": [
       "sie um 6 Uhr öffnet.",
       "die öffnet um 6 Uhr.",
       "die um 6 Uhr öffnet."
      ],
      "r": 2,
      "w": "„sie“ → „die“, Verb „öffnet“ ans Ende.",
      "bild": "bilder/landeskunde/dialekte-rp-baecker.webp"
     },
     {
      "s": "Wo ist das Buch? Es lag auf dem Tisch. → Wo ist das Buch, ___",
      "o": [
       "das lag auf dem Tisch?",
       "das auf dem Tisch lag?",
       "es auf dem Tisch lag?"
      ],
      "r": 1,
      "w": "Auch in der Vergangenheit: Verb ans Ende – „lag“.",
      "bild": "bilder/thema/wohnen.jpg"
     }
    ]
   },
   "sprechen": {
    "titel": "Wer ist das?",
    "fragen": [
     {
      "f": "Wer ist eine Person in deinem Leben, die immer gute Laune hat?",
      "a": "Das ist meine Schwester, <m>die</m> immer <m>lacht</m>.",
      "folge": [
       "Was macht sie, wenn sie gute Laune hat?",
       "Seit wann kennst du sie?"
      ],
      "achtung": "Komma + die – und das Verb ganz ans Ende: „…, die immer <m>lacht</m>.“",
      "bild": "bilder/landeskunde/puenktlich-rp-freunde.webp"
     },
     {
      "f": "Wer ist ein Mensch, der dir in Deutschland geholfen hat?",
      "a": "Das ist mein Nachbar, <m>der</m> mir bei den Formularen <m>geholfen hat</m>.",
      "folge": [
       "Wie habt ihr euch kennengelernt?",
       "Wie hast du dich bedankt?"
      ],
      "achtung": "Perfekt: beide Verbteile ans Ende – „<m>geholfen hat</m>“.",
      "bild": "bilder/landeskunde/dialekte-rp-nachbar.webp"
     },
     {
      "f": "Hast du eine Freundin oder einen Freund, die/der sehr gut kocht?",
      "a": "Ja, ich habe eine Freundin, <m>die</m> super Pasta <m>kocht</m>.",
      "folge": [
       "Was ist ihr bestes Gericht?",
       "Kochst du auch gern?"
      ],
      "achtung": "eine Freundin → <m>die</m> · ein Freund → <m>der</m>",
      "bild": "bilder/thema/essen.jpg"
     },
     {
      "f": "Wer ist eine Person, die du jeden Tag siehst?",
      "a": "Das ist die Verkäuferin, <m>die</m> mir jeden Morgen den Kaffee <m>macht</m>.",
      "folge": [
       "Was sagt ihr euch?",
       "Kennst du ihren Namen?"
      ],
      "achtung": "Person + <m>der/die</m> – Verb ans Ende.",
      "bild": "bilder/landeskunde/puenktlich-sim-cafe.webp"
     }
    ]
   },
   "beispiele": [
    {
     "bild": "bilder/landeskunde/dialekte-rp-nachbar.webp",
     "satz": [
      "Das ist",
      [
       "der Nachbar",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "der",
       "pron"
      ],
      "immer meine Pakete",
      [
       "annimmt",
       "verb"
      ],
      "."
     ]
    },
    {
     "bild": "bilder/landeskunde/puenktlich-sim-bus.webp",
     "satz": [
      "Das ist",
      [
       "der Bus",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "der",
       "pron"
      ],
      "zum Bahnhof",
      [
       "fährt",
       "verb"
      ],
      "."
     ]
    },
    {
     "bild": "bilder/landeskunde/puenktlich-sim-cafe.webp",
     "satz": [
      "Wir gehen in",
      [
       "ein Café",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "das",
       "pron"
      ],
      "bis Mitternacht offen",
      [
       "hat",
       "verb"
      ],
      "."
     ]
    }
   ]
  },
  {
   "titel": "Nominativ: der · die · das · die",
   "kurz": "Wer macht etwas? Dann ist das Relativpronomen <b>genau wie der Artikel</b>. Es nimmt Genus und Zahl vom Nomen.",
   "tabelle": {
    "kopf": [
     "Nomen",
     "Relativpronomen",
     "Beispiel"
    ],
    "zeilen": [
     [
      "der Mann (m)",
      "der",
      "der Mann, <b>der</b> nebenan wohnt"
     ],
     [
      "die Frau (f)",
      "die",
      "die Frau, <b>die</b> singt"
     ],
     [
      "das Kind (n)",
      "das",
      "das Kind, <b>das</b> spielt"
     ],
     [
      "die Leute (Pl.)",
      "die",
      "die Leute, <b>die</b> lachen"
     ]
    ],
    "hl": [
     [
      0,
      1
     ],
     [
      1,
      1
     ],
     [
      2,
      1
     ],
     [
      3,
      1
     ]
    ]
   },
   "merk": "Nominativ = Artikel. Ganz einfach!",
   "uebung": {
    "titel": "der, die oder das?",
    "items": [
     {
      "s": "Das ist das Restaurant, ___ die beste Pizza macht.",
      "o": [
       "der",
       "die",
       "das"
      ],
      "r": 2,
      "w": "das Restaurant → das.",
      "bild": "bilder/thema/essen.jpg"
     },
     {
      "s": "Ich habe einen Kollegen, ___ immer zu spät kommt.",
      "o": [
       "der",
       "die",
       "das"
      ],
      "r": 0,
      "w": "der Kollege → der.",
      "bild": "bilder/landeskunde/puenktlich-sim-kollege.webp"
     },
     {
      "s": "Wir haben Nachbarn, ___ sehr laut sind.",
      "o": [
       "der",
       "die",
       "das"
      ],
      "r": 1,
      "w": "Plural → die.",
      "bild": "bilder/landeskunde/dialekte-rp-nachbar.webp"
     },
     {
      "s": "Kennst du die Frau, ___ dort am Fenster sitzt?",
      "o": [
       "der",
       "die",
       "das"
      ],
      "r": 1,
      "w": "die Frau → die.",
      "bild": "bilder/landeskunde/puenktlich-sim-cafe.webp"
     },
     {
      "s": "Das ist der Zug, ___ nach Berlin fährt.",
      "o": [
       "der",
       "die",
       "das"
      ],
      "r": 0,
      "w": "der Zug → der.",
      "bild": "bilder/landeskunde/puenktlich-sim-bahnsteig.webp"
     },
     {
      "s": "Das ist das Kind, ___ immer lacht.",
      "o": [
       "der",
       "die",
       "das"
      ],
      "r": 2,
      "w": "das Kind → das.",
      "bild": "bilder/thema/familie.jpg"
     }
    ]
   },
   "sprechen": {
    "titel": "Kennst du jemanden, der …?",
    "fragen": [
     {
      "f": "Kennst du jemanden, der jeden Morgen um 5 Uhr aufsteht?",
      "a": "Ja, mein Vater ist ein Mensch, <m>der</m> jeden Morgen um 5 Uhr <m>aufsteht</m>.",
      "folge": [
       "Warum steht er so früh auf?",
       "Und wann stehst du auf?"
      ],
      "achtung": "Trennbare Verben stehen im Relativsatz zusammen am Ende: <m>aufsteht</m>.",
      "bild": "bilder/landeskunde/dialekte-rp-baecker.webp"
     },
     {
      "f": "Kennst du ein Restaurant, das richtig gutes Essen hat?",
      "a": "Ja, es gibt ein Restaurant, <m>das</m> die beste Pizza der Stadt <m>macht</m>.",
      "folge": [
       "Wo ist das Restaurant?",
       "Was bestellst du dort immer?"
      ],
      "achtung": "das Restaurant → <m>das</m> – genau wie der Artikel.",
      "bild": "bilder/landeskunde/puenktlich-sim-cafe.webp"
     },
     {
      "f": "Kennst du Leute, die mehr als drei Sprachen sprechen?",
      "a": "Ja, ich kenne eine Kollegin, <m>die</m> fünf Sprachen <m>spricht</m>.",
      "folge": [
       "Welche Sprachen?",
       "Welche Sprache möchtest du noch lernen?"
      ],
      "achtung": "Plural → <m>die</m>: „Leute, die … sprechen“.",
      "bild": "bilder/landeskunde/puenktlich-rp-uni.webp"
     },
     {
      "f": "Kennst du einen Kurs oder eine Schule, die dir sehr geholfen hat?",
      "a": "Ja, das ist ein Kurs, <m>der</m> mir sehr <m>geholfen hat</m>.",
      "folge": [
       "Was hast du dort gelernt?",
       "Würdest du ihn weiterempfehlen?"
      ],
      "achtung": "der Kurs → <m>der</m> · die Schule → <m>die</m>",
      "bild": "bilder/landeskunde/dialekte-rp-schule.webp"
     }
    ]
   },
   "beispiele": [
    {
     "bild": "bilder/landeskunde/dialekte-rp-baecker.webp",
     "satz": [
      "Das ist",
      [
       "die Bäckerin",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "die",
       "pron"
      ],
      "um 5 Uhr",
      [
       "anfängt",
       "verb"
      ],
      "."
     ]
    },
    {
     "bild": "bilder/landeskunde/puenktlich-rp-arzt.webp",
     "satz": [
      "Ich suche",
      [
       "einen Arzt",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "der",
       "pron"
      ],
      "Englisch",
      [
       "spricht",
       "verb"
      ],
      "."
     ]
    },
    {
     "bild": "bilder/landeskunde/puenktlich-rp-freunde.webp",
     "satz": [
      "Das sind",
      [
       "Freunde",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "die",
       "pron"
      ],
      "immer",
      [
       "helfen",
       "verb"
      ],
      "."
     ]
    }
   ]
  },
  {
   "titel": "Akkusativ: Nur der Mann ändert sich",
   "kurz": "Ist das Nomen im Relativsatz das <b>Objekt</b> (Wen? Was?), dann Akkusativ. <b>Nur maskulin ändert sich: der → den.</b> Die, das und Plural bleiben gleich.",
   "tabelle": {
    "kopf": [
     "Nomen",
     "Relativpronomen",
     "Beispiel"
    ],
    "zeilen": [
     [
      "der Film (m)",
      "den",
      "der Film, <b>den</b> ich gesehen habe"
     ],
     [
      "die Serie (f)",
      "die",
      "die Serie, <b>die</b> ich mag"
     ],
     [
      "das Buch (n)",
      "das",
      "das Buch, <b>das</b> ich lese"
     ],
     [
      "die Fotos (Pl.)",
      "die",
      "die Fotos, <b>die</b> ich gemacht habe"
     ]
    ],
    "hl": [
     [
      0,
      1
     ]
    ]
   },
   "beispiele": [
    {
     "bild": "bilder/thema/essen.jpg",
     "satz": [
      "Das ist",
      [
       "der Kuchen",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "den",
       "pron"
      ],
      "meine Oma",
      [
       "backt",
       "verb"
      ],
      "."
     ]
    },
    {
     "bild": "bilder/thema/medien.jpg",
     "satz": [
      "Das ist",
      [
       "die Serie",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "die",
       "pron"
      ],
      "ich gerade",
      [
       "schaue",
       "verb"
      ],
      "."
     ]
    },
    {
     "bild": "bilder/thema/reisen.jpg",
     "satz": [
      "Das ist",
      [
       "das Foto",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "das",
       "pron"
      ],
      "ich im Urlaub",
      [
       "gemacht habe",
       "verb"
      ],
      "."
     ]
    }
   ],
   "merk": "Ich sehe DEN Film → der Film, DEN ich sehe.",
   "uebung": {
    "titel": "der oder den?",
    "hinweis": "Fragt: Macht das Nomen etwas selbst (der)? Oder macht jemand etwas mit ihm (den)?",
    "items": [
     {
      "s": "Der Mann, ___ ich gestern getroffen habe, ist Lehrer.",
      "o": [
       "der",
       "den"
      ],
      "r": 1,
      "w": "Ich habe den Mann getroffen → den.",
      "bild": "bilder/landeskunde/puenktlich-rp-freunde.webp"
     },
     {
      "s": "Der Mann, ___ dort steht, ist Lehrer.",
      "o": [
       "der",
       "den"
      ],
      "r": 0,
      "w": "Der Mann steht → er macht es selbst → der.",
      "bild": "bilder/landeskunde/dialekte-rp-nachbar.webp"
     },
     {
      "s": "Der Film, ___ du mir empfohlen hast, war toll.",
      "o": [
       "der",
       "den"
      ],
      "r": 1,
      "w": "Du hast den Film empfohlen → den.",
      "bild": "bilder/thema/medien.jpg"
     },
     {
      "s": "Die Tasche, ___ ich gekauft habe, war teuer.",
      "o": [
       "die",
       "den",
       "der"
      ],
      "r": 0,
      "w": "die Tasche: Akkusativ feminin bleibt „die“.",
      "bild": "bilder/thema/einkaufen.jpg"
     },
     {
      "s": "Das ist die Stadt, ___ ich am meisten liebe.",
      "o": [
       "die",
       "den",
       "der"
      ],
      "r": 0,
      "w": "die Stadt: Akkusativ feminin bleibt „die“.",
      "bild": "bilder/thema/stadt.jpg"
     },
     {
      "s": "Der Arzt, ___ ich morgen besuche, ist sehr nett.",
      "o": [
       "der",
       "den",
       "dem"
      ],
      "r": 1,
      "w": "Ich besuche den Arzt → den.",
      "bild": "bilder/landeskunde/puenktlich-rp-arzt.webp"
     }
    ]
   },
   "sprechen": {
    "titel": "Was ist ein …, den du …?",
    "fragen": [
     {
      "f": "Was ist ein Film, den du nie vergisst?",
      "a": "Das ist ein Film, <m>den</m> ich als Kind zehnmal <m>gesehen habe</m>.",
      "folge": [
       "Worum geht es in dem Film?",
       "Mit wem hast du ihn gesehen?"
      ],
      "achtung": "der Film → <m>den</m>, weil ich den Film sehe (Akkusativ).",
      "bild": "bilder/thema/medien.jpg"
     },
     {
      "f": "Was ist ein Essen, das du jede Woche kochst?",
      "a": "Das ist eine Suppe, <m>die</m> ich jeden Sonntag <m>koche</m>.",
      "folge": [
       "Von wem hast du das Rezept?",
       "Was gehört hinein?"
      ],
      "achtung": "die Suppe, das Essen: Im Akkusativ ändert sich nur der → <m>den</m>.",
      "bild": "bilder/thema/essen.jpg"
     },
     {
      "f": "Wer ist ein Mensch, den du sehr bewunderst?",
      "a": "Das ist mein Opa, <m>den</m> ich sehr <m>bewundere</m>.",
      "folge": [
       "Warum bewunderst du ihn/sie?",
       "Was hast du von ihm/ihr gelernt?"
      ],
      "achtung": "Mann → <m>den</m>, Frau → <m>die</m>: „meine Oma, die ich bewundere“.",
      "bild": "bilder/thema/familie.jpg"
     },
     {
      "f": "Was ist eine Stadt, die du unbedingt sehen möchtest?",
      "a": "Das ist Wien – eine Stadt, <m>die</m> ich unbedingt <m>sehen möchte</m>.",
      "folge": [
       "Warum gerade diese Stadt?",
       "Mit wem möchtest du hinfahren?"
      ],
      "achtung": "Modalverb ganz am Ende: „sehen <m>möchte</m>“.",
      "bild": "bilder/thema/reisen.jpg"
     }
    ]
   }
  },
  {
   "titel": "Dativ & mit Präposition",
   "kurz": "Nach Verben wie <b>helfen, danken, gehören, gefallen</b> und nach <b>mit, bei, von, zu, in …</b> kommt der Dativ: <b>dem · der · dem · denen</b>. Die Präposition steht <b>vorne</b>.",
   "tabelle": {
    "kopf": [
     "Nomen",
     "Dativ",
     "Beispiel"
    ],
    "zeilen": [
     [
      "der Freund (m)",
      "dem",
      "der Freund, <b>dem</b> ich helfe"
     ],
     [
      "die Kollegin (f)",
      "der",
      "die Kollegin, <b>mit der</b> ich arbeite"
     ],
     [
      "das Café (n)",
      "dem",
      "das Café, <b>in dem</b> ich frühstücke"
     ],
     [
      "die Leute (Pl.)",
      "denen",
      "die Leute, <b>denen</b> ich danke"
     ]
    ],
    "hl": [
     [
      0,
      1
     ],
     [
      1,
      1
     ],
     [
      2,
      1
     ],
     [
      3,
      1
     ]
    ]
   },
   "merk": "Plural hat ein Extra-„en“: denen!",
   "uebung": {
    "titel": "dem, der oder denen?",
    "items": [
     {
      "s": "Das ist die Freundin, mit ___ ich jeden Tag Deutsch spreche.",
      "o": [
       "dem",
       "der",
       "denen"
      ],
      "r": 1,
      "w": "mit + Dativ, feminin → mit der.",
      "bild": "bilder/landeskunde/puenktlich-rp-uni.webp"
     },
     {
      "s": "Das sind die Kinder, ___ der Ball gehört.",
      "o": [
       "dem",
       "der",
       "denen"
      ],
      "r": 2,
      "w": "gehören + Dativ, Plural → denen.",
      "bild": "bilder/thema/familie.jpg"
     },
     {
      "s": "Das ist der Park, in ___ ich jogge.",
      "o": [
       "dem",
       "der",
       "denen"
      ],
      "r": 0,
      "w": "in + Dativ, maskulin → in dem.",
      "bild": "bilder/thema/natur.jpg"
     },
     {
      "s": "Das ist der Kollege, ___ ich jeden Tag helfe.",
      "o": [
       "dem",
       "den",
       "denen"
      ],
      "r": 0,
      "w": "helfen + Dativ, maskulin → dem.",
      "bild": "bilder/landeskunde/puenktlich-sim-kollege.webp"
     },
     {
      "s": "Das ist die Lehrerin, ___ ich viel verdanke.",
      "o": [
       "dem",
       "der",
       "denen"
      ],
      "r": 1,
      "w": "verdanken + Dativ, feminin → der.",
      "bild": "bilder/landeskunde/dialekte-rp-schule.webp"
     },
     {
      "s": "Das ist das Café, in ___ wir uns getroffen haben.",
      "o": [
       "dem",
       "der",
       "denen"
      ],
      "r": 0,
      "w": "in + Dativ, neutral → in dem.",
      "bild": "bilder/landeskunde/puenktlich-sim-cafe.webp"
     }
    ]
   },
   "sprechen": {
    "titel": "Ein Ort, an dem … · Eine Person, der …",
    "fragen": [
     {
      "f": "Was ist ein Ort, an dem du dich richtig wohlfühlst?",
      "a": "Das ist ein kleiner Park, <m>in dem</m> ich jeden Sonntag <m>spazieren gehe</m>.",
      "folge": [
       "Was machst du dort?",
       "Mit wem gehst du dorthin?"
      ],
      "achtung": "Präposition zuerst: <m>in dem</m> / <m>an dem</m>.",
      "bild": "bilder/thema/natur.jpg"
     },
     {
      "f": "Wer ist eine Person, der du viel verdankst?",
      "a": "Das ist meine Lehrerin, <m>der</m> ich mein gutes Deutsch <m>verdanke</m>.",
      "folge": [
       "Was hat sie für dich getan?",
       "Hast du ihr schon einmal Danke gesagt?"
      ],
      "achtung": "verdanken + Dativ: Frau → <m>der</m>, Mann → <m>dem</m>.",
      "bild": "bilder/landeskunde/dialekte-rp-schule.webp"
     },
     {
      "f": "Wer sind die Leute, mit denen du am meisten lachst?",
      "a": "Das sind meine Freunde, <m>mit denen</m> ich jedes Wochenende <m>grille</m>.",
      "folge": [
       "Worüber lacht ihr?",
       "Was macht ihr zusammen?"
      ],
      "achtung": "Plural Dativ: <m>denen</m> – mit Extra-„en“.",
      "bild": "bilder/landeskunde/puenktlich-rp-freunde.webp"
     },
     {
      "f": "Was ist ein Ort, an dem du gern arbeiten würdest?",
      "a": "Das ist ein Krankenhaus, <m>in dem</m> ich als Pflegerin <m>arbeiten möchte</m>.",
      "folge": [
       "Warum dort?",
       "Was brauchst du dafür?"
      ],
      "achtung": "Präposition zuerst: <m>bei dem</m> / <m>in dem</m>.",
      "bild": "bilder/thema/buero.jpg"
     }
    ]
   },
   "beispiele": [
    {
     "bild": "bilder/landeskunde/puenktlich-sim-kollege.webp",
     "satz": [
      "Das ist",
      [
       "der Kollege",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "dem",
       "pron"
      ],
      "ich oft",
      [
       "helfe",
       "verb"
      ],
      "."
     ]
    },
    {
     "bild": "bilder/thema/stadt.jpg",
     "satz": [
      "Das ist",
      [
       "die Stadt",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "in der",
       "pron"
      ],
      "ich",
      [
       "wohne",
       "verb"
      ],
      "."
     ]
    },
    {
     "bild": "bilder/thema/familie.jpg",
     "satz": [
      "Das sind",
      [
       "die Leute",
       "nomen"
      ],
      [
       ",",
       "komma"
      ],
      [
       "mit denen",
       "pron"
      ],
      "ich Weihnachten",
      [
       "feiere",
       "verb"
      ],
      "."
     ]
    }
   ]
  }
 ],
 "spiel": {
  "titel": "Wer oder was ist das?",
  "regel": "Eine Person denkt sich etwas aus und beschreibt es mit <b>3 Relativsätzen</b>. Die anderen raten. Dann ist die nächste Person dran.",
  "kategorien": [
   "ein Beruf",
   "ein Tier",
   "ein Ding in der Küche",
   "ein Ort in der Stadt",
   "eine berühmte Person"
  ],
  "starter": [
   "Ich denke an eine Person, die …",
   "Es ist ein Ding, mit dem man …",
   "Es ist ein Ort, an dem …"
  ],
  "beispiel": "„Es ist ein Ort, an dem man Bücher leiht. Es ist ein Ort, der sehr ruhig ist. Es ist ein Ort, den Studenten oft besuchen.“ – Die Bibliothek!"
 },
 "dialog": {
  "situation": "Frage und Antwort zum Thema „Meine Lieblingsmenschen und Lieblingsorte“. Lest zu zweit – danach stellt ihr euch dieselben Fragen.",
  "zeilen": [
   {
    "wer": "A",
    "t": "Wer ist der Mensch, <m>der</m> dich am besten kennt?"
   },
   {
    "wer": "B",
    "t": "Das ist meine Schwester, <m>die</m> in Polen wohnt. Wir telefonieren jeden Tag."
   },
   {
    "wer": "A",
    "t": "Und was ist ein Ort, <m>an dem</m> du gern bist?"
   },
   {
    "wer": "B",
    "t": "Ein kleines Café, <m>in dem</m> es den besten Kuchen gibt."
   },
   {
    "wer": "A",
    "t": "Gibt es ein Geschenk, <m>das</m> du nie vergisst?"
   },
   {
    "wer": "B",
    "t": "Ja! Eine Uhr, <m>die</m> mir mein Opa geschenkt hat."
   }
  ]
 },
 "challenge": [
  {
   "frage": "Stell deine Familie vor – jede Person mit einem Relativsatz.",
   "hilfe": [
    "der",
    "die",
    "den",
    "mit dem"
   ]
  },
  {
   "frage": "Beschreibe deine Stadt: Orte, die du liebst, und Orte, die du nicht magst.",
   "hilfe": [
    "in dem",
    "in der",
    "das",
    "die"
   ]
  },
  {
   "frage": "Beschreibe deinen perfekten Job – einen Job, der …",
   "hilfe": [
    "der",
    "bei dem",
    "in dem",
    "mit denen"
   ]
  }
 ],
 "quiz": [
  {
   "q": "Das ist der Kollege, ___ ich jeden Tag helfe.",
   "o": [
    "dem",
    "den",
    "der"
   ],
   "r": 0,
   "anschluss": "Wem hilfst du im Alltag?"
  },
  {
   "q": "Die Serie, ___ ich gerade schaue, ist spannend.",
   "o": [
    "die",
    "der",
    "denen"
   ],
   "r": 0,
   "anschluss": "Welche Serie schaust du gerade?"
  },
  {
   "q": "Das sind die Kinder, ___ der Ball gehört.",
   "o": [
    "die",
    "denen",
    "dem"
   ],
   "r": 1,
   "anschluss": "Was gehört dir, das du nie verleihen würdest?"
  },
  {
   "q": "Der Mann, ___ ich gestern getroffen habe, war sehr nett.",
   "o": [
    "der",
    "den",
    "dem"
   ],
   "r": 1,
   "anschluss": "Wen hast du diese Woche Neues getroffen?"
  },
  {
   "q": "Das ist die Stadt, in ___ ich geboren bin.",
   "o": [
    "der",
    "die",
    "dem"
   ],
   "r": 0,
   "anschluss": "Erzähl kurz von der Stadt, in der du geboren bist."
  }
 ],
 "anwenden": {
  "wozu": [
   {
    "f": "Stellt euch gegenseitig eine Person aus eurem Leben vor.",
    "bsp": "Das ist mein Bruder, <m>der</m> in Kanada <m>wohnt</m>.",
    "folge": [
     "Was macht er dort?",
     "Wie oft seht ihr euch?"
    ],
    "achtung": "Komma – der/die – Verb ans Ende."
   },
   {
    "f": "Beschreibt ein Ding auf eurem Tisch, ohne das Wort zu sagen. Die anderen raten.",
    "bsp": "Es ist ein Ding, <m>mit dem</m> man <m>schreibt</m>. – Ein Kuli!",
    "folge": [
     "Welche Farbe hat es?",
     "Wofür benutzt du es noch?"
    ],
    "achtung": "„ein Ding, <m>mit dem</m> man …“ hilft immer, wenn dir ein Wort fehlt."
   },
   {
    "f": "Beschreibt einen Ort in eurer Stadt, den ihr mögt.",
    "bsp": "Das ist ein Markt, <m>der</m> jeden Samstag <m>stattfindet</m>.",
    "folge": [
     "Was kaufst du dort?",
     "Wann warst du zuletzt da?"
    ],
    "achtung": "der Markt → der · die Bibliothek → die · das Café → das"
   }
  ],
  "dialog": [
   {
    "f": "Stellt euch gegenseitig die Frage aus dem Dialog: Wer kennt dich am besten?",
    "bsp": "Das ist meine Mutter, <m>die</m> immer <m>weiß</m>, wie es mir geht.",
    "folge": [
     "Wie oft sprecht ihr?",
     "Was weiß sie über dich, was andere nicht wissen?"
    ],
    "achtung": "Verb ans Ende: „…, die immer <m>weiß</m>, …“"
   },
   {
    "f": "Welcher Ort ist dein Lieblingsort?",
    "bsp": "Ein Strand, <m>an dem</m> ich als Kind jeden Sommer <m>war</m>.",
    "folge": [
     "Was hast du dort gemacht?",
     "Möchtest du wieder hin?"
    ],
    "achtung": "Ort + Präposition: <m>an dem</m> / <m>in dem</m>."
   },
   {
    "f": "Welches Geschenk vergisst du nie?",
    "bsp": "Ein Fahrrad, <m>das</m> mir mein Vater zum Geburtstag <m>geschenkt hat</m>.",
    "folge": [
     "Wie alt warst du?",
     "Hast du es noch?"
    ],
    "achtung": "Perfekt: „<m>geschenkt hat</m>“ steht ganz am Ende."
   }
  ],
  "quiz": [
   {
    "f": "Macht für jede Form einen eigenen Satz über euer Leben: den – dem – denen.",
    "bsp": "Der Kurs, <m>den</m> ich besuche … · Der Freund, <m>dem</m> ich helfe … · Die Leute, <m>denen</m> ich danke …",
    "folge": [
     "Welche Form ist für dich am schwierigsten?",
     "Warum?"
    ],
    "achtung": "<m>den</m> = Akkusativ m · <m>dem</m> = Dativ m/n · <m>denen</m> = Dativ Plural"
   },
   {
    "f": "Jeder sagt einen Satz: „Heute habe ich gelernt, …“ – mit einem Relativsatz darin.",
    "bsp": "Heute habe ich eine Regel gelernt, <m>die</m> ich jetzt endlich <m>verstehe</m>.",
    "folge": [
     "Was willst du nächste Woche üben?"
    ],
    "achtung": "Nicht vergessen: Komma vor dem Relativpronomen."
   }
  ]
 },
 "merk": "Relativsatz: Komma – der/die/das – Verb ans Ende. Genus vom Nomen, Fall vom Relativsatz. Akkusativ: nur der → den. Dativ: dem · der · dem · denen, Präposition vorne.",
 "tipp": "Wort vergessen? Beschreib es: „das Ding, mit dem man …“ – so sprichst du einfach weiter!",
 "merkVisual": {
  "titel": "Relativsätze – euer Spickzettel",
  "bild": "bilder/landeskunde/dialekte-rp-nachbar.webp",
  "bau": [
   "Das ist",
   [
    "der Mann",
    "nomen"
   ],
   [
    ",",
    "komma"
   ],
   [
    "der",
    "pron"
   ],
   "nebenan",
   [
    "wohnt",
    "verb"
   ],
   "."
  ],
  "spruch": "Komma auf – der/die/das – Verb ans Ende!",
  "karten": [
   {
    "t": "Nominativ · wer?",
    "formen": "der · die · das · die",
    "bsp": "der Mann, <b>der</b> nebenan wohnt"
   },
   {
    "t": "Akkusativ · wen?",
    "formen": "<b>den</b> · die · das · die",
    "bsp": "der Film, <b>den</b> ich sehe"
   },
   {
    "t": "Dativ · wem? / mit …",
    "formen": "dem · der · dem · <b>denen</b>",
    "bsp": "die Stadt, <b>in der</b> ich wohne"
   }
  ]
 }
});
