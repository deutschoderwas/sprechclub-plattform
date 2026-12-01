/* Oskar · Grammatikfokus „Relativsätze“ · A2·B1 · 30.11.2026 (Julia: für 01.12. im neuen Design, Hochformat) */
stufe('relativsaetze','ab',{
 "titel": "Relativsätze",
 "emoji": "🔎",
 "bereich": "Grammatikfokus",
 "grammatik": true,
 "dachTitel": "Die Regel in 3 Schritten",
 "simTitel": "Alltags-Simulator",
 "intro": "Personen und Dinge genauer beschreiben: der Mann, der … · die Frau, die … · das Buch, das … Klar erklärt – und dann ganz viel sprechen.",
 "titelBild": "bilder/landeskunde/dialekte-rp-nachbar.webp",
 "titelZuruf": "Wer ist das?",
 "einstieg": {
  "bild": "bilder/landeskunde/dialekte-rp-nachbar.webp",
  "frage": "Deine Freundin fragt: „Wer ist der Mann auf dem Foto?“ Welche Antwort hilft ihr am meisten?",
  "o": ["„Ein Mann.“", "„Das ist der Nachbar, der mir immer die Pakete annimmt.“", "„Das ist er.“"],
  "r": 1,
  "aufloesung": "Mit einem Relativsatz sagst du genauer, WER gemeint ist: „der Nachbar, der mir immer die Pakete annimmt“. Genau das üben wir heute."
 },
 "glossar": {
  "Relativsatz": {"t": "Ein Nebensatz, der ein Nomen genauer beschreibt. Er steht direkt nach dem Nomen, mit Komma.",
   "bsp": "Das ist die Kollegin, die sehr gut Spanisch spricht.",
   "zeiten": ["Das ist der Kurs, der mir hilft.", "Das ist der Kurs, der mir geholfen hat.", "Das war der Kurs, der mir half."],
   "ugs": ["Der Typ, der immer zu spät kommt …"], "merk": "Relativsatz = ein Steckbrief für das Nomen davor."},
  "Relativpronomen": {"t": "Das kleine Wort am Anfang vom Relativsatz: der, die, das, den, dem, denen … Es zeigt zurück auf das Nomen.",
   "bsp": "der Film, den ich gesehen habe",
   "zeiten": ["der Film, den ich sehe", "der Film, den ich gesehen habe", "der Film, den ich sah"],
   "ugs": ["Im Alltag hört man oft nur: „der, wo …“ – das ist aber kein Standarddeutsch!"], "merk": "Es sieht fast aus wie der Artikel – nur im Dativ Plural heißt es „denen“."},
  "Verb ans Ende": {"t": "Im Relativsatz steht das konjugierte Verb ganz am Ende.",
   "bsp": "Das ist das Café, in dem ich jeden Morgen frühstücke.",
   "zeiten": ["…, das ich jeden Tag besuche.", "…, das ich oft besucht habe.", "…, das ich oft besuchte."],
   "ugs": [], "merk": "Komma auf – Verb ans Ende – Komma zu."},
  "Akkusativ": {"t": "Der Fall für das direkte Objekt: Wen oder was? Im Relativsatz ändert sich nur maskulin: der → den.",
   "bsp": "Der Kuchen, den du gebacken hast, ist super.",
   "zeiten": ["…, den du backst.", "…, den du gebacken hast.", "…, den du gestern backtest."],
   "ugs": [], "merk": "Nur der Mann macht Ärger: der → den. Die, das und Plural bleiben gleich."},
  "Dativ": {"t": "Der Fall nach Verben wie helfen, danken, gehören, gefallen – und nach mit, bei, von, zu …",
   "bsp": "Die Leute, denen ich geholfen habe, waren sehr dankbar.",
   "zeiten": ["…, denen ich helfe.", "…, denen ich geholfen habe.", "…, denen ich half."],
   "ugs": [], "merk": "Dativ: dem – der – dem – denen. Plural hat ein Extra-„en“: denen."}
 },
 "dach": [
  "<b>Schritt 1:</b> Ein <g>Relativsatz</g> beschreibt ein Nomen genauer. Er steht direkt dahinter, mit Komma, und das Verb geht ans Ende: „Das ist der Mann, der nebenan <b>wohnt</b>.“ (<g>Verb ans Ende</g>)",
  "<b>Schritt 2:</b> Das <g>Relativpronomen</g> nimmt Genus und Zahl vom Nomen: der Mann → <b>der</b> · die Frau → <b>die</b> · das Kind → <b>das</b> · die Leute → <b>die</b>.",
  "<b>Schritt 3:</b> Den Fall bestimmt der Relativsatz selbst. Wer macht etwas? → Nominativ (der/die/das). Wen? → <g>Akkusativ</g> (<b>den</b>/die/das). Wem? oder mit, bei, von … → <g>Dativ</g> (<b>dem</b>/<b>der</b>/<b>dem</b>/<b>denen</b>).",
  "<b>Nominativ:</b> der Mann, <b>der</b> nebenan wohnt · die Frau, <b>die</b> singt · das Kind, <b>das</b> spielt · die Leute, <b>die</b> lachen",
  "<b>Akkusativ:</b> der Film, <b>den</b> ich gesehen habe · die Serie, <b>die</b> ich mag · das Buch, <b>das</b> ich lese",
  "<b>Dativ:</b> der Freund, <b>dem</b> ich helfe · die Kollegin, <b>der</b> ich danke · die Leute, <b>denen</b> ich vertraue · das Café, <b>in dem</b> ich arbeite"
 ],
 "redemittel": [
  {"funktion": "Personen beschreiben", "farbe": "gold", "items": [
   {"s": "Das ist <m>der Mann, der</m> nebenan wohnt.", "bsp": "Das ist der Mann, der nebenan wohnt – er ist super nett.",
    "erkl": "Nominativ: Der Mann macht etwas (er wohnt). Deshalb „der“.",
    "var": ["Das ist die Frau, die nebenan wohnt.", "Das sind die Leute, die nebenan wohnen."],
    "ugs": ["Kennst du den, der immer joggt?"],
    "merk": "Wer macht etwas? → der / die / das – wie der Artikel."},
   {"s": "Das ist <m>die Kollegin, die</m> ich am liebsten mag.", "bsp": "Das ist die Kollegin, die ich am liebsten mag – wir lachen viel.",
    "erkl": "Akkusativ feminin: Die Form bleibt „die“.",
    "var": ["Das ist der Kollege, den ich am liebsten mag.", "Das sind die Kollegen, die ich mag."],
    "ugs": ["Die mag ich echt gern!"],
    "merk": "Nur maskulin ändert sich im Akkusativ: den."},
   {"s": "Das ist <m>der Freund, dem</m> ich alles erzähle.", "bsp": "Das ist der Freund, dem ich alles erzähle – seit der Schule.",
    "erkl": "Dativ: Ich erzähle WEM etwas? → dem Freund → „dem“.",
    "var": ["Das ist die Freundin, der ich alles erzähle.", "Das sind die Freunde, denen ich alles erzähle."],
    "ugs": ["Dem erzähl ich echt alles."],
    "merk": "Wem? → dem / der / dem / denen."}
  ]},
  {"funktion": "Dinge und Orte beschreiben", "farbe": "tuerkis", "items": [
   {"s": "<m>Der Film, den</m> ich gestern gesehen habe, war super.", "bsp": "Der Film, den ich gestern gesehen habe, war super – den musst du sehen!",
    "erkl": "Akkusativ maskulin: Ich habe den Film gesehen → „den“.",
    "var": ["Die Serie, die ich gerade schaue, …", "Das Buch, das ich lese, …"],
    "ugs": ["Den Film, den ich geguckt hab – Wahnsinn!"],
    "merk": "Der Relativsatz kann auch in der Mitte stehen: Komma auf, Komma zu."},
   {"s": "Das ist <m>das Café, in dem</m> ich jeden Morgen frühstücke.", "bsp": "Das ist das Café, in dem ich jeden Morgen frühstücke – der Kaffee ist super.",
    "erkl": "Mit Präposition: Die Präposition steht vorne, dann das Relativpronomen im richtigen Fall.",
    "var": ["Das ist die Stadt, in der ich wohne.", "Das ist der Park, in dem ich jogge."],
    "ugs": ["Das Café, wo ich immer frühstücke – das ist Alltagssprache, besser: in dem."],
    "merk": "Präposition zuerst – wie ein Türsteher vor dem Pronomen."},
   {"s": "Ich suche <m>etwas, das</m> nicht so teuer ist.", "bsp": "Ich suche eine Wohnung, die nicht so teuer ist und die nah an der Arbeit liegt.",
    "erkl": "So sagst du, was du suchst oder brauchst.",
    "var": ["Ich brauche einen Job, der mir Spaß macht.", "Ich wünsche mir eine Wohnung, die hell ist."],
    "ugs": ["Was Günstiges, das trotzdem gut ist."],
    "merk": "Wünsche + Relativsatz = genau sagen, was du willst."}
  ]},
  {"funktion": "Nachfragen und erklären", "farbe": "lila", "items": [
   {"s": "<m>Welchen meinst du?</m> – Den, der …", "bsp": "„Welchen Mann meinst du?“ – „Den, der dort an der Ecke steht.“",
    "erkl": "Wenn nicht klar ist, wer gemeint ist: kurz nachfragen und mit Relativsatz antworten.",
    "var": ["Welche meinst du? – Die, die …", "Welches meinst du? – Das, das …"],
    "ugs": ["Wen jetzt? – Den da, der …"],
    "merk": "Frage mit welch- → Antwort mit der/die/das + Relativsatz."},
   {"s": "Wie heißt <m>das Ding, mit dem</m> man …?", "bsp": "Wie heißt das Ding, mit dem man Knoblauch zerdrückt? – Eine Knoblauchpresse!",
    "erkl": "Du kennst ein Wort nicht? Beschreibe es mit einem Relativsatz.",
    "var": ["Wie heißt die Person, die …?", "Wie heißt der Ort, an dem …?"],
    "ugs": ["Das Teil, mit dem man …"],
    "merk": "Wort vergessen? Kein Problem – beschreib es einfach!"},
   {"s": "Das ist <m>genau das, was</m> ich brauche.", "bsp": "Ein ruhiges Wochenende – das ist genau das, was ich brauche.",
    "erkl": "Nach das, alles, etwas, nichts steht „was“.",
    "var": ["Alles, was du sagst, stimmt.", "Es gibt nichts, was ich lieber mache."],
    "ugs": ["Genau das, was ich wollte!"],
    "merk": "alles, etwas, nichts, das → was."}
  ]}
 ],
 "dialog": {
  "situation": "Lena zeigt ihrer Kollegin Sara Fotos von ihrer Geburtstagsfeier.",
  "zeilen": [
   {"wer": "A", "t": "Wer ist denn der Mann mit der Gitarre?"},
   {"wer": "B", "t": "Das ist <m>der Nachbar, der</m> immer so schön singt."},
   {"wer": "A", "t": "Und die Frau neben ihm?"},
   {"wer": "B", "t": "Das ist <m>die Freundin, die</m> ich im Deutschkurs kennengelernt habe."},
   {"wer": "A", "t": "Und der Kuchen? Der sieht toll aus!"},
   {"wer": "B", "t": "<m>Der Kuchen, den</m> du da siehst, ist von meiner Oma."},
   {"wer": "A", "t": "Und wo habt ihr gefeiert?"},
   {"wer": "B", "t": "In <m>dem Café, in dem</m> wir uns zum ersten Mal getroffen haben!"}
  ]
 },
 "wassagen": [
  {"bild": "bilder/landeskunde/puenktlich-sim-cafe.webp", "situation": "Im Café: Du willst den Kellner auf einen Tisch hinweisen. Was sagst du?", "o": ["„Der Tisch, der am Fenster steht, ist noch frei?“", "„Der Tisch, den am Fenster steht, ist noch frei?“", "„Der Tisch, dem am Fenster steht, ist noch frei?“"], "r": 0, "warum": "Der Tisch steht – er macht etwas selbst. Also Nominativ: „der“."},
  {"bild": "bilder/thema/wohnen.jpg", "situation": "Du erzählst von deiner neuen Wohnung. Welcher Satz ist richtig?", "o": ["„Die Wohnung, die ich gefunden habe, ist hell.“", "„Die Wohnung, der ich gefunden habe, ist hell.“", "„Die Wohnung, den ich gefunden habe, ist hell.“"], "r": 0, "warum": "Ich habe die Wohnung gefunden → Akkusativ feminin → „die“ bleibt „die“."},
  {"bild": "bilder/landeskunde/dialekte-rp-nachbar.webp", "situation": "Du bedankst dich bei einem Nachbarn. Wie geht es weiter? „Sie sind der Nachbar, … ich so viel verdanke.“", "o": ["„der“", "„den“", "„dem“"], "r": 2, "warum": "verdanken + Dativ: Ich verdanke WEM etwas? → dem Nachbarn → „dem“."},
  {"bild": "bilder/landeskunde/puenktlich-rp-freunde.webp", "situation": "Du stellst Freunde vor: „Das sind die Leute, … ich beim Umzug geholfen habe.“", "o": ["„die“", "„denen“", "„deren“"], "r": 1, "warum": "helfen + Dativ, Plural → „denen“. Das Extra-„en“ nicht vergessen!"},
  {"bild": "bilder/thema/einkaufen.jpg", "situation": "Im Laden: Du weißt das Wort nicht. Was sagst du?", "o": ["„Ich suche das Ding, mit dem man Dosen aufmacht.“", "„Ich suche das Ding, mit das man Dosen aufmacht.“", "„Ich suche das Ding, man Dosen aufmacht.“"], "r": 0, "warum": "„mit“ braucht Dativ: mit dem. (Das Wort heißt übrigens: Dosenöffner!)"}
 ],
 "puzzle": [
  ["Das ist der Mann,", "der nebenan wohnt."],
  ["Der Film, den ich gesehen habe,", "war richtig spannend."],
  ["Das ist die Kollegin,", "der ich gestern geholfen habe."],
  ["Das sind die Leute,", "denen das Auto gehört."],
  ["Das ist das Café,", "in dem wir uns kennengelernt haben."],
  ["Ein freier Tag ist genau das,", "was ich jetzt brauche."]
 ],
 "luecken": {
  "zeilen": [
   {"wer": "A", "t": "Wer ist die Frau, ___ dort so laut lacht?", "loes": "die"},
   {"wer": "B", "t": "Das ist meine Chefin. Und der Mann, ___ du da siehst, ist ihr Mann.", "loes": "den"},
   {"wer": "A", "t": "Und die Kinder, ___ der Hund gehört?", "loes": "denen"},
   {"wer": "B", "t": "Das sind ihre Enkel. Der Hund, ___ so süß ist, heißt Bruno.", "loes": "der"},
   {"wer": "A", "t": "Und das Restaurant, in ___ ihr heute esst?", "loes": "dem"}
  ],
  "woerter": ["die", "den", "denen", "der", "dem"]
 },
 "rollen": [
  {"titel": "Wer ist wer auf der Party?", "bild": "bilder/landeskunde/puenktlich-rp-freunde.webp",
   "a": "Du bist neu und kennst niemanden auf der Party. Frag nach den Leuten: Wer ist das? Woher kennt sie/er die anderen?",
   "b": "Du kennst alle. Beschreibe jede Person mit mindestens einem Relativsatz.",
   "ziel": "Jede Person bekommt einen Relativsatz – mindestens einmal mit „den“ und einmal mit „dem“.",
   "hilfe": ["Wer ist der Mann, der …?", "Das ist die Frau, die …", "Das ist der Kollege, den ich …", "Das ist die Freundin, der ich …"],
   "beispiel": [
    {"wer": "A", "t": "Wer ist der Mann, der gerade die Musik macht?"},
    {"wer": "B", "t": "Das ist Tom, den ich aus dem Fußballverein kenne."},
    {"wer": "A", "t": "Und die Frau mit dem roten Kleid?"},
    {"wer": "B", "t": "Das ist Mira, der die Wohnung hier gehört!"}
   ]},
  {"titel": "Die Wohnungssuche", "bild": "bilder/thema/wohnen.jpg",
   "a": "Du suchst eine Wohnung. Erkläre dem Makler genau, was du willst – mit Relativsätzen.",
   "b": "Du bist Makler. Stelle zwei Wohnungen vor und beschreibe sie mit Relativsätzen.",
   "ziel": "Ihr findet eine Wohnung, die zu A passt.",
   "hilfe": ["Ich suche eine Wohnung, die …", "Ich brauche ein Zimmer, das …", "Ich habe eine Wohnung, die …", "Das ist ein Haus, in dem …"],
   "beispiel": [
    {"wer": "A", "t": "Ich suche eine Wohnung, die hell ist und die einen Balkon hat."},
    {"wer": "B", "t": "Ich habe eine Wohnung, die im vierten Stock liegt – sehr hell!"},
    {"wer": "A", "t": "Gibt es einen Aufzug, den ich benutzen kann?"},
    {"wer": "B", "t": "Leider nicht. Aber ich habe noch ein Haus, in dem es einen Garten gibt."}
   ]},
  {"titel": "Wort vergessen!", "bild": "bilder/thema/einkaufen.jpg",
   "a": "Du bist im Baumarkt und hast drei Wörter vergessen (Schraubenzieher, Leiter, Kleber). Beschreibe die Dinge mit Relativsätzen.",
   "b": "Du arbeitest im Baumarkt. Rate, was A meint, und frag nach.",
   "ziel": "B errät alle drei Dinge.",
   "hilfe": ["Ich suche das Ding, mit dem man …", "Es ist etwas, das …", "Meinen Sie das, was …?", "Ach, Sie meinen …!"],
   "beispiel": [
    {"wer": "A", "t": "Ich suche das Ding, mit dem man Schrauben in die Wand dreht."},
    {"wer": "B", "t": "Ach, Sie meinen einen Schraubenzieher!"},
    {"wer": "A", "t": "Genau! Und ich brauche etwas, auf das man steigt, um an die Decke zu kommen."},
    {"wer": "B", "t": "Eine Leiter! Die steht in Gang drei."}
   ]},
  {"titel": "Meine Lieblings-Dinge", "bild": "bilder/landeskunde/puenktlich-sim-cafe.webp",
   "a": "Erzähl von deinem Lieblingsort, deinem Lieblingsessen und einer Person, die dir wichtig ist – immer mit Relativsatz.",
   "b": "Hör gut zu und frag nach: „Und wie heißt das Café, in dem …?“",
   "ziel": "Jeder erzählt drei Dinge. Dann tauschen.",
   "hilfe": ["Mein Lieblingsort ist das Café, in dem …", "Mein Lieblingsessen ist ein Gericht, das …", "Eine Person, der ich viel verdanke, ist …"],
   "beispiel": [
    {"wer": "A", "t": "Mein Lieblingsort ist ein kleines Café, in dem es den besten Kuchen gibt."},
    {"wer": "B", "t": "Und wer ist eine Person, der du viel verdankst?"},
    {"wer": "A", "t": "Meine Lehrerin, die mir Deutsch beigebracht hat!"}
   ]}
 ],
 "fragen": [
  {"q": "Beschreibe eine Person, die dir in Deutschland sehr geholfen hat.", "folge": ["Wie habt ihr euch kennengelernt?", "Was hat sie/er für dich gemacht?"], "antw": ["Das ist meine Nachbarin, die mir am Anfang alles gezeigt hat.", "Das ist ein Kollege, dem ich viel verdanke.", "Das ist eine Freundin, mit der ich jeden Tag Deutsch spreche."]},
  {"q": "Was ist ein Ort, an dem du dich richtig wohlfühlst?", "folge": ["Was machst du dort?", "Mit wem gehst du dorthin?"], "antw": ["Das ist ein Park, in dem ich jeden Sonntag spazieren gehe.", "Das ist ein Café, das ganz ruhig ist.", "Das ist die Küche, in der meine Mutter kocht."]},
  {"q": "Was ist etwas, das du unbedingt noch lernen oder machen möchtest?", "folge": ["Warum?", "Was brauchst du dafür?"], "antw": ["Ich möchte einen Job finden, der mir Spaß macht.", "Ich will ein Buch lesen, das komplett auf Deutsch ist.", "Ich möchte etwas machen, was ich noch nie gemacht habe."]}
 ],
 "debatte": {
  "these": "Ein Freund, dem man alles erzählen kann, ist wichtiger als zehn Freunde, mit denen man feiern geht.",
  "pro": ["Ein Freund, dem man vertraut, hilft in schweren Zeiten.", "Tiefe Gespräche sind mehr wert als Partys.", "Ein Mensch, der dich wirklich kennt, ist selten."],
  "contra": ["Viele Freunde, mit denen man Spaß hat, machen das Leben bunt.", "Man braucht Leute, mit denen man verschiedene Dinge erlebt.", "Ein großes Netzwerk hilft auch beim Job."]
 },
 "challenge": [
  {"frage": "Beschreibe deine Familie in 90 Sekunden – jede Person mit einem Relativsatz.", "hilfe": ["der", "die", "den", "dem"]},
  {"frage": "Beschreibe deine Stadt: Orte, die du magst, und Orte, die du nicht magst.", "hilfe": ["in dem", "in der", "das", "die"]},
  {"frage": "Beschreibe 3 Dinge, die du jeden Tag benutzt – ohne den Namen zu sagen. Die anderen raten!", "hilfe": ["mit dem man", "das", "was"]}
 ],
 "quiz": [
  {"q": "Das ist der Kollege, ___ ich jeden Tag helfe.", "o": ["dem", "den", "der"], "r": 0, "anschluss": "Wem hilfst du in deinem Alltag?"},
  {"q": "Die Serie, ___ ich gerade schaue, ist spannend.", "o": ["die", "der", "denen"], "r": 0, "anschluss": "Welche Serie schaust du gerade – und wie ist sie?"},
  {"q": "Das sind die Kinder, ___ der Ball gehört.", "o": ["die", "denen", "dem"], "r": 1, "anschluss": "Was gehört dir, das du nie verleihen würdest?"},
  {"q": "Der Mann, ___ ich gestern getroffen habe, war sehr nett.", "o": ["der", "den", "dem"], "r": 1, "anschluss": "Wen hast du diese Woche Neues getroffen?"},
  {"q": "Das ist alles, ___ ich weiß.", "o": ["das", "was", "der"], "r": 1, "anschluss": "Was ist etwas, was du über Deutschland erst spät gelernt hast?"}
 ],
 "anwenden": {
  "einstieg": ["Zeigt euch ein Foto auf dem Handy (oder beschreibt eins) und sagt: „Das ist …, der/die/das …“", "Wer ist eine Person in eurem Leben, die immer gute Laune hat?"],
  "dach": ["Jeder sagt einen Satz mit „der/die/das“ (Nominativ) über jemanden hier in der Gruppe.", "Jetzt Akkusativ: „Das ist ein Film, den ich …“ – jeder einmal!"],
  "redemittel": ["Jeder wählt einen Satz und erzählt damit etwas Echtes aus seinem Leben.", "Beschreibt ein Ding im Raum, ohne den Namen zu sagen. Die anderen raten!"],
  "dialog": ["Erzählt von eurem letzten Fest: Wer war da? Beschreibt zwei Personen mit Relativsätzen.", "Spielt den Dialog mit euren eigenen Fotos nach."],
  "wassagen": ["Welche Lösung war schwer? Erklärt euch gegenseitig, warum.", "Macht selbst eine Frage für die anderen: „Das ist der …, ___ ich …“"],
  "puzzle": ["Nehmt einen Satzanfang und erfindet ein neues, eigenes Ende."],
  "luecken": ["Beschreibt Personen aus eurer Familie wie im Dialog."],
  "quiz": ["Beantwortet die Fragen unter dem Quiz – jeder einmal!", "Welche Form ist für euch am schwierigsten: dem, den oder denen?"],
  "simulator": ["Welche Szene war am schwierigsten?", "Erzählt: Was ist ein Ort, an dem ihr euch in Deutschland zum ersten Mal wohlgefühlt habt?"]
 },
 "merk": "Relativsatz: Komma – Relativpronomen – Verb ans Ende. Genus vom Nomen, Fall vom Relativsatz. Merke: den (Akk. m), dem (Dat. m/n), der (Dat. f), denen (Dat. Pl.).",
 "tipp": "Du kennst ein Wort nicht? Beschreib es mit einem Relativsatz: „das Ding, mit dem man …“ – so sprichst du einfach weiter!",
 "simulator": {
  "intro": "Ein ganz normaler Samstag in deiner Stadt. Überall musst du genau beschreiben, was du meinst. Entscheidet zusammen!",
  "start": "s1",
  "szenen": {
   "s1": {"bild": "bilder/landeskunde/dialekte-rp-baecker.webp", "text": "Beim Bäcker. Du willst ein bestimmtes Brot. Was sagst du?", "optionen": [
    {"t": "„Ich hätte gern das Brot, das ganz oben liegt.“", "folge": "Perfekt! Die Verkäuferin lächelt und packt es ein.", "punkte": 3, "next": "s2"},
    {"t": "„Ich hätte gern das Brot, dem ganz oben liegt.“", "folge": "Sie versteht dich trotzdem – aber das Brot liegt selbst: das, nicht dem.", "punkte": 1, "next": "s2"},
    {"t": "„Das da. Nein, das. Nein, DAS!“", "folge": "Nach fünf Minuten Zeigen hast du dein Brot. Ein Relativsatz wäre schneller gewesen!", "punkte": 0, "next": "s2"}]},
   "s2": {"bild": "bilder/landeskunde/dialekte-rp-nachbar.webp", "text": "Ein Paket ist beim Nachbarn. Du klingelst bei der falschen Tür. Was sagst du?", "optionen": [
    {"t": "„Entschuldigung, ich suche den Nachbarn, der mein Paket hat.“", "folge": "„Ah, das ist Herr Kaya, der im zweiten Stock wohnt.“ Super!", "punkte": 3, "next": "s3"},
    {"t": "„Ich suche den Nachbarn, den mein Paket hat.“", "folge": "Fast! Der Nachbar hat das Paket – er macht es selbst: der.", "punkte": 1, "next": "s3"},
    {"t": "„Paket! Wo?“", "folge": "Die Nachbarin schaut verwirrt und macht die Tür zu.", "punkte": 0, "next": "s3"}]},
   "s3": {"bild": "bilder/landeskunde/puenktlich-sim-cafe.webp", "text": "Im Café erzählst du deiner Freundin von einem neuen Kollegen. Welcher Satz passt?", "optionen": [
    {"t": "„Das ist der Kollege, dem ich immer bei Excel helfe.“", "folge": "Richtig: helfen + Dativ → dem. Deine Freundin will mehr hören!", "punkte": 3, "next": "s4"},
    {"t": "„Das ist der Kollege, den ich immer bei Excel helfe.“", "folge": "helfen braucht Dativ: dem. Aber sie versteht dich.", "punkte": 1, "next": "s4"},
    {"t": "„Der Kollege. Excel. Ich helfe.“", "folge": "Hm … sie fragt dreimal nach.", "punkte": 0, "next": "s4"}]},
   "s4": {"bild": "bilder/landeskunde/puenktlich-rp-freunde.webp", "text": "Abends auf einer Party fragt jemand: „Woher kennst du Anna?“", "optionen": [
    {"t": "„Anna ist die Freundin, mit der ich jeden Tag Deutsch übe.“", "folge": "Toll – und schon habt ihr ein Gesprächsthema!", "punkte": 3, "next": "ende"},
    {"t": "„Anna ist die Freundin, mit die ich Deutsch übe.“", "folge": "Nach „mit“ kommt Dativ: mit der. Aber das Gespräch läuft!", "punkte": 1, "next": "ende"},
    {"t": "„Von irgendwo.“", "folge": "Das Gespräch ist schnell vorbei …", "punkte": 0, "next": "ende"}]}
  },
  "ende": [
   {"ab": 10, "text": "Relativsatz-Profis! Ihr beschreibt alles genau – im Alltag ist das Gold wert."},
   {"ab": 5, "text": "Guter Tag! Schaut euch noch einmal den Dativ an: dem, der, denen."},
   {"ab": 0, "text": "Ein chaotischer Samstag … Lest die Regel noch einmal – nächstes Mal klappt es!"}
  ]
 }
});
