/* debatten.js – Debatten-Bibliothek (Julia 13.12.2026). Eine Datei für Präsi (einheit-wow.html?bib=debatte)
   und Vorbereitung (vorbereitung-debatte.html). Mittwoch = Debatte. Neues Thema: hier ergänzen. */
window.DEB_KAT=[["Alltag & Konsum", "🛒"], ["Arbeit & Leben", "💼"], ["Familie & Gesellschaft", "👪"], ["Umwelt & Verkehr", "🌍"], ["Feste & Jahreszeiten", "🎄"]];
window.DEB_THEMEN=[{"id": "debatte-online-einkaufen", "titel": "Online bestellen oder im Geschäft kaufen?", "em": "📦", "kat": "Alltag & Konsum"}, {"id": "debatte-weihnachtsbaum", "titel": "Echter oder künstlicher Weihnachtsbaum?", "em": "🎄", "kat": "Feste & Jahreszeiten"}, {"id": "debatte-vorsaetze", "titel": "Gute Vorsätze – sinnvoll oder sinnlos?", "em": "🎆", "kat": "Feste & Jahreszeiten"}, {"id": "debatte-bargeld", "titel": "Bargeld oder Karte?", "em": "💶", "kat": "Alltag & Konsum"}, {"id": "debatte-homeoffice", "titel": "Homeoffice oder Büro?", "em": "🏠", "kat": "Arbeit & Leben"}, {"id": "debatte-stadt-land", "titel": "Stadt oder Land – wo lebt man besser?", "em": "🏙️", "kat": "Arbeit & Leben"}, {"id": "debatte-kinder-handy", "titel": "Ab wann ein eigenes Handy für Kinder?", "em": "📱", "kat": "Familie & Gesellschaft"}, {"id": "debatte-sonntag", "titel": "Sollen Geschäfte sonntags öffnen?", "em": "🛍️", "kat": "Alltag & Konsum"}, {"id": "debatte-tempolimit", "titel": "Tempolimit auf der Autobahn?", "em": "🚗", "kat": "Umwelt & Verkehr"}, {"id": "debatte-muell", "titel": "Mülltrennung – lohnt sich das wirklich?", "em": "♻️", "kat": "Umwelt & Verkehr"}];
window.DEB_PLAN=[["2026-12-16", "debatte-online-einkaufen"], ["2026-12-23", "debatte-weihnachtsbaum"], ["2026-12-30", "debatte-vorsaetze"], ["2027-01-06", "debatte-bargeld"], ["2027-01-13", "debatte-homeoffice"], ["2027-01-20", "debatte-stadt-land"], ["2027-01-27", "debatte-kinder-handy"], ["2027-02-03", "debatte-sonntag"], ["2027-02-10", "debatte-tempolimit"], ["2027-02-17", "debatte-muell"]];
window.DEBATTEN={
"debatte-online-einkaufen": {
"ab": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Meinung sagen, mit „weil“ begründen, zustimmen und widersprechen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich finde</m>, …",
"erkl": "Der einfachste Start: Ich finde + deine Meinung. Danach normaler Satz: Verb auf Platz 2.",
"bsp": "Ich finde, das ist eine gute Idee.",
"var": [
"Ich denke, …",
"Ich glaube, …"
]
},
{
"s": "<m>Meiner Meinung nach</m> ist …",
"erkl": "Achtung: Danach kommt sofort das Verb!",
"bsp": "Meiner Meinung nach ist das zu teuer.",
"merk": "Meiner Meinung nach IST … – nicht: Meiner Meinung nach ich finde …"
},
{
"s": "<m>Für mich ist</m> … wichtig.",
"erkl": "Sag, was dir persönlich wichtig ist.",
"bsp": "Für mich ist der Preis wichtig."
}
]
},
{
"funktion": "Begründen und Beispiel geben",
"farbe": "gold",
"items": [
{
"s": "…, <m>weil</m> …",
"erkl": "Nach „weil“ steht das Verb am Ende.",
"bsp": "Ich bin dafür, weil es praktisch ist."
},
{
"s": "…, <m>denn</m> …",
"erkl": "Nach „denn“ bleibt die normale Wortstellung.",
"bsp": "Ich bin dagegen, denn es ist teuer."
},
{
"s": "<m>Zum Beispiel</m> …",
"erkl": "Jetzt kommt dein Beispiel aus dem Leben. Danach: Verb auf Platz 2.",
"bsp": "Zum Beispiel habe ich letzte Woche …"
}
]
},
{
"funktion": "Zustimmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das stimmt.</m>",
"erkl": "Kurz und klar.",
"bsp": "Das stimmt, das ist praktisch."
},
{
"s": "<m>Ich bin deiner Meinung.</m>",
"erkl": "Du denkst das Gleiche.",
"bsp": "Ich bin deiner Meinung. Das ist zu teuer.",
"merk": "NICHT: Ich bin einverstanden mit dir."
},
{
"s": "<m>Genau!</m> Das finde ich auch.",
"erkl": "Locker und freundlich.",
"bsp": "Genau! Das finde ich auch."
}
]
},
{
"funktion": "Widersprechen – freundlich",
"farbe": "rot",
"items": [
{
"s": "<m>Das sehe ich anders.</m>",
"erkl": "Höflich nein sagen.",
"bsp": "Das sehe ich anders. Für mich ist das nicht wichtig."
},
{
"s": "<m>Ja, aber</m> …",
"erkl": "Erst zustimmen, dann dein Argument.",
"bsp": "Ja, aber das kostet viel Geld."
},
{
"s": "<m>Ich bin nicht deiner Meinung</m>, weil …",
"erkl": "Klar, aber nicht unhöflich.",
"bsp": "Ich bin nicht deiner Meinung, weil das zu lange dauert."
}
]
}
],
"merk": "Ein gutes Argument = Behauptung + Begründung (weil …) + Beispiel. Widersprich immer freundlich: „Das sehe ich anders, weil …“",
"tipp": "Hör gut zu, bevor du antwortest. Wiederhole kurz, was die andere Person gesagt hat: „Du meinst also, …“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person sagt eine Meinung. Die nächste stimmt zu ODER widerspricht – mit einem Satz von der Folie."
],
"dialog": [
"Lest den Dialog noch einmal – aber die andere Person gewinnt am Ende! Ändert die letzte Zeile."
]
},
"titel": "Online bestellen oder im Geschäft kaufen?",
"emoji": "📦",
"intro": "Erst eure Meinung, dann lernt ihr, wie man gut argumentiert – und am Ende debattiert ihr fair.",
"titelBild": "bilder/thema/einkaufen.jpg",
"titelZuruf": "Klick oder Laden?",
"einstieg": {
"bild": "bilder/thema/einkaufen.jpg",
"frage": "Blitzumfrage: Wo kauft ihr Kleidung und Elektronik meistens?",
"o": [
"Online",
"Im Geschäft",
"Mal so, mal so"
],
"aufloesung": "Es gibt kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Wo kauft ihr in Zukunft lieber ein?",
"glossar": {
"bestellen": {
"e": "📦",
"t": "Etwas im Internet kaufen. Es kommt dann mit der Post."
},
"zurückschicken": {
"e": "↩️",
"t": "Die Ware wieder an den Shop senden, wenn sie nicht passt."
},
"anprobieren": {
"e": "👕",
"t": "Kleidung anziehen und testen: Passt sie?"
}
},
"dach": [
"Viele Menschen in Deutschland <g>bestellen</g> Kleidung und Elektronik im Internet.",
"Lebensmittel kaufen die meisten Menschen aber noch im Supermarkt.",
"Online kann man Sachen oft 14 Tage lang <g>zurückschicken</g>.",
"Im Geschäft kann man Kleidung <g>anprobieren</g> und Fragen stellen."
],
"dreiB": {
"beispiel": [
"Ich kaufe lieber <b>online</b>.",
"<b>Weil</b> ich so viel Zeit spare.",
"<b>Zum Beispiel</b> habe ich gestern abends um 22 Uhr Schuhe bestellt."
],
"themen": [
"Kleidung kaufen",
"Bücher kaufen",
"Lebensmittel kaufen",
"Geschenke kaufen"
],
"bilder": [
"bilder/beruf/homeoffice.jpg",
"bilder/wort-ki/paket.webp",
"bilder/tabu/einkaufstuete.jpg"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich finde,",
"pron"
],
[
"online einkaufen",
"nomen"
],
[
"ist",
"verb"
],
[
"praktisch.",
""
]
],
"regel": "Ich finde, + normaler Satz: das Verb steht auf Platz 2."
},
{
"satz": [
[
"…,",
""
],
[
"weil",
"pron"
],
[
"ich",
"nomen"
],
[
"Zeit",
""
],
[
"spare.",
"verb"
]
],
"regel": "weil → das Verb geht ans Ende!"
}
],
"saetze": [
{
"teile": [
[
"Ich kaufe lieber im Geschäft,",
"pron"
],
[
"weil",
"pron"
],
[
"ich",
"nomen"
],
[
"die Kleidung",
""
],
[
"anprobieren",
""
],
[
"kann.",
"verb"
]
],
"hilfe": "Verb ans Ende!"
},
{
"teile": [
[
"Ich finde,",
"pron"
],
[
"online",
"nomen"
],
[
"ist",
"verb"
],
[
"bequemer.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich bestelle gern online,",
"pron"
],
[
"denn",
"pron"
],
[
"das",
"nomen"
],
[
"geht",
"verb"
],
[
"schnell.",
""
]
],
"hilfe": "denn: Verb auf Platz 2"
},
{
"teile": [
[
"Zum Beispiel",
"pron"
],
[
"habe",
"verb"
],
[
"ich",
"nomen"
],
[
"gestern",
""
],
[
"Schuhe",
""
],
[
"bestellt.",
"verb"
]
],
"hilfe": "Perfekt: habe … bestellt"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Mia und Ben brauchen eine neue Jacke. Wo kaufen sie?",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich finde</m>, wir bestellen die Jacke online. Das geht schnell."
},
{
"wer": "B",
"t": "<m>Das sehe ich anders.</m> Ich will die Jacke anprobieren."
},
{
"wer": "A",
"t": "Online kann man sie auch <m>zurückschicken</m>."
},
{
"wer": "B",
"t": "<m>Ja, aber</m> das ist viel Arbeit. Und die Pakete sind schlecht für die Umwelt."
},
{
"wer": "A",
"t": "<m>Das stimmt.</m> Aber im Geschäft gibt es oft nicht meine Größe."
},
{
"wer": "B",
"t": "Okay, <m>zum Beispiel</m> gehen wir zuerst ins Geschäft. Und wenn es nichts gibt, bestellen wir."
}
]
},
"wassagen": [
{
"situation": "Welches Argument ist am stärksten?",
"o": [
"„Online ist gut.“",
"„Online ist gut, weil ich Zeit spare. Zum Beispiel bestelle ich abends nach der Arbeit.“",
"„Online, ja!“"
],
"r": 1,
"warum": "Behauptung + Begründung + Beispiel: Das ist die 3-B-Regel."
},
{
"situation": "Du willst sagen: Im Geschäft bekommt man Hilfe. Was ist richtig?",
"o": [
"„Im Geschäft man bekommt Hilfe.“",
"„Im Geschäft bekommt man Hilfe.“",
"„Im Geschäft Hilfe man bekommt.“"
],
"r": 1,
"warum": "Das Verb steht auf Platz 2: Im Geschäft BEKOMMT man …"
},
{
"situation": "Du denkst das Gleiche wie deine Freundin. Was sagst du?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich bin deiner Meinung.“",
"„Ich habe Meinung.“"
],
"r": 1,
"warum": "Richtig: Ich bin deiner Meinung. „Einverstanden mit dir“ sagt man nicht."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Meiner Meinung nach ich finde das gut.“",
"„Meiner Meinung nach ist das gut.“",
"„Meiner Meinung nach das ist gut.“"
],
"r": 1,
"warum": "Nach „Meiner Meinung nach“ kommt sofort das Verb: ist."
}
],
"puzzle": [
[
"Ich kaufe lieber online,",
"weil ich keine Zeit habe."
],
[
"Im Geschäft kann ich",
"die Schuhe anprobieren."
],
[
"Das sehe ich anders,",
"denn Pakete sind schlecht für die Umwelt."
],
[
"Ja, aber online",
"ist es oft billiger."
]
],
"rollen": [
{
"titel": "Die Jacke für den Winter",
"bild": "bilder/thema/einkaufen.jpg",
"a": "Du willst die Jacke im Geschäft kaufen. Du willst sie anprobieren.",
"b": "Du willst die Jacke online bestellen. Das ist schneller.",
"ziel": "Jeder sagt 2 Argumente mit „weil“. Wo kauft ihr die Jacke?",
"hilfe": [
"Ich finde, …, weil …",
"Das sehe ich anders.",
"Ja, aber …",
"Okay, wir machen es so: …"
]
},
{
"titel": "Das Paket kommt nicht",
"bild": "bilder/wort-ki/paket.webp",
"a": "Dein Paket ist seit einer Woche nicht da. Du ärgerst dich.",
"b": "Du findest online trotzdem super. Beruhige deine Freundin.",
"ziel": "Ist online trotzdem gut? Sagt eure Meinung.",
"hilfe": [
"Ich ärgere mich, weil …",
"Das passiert manchmal.",
"Im Geschäft hast du die Sachen sofort.",
"Das stimmt, aber …"
]
}
],
"fragen": [
{
"q": "Was hast du zuletzt online gekauft?",
"folge": [
"Warst du zufrieden?",
"Hast du schon mal etwas zurückgeschickt?"
],
"antw": [
"Ich habe zuletzt … bestellt.",
"Ich war (nicht) zufrieden, weil …"
]
},
{
"q": "Gibt es ein Geschäft, in das du sehr gern gehst?",
"folge": [
"Warum gerade dieses Geschäft?",
"Was kaufst du dort?"
],
"antw": [
"Ich gehe gern zu …, weil …",
"Dort kaufe ich meistens …"
]
}
],
"debatte": {
"these": "Online einkaufen ist besser als im Geschäft.",
"bildPro": "bilder/wort-ki/paket.webp",
"bildContra": "bilder/wort-ki/geschaeft.webp",
"pro": [
"Es geht schnell – auch abends und am Sonntag.",
"Man kann Preise leicht vergleichen.",
"Man muss nichts tragen.",
"Es gibt eine große Auswahl."
],
"contra": [
"Im Geschäft kann man Kleidung anprobieren.",
"Die Verkäufer helfen und beraten.",
"Viele Pakete sind schlecht für die Umwelt.",
"Geschäfte in der Stadt bleiben offen."
],
"ablauf": [
"Rollen verteilen: eine Person dafür, eine dagegen, eine moderiert.",
"1 Minute vorbereiten: Jede Seite wählt 2 Argumente von ihrer Karte.",
"Jede Seite spricht 1 Minute (3-B-Regel!).",
"Die Moderation fragt: „Was sagst du dazu?“ – jede Seite antwortet einmal.",
"Rollen tauschen und noch einmal."
]
},
"challenge": [
{
"frage": "Überzeuge uns in 90 Sekunden: online oder im Geschäft?",
"hilfe": [
"Ich finde …",
"weil …",
"zum Beispiel …",
"Deshalb …"
]
},
{
"frage": "Erzähl von deinem besten oder schlechtesten Einkauf.",
"hilfe": [
"damals",
"kaputt",
"zurückgeschickt",
"zufrieden"
]
}
],
"quiz": [
{
"q": "Wie lange kann man online gekaufte Sachen oft zurückschicken?",
"o": [
"14 Tage",
"1 Tag",
"nie"
],
"r": 0,
"anschluss": "Hast du schon mal etwas zurückgeschickt?"
},
{
"q": "Was kann man nur im Geschäft gut machen?",
"o": [
"Kleidung anprobieren",
"Preise vergleichen",
"um Mitternacht einkaufen"
],
"r": 0,
"anschluss": "Was probierst du immer an?"
},
{
"q": "Was sind die 3 B?",
"o": [
"Behauptung, Begründung, Beispiel",
"Baum, Brot, Butter",
"bitte, bitte, bitte"
],
"r": 0,
"anschluss": "Sag ein Argument mit allen 3 B!"
},
{
"q": "Was ist ein höflicher Widerspruch?",
"o": [
"Das sehe ich anders.",
"Quatsch!",
"Du bist falsch."
],
"r": 0,
"anschluss": "Widersprich jetzt jemandem höflich!"
}
]
},
"bb": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Argumente aufbauen, Gegenargumente entkräften, nachfragen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bin der Meinung, dass</m> …",
"erkl": "Nach „dass“ steht das Verb am Ende.",
"bsp": "Ich bin der Meinung, dass das sinnvoll ist."
},
{
"s": "<m>Ich bin davon überzeugt, dass</m> …",
"erkl": "Stärker: Du bist dir sehr sicher.",
"bsp": "Ich bin davon überzeugt, dass das die Zukunft ist."
},
{
"s": "<m>Für mich steht fest:</m> …",
"erkl": "Klar und deutlich.",
"bsp": "Für mich steht fest: Das ist keine gute Lösung."
}
]
},
{
"funktion": "Argumente aufbauen",
"farbe": "gold",
"items": [
{
"s": "<m>Ein wichtiger Grund ist, dass</m> …",
"erkl": "So startest du ein Argument.",
"bsp": "Ein wichtiger Grund ist, dass man Zeit spart."
},
{
"s": "<m>Außerdem</m> …",
"erkl": "Noch ein Argument. Danach kommt sofort das Verb.",
"bsp": "Außerdem ist es billiger."
},
{
"s": "<m>Das sieht man zum Beispiel daran, dass</m> …",
"erkl": "Dein Beispiel einleiten.",
"bsp": "Das sieht man zum Beispiel daran, dass viele Leute das so machen."
}
]
},
{
"funktion": "Gegenargument entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Das stimmt zwar, aber</m> …",
"erkl": "Erst etwas zugeben, dann dein stärkeres Argument.",
"bsp": "Das stimmt zwar, aber auf Dauer ist es teurer."
},
{
"s": "<m>Natürlich</m> …, <m>trotzdem</m> …",
"erkl": "Nach „trotzdem“ kommt das Verb.",
"bsp": "Natürlich ist es bequem, trotzdem finde ich es falsch."
},
{
"s": "<m>Das überzeugt mich nicht, weil</m> …",
"erkl": "Höflich, aber deutlich widersprechen.",
"bsp": "Das überzeugt mich nicht, weil es dafür keine Beweise gibt."
}
]
},
{
"funktion": "Nachfragen und unterbrechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz unterbrechen?</m>",
"erkl": "Höflich ins Gespräch kommen.",
"bsp": "Darf ich kurz unterbrechen? Das ist ein wichtiger Punkt."
},
{
"s": "<m>Habe ich dich richtig verstanden, dass</m> …?",
"erkl": "Prüfen, ob du richtig verstanden hast.",
"bsp": "Habe ich dich richtig verstanden, dass du ganz dagegen bist?"
},
{
"s": "<m>Was meinst du genau mit</m> …?",
"erkl": "Um eine Erklärung bitten.",
"bsp": "Was meinst du genau mit „unfair“?"
}
]
}
],
"merk": "Behauptung – Begründung – Beispiel. Und dann: Gegenargument nennen und entkräften („Das stimmt zwar, aber …“).",
"tipp": "Wer nachfragt, gewinnt Zeit und zeigt, dass er zuhört: „Habe ich dich richtig verstanden, dass …?“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Kettenspiel: Jede Person nimmt einen anderen Satz von der Folie und antwortet auf die Person davor."
],
"dialog": [
"Spielt den Dialog weiter: Wer findet das stärkste letzte Argument?"
]
},
"titel": "Online bestellen oder im Geschäft kaufen?",
"emoji": "📦",
"intro": "Erst eure Meinung, dann lernt ihr, wie man gut argumentiert – und am Ende debattiert ihr fair.",
"titelBild": "bilder/thema/einkaufen.jpg",
"titelZuruf": "Klick oder Laden?",
"einstieg": {
"bild": "bilder/thema/einkaufen.jpg",
"frage": "Blitzumfrage: Wo kauft ihr Kleidung und Elektronik meistens?",
"o": [
"Online",
"Im Geschäft",
"Mal so, mal so"
],
"aufloesung": "Es gibt kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Wo kauft ihr in Zukunft lieber ein?",
"glossar": {
"Rücksendung": {
"e": "↩️",
"t": "Ein Paket, das man an den Shop zurückschickt."
},
"Innenstadt": {
"e": "🏙️",
"t": "Das Zentrum einer Stadt mit vielen Geschäften."
},
"Beratung": {
"e": "🗣️",
"t": "Eine Person erklärt dir die Produkte und hilft dir bei der Entscheidung."
}
},
"dach": [
"Der Onlinehandel in Deutschland wächst wieder – laut Handelsverband HDE lag sein Anteil am Einzelhandel zuletzt bei gut 13 Prozent.",
"Bei Elektronik und Mode ist der Online-Anteil viel höher, bei Lebensmitteln sehr niedrig.",
"Viele Händler in der <g>Innenstadt</g> haben Probleme, weil weniger Kunden kommen.",
"Jede <g>Rücksendung</g> bedeutet Transport, Verpackung und Arbeit.",
"Im Geschäft bekommt man persönliche <g>Beratung</g> – online liest man Bewertungen."
],
"dreiB": {
"beispiel": [
"Ich bin der Meinung, dass man öfter <b>im Geschäft</b> kaufen sollte.",
"<b>Ein wichtiger Grund ist</b>, dass sonst die Innenstädte leer werden.",
"<b>Das sieht man zum Beispiel daran</b>, dass in meiner Straße zwei Läden geschlossen haben."
],
"themen": [
"Rücksendungen",
"Beratung im Laden",
"Preise vergleichen",
"Leere Innenstädte"
],
"bilder": [
"bilder/wort-ki/geschaeft.webp",
"bilder/thema/stadt.jpg",
"bilder/wort-ki/paket.webp"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich bin der Meinung,",
"pron"
],
[
"dass",
"pron"
],
[
"online einkaufen",
"nomen"
],
[
"praktischer",
""
],
[
"ist.",
"verb"
]
],
"regel": "dass → das Verb geht ans Ende."
},
{
"satz": [
[
"Außerdem",
"pron"
],
[
"kann",
"verb"
],
[
"man",
"nomen"
],
[
"Preise",
""
],
[
"vergleichen.",
"verb"
]
],
"regel": "Außerdem + Verb sofort danach (Platz 2)."
}
],
"saetze": [
{
"teile": [
[
"Ich bin davon überzeugt,",
"pron"
],
[
"dass",
"pron"
],
[
"Geschäfte",
"nomen"
],
[
"wichtig",
""
],
[
"sind.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Das stimmt zwar,",
"pron"
],
[
"aber",
"pron"
],
[
"die Pakete",
"nomen"
],
[
"belasten",
"verb"
],
[
"die Umwelt.",
""
]
],
"hilfe": "aber: Verb auf Platz 2"
},
{
"teile": [
[
"Natürlich ist es bequem,",
"pron"
],
[
"trotzdem",
"pron"
],
[
"kaufe",
"verb"
],
[
"ich",
"nomen"
],
[
"lieber",
""
],
[
"im Laden.",
""
]
],
"hilfe": "trotzdem + Verb sofort"
},
{
"teile": [
[
"Ein wichtiger Grund ist,",
"pron"
],
[
"dass",
"pron"
],
[
"man",
"nomen"
],
[
"Zeit",
""
],
[
"spart.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Zwei Kolleginnen in der Mittagspause.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich bin der Meinung, dass</m> Online-Shopping einfach praktischer ist. <m>Ein wichtiger Grund ist, dass</m> ich keine Zeit habe."
},
{
"wer": "B",
"t": "<m>Das stimmt zwar, aber</m> dann sterben die Geschäfte in der Innenstadt."
},
{
"wer": "A",
"t": "<m>Natürlich</m> ist das schade, <m>trotzdem</m> kann ich nicht jeden Samstag in die Stadt fahren."
},
{
"wer": "B",
"t": "<m>Habe ich dich richtig verstanden, dass</m> du nie im Laden kaufst?"
},
{
"wer": "A",
"t": "Doch – Lebensmittel und Bücher. Da will ich etwas anfassen."
},
{
"wer": "B",
"t": "Siehst du! <m>Außerdem</m> bekommt man im Laden Beratung. <m>Das überzeugt mich</m> einfach mehr."
}
]
},
"wassagen": [
{
"situation": "Welche Antwort entkräftet „Online ist billiger“ am besten?",
"o": [
"„Nein.“",
"„Das stimmt zwar, aber mit Versand und Rücksendung ist es oft gar nicht billiger.“",
"„Geschäfte sind schön.“"
],
"r": 1,
"warum": "Erst zugeben, dann ein Gegenargument: So entkräftet man."
},
{
"situation": "Du willst sicher sein, dass du richtig verstanden hast.",
"o": [
"„Habe ich dich richtig verstanden, dass du nie im Laden kaufst?“",
"„Was?“",
"„Du verstehst das nicht.“"
],
"r": 0,
"warum": "Nachfragen zeigt: Du hörst zu."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Außerdem man spart Zeit.“",
"„Außerdem spart man Zeit.“",
"„Außerdem, man Zeit spart.“"
],
"r": 1,
"warum": "Nach „außerdem“ kommt sofort das Verb: spart man."
},
{
"situation": "Typischer Fehler: Was sagt man richtig?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich stimme dir zu.“",
"„Ich bin mit dir Meinung.“"
],
"r": 1,
"warum": "Ich stimme dir zu / Ich bin deiner Meinung. „Einverstanden“ benutzt man für Vorschläge: „Einverstanden, so machen wir das.“"
}
],
"puzzle": [
[
"Ich bin der Meinung, dass",
"Geschäfte wichtig für die Stadt sind."
],
[
"Das stimmt zwar,",
"aber online spart man viel Zeit."
],
[
"Natürlich ist es bequem,",
"trotzdem kaufe ich lieber im Laden."
],
[
"Außerdem kann man",
"online Preise vergleichen."
]
],
"rollen": [
{
"titel": "Der kleine Buchladen",
"bild": "bilder/wort-ki/geschaeft.webp",
"a": "Dir gehört ein kleiner Buchladen. Du erklärst, warum Kunden zu dir kommen sollen.",
"b": "Du kaufst Bücher nur online. Du bist skeptisch.",
"ziel": "Die Buchhändlerin nennt 3 Gründe. Überzeugt sie den Kunden?",
"hilfe": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …",
"Außerdem …",
"Das überzeugt mich (nicht), weil …"
]
},
{
"titel": "Die WG und die Pakete",
"bild": "bilder/wort-ki/paket.webp",
"a": "Deine Mitbewohnerin bestellt jeden Tag Pakete. Dich nervt das.",
"b": "Du bestellst viel online. Für dich ist das normal.",
"ziel": "Findet zusammen eine Regel für die WG.",
"hilfe": [
"Darf ich kurz unterbrechen?",
"Habe ich dich richtig verstanden, dass …?",
"Natürlich …, trotzdem …",
"Wie wäre es, wenn …?"
]
}
],
"fragen": [
{
"q": "Welche Geschäfte gibt es in deiner Stadt – und welche fehlen dir?",
"folge": [
"Hat in letzter Zeit ein Laden geschlossen?",
"Was kaufst du nie online?"
],
"antw": [
"Ich bin der Meinung, dass …",
"Ein wichtiger Grund ist, dass …"
]
},
{
"q": "Liest du Bewertungen, bevor du etwas kaufst?",
"folge": [
"Glaubst du den Bewertungen?",
"Hast du selbst schon eine geschrieben?"
],
"antw": [
"Das stimmt zwar, aber …",
"Für mich steht fest: …"
]
}
],
"debatte": {
"these": "Wir sollten öfter im Geschäft kaufen statt online.",
"bildPro": "bilder/thema/stadt.jpg",
"bildContra": "bilder/wort-ki/paket.webp",
"pro": [
"Die Innenstädte bleiben lebendig.",
"Persönliche Beratung statt Bewertungen.",
"Weniger Verpackung und Rücksendungen.",
"Man hat die Sachen sofort."
],
"contra": [
"Online spart man Zeit und Wege.",
"Preise vergleichen ist ganz einfach.",
"Für Menschen auf dem Land oder ohne Auto ist es leichter.",
"Die Auswahl ist viel größer."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"1 Minute vorbereiten: 2 Argumente und 1 mögliches Gegenargument notieren.",
"Eröffnung: jede Seite 1 Minute.",
"Freie Runde 3 Minuten: Gegenargumente entkräften, nachfragen.",
"Moderation fasst zusammen. Dann Rollen tauschen."
]
},
"challenge": [
{
"frage": "Du bist Anwalt der Innenstadt: Verteidige die Geschäfte 90 Sekunden.",
"hilfe": [
"Ein wichtiger Grund ist …",
"Außerdem …",
"Natürlich …, trotzdem …"
]
},
{
"frage": "Fasse die Debatte in 90 Sekunden fair zusammen.",
"hilfe": [
"Die eine Seite meint …",
"Die andere Seite sagt …",
"Am stärksten fand ich …"
]
}
],
"quiz": [
{
"q": "Wo ist der Online-Anteil besonders hoch?",
"o": [
"Elektronik und Mode",
"Brot und Brötchen",
"Frisches Obst"
],
"r": 0,
"anschluss": "Was kaufst du online?"
},
{
"q": "Was bekommt man im Geschäft, aber nicht online?",
"o": [
"persönliche Beratung",
"Bewertungen",
"Lieferung nach Hause"
],
"r": 0,
"anschluss": "Wann brauchst du Beratung?"
},
{
"q": "Wie entkräftet man ein Gegenargument?",
"o": [
"Das stimmt zwar, aber …",
"Das ist dumm.",
"Egal."
],
"r": 0,
"anschluss": "Entkräfte ein Argument der anderen Seite!"
},
{
"q": "Was kommt nach „außerdem“?",
"o": [
"sofort das Verb",
"das Verb am Ende",
"kein Verb"
],
"r": 0,
"anschluss": "Sag einen Satz mit „außerdem“."
}
]
},
"bc": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Differenziert argumentieren, abwägen, moderieren und zusammenfassen",
"redemittel": [
{
"funktion": "Differenziert Stellung nehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich vertrete die Ansicht, dass</m> …",
"erkl": "Formell und klar.",
"bsp": "Ich vertrete die Ansicht, dass Freiheit hier wichtiger ist."
},
{
"s": "<m>Es kommt darauf an, ob</m> …",
"erkl": "Zeigt: Die Antwort hat Bedingungen. Verb am Ende.",
"bsp": "Es kommt darauf an, ob man es langfristig betrachtet."
},
{
"s": "<m>Grundsätzlich</m> …, <m>allerdings</m> …",
"erkl": "Erst die Regel, dann die Einschränkung.",
"bsp": "Grundsätzlich bin ich dafür, allerdings nicht ohne Ausnahmen."
}
]
},
{
"funktion": "Abwägen und gewichten",
"farbe": "gold",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits</m> …",
"erkl": "Beide Seiten zeigen. Nach beiden Wörtern: Verb auf Platz 2.",
"bsp": "Einerseits spart man Zeit, andererseits verliert man Kontakt."
},
{
"s": "<m>Entscheidend ist meiner Ansicht nach</m> …",
"erkl": "Das wichtigste Argument hervorheben.",
"bsp": "Entscheidend ist meiner Ansicht nach die Wirkung auf die Umwelt."
},
{
"s": "<m>Dieses Argument greift zu kurz, weil</m> …",
"erkl": "Ein Argument als unvollständig zeigen.",
"bsp": "Dieses Argument greift zu kurz, weil es die Kosten ignoriert."
}
]
},
{
"funktion": "Einwände entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Dem kann man entgegenhalten, dass</m> …",
"erkl": "Elegant widersprechen.",
"bsp": "Dem kann man entgegenhalten, dass die Zahlen etwas anderes zeigen."
},
{
"s": "<m>Das mag sein, ändert aber nichts daran, dass</m> …",
"erkl": "Zugeben – und trotzdem beim Punkt bleiben.",
"bsp": "Das mag sein, ändert aber nichts daran, dass es unfair ist."
},
{
"s": "<m>Da muss ich widersprechen:</m> …",
"erkl": "Direkt, aber sachlich.",
"bsp": "Da muss ich widersprechen: Das stimmt so nicht."
}
]
},
{
"funktion": "Moderieren und zusammenfassen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Halten wir fest:</m> …",
"erkl": "Zwischenstand zusammenfassen.",
"bsp": "Halten wir fest: Beide Seiten wollen eine faire Lösung."
},
{
"s": "<m>Lass uns beim Thema bleiben.</m>",
"erkl": "Die Debatte zurückholen.",
"bsp": "Lass uns beim Thema bleiben – wir waren bei den Kosten."
},
{
"s": "<m>Möchtest du direkt darauf antworten?</m>",
"erkl": "Das Wort weitergeben.",
"bsp": "Maria, möchtest du direkt darauf antworten?"
}
]
}
],
"merk": "Gut debattieren heißt abwägen: Einerseits … andererseits … – Bedingungen nennen (Es kommt darauf an, ob …) und Einwände sachlich entkräften.",
"tipp": "Benutze Fakten mit Quelle („Laut Statistischem Bundesamt …“). Das macht dein Argument viel stärker als „Ich habe gehört …“.",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person moderiert, zwei diskutieren 2 Minuten. Die moderierende Person muss 2 Sätze von der Folie benutzen."
],
"dialog": [
"Spielt die Debatte weiter – mit einer Publikumsfrage am Schluss."
]
},
"titel": "Online bestellen oder im Geschäft kaufen?",
"emoji": "📦",
"intro": "Erst eure Meinung, dann lernt ihr, wie man gut argumentiert – und am Ende debattiert ihr fair.",
"titelBild": "bilder/thema/einkaufen.jpg",
"titelZuruf": "Klick oder Laden?",
"einstieg": {
"bild": "bilder/thema/einkaufen.jpg",
"frage": "Blitzumfrage: Wo kauft ihr Kleidung und Elektronik meistens?",
"o": [
"Online",
"Im Geschäft",
"Mal so, mal so"
],
"aufloesung": "Es gibt kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Wo kauft ihr in Zukunft lieber ein?",
"glossar": {
"stationärer Handel": {
"e": "🏬",
"t": "Geschäfte mit festem Ort – also Läden, in die man hineingeht."
},
"Retoure": {
"e": "↩️",
"t": "Fachwort für eine Rücksendung an den Onlineshop."
},
"Marktplatz": {
"e": "🌐",
"t": "Hier: eine Plattform, auf der viele Händler ihre Waren online verkaufen."
}
},
"dach": [
"Laut HDE wurden 2025 online gut 92 Milliarden Euro mit Neuware umgesetzt – der Onlinehandel wächst wieder stärker als der Handel in den Läden (<g>stationärer Handel</g>).",
"Große Online-<g>Marktplatz</g>-Plattformen machen inzwischen mehr als die Hälfte des Onlinehandels aus.",
"Ausländische Plattformen wie Temu und Shein kommen auf etwa ein Zehntel des Onlinevolumens.",
"Jede <g>Retoure</g> verursacht Transport, Verpackung und Personalkosten – ein Teil der Ware wird gar nicht weiterverkauft.",
"Kommunen versuchen, Innenstädte mit Kultur, Gastronomie und Erlebnis-Angeboten zu beleben."
],
"dreiB": {
"beispiel": [
"Der Onlinehandel sollte die Kosten für <b>Retouren</b> stärker selbst tragen.",
"<b>Kostenlose Rücksendungen</b> verleiten zu Bestellungen „auf Probe“.",
"Wer drei Größen bestellt und zwei zurückschickt, verursacht <b>doppelte Transportwege</b>."
],
"themen": [
"Gebühren für Retouren",
"Plattformen aus dem Ausland",
"Sterben der Innenstädte",
"Arbeitsbedingungen in der Logistik"
],
"bilder": [
"bilder/wort-ki/paket.webp",
"bilder/beruf/homeoffice.jpg",
"bilder/thema/stadt.jpg"
]
},
"satzbau": {
"titel": "Abwägen und Bedingungen nennen",
"bauplan": [
{
"satz": [
[
"Einerseits",
"pron"
],
[
"spart",
"verb"
],
[
"man",
"nomen"
],
[
"Zeit,",
""
],
[
"andererseits",
"pron"
],
[
"leidet",
"verb"
],
[
"die Innenstadt.",
"nomen"
]
],
"regel": "einerseits / andererseits + Verb sofort danach."
},
{
"satz": [
[
"Es kommt darauf an,",
"pron"
],
[
"ob",
"pron"
],
[
"man",
"nomen"
],
[
"regional",
""
],
[
"bestellt.",
"verb"
]
],
"regel": "ob → das Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Dem kann man entgegenhalten,",
"pron"
],
[
"dass",
"pron"
],
[
"Retouren",
"nomen"
],
[
"die Umwelt",
""
],
[
"belasten.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Grundsätzlich bin ich dafür,",
"pron"
],
[
"allerdings",
"pron"
],
[
"sollten",
"verb"
],
[
"Retouren",
"nomen"
],
[
"etwas kosten.",
"verb"
]
],
"hilfe": "allerdings + Verb sofort"
},
{
"teile": [
[
"Entscheidend ist meiner Ansicht nach,",
"pron"
],
[
"wie",
"pron"
],
[
"die Ware",
"nomen"
],
[
"geliefert",
""
],
[
"wird.",
"verb"
]
],
"hilfe": "Passiv im Nebensatz: wird am Ende"
},
{
"teile": [
[
"Das mag sein,",
"pron"
],
[
"ändert aber nichts daran,",
"pron"
],
[
"dass",
"pron"
],
[
"Läden",
"nomen"
],
[
"schließen.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Eine kleine Podiumsdiskussion zur Zukunft der Innenstadt.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich vertrete die Ansicht, dass</m> der Onlinehandel die Innenstädte zerstört."
},
{
"wer": "B",
"t": "<m>Dem kann man entgegenhalten, dass</m> viele Läden selbst online verkaufen und so überleben."
},
{
"wer": "A",
"t": "<m>Das mag sein, ändert aber nichts daran, dass</m> die Kundschaft in der Fußgängerzone fehlt."
},
{
"wer": "B",
"t": "<m>Es kommt darauf an, ob</m> Städte mehr bieten als nur Geschäfte. <m>Entscheidend ist meiner Ansicht nach</m> das Erlebnis."
},
{
"wer": "A",
"t": "<m>Halten wir fest:</m> Beide wollen lebendige Innenstädte – nur der Weg ist umstritten."
}
]
},
"wassagen": [
{
"situation": "Welcher Satz wägt ab?",
"o": [
"„Online ist schlecht.“",
"„Einerseits spart man Zeit, andererseits verlieren Innenstädte Kundschaft.“",
"„Ich bestelle nie.“"
],
"r": 1,
"warum": "Einerseits … andererseits zeigt beide Seiten."
},
{
"situation": "Als Moderatorin: Die Debatte geht plötzlich um Fußball. Was sagst du?",
"o": [
"„Lass uns beim Thema bleiben.“",
"„Super, reden wir über Fußball.“",
"„Ruhe!“"
],
"r": 0,
"warum": "Freundlich zurück zum Thema."
},
{
"situation": "Jemand sagt: „Das war schon immer so.“ Wie reagierst du am besten?",
"o": [
"„Stimmt, dann ist es entschieden.“",
"„Das ist ein Totschlagargument. Was spricht inhaltlich dafür?“",
"„So ein Unsinn.“"
],
"r": 1,
"warum": "Benenne das Totschlagargument und frag nach Inhalten – sachlich, ohne anzugreifen."
},
{
"situation": "Was ist korrekt?",
"o": [
"„Dem kann man entgegenhalten, dass die Kosten steigen.“",
"„Dem kann man entgegenhalten, dass steigen die Kosten.“",
"„Dagegen kann man halten, die Kosten steigen.“"
],
"r": 0,
"warum": "Nebensatz mit „dass“: Das Verb steht am Ende."
}
],
"puzzle": [
[
"Es kommt darauf an,",
"ob man regional bestellt."
],
[
"Einerseits spart man Zeit,",
"andererseits leidet die Innenstadt."
],
[
"Dieses Argument greift zu kurz,",
"weil es die Retouren ignoriert."
],
[
"Grundsätzlich bin ich dafür,",
"allerdings sollten Retouren etwas kosten."
]
],
"rollen": [
{
"titel": "Stadtrat: Neue Ideen für die Fußgängerzone",
"bild": "bilder/thema/stadt.jpg",
"a": "Du willst Geld für Kultur, Märkte und Cafés in der Innenstadt.",
"b": "Du findest: Die Stadt soll lieber in Digitalisierung investieren.",
"ziel": "Eine dritte Person moderiert. Am Ende stimmt die Gruppe ab.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Dem kann man entgegenhalten, dass …",
"Halten wir fest: …",
"Möchtest du direkt darauf antworten?"
]
},
{
"titel": "Interview mit einer Paketzustellerin",
"bild": "bilder/wort-ki/paket.webp",
"a": "Du bist Journalist und fragst kritisch nach Arbeitsbedingungen und Retouren.",
"b": "Du arbeitest als Zustellerin und erzählst ehrlich von deinem Alltag.",
"ziel": "Mindestens 4 Fragen und Antworten. Was müsste sich ändern?",
"hilfe": [
"Wie reagieren Sie auf den Vorwurf, dass …?",
"Das mag sein, allerdings …",
"Entscheidend ist meiner Ansicht nach …"
]
}
],
"fragen": [
{
"q": "Sollte der Staat kleine Läden schützen – oder entscheidet der Markt?",
"folge": [
"Wo endet Freiheit, wo beginnt Verantwortung?",
"Wie ist das in deinem Herkunftsland?"
],
"antw": [
"Einerseits …, andererseits …",
"Entscheidend ist meiner Ansicht nach …"
]
},
{
"q": "Sollten Rücksendungen grundsätzlich etwas kosten?",
"folge": [
"Wer würde darunter leiden?",
"Was würde sich am Kaufverhalten ändern?"
],
"antw": [
"Grundsätzlich …, allerdings …",
"Es kommt darauf an, ob …"
]
}
],
"debatte": {
"these": "Rücksendungen im Onlinehandel sollten grundsätzlich kostenpflichtig sein.",
"bildPro": "bilder/wort-ki/paket.webp",
"bildContra": "bilder/wort-ki/geschaeft.webp",
"pro": [
"Weniger Bestellungen „auf Probe“, weniger Transport.",
"Fairer für den Laden um die Ecke.",
"Die echten Kosten werden sichtbar."
],
"contra": [
"Man kann Ware online nicht anprobieren – das Risiko trägt sonst der Kunde.",
"Menschen mit wenig Geld würden benachteiligt.",
"Händler können selbst entscheiden – Kundenservice ist ein Wettbewerbsvorteil."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"Eröffnungsplädoyer: jede Seite 90 Sekunden.",
"Kreuzverhör: Jede Seite stellt der anderen 2 kritische Fragen.",
"Freie Runde 3 Minuten – die Moderation achtet auf Zeit und Thema.",
"Schlussplädoyer: je 30 Sekunden. Moderation fasst zusammen: „Halten wir fest …“"
]
},
"challenge": [
{
"frage": "Moderiere 90 Sekunden: Fasse beide Seiten fair zusammen und stell eine Schlussfrage.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Die entscheidende Frage ist …"
]
},
{
"frage": "Wechsel die Seite: Vertritt 90 Sekunden die Position, die du nicht teilst.",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"quiz": [
{
"q": "Wie heißt das Fachwort für eine Rücksendung?",
"o": [
"Retoure",
"Rechnung",
"Rabatt"
],
"r": 0,
"anschluss": "Wie oft schickst du etwas zurück?"
},
{
"q": "Was bedeutet „stationärer Handel“?",
"o": [
"Geschäfte mit festem Ort",
"Handel am Bahnhof",
"Handel nur im Internet"
],
"r": 0,
"anschluss": "Welcher Laden ist dein Lieblingsladen?"
},
{
"q": "Was ist ein Totschlagargument?",
"o": [
"Ein Satz, der die Diskussion beendet, ohne etwas zu beweisen",
"Ein sehr gutes Argument",
"Ein Argument mit Zahlen"
],
"r": 0,
"anschluss": "Kennst du ein typisches Totschlagargument?"
},
{
"q": "Womit fasst man als Moderator zusammen?",
"o": [
"Halten wir fest: …",
"Ruhe bitte!",
"Ich habe gewonnen."
],
"r": 0,
"anschluss": "Fasse die Debatte in einem Satz zusammen."
}
]
}
},
"debatte-weihnachtsbaum": {
"ab": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Meinung sagen, mit „weil“ begründen, zustimmen und widersprechen",
"merk": "Ein gutes Argument = Behauptung + Begründung (weil …) + Beispiel. Widersprich immer freundlich: „Das sehe ich anders, weil …“",
"tipp": "Hör gut zu, bevor du antwortest. Wiederhole kurz, was die andere Person gesagt hat: „Du meinst also, …“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person sagt eine Meinung. Die nächste stimmt zu ODER widerspricht – mit einem Satz von der Folie."
],
"dialog": [
"Lest den Dialog noch einmal – aber die andere Person gewinnt am Ende! Ändert die letzte Zeile."
]
},
"titel": "Echter oder künstlicher Weihnachtsbaum?",
"emoji": "🎄",
"intro": "Erst eure Meinung, dann lernt ihr, wie man richtig debattiert – und am Ende streitet ihr fair.",
"titelBild": "bilder/wimmel/weihnachtsmarkt/weihnachtsbaum.jpg",
"titelZuruf": "Echt oder Plastik?",
"einstieg": {
"bild": "bilder/wimmel/weihnachtsmarkt/weihnachtsbaum.jpg",
"frage": "Blitzumfrage: Welcher Baum steht bei euch – oder würde bei euch stehen?",
"o": [
"Ein echter Baum",
"Ein künstlicher Baum",
"Gar kein Baum"
],
"aufloesung": "Es gibt hier kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende der Stunde stimmt ihr noch einmal ab. Hat dann jemand seine Meinung geändert?"
},
"abstimmung": "Schlussabstimmung: Welcher Baum soll es sein?",
"dreiB": {
"beispiel": [
"Ein echter Baum ist schöner.",
"Er riecht nach Wald.",
"Bei meiner Oma riecht das ganze Haus nach Tanne."
],
"themen": [
"Plastikbaum: praktisch?",
"Kein Baum: langweilig?",
"Echter Baum: zu teuer?",
"Baum im Topf: gute Idee?"
]
},
"glossar": {
"Behauptung": {
"e": "1",
"t": "Das ist deine Meinung in einem Satz: „Ein echter Baum ist schöner.“"
},
"Begründung": {
"e": "2",
"t": "Warum denkst du das? Meistens mit „weil“ oder „denn“."
},
"Beispiel": {
"e": "3",
"t": "Etwas aus deinem Leben, das zeigt: Du hast recht."
}
},
"dach": [
"Ein gutes Argument hat 3 Teile: <g>Behauptung</g>, <g>Begründung</g>, <g>Beispiel</g>. Das ist die 3-B-Regel.",
"Behauptung: „Ein echter Baum ist schöner.“ – Begründung: „… weil er so gut riecht.“ – Beispiel: „Bei meiner Oma riecht das ganze Haus nach Wald.“",
"In einer Debatte sprecht ihr nacheinander. Ihr hört zu und lasst die andere Person ausreden.",
"Ihr dürft anderer Meinung sein – aber immer freundlich: „Das sehe ich anders, weil …“",
"Fakt: In Deutschland kaufen die Menschen jedes Jahr über 20 Millionen echte Weihnachtsbäume. Die meisten kommen aus Deutschland."
],
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich finde</m>, ein echter Baum ist schöner.",
"erkl": "Der einfachste Start: Ich finde + deine Meinung.",
"bsp": "Ich finde, ein künstlicher Baum ist praktisch.",
"var": [
"Ich denke, …",
"Ich glaube, …"
]
},
{
"s": "<m>Meiner Meinung nach</m> ist Plastik schlecht.",
"erkl": "Achtung: Danach kommt sofort das Verb!",
"bsp": "Meiner Meinung nach ist ein echter Baum besser.",
"merk": "Meiner Meinung nach IST … – nicht: Meiner Meinung nach ich denke …"
},
{
"s": "<m>Für mich ist</m> der Geruch wichtig.",
"erkl": "Sag, was dir persönlich wichtig ist.",
"bsp": "Für mich ist der Preis wichtig."
}
]
},
{
"funktion": "Begründen und Beispiel geben",
"farbe": "gold",
"items": [
{
"s": "…, <m>weil</m> er so gut riecht.",
"erkl": "Nach „weil“ steht das Verb am Ende.",
"bsp": "Ich mag echte Bäume, weil sie gut riechen."
},
{
"s": "…, <m>denn</m> er ist billiger.",
"erkl": "Nach „denn“ bleibt die normale Wortstellung.",
"bsp": "Ich kaufe einen Plastikbaum, denn er ist billiger."
},
{
"s": "<m>Zum Beispiel</m> …",
"erkl": "Jetzt kommt dein Beispiel aus dem Leben.",
"bsp": "Zum Beispiel hatten wir letztes Jahr einen Baum aus dem Wald."
}
]
},
{
"funktion": "Zustimmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das stimmt.</m>",
"erkl": "Kurz und klar.",
"bsp": "Das stimmt, ein echter Baum ist schön."
},
{
"s": "<m>Ich bin deiner Meinung.</m>",
"erkl": "Du denkst das Gleiche.",
"bsp": "Ich bin deiner Meinung. Plastik ist nicht gut.",
"merk": "NICHT: Ich bin einverstanden mit dir."
},
{
"s": "<m>Genau!</m>",
"erkl": "Locker und freundlich.",
"bsp": "Genau! Das finde ich auch."
}
]
},
{
"funktion": "Widersprechen – freundlich",
"farbe": "rot",
"items": [
{
"s": "<m>Das sehe ich anders.</m>",
"erkl": "Höflich nein sagen.",
"bsp": "Das sehe ich anders. Ein künstlicher Baum ist sauberer."
},
{
"s": "<m>Ja, aber</m> …",
"erkl": "Erst zustimmen, dann dein Argument.",
"bsp": "Ja, aber ein echter Baum kostet jedes Jahr Geld."
},
{
"s": "<m>Ich bin nicht deiner Meinung.</m>",
"erkl": "Klar, aber nicht unhöflich.",
"bsp": "Ich bin nicht deiner Meinung, weil Plastik nicht schön ist."
}
]
}
],
"dialog": {
"situation": "Lena und Tom diskutieren: Was für ein Baum soll dieses Jahr ins Wohnzimmer?",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich finde</m>, wir brauchen einen echten Baum."
},
{
"wer": "B",
"t": "Warum?"
},
{
"wer": "A",
"t": "<m>Weil</m> er so gut riecht. <m>Zum Beispiel</m> riecht bei meiner Oma das ganze Haus nach Wald."
},
{
"wer": "B",
"t": "<m>Das stimmt.</m> <m>Aber</m> ein echter Baum kostet jedes Jahr 40 Euro."
},
{
"wer": "A",
"t": "Ein künstlicher Baum kostet auch viel Geld."
},
{
"wer": "B",
"t": "<m>Ja, aber</m> nur einmal. Wir können ihn zehn Jahre benutzen."
},
{
"wer": "A",
"t": "Hm, <m>das sehe ich anders.</m> Weihnachten ohne Tannenduft? Nein!"
}
]
},
"wassagen": [
{
"situation": "Welches Argument ist am stärksten?",
"o": [
"„Echte Bäume sind besser.“",
"„Echte Bäume sind besser, weil sie gut riechen. Zum Beispiel riecht bei uns das ganze Wohnzimmer nach Wald.“",
"„Echte Bäume, ja!“"
],
"r": 1,
"warum": "Behauptung + Begründung + Beispiel: Das ist die 3-B-Regel."
},
{
"situation": "Du denkst das Gleiche wie deine Freundin. Was sagst du?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich bin deiner Meinung.“",
"„Ich habe Meinung.“"
],
"r": 1,
"warum": "Richtig ist: Ich bin deiner Meinung / Ich stimme dir zu. „Einverstanden mit dir“ sagt man nicht."
},
{
"situation": "Du bist anderer Meinung. Was ist höflich?",
"o": [
"„Das ist falsch!“",
"„Das sehe ich anders, weil …“",
"„Nein. Fertig.“"
],
"r": 1,
"warum": "„Das sehe ich anders“ ist klar und trotzdem freundlich."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Meiner Meinung nach ich finde echte Bäume schön.“",
"„Meiner Meinung nach sind echte Bäume schön.“",
"„Meiner Meinung nach echte Bäume sind schön.“"
],
"r": 1,
"warum": "Nach „Meiner Meinung nach“ kommt sofort das Verb: sind."
}
],
"puzzle": [
[
"Ich finde, ein echter Baum",
"riecht viel besser."
],
[
"Ich kaufe einen Plastikbaum,",
"weil er billiger ist."
],
[
"Das sehe ich anders,",
"denn Plastik ist schlecht für die Umwelt."
],
[
"Ja, aber ein echter Baum",
"kostet jedes Jahr Geld."
],
[
"Zum Beispiel hatten wir",
"letztes Jahr einen Baum aus dem Wald."
]
],
"rollen": [
{
"titel": "Familienrat im Wohnzimmer",
"bild": "bilder/dialog/b2-weihnachten-aufteilen.jpg",
"a": "Du willst unbedingt einen echten Baum. Du liebst den Geruch.",
"b": "Du willst einen künstlichen Baum. Du hast keine Lust auf Nadeln auf dem Boden.",
"ziel": "Jeder sagt 2 Argumente mit „weil“. Findet ihr eine Lösung?",
"hilfe": [
"Ich finde, …, weil …",
"Das sehe ich anders.",
"Ja, aber …",
"Okay, wie wäre es, wenn …?"
],
"beispiel": [
{
"wer": "A",
"t": "Ich finde, wir brauchen einen echten Baum, weil er so gut riecht."
},
{
"wer": "B",
"t": "Ja, aber dann liegen überall Nadeln."
},
{
"wer": "A",
"t": "Das stimmt. Ich sauge dann jeden Tag!"
}
]
},
{
"titel": "Am Weihnachtsbaumstand",
"bild": "bilder/wimmel/weihnachtsmarkt/tannenzapfen.jpg",
"a": "Du verkaufst echte Bäume. Überzeuge den Kunden.",
"b": "Du willst eigentlich einen Plastikbaum kaufen. Du bist nicht sicher.",
"ziel": "Der Verkäufer nennt 3 Gründe. Kauft der Kunde einen echten Baum?",
"hilfe": [
"Dieser Baum ist frisch aus der Region.",
"Er riecht wunderbar.",
"Aber er ist teuer.",
"Ich überlege noch."
]
}
],
"fragen": [
{
"q": "Was ist dir an Weihnachten wichtiger: Tradition oder praktisch?",
"folge": [
"Was ist für dich typisch Weihnachten?",
"Was machst du jedes Jahr gleich?"
],
"antw": [
"Für mich ist Tradition wichtig, weil …",
"Ich finde praktisch besser, denn …"
]
},
{
"q": "Gibt es in deinem Land auch Weihnachtsbäume?",
"folge": [
"Echte oder künstliche?",
"Wie schmückt man sie?"
],
"antw": [
"Bei uns gibt es meistens …",
"In meinem Land feiert man …"
]
}
],
"debatte": {
"these": "Zu Weihnachten gehört ein echter Baum.",
"ablauf": [
"Rollen verteilen: eine Person dafür, eine dagegen, eine moderiert.",
"1 Minute vorbereiten: Jede Seite wählt 2 Argumente von ihrer Karte.",
"Jede Seite spricht 1 Minute (3-B-Regel!).",
"Die Moderation fragt: „Was sagst du dazu?“ – jede Seite antwortet einmal.",
"Rollen tauschen und noch einmal."
],
"pro": [
"Er riecht gut und ist natürlich.",
"Die Bäume wachsen meistens in Deutschland – kurze Wege.",
"Das ist Tradition.",
"Nach Weihnachten kann man ihn kompostieren."
],
"contra": [
"Ein künstlicher Baum hält viele Jahre.",
"Keine Nadeln auf dem Boden.",
"Man muss nicht jedes Jahr Geld ausgeben.",
"Man muss keinen Baum nach Hause tragen."
]
},
"challenge": [
{
"frage": "Überzeuge uns in 90 Sekunden: echter oder künstlicher Baum?",
"hilfe": [
"Ich finde …",
"weil …",
"zum Beispiel …",
"Deshalb …"
]
},
{
"frage": "Erzähl von deinem schönsten (oder schlimmsten) Weihnachtsbaum.",
"hilfe": [
"damals",
"riesig",
"umgefallen",
"geschmückt"
]
}
],
"quiz": [
{
"q": "Was sind die 3 B?",
"o": [
"Behauptung, Begründung, Beispiel",
"Baum, Brot, Bier",
"bitte, bitte, bitte"
],
"r": 0,
"anschluss": "Sag ein Argument mit allen 3 B!"
},
{
"q": "Was sagt man, wenn man der gleichen Meinung ist?",
"o": [
"Ich bin deiner Meinung.",
"Ich bin einverstanden mit dir.",
"Ich habe recht."
],
"r": 0,
"anschluss": "Wem stimmst du heute zu?"
},
{
"q": "Was ist ein höflicher Widerspruch?",
"o": [
"Das sehe ich anders.",
"Quatsch!",
"Du bist falsch."
],
"r": 0,
"anschluss": "Widersprich jetzt jemandem höflich!"
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich finde,",
"pron"
],
[
"ein echter Baum",
"nomen"
],
[
"ist",
"verb"
],
[
"schöner.",
""
]
],
"regel": "Ich finde, + normaler Satz: das Verb steht auf Platz 2."
},
{
"satz": [
[
"…,",
""
],
[
"weil",
"pron"
],
[
"er",
"nomen"
],
[
"gut",
""
],
[
"riecht.",
"verb"
]
],
"regel": "weil → das Verb geht ans Ende!"
}
],
"saetze": [
{
"teile": [
[
"Ich kaufe einen Plastikbaum,",
"pron"
],
[
"weil",
"pron"
],
[
"er",
"nomen"
],
[
"billiger",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "Verb ans Ende!"
},
{
"teile": [
[
"Ich finde,",
"pron"
],
[
"ein echter Baum",
"nomen"
],
[
"riecht",
"verb"
],
[
"besser.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Das sehe ich anders,",
"pron"
],
[
"denn",
"pron"
],
[
"Plastik",
"nomen"
],
[
"ist",
"verb"
],
[
"schlecht für die Umwelt.",
""
]
],
"hilfe": "denn: Verb auf Platz 2"
},
{
"teile": [
[
"Meiner Meinung nach",
"pron"
],
[
"ist",
"verb"
],
[
"ein echter Baum",
"nomen"
],
[
"schöner.",
""
]
],
"hilfe": "Verb sofort nach „Meiner Meinung nach“"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
}
},
"bb": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Argumente aufbauen, Gegenargumente entkräften, nachfragen",
"merk": "Behauptung – Begründung – Beispiel. Und dann: Gegenargument nennen und entkräften („Das stimmt zwar, aber …“).",
"tipp": "Wer nachfragt, gewinnt Zeit und zeigt, dass er zuhört: „Habe ich dich richtig verstanden, dass …?“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Kettenspiel: Jede Person nimmt einen anderen Satz von der Folie und antwortet auf die Person davor."
],
"dialog": [
"Spielt den Dialog weiter: Wer findet das stärkste letzte Argument?"
]
},
"titel": "Echter oder künstlicher Weihnachtsbaum?",
"emoji": "🎄",
"intro": "Erst eure Meinung, dann lernt ihr, wie man richtig debattiert – und am Ende streitet ihr fair.",
"titelBild": "bilder/wimmel/weihnachtsmarkt/weihnachtsbaum.jpg",
"titelZuruf": "Echt oder Plastik?",
"einstieg": {
"bild": "bilder/wimmel/weihnachtsmarkt/weihnachtsbaum.jpg",
"frage": "Blitzumfrage: Welcher Baum steht bei euch – oder würde bei euch stehen?",
"o": [
"Ein echter Baum",
"Ein künstlicher Baum",
"Gar kein Baum"
],
"aufloesung": "Es gibt hier kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende der Stunde stimmt ihr noch einmal ab. Hat dann jemand seine Meinung geändert?"
},
"abstimmung": "Schlussabstimmung: Welcher Baum soll es sein?",
"dreiB": {
"beispiel": [
"Ein künstlicher Baum ist die bessere Wahl.",
"Man kann ihn viele Jahre benutzen und spart Geld.",
"Meine Eltern haben ihren seit zwölf Jahren – er sieht immer noch gut aus."
],
"themen": [
"Echte Bäume aus der Region",
"Nadeln und Pflege",
"Tradition",
"Kosten über zehn Jahre"
]
},
"glossar": {
"Gegenargument": {
"e": "↔",
"t": "Ein Argument der anderen Seite."
},
"entkräften": {
"e": "✋",
"t": "Zeigen, dass ein Argument schwächer ist, als es klingt."
},
"Ökobilanz": {
"e": "🌍",
"t": "Wie gut oder schlecht etwas insgesamt für die Umwelt ist."
}
},
"dach": [
"Starke Argumente folgen der 3-B-Regel: Behauptung, Begründung, Beispiel.",
"Noch stärker wird es, wenn du ein <g>Gegenargument</g> nennst und es <g>entkräften</g> kannst: „Natürlich ist ein Plastikbaum praktisch, aber …“",
"Fakten helfen: In Deutschland werden jedes Jahr über 20 Millionen echte Bäume verkauft, die meisten wachsen hier. Viele Plastikbäume kommen aus Asien.",
"Die <g>Ökobilanz</g> eines Plastikbaums ist erst gut, wenn man ihn viele Jahre benutzt – je nach Studie etwa 10 bis 20 Jahre.",
"Gute Debattierer fragen nach und fassen zusammen: „Habe ich dich richtig verstanden, dass …?“"
],
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bin der Meinung, dass</m> …",
"erkl": "Nach „dass“ steht das Verb am Ende.",
"bsp": "Ich bin der Meinung, dass ein echter Baum dazugehört."
},
{
"s": "<m>Ich bin davon überzeugt, dass</m> …",
"erkl": "Stärker: Du bist dir sehr sicher.",
"bsp": "Ich bin davon überzeugt, dass Plastikbäume keine Lösung sind."
},
{
"s": "<m>Für mich steht fest:</m> …",
"erkl": "Klar und deutlich.",
"bsp": "Für mich steht fest: Weihnachten braucht Tannenduft."
}
]
},
{
"funktion": "Argumente aufbauen",
"farbe": "gold",
"items": [
{
"s": "<m>Ein wichtiger Grund ist</m>, dass …",
"erkl": "So startest du ein Argument.",
"bsp": "Ein wichtiger Grund ist, dass echte Bäume aus der Region kommen."
},
{
"s": "<m>Außerdem</m> …",
"erkl": "Noch ein Argument. Danach kommt das Verb.",
"bsp": "Außerdem kann man einen echten Baum kompostieren."
},
{
"s": "<m>Das sieht man zum Beispiel daran, dass</m> …",
"erkl": "Dein Beispiel einleiten.",
"bsp": "Das sieht man zum Beispiel daran, dass viele Plastikbäume aus Asien kommen."
}
]
},
{
"funktion": "Gegenargument entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Das stimmt zwar, aber</m> …",
"erkl": "Erst etwas zugeben, dann dein stärkeres Argument.",
"bsp": "Das stimmt zwar, aber ein Plastikbaum ist nur gut, wenn man ihn sehr lange benutzt."
},
{
"s": "<m>Natürlich</m> …, <m>trotzdem</m> …",
"erkl": "Nach „trotzdem“ kommt das Verb.",
"bsp": "Natürlich ist ein echter Baum teurer, trotzdem kaufe ich ihn."
},
{
"s": "<m>Das überzeugt mich nicht, weil</m> …",
"erkl": "Höflich, aber deutlich widersprechen.",
"bsp": "Das überzeugt mich nicht, weil Nadeln wirklich nerven."
}
]
},
{
"funktion": "Nachfragen und unterbrechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz unterbrechen?</m>",
"erkl": "Höflich ins Gespräch kommen.",
"bsp": "Darf ich kurz unterbrechen? Das ist ein wichtiger Punkt."
},
{
"s": "<m>Habe ich dich richtig verstanden, dass</m> …?",
"erkl": "Prüfen, ob du richtig verstanden hast.",
"bsp": "Habe ich dich richtig verstanden, dass du gar keinen Baum willst?"
},
{
"s": "<m>Was meinst du genau mit</m> …?",
"erkl": "Um eine Erklärung bitten.",
"bsp": "Was meinst du genau mit „umweltfreundlich“?"
}
]
}
],
"dialog": {
"situation": "Zwei Kollegen diskutieren in der Kaffeepause.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich bin der Meinung, dass</m> ein künstlicher Baum besser ist. <m>Ein wichtiger Grund ist</m>, dass man ihn viele Jahre benutzen kann."
},
{
"wer": "B",
"t": "<m>Das stimmt zwar, aber</m> die meisten kommen aus Asien. Das ist ein langer Weg."
},
{
"wer": "A",
"t": "<m>Natürlich</m>, <m>trotzdem</m> spart man Geld. Ich habe meinen seit acht Jahren."
},
{
"wer": "B",
"t": "<m>Habe ich dich richtig verstanden, dass</m> du ihn noch länger behalten willst?"
},
{
"wer": "A",
"t": "Ja, mindestens zehn Jahre. Dann ist er auch für die Umwelt okay."
},
{
"wer": "B",
"t": "<m>Das überzeugt mich nicht</m>. Ein echter Baum aus der Region ist einfach natürlicher."
}
]
},
"wassagen": [
{
"situation": "Welche Antwort entkräftet das Gegenargument „Plastikbäume halten lange“ am besten?",
"o": [
"„Nein, das stimmt nicht.“",
"„Das stimmt zwar, aber nur, wenn man ihn 10 bis 20 Jahre benutzt.“",
"„Plastik ist hässlich.“"
],
"r": 1,
"warum": "Erst zugeben, dann ein Fakt dagegen: So entkräftet man ein Argument."
},
{
"situation": "Du willst sicher sein, dass du richtig verstanden hast.",
"o": [
"„Habe ich dich richtig verstanden, dass …?“",
"„Was?“",
"„Du verstehst das nicht.“"
],
"r": 0,
"warum": "Nachfragen zeigt: Du hörst zu. Das macht dich stärker in der Debatte."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Außerdem man kann ihn kompostieren.“",
"„Außerdem kann man ihn kompostieren.“",
"„Außerdem, man ihn kompostieren kann.“"
],
"r": 1,
"warum": "Nach „außerdem“ kommt sofort das Verb: kann man."
},
{
"situation": "Typischer Fehler: Was sagt man richtig?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich stimme dir zu.“",
"„Ich bin mit dir Meinung.“"
],
"r": 1,
"warum": "Ich stimme dir zu / Ich bin deiner Meinung. „Einverstanden“ benutzt man für Vorschläge: „Einverstanden, wir kaufen einen echten Baum.“"
}
],
"puzzle": [
[
"Ich bin der Meinung, dass",
"ein echter Baum dazugehört."
],
[
"Das stimmt zwar,",
"aber Plastik kommt oft aus Asien."
],
[
"Natürlich ist er teurer,",
"trotzdem kaufe ich ihn."
],
[
"Habe ich dich richtig verstanden,",
"dass du gar keinen Baum willst?"
],
[
"Außerdem kann man",
"einen echten Baum kompostieren."
]
],
"rollen": [
{
"titel": "WG-Versammlung",
"bild": "bilder/dialog/b2-weihnachten-aufteilen.jpg",
"a": "Du willst einen großen echten Baum für die WG. Tradition ist dir wichtig.",
"b": "Du willst keinen Baum – zu teuer, zu viel Dreck, zu wenig Platz.",
"ziel": "Jeder nennt 2 Argumente und entkräftet 1 Gegenargument. Findet einen Kompromiss.",
"hilfe": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …",
"Natürlich …, trotzdem …",
"Wie wäre es mit einem kleinen Baum im Topf?"
]
},
{
"titel": "Umweltberatung",
"bild": "bilder/wimmel/weihnachtsmarkt/weihnachtsbaum.jpg",
"a": "Du arbeitest bei einer Umweltberatung. Du erklärst: Es kommt darauf an, wie lange man einen Plastikbaum benutzt.",
"b": "Du willst einen Plastikbaum kaufen und ihn nach 3 Jahren wegwerfen.",
"ziel": "Die Beraterin stellt Fragen und erklärt ruhig. Ändert der Kunde seinen Plan?",
"hilfe": [
"Habe ich Sie richtig verstanden, dass …?",
"Das sieht man zum Beispiel daran, dass …",
"Das überzeugt mich nicht, weil …"
]
}
],
"fragen": [
{
"q": "Wie wichtig sind dir Traditionen – an Weihnachten und im Alltag?",
"folge": [
"Welche Tradition würdest du nie aufgeben?",
"Welche Tradition findest du überflüssig?"
],
"antw": [
"Für mich steht fest: …",
"Ein wichtiger Grund ist, dass …"
]
},
{
"q": "Achtest du beim Einkaufen auf die Umwelt?",
"folge": [
"Bei welchen Produkten?",
"Was ist dir wichtiger: Preis oder Umwelt?"
],
"antw": [
"Natürlich …, trotzdem …",
"Ich bin davon überzeugt, dass …"
]
}
],
"debatte": {
"these": "Ein künstlicher Weihnachtsbaum ist die bessere Wahl.",
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"1 Minute vorbereiten: 2 Argumente und 1 mögliches Gegenargument notieren.",
"Eröffnung: jede Seite 1 Minute.",
"Freie Runde 3 Minuten: Gegenargumente entkräften, nachfragen.",
"Moderation fasst zusammen. Dann Rollen tauschen."
],
"pro": [
"Man kann ihn viele Jahre benutzen und spart Geld.",
"Keine Nadeln, kein Wasser, keine Pflege.",
"Es wird kein Baum gefällt.",
"Er sieht jedes Jahr gleich gut aus."
],
"contra": [
"Viele Plastikbäume kommen aus Asien – lange Transportwege.",
"Er ist aus Erdöl gemacht.",
"Echte Bäume wachsen meistens hier und können kompostiert werden.",
"Kein Tannenduft – keine echte Weihnachtsstimmung."
]
},
"challenge": [
{
"frage": "Du bist Anwalt des Plastikbaums: Verteidige ihn 90 Sekunden – auch wenn du anders denkst.",
"hilfe": [
"Ein wichtiger Grund ist …",
"Außerdem …",
"Natürlich …, trotzdem …"
]
},
{
"frage": "Fasse die Debatte in 90 Sekunden fair zusammen: Was sagen beide Seiten?",
"hilfe": [
"Die eine Seite meint …",
"Die andere Seite sagt …",
"Am stärksten fand ich …"
]
}
],
"quiz": [
{
"q": "Wie entkräftet man ein Gegenargument?",
"o": [
"Das stimmt zwar, aber …",
"Das ist dumm.",
"Egal."
],
"r": 0,
"anschluss": "Entkräfte ein Argument der anderen Seite!"
},
{
"q": "Ab wann ist ein Plastikbaum für die Umwelt okay – laut Studien?",
"o": [
"Nach etwa 10 bis 20 Jahren",
"Sofort",
"Nie"
],
"r": 0,
"anschluss": "Hat dich das überrascht?"
},
{
"q": "Was macht man nach „außerdem“?",
"o": [
"Verb sofort danach",
"Verb ans Ende",
"kein Verb"
],
"r": 0,
"anschluss": "Sag einen Satz mit „außerdem“."
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich bin der Meinung,",
"pron"
],
[
"dass",
"pron"
],
[
"ein echter Baum",
"nomen"
],
[
"dazugehört.",
"verb"
]
],
"regel": "dass → das Verb geht ans Ende."
},
{
"satz": [
[
"Außerdem",
"pron"
],
[
"kann",
"verb"
],
[
"man",
"nomen"
],
[
"ihn",
""
],
[
"kompostieren.",
"verb"
]
],
"regel": "Außerdem + Verb sofort danach."
}
],
"saetze": [
{
"teile": [
[
"Das stimmt zwar,",
"pron"
],
[
"aber",
"pron"
],
[
"Plastik",
"nomen"
],
[
"kommt",
"verb"
],
[
"oft aus Asien.",
""
]
],
"hilfe": "aber: Verb auf Platz 2"
},
{
"teile": [
[
"Natürlich ist er teurer,",
"pron"
],
[
"trotzdem",
"pron"
],
[
"kaufe",
"verb"
],
[
"ich",
"nomen"
],
[
"ihn.",
""
]
],
"hilfe": "trotzdem + Verb sofort"
},
{
"teile": [
[
"Ein wichtiger Grund ist,",
"pron"
],
[
"dass",
"pron"
],
[
"die Bäume",
"nomen"
],
[
"hier",
""
],
[
"wachsen.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Habe",
"verb"
],
[
"ich",
"nomen"
],
[
"dich",
""
],
[
"richtig",
""
],
[
"verstanden?",
"verb"
]
],
"hilfe": "Frage: Verb auf Platz 1"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
}
},
"bc": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Differenziert argumentieren, abwägen, moderieren und zusammenfassen",
"merk": "Gut debattieren heißt abwägen: Einerseits … andererseits … – Bedingungen nennen (Es kommt darauf an, ob …) und Einwände sachlich entkräften.",
"tipp": "Benutze Fakten mit Quelle („Das Umweltbundesamt sagt …“). Das macht dein Argument viel stärker als „Ich habe gehört …“.",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person moderiert, zwei diskutieren 2 Minuten. Die moderierende Person muss 2 Sätze von der Folie benutzen."
],
"dialog": [
"Spielt die Debatte weiter – mit einer Publikumsfrage am Schluss."
]
},
"titel": "Echter oder künstlicher Weihnachtsbaum?",
"emoji": "🎄",
"intro": "Erst eure Meinung, dann lernt ihr, wie man richtig debattiert – und am Ende streitet ihr fair.",
"titelBild": "bilder/wimmel/weihnachtsmarkt/weihnachtsbaum.jpg",
"titelZuruf": "Echt oder Plastik?",
"einstieg": {
"bild": "bilder/wimmel/weihnachtsmarkt/weihnachtsbaum.jpg",
"frage": "Blitzumfrage: Welcher Baum steht bei euch – oder würde bei euch stehen?",
"o": [
"Ein echter Baum",
"Ein künstlicher Baum",
"Gar kein Baum"
],
"aufloesung": "Es gibt hier kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende der Stunde stimmt ihr noch einmal ab. Hat dann jemand seine Meinung geändert?"
},
"abstimmung": "Schlussabstimmung: Welcher Baum soll es sein?",
"dreiB": {
"beispiel": [
"Ein Plastikbaum ist nur unter einer Bedingung sinnvoll.",
"Seine Ökobilanz wird erst nach etwa 10 bis 20 Jahren besser als die echter Bäume.",
"Wer ihn nach drei Jahren wegwirft, schadet der Umwelt mehr als mit einer Bio-Tanne."
],
"themen": [
"Pestizide auf Plantagen",
"Freiheit vs. Verbot",
"Tradition im Wandel",
"Transportwege"
]
},
"glossar": {
"abwägen": {
"e": "⚖️",
"t": "Vor- und Nachteile vergleichen, bevor man entscheidet."
},
"Ökobilanz": {
"e": "🌍",
"t": "Die Bilanz aller Umweltfolgen eines Produkts – von der Herstellung bis zur Entsorgung."
},
"Totschlagargument": {
"e": "🚫",
"t": "Ein Satz, der die Diskussion beendet statt sie zu führen: „Das war schon immer so.“"
}
},
"dach": [
"Auf hohem Niveau zählt nicht nur die Meinung, sondern wie ihr Argumente <g>abwägen</g> könnt: Vorteile, Nachteile, Bedingungen.",
"Das Umweltbundesamt sagt: Pauschal lässt sich nicht sagen, welcher Baum besser ist. Entscheidend ist, wie lange man einen Plastikbaum nutzt und wie weit man fährt.",
"Studien nennen für den Plastikbaum etwa 10 bis 20 Jahre Nutzung, bis die <g>Ökobilanz</g> stimmt. Echte Bäume stammen zu rund 90 Prozent aus Deutschland, oft aber aus Plantagen mit Pestiziden.",
"Vermeidet <g>Totschlagargument</g>e wie „Das war schon immer so“. Sie beenden die Debatte, ohne etwas zu beweisen.",
"Wer moderiert, fasst zusammen, gibt das Wort weiter und achtet auf die Zeit."
],
"redemittel": [
{
"funktion": "Differenziert Stellung nehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich vertrete die Ansicht, dass</m> …",
"erkl": "Formell und klar.",
"bsp": "Ich vertrete die Ansicht, dass Tradition kein Argument gegen Umweltschutz sein darf."
},
{
"s": "<m>Es kommt darauf an, ob</m> …",
"erkl": "Zeigt: Die Antwort hat Bedingungen.",
"bsp": "Es kommt darauf an, ob man den Plastikbaum zwanzig Jahre benutzt."
},
{
"s": "<m>Grundsätzlich</m> …, <m>allerdings</m> …",
"erkl": "Erst die Regel, dann die Einschränkung.",
"bsp": "Grundsätzlich bin ich für echte Bäume, allerdings nur aus Bio-Anbau."
}
]
},
{
"funktion": "Abwägen und gewichten",
"farbe": "gold",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits</m> …",
"erkl": "Beide Seiten zeigen.",
"bsp": "Einerseits spart ein Plastikbaum Geld, andererseits besteht er aus Erdöl."
},
{
"s": "<m>Entscheidend ist meiner Ansicht nach</m> …",
"erkl": "Das wichtigste Argument hervorheben.",
"bsp": "Entscheidend ist meiner Ansicht nach die Nutzungsdauer."
},
{
"s": "<m>Dieses Argument greift zu kurz, weil</m> …",
"erkl": "Ein Argument als unvollständig zeigen.",
"bsp": "Dieses Argument greift zu kurz, weil es den Transport ignoriert."
}
]
},
{
"funktion": "Einwände entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Dem kann man entgegenhalten, dass</m> …",
"erkl": "Elegant widersprechen.",
"bsp": "Dem kann man entgegenhalten, dass viele Bäume mit Pestiziden behandelt werden."
},
{
"s": "<m>Das mag sein, ändert aber nichts daran, dass</m> …",
"erkl": "Zugeben – und trotzdem beim Punkt bleiben.",
"bsp": "Das mag sein, ändert aber nichts daran, dass Plastik aus Erdöl besteht."
},
{
"s": "<m>Da muss ich widersprechen:</m> …",
"erkl": "Direkt, aber sachlich.",
"bsp": "Da muss ich widersprechen: Die Zahlen sagen etwas anderes."
}
]
},
{
"funktion": "Moderieren und zusammenfassen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Halten wir fest:</m> …",
"erkl": "Zwischenstand zusammenfassen.",
"bsp": "Halten wir fest: Beide Seiten finden die Umwelt wichtig."
},
{
"s": "<m>Lass uns beim Thema bleiben.</m>",
"erkl": "Die Debatte zurückholen.",
"bsp": "Lass uns beim Thema bleiben – es geht um den Baum, nicht um Geschenke."
},
{
"s": "<m>Möchtest du darauf direkt antworten?</m>",
"erkl": "Das Wort weitergeben.",
"bsp": "Maria, möchtest du darauf direkt antworten?"
}
]
}
],
"dialog": {
"situation": "Eine kleine Radio-Debatte mit Moderation.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich vertrete die Ansicht, dass</m> der echte Baum zur Kultur gehört – und regional ist."
},
{
"wer": "B",
"t": "<m>Dem kann man entgegenhalten, dass</m> viele Bäume aus Plantagen mit Pestiziden kommen."
},
{
"wer": "A",
"t": "<m>Das mag sein, ändert aber nichts daran, dass</m> Plastikbäume aus Erdöl bestehen."
},
{
"wer": "B",
"t": "<m>Es kommt darauf an, ob</m> man ihn zwanzig Jahre nutzt. <m>Entscheidend ist meiner Ansicht nach</m> die Nutzungsdauer."
},
{
"wer": "A",
"t": "<m>Halten wir fest:</m> Wir sind uns einig, dass Wegwerfen das Schlimmste ist."
}
]
},
"wassagen": [
{
"situation": "Jemand sagt: „Ein echter Baum ist Tradition, das war schon immer so.“ Wie reagierst du am besten?",
"o": [
"„Stimmt, dann ist es entschieden.“",
"„Das ist ein Totschlagargument. Was spricht inhaltlich dafür?“",
"„Tradition ist Unsinn.“"
],
"r": 1,
"warum": "Benenne das Totschlagargument und frag nach Inhalten – sachlich, ohne anzugreifen."
},
{
"situation": "Welcher Satz wägt ab?",
"o": [
"„Plastikbäume sind schlecht.“",
"„Einerseits spart man Geld, andererseits besteht er aus Erdöl.“",
"„Ich mag keine Plastikbäume.“"
],
"r": 1,
"warum": "Einerseits … andererseits zeigt beide Seiten."
},
{
"situation": "Als Moderatorin: Die Debatte geht plötzlich um Geschenke. Was sagst du?",
"o": [
"„Lass uns beim Thema bleiben.“",
"„Okay, reden wir über Geschenke.“",
"„Ruhe!“"
],
"r": 0,
"warum": "Freundlich zurück zum Thema."
},
{
"situation": "Was ist korrekt?",
"o": [
"„Dem kann man entgegenhalten, dass viele Bäume behandelt werden.“",
"„Dem kann man entgegenhalten, dass viele Bäume werden behandelt.“",
"„Dagegen kann man halten, viele Bäume behandelt.“"
],
"r": 0,
"warum": "Nebensatz mit „dass“: Das Verb steht am Ende."
}
],
"puzzle": [
[
"Es kommt darauf an,",
"ob man ihn zwanzig Jahre nutzt."
],
[
"Einerseits spart man Geld,",
"andererseits besteht er aus Erdöl."
],
[
"Dieses Argument greift zu kurz,",
"weil es den Transport ignoriert."
],
[
"Das mag sein, ändert aber nichts daran,",
"dass Plastik aus Erdöl besteht."
],
[
"Grundsätzlich bin ich dafür,",
"allerdings nur aus Bio-Anbau."
]
],
"rollen": [
{
"titel": "Stadtrat: Baum auf dem Marktplatz",
"bild": "bilder/wimmel/weihnachtsmarkt/weihnachtsbaum.jpg",
"a": "Du willst wie jedes Jahr eine große echte Tanne auf dem Marktplatz – Tradition und Tourismus.",
"b": "Du schlägst einen wiederverwendbaren Baum aus Holz oder Metall vor – nachhaltig und günstiger.",
"ziel": "Eine dritte Person moderiert. Am Ende stimmt die Gruppe ab.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Dem kann man entgegenhalten, dass …",
"Halten wir fest: …",
"Möchtest du darauf direkt antworten?"
]
},
{
"titel": "Interview mit einer Baumbäuerin",
"bild": "bilder/wimmel/weihnachtsmarkt/tannenzapfen.jpg",
"a": "Du bist Journalist und stellst kritische Fragen zu Pestiziden und Plantagen.",
"b": "Du hast einen Bio-Hof und verteidigst echte Bäume – aber ehrlich.",
"ziel": "Mindestens 4 Fragen und Antworten. Die Bäuerin gibt auch eine Schwäche zu.",
"hilfe": [
"Wie reagieren Sie auf den Vorwurf, dass …?",
"Das mag sein, allerdings …",
"Grundsätzlich …, allerdings …"
]
}
],
"fragen": [
{
"q": "Wie viel Verantwortung trägt der Einzelne für die Umwelt – und wie viel die Politik?",
"folge": [
"Wo hört private Freiheit auf?",
"Was bringt Verzicht wirklich?"
],
"antw": [
"Entscheidend ist meiner Ansicht nach …",
"Einerseits …, andererseits …"
]
},
{
"q": "Dürfen Traditionen sich ändern?",
"folge": [
"Welche Tradition hat sich in deinem Land verändert?",
"Was geht verloren, was gewinnt man?"
],
"antw": [
"Grundsätzlich …, allerdings …",
"Es kommt darauf an, ob …"
]
}
],
"debatte": {
"these": "Weihnachtsbäume sollten nur noch aus zertifiziertem Bio-Anbau verkauft werden dürfen.",
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"Eröffnungsplädoyer: jede Seite 90 Sekunden.",
"Kreuzverhör: Jede Seite stellt der anderen 2 kritische Fragen.",
"Freie Runde 3 Minuten – die Moderation achtet auf Zeit und Thema.",
"Schlussplädoyer: je 30 Sekunden. Moderation fasst zusammen: „Halten wir fest …“"
],
"pro": [
"Weniger Pestizide in Natur und Wohnzimmer.",
"Regionale Betriebe werden gestärkt.",
"Ein klares Signal für nachhaltigen Konsum."
],
"contra": [
"Bio-Bäume sind teurer – Weihnachten darf kein Luxus sein.",
"Verbote greifen in die Freiheit ein.",
"Es gibt nicht genug Bio-Bäume für alle."
]
},
"challenge": [
{
"frage": "Moderiere 90 Sekunden: Fasse beide Seiten fair zusammen und stell eine Schlussfrage.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Die entscheidende Frage ist …"
]
},
{
"frage": "Wechsel die Seite: Vertritt 90 Sekunden die Position, die du nicht teilst.",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"quiz": [
{
"q": "Was ist ein Totschlagargument?",
"o": [
"Ein Satz, der die Diskussion beendet, ohne etwas zu beweisen",
"Ein sehr gutes Argument",
"Ein Argument mit Zahlen"
],
"r": 0,
"anschluss": "Kennst du ein typisches Totschlagargument?"
},
{
"q": "Was sagt das Umweltbundesamt zum Weihnachtsbaum?",
"o": [
"Pauschal kann man es nicht sagen – es kommt auf die Nutzung an.",
"Plastik ist immer besser.",
"Echte Bäume sind verboten."
],
"r": 0,
"anschluss": "Ändert das deine Meinung?"
},
{
"q": "Womit fasst man als Moderator zusammen?",
"o": [
"Halten wir fest: …",
"Ruhe bitte!",
"Ich habe gewonnen."
],
"r": 0,
"anschluss": "Fasse die Debatte in einem Satz zusammen."
}
],
"satzbau": {
"titel": "Abwägen und Bedingungen nennen",
"bauplan": [
{
"satz": [
[
"Es kommt darauf an,",
"pron"
],
[
"ob",
"pron"
],
[
"man",
"nomen"
],
[
"ihn",
""
],
[
"lange",
""
],
[
"nutzt.",
"verb"
]
],
"regel": "ob → das Verb am Ende."
},
{
"satz": [
[
"Einerseits",
"pron"
],
[
"spart",
"verb"
],
[
"man",
"nomen"
],
[
"Geld,",
""
],
[
"andererseits",
"pron"
],
[
"besteht",
"verb"
],
[
"er",
"nomen"
],
[
"aus Erdöl.",
""
]
],
"regel": "einerseits / andererseits + Verb sofort."
}
],
"saetze": [
{
"teile": [
[
"Dem kann man entgegenhalten,",
"pron"
],
[
"dass",
"pron"
],
[
"viele Bäume",
"nomen"
],
[
"behandelt",
""
],
[
"werden.",
"verb"
]
],
"hilfe": "Passiv im Nebensatz: werden am Ende"
},
{
"teile": [
[
"Grundsätzlich bin ich dafür,",
"pron"
],
[
"allerdings",
"pron"
],
[
"nur",
"verb"
],
[
"aus Bio-Anbau.",
""
]
],
"hilfe": "allerdings: Einschränkung"
},
{
"teile": [
[
"Dieses Argument greift zu kurz,",
"pron"
],
[
"weil",
"pron"
],
[
"es",
"nomen"
],
[
"den Transport",
""
],
[
"ignoriert.",
"verb"
]
],
"hilfe": "weil: Verb am Ende"
},
{
"teile": [
[
"Halten wir fest:",
"pron"
],
[
"Beide Seiten",
"nomen"
],
[
"wollen",
"verb"
],
[
"weniger Müll.",
""
]
],
"hilfe": "Doppelpunkt: dann normaler Hauptsatz"
}
],
"legende": [
[
"Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
}
}
},
"debatte-vorsaetze": {
"ab": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Meinung sagen, mit „weil“ begründen, zustimmen und widersprechen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich finde</m>, …",
"erkl": "Der einfachste Start: Ich finde + deine Meinung. Danach normaler Satz: Verb auf Platz 2.",
"bsp": "Ich finde, das ist eine gute Idee.",
"var": [
"Ich denke, …",
"Ich glaube, …"
]
},
{
"s": "<m>Meiner Meinung nach</m> ist …",
"erkl": "Achtung: Danach kommt sofort das Verb!",
"bsp": "Meiner Meinung nach ist das zu teuer.",
"merk": "Meiner Meinung nach IST … – nicht: Meiner Meinung nach ich finde …"
},
{
"s": "<m>Für mich ist</m> … wichtig.",
"erkl": "Sag, was dir persönlich wichtig ist.",
"bsp": "Für mich ist der Preis wichtig."
}
]
},
{
"funktion": "Begründen und Beispiel geben",
"farbe": "gold",
"items": [
{
"s": "…, <m>weil</m> …",
"erkl": "Nach „weil“ steht das Verb am Ende.",
"bsp": "Ich bin dafür, weil es praktisch ist."
},
{
"s": "…, <m>denn</m> …",
"erkl": "Nach „denn“ bleibt die normale Wortstellung.",
"bsp": "Ich bin dagegen, denn es ist teuer."
},
{
"s": "<m>Zum Beispiel</m> …",
"erkl": "Jetzt kommt dein Beispiel aus dem Leben. Danach: Verb auf Platz 2.",
"bsp": "Zum Beispiel habe ich letzte Woche …"
}
]
},
{
"funktion": "Zustimmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das stimmt.</m>",
"erkl": "Kurz und klar.",
"bsp": "Das stimmt, das ist praktisch."
},
{
"s": "<m>Ich bin deiner Meinung.</m>",
"erkl": "Du denkst das Gleiche.",
"bsp": "Ich bin deiner Meinung. Das ist zu teuer.",
"merk": "NICHT: Ich bin einverstanden mit dir."
},
{
"s": "<m>Genau!</m> Das finde ich auch.",
"erkl": "Locker und freundlich.",
"bsp": "Genau! Das finde ich auch."
}
]
},
{
"funktion": "Widersprechen – freundlich",
"farbe": "rot",
"items": [
{
"s": "<m>Das sehe ich anders.</m>",
"erkl": "Höflich nein sagen.",
"bsp": "Das sehe ich anders. Für mich ist das nicht wichtig."
},
{
"s": "<m>Ja, aber</m> …",
"erkl": "Erst zustimmen, dann dein Argument.",
"bsp": "Ja, aber das kostet viel Geld."
},
{
"s": "<m>Ich bin nicht deiner Meinung</m>, weil …",
"erkl": "Klar, aber nicht unhöflich.",
"bsp": "Ich bin nicht deiner Meinung, weil das zu lange dauert."
}
]
}
],
"merk": "Ein gutes Argument = Behauptung + Begründung (weil …) + Beispiel. Widersprich immer freundlich: „Das sehe ich anders, weil …“",
"tipp": "Hör gut zu, bevor du antwortest. Wiederhole kurz, was die andere Person gesagt hat: „Du meinst also, …“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person sagt eine Meinung. Die nächste stimmt zu ODER widerspricht – mit einem Satz von der Folie."
],
"dialog": [
"Lest den Dialog noch einmal – aber die andere Person gewinnt am Ende! Ändert die letzte Zeile."
]
},
"titel": "Gute Vorsätze – sinnvoll oder sinnlos?",
"emoji": "🎆",
"intro": "Mehr Sport, weniger Handy, endlich Deutsch lernen? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort-ki/feuerwerk.webp",
"titelZuruf": "Und dein Vorsatz?",
"einstieg": {
"bild": "bilder/wort-ki/feuerwerk.webp",
"frage": "Blitzumfrage: Macht ihr gute Vorsätze für das neue Jahr?",
"o": [
"Ja, jedes Jahr",
"Nein, nie",
"Ich habe welche, aber ich halte sie nicht"
],
"aufloesung": "Hier gibt es kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Sind gute Vorsätze sinnvoll?",
"glossar": {
"Vorsätze": {
"e": "🎯",
"t": "Pläne für die Zukunft: „Ich will mehr Sport machen.“ Singular: der Vorsatz."
},
"Silvester": {
"e": "🎆",
"t": "Der 31. Dezember – der letzte Tag im Jahr."
},
"durchhalten": {
"e": "💪",
"t": "Etwas lange weitermachen, auch wenn es schwer ist."
}
},
"dach": [
"An <g>Silvester</g> machen viele Menschen in Deutschland gute <g>Vorsätze</g>.",
"Typische Vorsätze: mehr Sport, gesünder essen, weniger Handy, mehr Zeit für die Familie.",
"Viele Menschen können ihre Vorsätze nicht lange <g>durchhalten</g>.",
"Ein Tipp: kleine Ziele. Nicht „jeden Tag Sport“, sondern „zweimal pro Woche spazieren gehen“."
],
"dreiB": {
"beispiel": [
"Gute Vorsätze sind <b>sinnvoll</b>.",
"<b>Weil</b> man so über sein Leben nachdenkt.",
"<b>Zum Beispiel</b> wollte ich letztes Jahr mehr lesen – und ich habe 10 Bücher gelesen."
],
"themen": [
"Mehr Sport",
"Weniger Handy",
"Gesünder essen",
"Mehr Deutsch sprechen"
],
"bilder": [
"bilder/wort-ki/feuerwerk.webp",
"bilder/wort-ki/sport.webp",
"bilder/lesen/sport.webp"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich finde,",
"pron"
],
[
"Vorsätze",
"nomen"
],
[
"sind",
"verb"
],
[
"sinnvoll.",
""
]
],
"regel": "Ich finde, + normaler Satz: das Verb steht auf Platz 2."
},
{
"satz": [
[
"…,",
""
],
[
"weil",
"pron"
],
[
"man",
"nomen"
],
[
"Ziele",
""
],
[
"hat.",
"verb"
]
],
"regel": "weil → das Verb geht ans Ende!"
}
],
"saetze": [
{
"teile": [
[
"Ich mache keine Vorsätze,",
"pron"
],
[
"weil",
"pron"
],
[
"ich",
"nomen"
],
[
"sie",
""
],
[
"nie",
""
],
[
"halte.",
"verb"
]
],
"hilfe": "Verb ans Ende!"
},
{
"teile": [
[
"Im neuen Jahr",
"pron"
],
[
"will",
"verb"
],
[
"ich",
"nomen"
],
[
"mehr Sport",
""
],
[
"machen.",
"verb"
]
],
"hilfe": "Modalverb auf Platz 2, Infinitiv am Ende"
},
{
"teile": [
[
"Ich finde,",
"pron"
],
[
"kleine Ziele",
"nomen"
],
[
"sind",
"verb"
],
[
"besser.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich mache gern Vorsätze,",
"pron"
],
[
"denn",
"pron"
],
[
"das",
"nomen"
],
[
"motiviert",
"verb"
],
[
"mich.",
""
]
],
"hilfe": "denn: Verb auf Platz 2"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Lea und Tom sprechen an Silvester über das neue Jahr.",
"zeilen": [
{
"wer": "A",
"t": "Hast du gute Vorsätze für das neue Jahr?"
},
{
"wer": "B",
"t": "Nein. <m>Ich finde</m>, Vorsätze sind sinnlos. <m>Weil</m> ich sie nie halte."
},
{
"wer": "A",
"t": "<m>Das sehe ich anders.</m> Mein Vorsatz ist: zweimal pro Woche joggen."
},
{
"wer": "B",
"t": "<m>Ja, aber</m> im Februar hörst du wieder auf. <m>Zum Beispiel</m> letztes Jahr!"
},
{
"wer": "A",
"t": "<m>Das stimmt.</m> Darum mache ich dieses Jahr kleine Ziele."
},
{
"wer": "B",
"t": "Okay, kleine Ziele … <m>Das finde ich auch gut.</m> Vielleicht lese ich mehr."
}
]
},
"wassagen": [
{
"situation": "Welcher Vorsatz ist am besten – und warum?",
"o": [
"„Ich will perfekt sein.“",
"„Ich will zweimal pro Woche spazieren gehen.“",
"„Ich will alles anders machen.“"
],
"r": 1,
"warum": "Ein kleines, klares Ziel kann man durchhalten."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Im neuen Jahr ich will mehr Sport machen.“",
"„Im neuen Jahr will ich mehr Sport machen.“",
"„Im neuen Jahr will ich machen mehr Sport.“"
],
"r": 1,
"warum": "Verb auf Platz 2 (will), Infinitiv am Ende (machen)."
},
{
"situation": "Du denkst das Gleiche wie deine Freundin. Was sagst du?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich bin deiner Meinung.“",
"„Ich habe Meinung.“"
],
"r": 1,
"warum": "Richtig: Ich bin deiner Meinung. „Einverstanden mit dir“ sagt man nicht."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Meiner Meinung nach ich finde das gut.“",
"„Meiner Meinung nach ist das gut.“",
"„Meiner Meinung nach das ist gut.“"
],
"r": 1,
"warum": "Nach „Meiner Meinung nach“ kommt sofort das Verb: ist."
}
],
"puzzle": [
[
"Ich finde, Vorsätze",
"sind eine gute Idee."
],
[
"Ich mache keine Vorsätze,",
"weil ich sie nie halte."
],
[
"Im neuen Jahr will ich",
"weniger Zeit am Handy verbringen."
],
[
"Ja, aber kleine Ziele",
"sind leichter."
]
],
"rollen": [
{
"titel": "Silvester bei Freunden",
"bild": "bilder/wort-ki/feuerwerk.webp",
"a": "Du liebst gute Vorsätze. Erzähl von deinem Plan.",
"b": "Du findest Vorsätze total sinnlos.",
"ziel": "Jeder sagt 2 Argumente mit „weil“. Findet einen kleinen Vorsatz für beide.",
"hilfe": [
"Mein Vorsatz ist: …",
"Ich finde, …, weil …",
"Das sehe ich anders.",
"Okay, wir machen zusammen …"
]
},
{
"titel": "Im Fitnessstudio im Januar",
"bild": "bilder/wort-ki/sport.webp",
"a": "Du bist neu im Fitnessstudio – wegen deines Vorsatzes.",
"b": "Du trainierst seit Jahren. Im Januar ist es dir zu voll.",
"ziel": "Sprecht freundlich: Ist der Januar-Ansturm gut oder nervig?",
"hilfe": [
"Ich bin hier, weil …",
"Im Januar ist es immer voll.",
"Ja, aber …",
"Viel Erfolg!"
]
}
],
"fragen": [
{
"q": "Was war dein Vorsatz für dieses Jahr – hat es geklappt?",
"folge": [
"Warum (nicht)?",
"Was machst du jetzt anders?"
],
"antw": [
"Mein Vorsatz war …",
"Es hat (nicht) geklappt, weil …"
]
},
{
"q": "Wie feiert man Silvester in deinem Land?",
"folge": [
"Gibt es auch Vorsätze?",
"Was isst man?"
],
"antw": [
"In meinem Land …",
"Bei uns macht man …"
]
}
],
"debatte": {
"these": "Gute Vorsätze für das neue Jahr sind sinnvoll.",
"bildPro": "bilder/wort-ki/sport.webp",
"bildContra": "bilder/wort-ki/feuerwerk.webp",
"pro": [
"Man denkt über sein Leben nach.",
"Ein neues Jahr ist ein guter Start.",
"Man hat ein Ziel und ist motiviert.",
"Mit Freunden zusammen macht es Spaß."
],
"contra": [
"Viele Menschen hören schnell wieder auf.",
"Man kann jeden Tag etwas ändern – nicht nur am 1. Januar.",
"Man fühlt sich schlecht, wenn es nicht klappt.",
"Die Ziele sind oft zu groß."
],
"ablauf": [
"Rollen verteilen: eine Person dafür, eine dagegen, eine moderiert.",
"1 Minute vorbereiten: Jede Seite wählt 2 Argumente von ihrer Karte.",
"Jede Seite spricht 1 Minute (3-B-Regel!).",
"Die Moderation fragt: „Was sagst du dazu?“ – jede Seite antwortet einmal.",
"Rollen tauschen und noch einmal."
]
},
"challenge": [
{
"frage": "Überzeuge uns in 90 Sekunden: Vorsätze – ja oder nein?",
"hilfe": [
"Ich finde …",
"weil …",
"zum Beispiel …",
"Deshalb …"
]
},
{
"frage": "Erzähl von deinem Plan für das neue Jahr.",
"hilfe": [
"ich will",
"ich möchte",
"endlich",
"mehr / weniger"
]
}
],
"quiz": [
{
"q": "Was ist Silvester?",
"o": [
"der 31. Dezember",
"der 1. Januar",
"der 24. Dezember"
],
"r": 0,
"anschluss": "Was machst du an Silvester?"
},
{
"q": "Welcher Vorsatz ist leichter durchzuhalten?",
"o": [
"Zweimal pro Woche spazieren",
"Jeden Tag 2 Stunden Sport",
"Nie wieder Schokolade"
],
"r": 0,
"anschluss": "Welches kleine Ziel hast du?"
},
{
"q": "Was sind die 3 B?",
"o": [
"Behauptung, Begründung, Beispiel",
"Baum, Brot, Butter",
"bitte, bitte, bitte"
],
"r": 0,
"anschluss": "Sag ein Argument mit allen 3 B!"
},
{
"q": "Was ist ein höflicher Widerspruch?",
"o": [
"Das sehe ich anders.",
"Quatsch!",
"Du bist falsch."
],
"r": 0,
"anschluss": "Widersprich jetzt jemandem höflich!"
}
]
},
"bb": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Argumente aufbauen, Gegenargumente entkräften, nachfragen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bin der Meinung, dass</m> …",
"erkl": "Nach „dass“ steht das Verb am Ende.",
"bsp": "Ich bin der Meinung, dass das sinnvoll ist."
},
{
"s": "<m>Ich bin davon überzeugt, dass</m> …",
"erkl": "Stärker: Du bist dir sehr sicher.",
"bsp": "Ich bin davon überzeugt, dass das die Zukunft ist."
},
{
"s": "<m>Für mich steht fest:</m> …",
"erkl": "Klar und deutlich.",
"bsp": "Für mich steht fest: Das ist keine gute Lösung."
}
]
},
{
"funktion": "Argumente aufbauen",
"farbe": "gold",
"items": [
{
"s": "<m>Ein wichtiger Grund ist, dass</m> …",
"erkl": "So startest du ein Argument.",
"bsp": "Ein wichtiger Grund ist, dass man Zeit spart."
},
{
"s": "<m>Außerdem</m> …",
"erkl": "Noch ein Argument. Danach kommt sofort das Verb.",
"bsp": "Außerdem ist es billiger."
},
{
"s": "<m>Das sieht man zum Beispiel daran, dass</m> …",
"erkl": "Dein Beispiel einleiten.",
"bsp": "Das sieht man zum Beispiel daran, dass viele Leute das so machen."
}
]
},
{
"funktion": "Gegenargument entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Das stimmt zwar, aber</m> …",
"erkl": "Erst etwas zugeben, dann dein stärkeres Argument.",
"bsp": "Das stimmt zwar, aber auf Dauer ist es teurer."
},
{
"s": "<m>Natürlich</m> …, <m>trotzdem</m> …",
"erkl": "Nach „trotzdem“ kommt das Verb.",
"bsp": "Natürlich ist es bequem, trotzdem finde ich es falsch."
},
{
"s": "<m>Das überzeugt mich nicht, weil</m> …",
"erkl": "Höflich, aber deutlich widersprechen.",
"bsp": "Das überzeugt mich nicht, weil es dafür keine Beweise gibt."
}
]
},
{
"funktion": "Nachfragen und unterbrechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz unterbrechen?</m>",
"erkl": "Höflich ins Gespräch kommen.",
"bsp": "Darf ich kurz unterbrechen? Das ist ein wichtiger Punkt."
},
{
"s": "<m>Habe ich dich richtig verstanden, dass</m> …?",
"erkl": "Prüfen, ob du richtig verstanden hast.",
"bsp": "Habe ich dich richtig verstanden, dass du ganz dagegen bist?"
},
{
"s": "<m>Was meinst du genau mit</m> …?",
"erkl": "Um eine Erklärung bitten.",
"bsp": "Was meinst du genau mit „unfair“?"
}
]
}
],
"merk": "Behauptung – Begründung – Beispiel. Und dann: Gegenargument nennen und entkräften („Das stimmt zwar, aber …“).",
"tipp": "Wer nachfragt, gewinnt Zeit und zeigt, dass er zuhört: „Habe ich dich richtig verstanden, dass …?“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Kettenspiel: Jede Person nimmt einen anderen Satz von der Folie und antwortet auf die Person davor."
],
"dialog": [
"Spielt den Dialog weiter: Wer findet das stärkste letzte Argument?"
]
},
"titel": "Gute Vorsätze – sinnvoll oder sinnlos?",
"emoji": "🎆",
"intro": "Mehr Sport, weniger Handy, endlich Deutsch lernen? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort-ki/feuerwerk.webp",
"titelZuruf": "Und dein Vorsatz?",
"einstieg": {
"bild": "bilder/wort-ki/feuerwerk.webp",
"frage": "Blitzumfrage: Macht ihr gute Vorsätze für das neue Jahr?",
"o": [
"Ja, jedes Jahr",
"Nein, nie",
"Ich habe welche, aber ich halte sie nicht"
],
"aufloesung": "Hier gibt es kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Sind gute Vorsätze sinnvoll?",
"glossar": {
"Gewohnheit": {
"e": "🔁",
"t": "Etwas, das man regelmäßig und fast automatisch macht."
},
"Selbstdisziplin": {
"e": "🧭",
"t": "Die Kraft, etwas zu tun, auch wenn man keine Lust hat."
},
"Druck": {
"e": "⏱️",
"t": "Hier: das Gefühl, etwas unbedingt schaffen zu müssen."
}
},
"dach": [
"Gute Vorsätze zum Jahreswechsel haben in Deutschland Tradition – besonders beliebt sind Sport, gesünder essen und weniger Stress.",
"Viele geben ihre Vorsätze schon nach wenigen Wochen wieder auf.",
"Neue <g>Gewohnheit</g>en entstehen langsam – mit kleinen Schritten und festen Zeiten.",
"Manche sagen: Vorsätze machen nur <g>Druck</g>. Andere sagen: Sie trainieren die <g>Selbstdisziplin</g>."
],
"dreiB": {
"beispiel": [
"Ich bin der Meinung, dass Vorsätze <b>unnötigen Druck</b> machen.",
"<b>Ein wichtiger Grund ist</b>, dass man sich schlecht fühlt, wenn man scheitert.",
"<b>Das sieht man zum Beispiel daran</b>, dass das Fitnessstudio im März wieder leer ist."
],
"themen": [
"Gewohnheiten ändern",
"Druck und Stress",
"Motivation",
"Ziele mit Freunden"
],
"bilder": [
"bilder/wort-ki/feuerwerk.webp",
"bilder/wort-ki/sport.webp",
"bilder/lesen/sport.webp"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich bin der Meinung,",
"pron"
],
[
"dass",
"pron"
],
[
"Vorsätze",
"nomen"
],
[
"motivieren.",
"verb"
]
],
"regel": "dass → das Verb geht ans Ende."
},
{
"satz": [
[
"Außerdem",
"pron"
],
[
"lernt",
"verb"
],
[
"man",
"nomen"
],
[
"Selbstdisziplin.",
""
]
],
"regel": "Außerdem + Verb sofort danach."
}
],
"saetze": [
{
"teile": [
[
"Das stimmt zwar,",
"pron"
],
[
"aber",
"pron"
],
[
"viele",
"nomen"
],
[
"geben",
"verb"
],
[
"schnell",
""
],
[
"auf.",
""
]
],
"hilfe": "trennbares Verb: auf am Ende"
},
{
"teile": [
[
"Natürlich ist es schwer,",
"pron"
],
[
"trotzdem",
"pron"
],
[
"versuche",
"verb"
],
[
"ich",
"nomen"
],
[
"es.",
""
]
],
"hilfe": "trotzdem + Verb sofort"
},
{
"teile": [
[
"Ein wichtiger Grund ist,",
"pron"
],
[
"dass",
"pron"
],
[
"man",
"nomen"
],
[
"ein Ziel",
""
],
[
"hat.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich bin davon überzeugt,",
"pron"
],
[
"dass",
"pron"
],
[
"kleine Schritte",
"nomen"
],
[
"besser",
""
],
[
"funktionieren.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Zwei Freundinnen am 2. Januar im Café.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich bin der Meinung, dass</m> Vorsätze total überbewertet sind."
},
{
"wer": "B",
"t": "Wirklich? <m>Ein wichtiger Grund</m> für mich <m>ist, dass</m> ich mir einmal im Jahr Zeit zum Nachdenken nehme."
},
{
"wer": "A",
"t": "<m>Das stimmt zwar, aber</m> im Februar hat man doch alles vergessen."
},
{
"wer": "B",
"t": "<m>Natürlich</m> passiert das, <m>trotzdem</m> bleibt oft etwas hängen. Ich lese seitdem jeden Abend."
},
{
"wer": "A",
"t": "<m>Habe ich dich richtig verstanden, dass</m> ein kleiner Erfolg reicht?"
},
{
"wer": "B",
"t": "Genau. <m>Für mich steht fest:</m> Lieber ein kleiner Schritt als gar keiner."
}
]
},
"wassagen": [
{
"situation": "Welche Antwort entkräftet „Vorsätze hält eh keiner“ am besten?",
"o": [
"„Doch.“",
"„Das stimmt zwar oft, aber mit kleinen Zielen schaffen es viele.“",
"„Ich mag Silvester.“"
],
"r": 1,
"warum": "Zugeben und dann entkräften."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Viele geben ihre Vorsätze schnell auf.“",
"„Viele aufgeben ihre Vorsätze schnell.“",
"„Viele geben auf ihre Vorsätze schnell.“"
],
"r": 0,
"warum": "Trennbares Verb: geben … auf. Das „auf“ steht am Ende."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Außerdem man spart Zeit.“",
"„Außerdem spart man Zeit.“",
"„Außerdem, man Zeit spart.“"
],
"r": 1,
"warum": "Nach „außerdem“ kommt sofort das Verb: spart man."
},
{
"situation": "Typischer Fehler: Was sagt man richtig?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich stimme dir zu.“",
"„Ich bin mit dir Meinung.“"
],
"r": 1,
"warum": "Ich stimme dir zu / Ich bin deiner Meinung. „Einverstanden“ benutzt man für Vorschläge: „Einverstanden, so machen wir das.“"
}
],
"puzzle": [
[
"Ich bin der Meinung, dass",
"Vorsätze unnötigen Druck machen."
],
[
"Das stimmt zwar,",
"aber sie motivieren auch."
],
[
"Natürlich ist es schwer,",
"trotzdem versuche ich es."
],
[
"Außerdem lernt man",
"dabei Selbstdisziplin."
]
],
"rollen": [
{
"titel": "Der Team-Vorsatz",
"bild": "bilder/beruf/buero.jpg",
"a": "Du schlägst deinem Team einen gemeinsamen Vorsatz vor: jeden Mittag 15 Minuten spazieren.",
"b": "Du findest Team-Vorsätze unnötig und hast keine Zeit.",
"ziel": "Findet einen Kompromiss, mit dem beide leben können.",
"hilfe": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …",
"Natürlich …, trotzdem …",
"Wie wäre es, wenn …?"
]
},
{
"titel": "Die Fitness-App",
"bild": "bilder/wort-ki/handy.webp",
"a": "Du verkaufst eine App, die bei Vorsätzen hilft.",
"b": "Du glaubst nicht, dass eine App etwas ändert.",
"ziel": "Die Verkäuferin nennt 3 Gründe. Kauft der Kunde die App?",
"hilfe": [
"Das sieht man zum Beispiel daran, dass …",
"Das überzeugt mich nicht, weil …",
"Habe ich Sie richtig verstanden, dass …?"
]
}
],
"fragen": [
{
"q": "Wie ändert man eine Gewohnheit wirklich?",
"folge": [
"Was hat bei dir funktioniert?",
"Was hilft dir, wenn du keine Lust hast?"
],
"antw": [
"Ich bin davon überzeugt, dass …",
"Das sieht man zum Beispiel daran, dass …"
]
},
{
"q": "Braucht man ein besonderes Datum, um etwas zu ändern?",
"folge": [
"Gibt es in deinem Land andere Neuanfänge?",
"Wann hast du zuletzt etwas geändert?"
],
"antw": [
"Für mich steht fest: …",
"Natürlich …, trotzdem …"
]
}
],
"debatte": {
"these": "Gute Vorsätze machen mehr Druck als sie helfen.",
"bildPro": "bilder/wort-ki/feuerwerk.webp",
"bildContra": "bilder/wort-ki/sport.webp",
"pro": [
"Viele scheitern und fühlen sich dann schlecht.",
"Der 1. Januar ist ein künstlicher Termin.",
"Große Ziele sind unrealistisch.",
"Auf Social Media vergleichen sich alle."
],
"contra": [
"Man nimmt sich Zeit zum Nachdenken.",
"Auch kleine Erfolge zählen.",
"Gemeinsame Vorsätze verbinden.",
"Ohne Ziel ändert sich oft gar nichts."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"1 Minute vorbereiten: 2 Argumente und 1 mögliches Gegenargument notieren.",
"Eröffnung: jede Seite 1 Minute.",
"Freie Runde 3 Minuten: Gegenargumente entkräften, nachfragen.",
"Moderation fasst zusammen. Dann Rollen tauschen."
]
},
"challenge": [
{
"frage": "Verteidige gute Vorsätze 90 Sekunden – auch wenn du anders denkst.",
"hilfe": [
"Ein wichtiger Grund ist …",
"Außerdem …",
"Natürlich …, trotzdem …"
]
},
{
"frage": "Fasse die Debatte in 90 Sekunden fair zusammen.",
"hilfe": [
"Die eine Seite meint …",
"Die andere Seite sagt …",
"Am stärksten fand ich …"
]
}
],
"quiz": [
{
"q": "Was hilft beim Durchhalten?",
"o": [
"kleine Schritte und feste Zeiten",
"sehr große Ziele",
"gar kein Plan"
],
"r": 0,
"anschluss": "Welchen kleinen Schritt machst du diese Woche?"
},
{
"q": "Wo steht „auf“ bei „aufgeben“ im Hauptsatz?",
"o": [
"am Ende",
"am Anfang",
"nach dem Subjekt"
],
"r": 0,
"anschluss": "Sag einen Satz mit „aufgeben“."
},
{
"q": "Wie entkräftet man ein Gegenargument?",
"o": [
"Das stimmt zwar, aber …",
"Das ist dumm.",
"Egal."
],
"r": 0,
"anschluss": "Entkräfte ein Argument der anderen Seite!"
},
{
"q": "Was kommt nach „außerdem“?",
"o": [
"sofort das Verb",
"das Verb am Ende",
"kein Verb"
],
"r": 0,
"anschluss": "Sag einen Satz mit „außerdem“."
}
]
},
"bc": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Differenziert argumentieren, abwägen, moderieren und zusammenfassen",
"redemittel": [
{
"funktion": "Differenziert Stellung nehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich vertrete die Ansicht, dass</m> …",
"erkl": "Formell und klar.",
"bsp": "Ich vertrete die Ansicht, dass Freiheit hier wichtiger ist."
},
{
"s": "<m>Es kommt darauf an, ob</m> …",
"erkl": "Zeigt: Die Antwort hat Bedingungen. Verb am Ende.",
"bsp": "Es kommt darauf an, ob man es langfristig betrachtet."
},
{
"s": "<m>Grundsätzlich</m> …, <m>allerdings</m> …",
"erkl": "Erst die Regel, dann die Einschränkung.",
"bsp": "Grundsätzlich bin ich dafür, allerdings nicht ohne Ausnahmen."
}
]
},
{
"funktion": "Abwägen und gewichten",
"farbe": "gold",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits</m> …",
"erkl": "Beide Seiten zeigen. Nach beiden Wörtern: Verb auf Platz 2.",
"bsp": "Einerseits spart man Zeit, andererseits verliert man Kontakt."
},
{
"s": "<m>Entscheidend ist meiner Ansicht nach</m> …",
"erkl": "Das wichtigste Argument hervorheben.",
"bsp": "Entscheidend ist meiner Ansicht nach die Wirkung auf die Umwelt."
},
{
"s": "<m>Dieses Argument greift zu kurz, weil</m> …",
"erkl": "Ein Argument als unvollständig zeigen.",
"bsp": "Dieses Argument greift zu kurz, weil es die Kosten ignoriert."
}
]
},
{
"funktion": "Einwände entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Dem kann man entgegenhalten, dass</m> …",
"erkl": "Elegant widersprechen.",
"bsp": "Dem kann man entgegenhalten, dass die Zahlen etwas anderes zeigen."
},
{
"s": "<m>Das mag sein, ändert aber nichts daran, dass</m> …",
"erkl": "Zugeben – und trotzdem beim Punkt bleiben.",
"bsp": "Das mag sein, ändert aber nichts daran, dass es unfair ist."
},
{
"s": "<m>Da muss ich widersprechen:</m> …",
"erkl": "Direkt, aber sachlich.",
"bsp": "Da muss ich widersprechen: Das stimmt so nicht."
}
]
},
{
"funktion": "Moderieren und zusammenfassen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Halten wir fest:</m> …",
"erkl": "Zwischenstand zusammenfassen.",
"bsp": "Halten wir fest: Beide Seiten wollen eine faire Lösung."
},
{
"s": "<m>Lass uns beim Thema bleiben.</m>",
"erkl": "Die Debatte zurückholen.",
"bsp": "Lass uns beim Thema bleiben – wir waren bei den Kosten."
},
{
"s": "<m>Möchtest du direkt darauf antworten?</m>",
"erkl": "Das Wort weitergeben.",
"bsp": "Maria, möchtest du direkt darauf antworten?"
}
]
}
],
"merk": "Gut debattieren heißt abwägen: Einerseits … andererseits … – Bedingungen nennen (Es kommt darauf an, ob …) und Einwände sachlich entkräften.",
"tipp": "Benutze Fakten mit Quelle („Laut Statistischem Bundesamt …“). Das macht dein Argument viel stärker als „Ich habe gehört …“.",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person moderiert, zwei diskutieren 2 Minuten. Die moderierende Person muss 2 Sätze von der Folie benutzen."
],
"dialog": [
"Spielt die Debatte weiter – mit einer Publikumsfrage am Schluss."
]
},
"titel": "Gute Vorsätze – sinnvoll oder sinnlos?",
"emoji": "🎆",
"intro": "Mehr Sport, weniger Handy, endlich Deutsch lernen? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort-ki/feuerwerk.webp",
"titelZuruf": "Und dein Vorsatz?",
"einstieg": {
"bild": "bilder/wort-ki/feuerwerk.webp",
"frage": "Blitzumfrage: Macht ihr gute Vorsätze für das neue Jahr?",
"o": [
"Ja, jedes Jahr",
"Nein, nie",
"Ich habe welche, aber ich halte sie nicht"
],
"aufloesung": "Hier gibt es kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Sind gute Vorsätze sinnvoll?",
"glossar": {
"Selbstoptimierung": {
"e": "📈",
"t": "Der Wunsch, sich selbst ständig zu verbessern – körperlich, beruflich, mental."
},
"Neuanfangs-Effekt": {
"e": "🗓️",
"t": "Besondere Daten (Neujahr, Geburtstag, Montag) motivieren Menschen, etwas Neues zu beginnen."
},
"Rückfall": {
"e": "↩️",
"t": "Man fällt in alte Gewohnheiten zurück."
}
},
"dach": [
"Psychologen nennen es den <g>Neuanfangs-Effekt</g>: Daten wie Neujahr motivieren, weil sie einen Schnitt markieren.",
"Gleichzeitig scheitern viele Vorsätze schon in den ersten Wochen – oft, weil sie zu vage oder zu ehrgeizig sind.",
"Ein <g>Rückfall</g> gilt in der Verhaltensforschung als normal; entscheidend ist, ob man wieder einsteigt.",
"Kritiker sehen Vorsätze als Teil eines gesellschaftlichen Drucks zur <g>Selbstoptimierung</g>."
],
"dreiB": {
"beispiel": [
"Vorsätze sind nur dann sinnvoll, wenn sie <b>konkret und messbar</b> sind.",
"<b>Vage Ziele</b> wie „gesünder leben“ lassen sich kaum überprüfen.",
"Wer sich vornimmt, <b>dreimal pro Woche</b> 20 Minuten zu laufen, weiß genau, ob er es geschafft hat."
],
"themen": [
"Selbstoptimierung",
"Neuanfangs-Effekt",
"Rückfälle",
"Social Media und Vergleiche"
],
"bilder": [
"bilder/wort-ki/feuerwerk.webp",
"bilder/wort-ki/sport.webp",
"bilder/lesen/sport.webp"
]
},
"satzbau": {
"titel": "Abwägen und Bedingungen nennen",
"bauplan": [
{
"satz": [
[
"Es kommt darauf an,",
"pron"
],
[
"ob",
"pron"
],
[
"die Ziele",
"nomen"
],
[
"realistisch",
""
],
[
"sind.",
"verb"
]
],
"regel": "ob → das Verb am Ende."
},
{
"satz": [
[
"Einerseits",
"pron"
],
[
"motivieren",
"verb"
],
[
"Vorsätze,",
"nomen"
],
[
"andererseits",
"pron"
],
[
"erzeugen",
"verb"
],
[
"sie",
"nomen"
],
[
"Druck.",
""
]
],
"regel": "einerseits / andererseits + Verb sofort."
}
],
"saetze": [
{
"teile": [
[
"Dem kann man entgegenhalten,",
"pron"
],
[
"dass",
"pron"
],
[
"Rückfälle",
"nomen"
],
[
"normal",
""
],
[
"sind.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Grundsätzlich bin ich dafür,",
"pron"
],
[
"allerdings",
"pron"
],
[
"sollten",
"verb"
],
[
"Ziele",
"nomen"
],
[
"messbar sein.",
"verb"
]
],
"hilfe": "allerdings + Verb sofort"
},
{
"teile": [
[
"Dieses Argument greift zu kurz,",
"pron"
],
[
"weil",
"pron"
],
[
"es",
"nomen"
],
[
"den Neuanfangs-Effekt",
""
],
[
"ignoriert.",
"verb"
]
],
"hilfe": "weil: Verb am Ende"
},
{
"teile": [
[
"Entscheidend ist meiner Ansicht nach,",
"pron"
],
[
"ob",
"pron"
],
[
"man",
"nomen"
],
[
"wieder",
""
],
[
"einsteigt.",
"verb"
]
],
"hilfe": "trennbares Verb im Nebensatz: zusammen am Ende"
}
],
"legende": [
[
"Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Ein Radio-Gespräch am Neujahrsmorgen.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich vertrete die Ansicht, dass</m> Vorsätze vor allem ein Geschäft der Fitness- und App-Branche sind."
},
{
"wer": "B",
"t": "<m>Dem kann man entgegenhalten, dass</m> der Neuanfangs-Effekt gut belegt ist."
},
{
"wer": "A",
"t": "<m>Das mag sein, ändert aber nichts daran, dass</m> die meisten schnell scheitern."
},
{
"wer": "B",
"t": "<m>Es kommt darauf an, ob</m> man Scheitern als Ende sieht – oder als Teil des Prozesses."
},
{
"wer": "A",
"t": "<m>Halten wir fest:</m> Wir sind uns einig, dass unrealistische Ziele niemandem helfen."
}
]
},
"wassagen": [
{
"situation": "Welche Aussage ist differenziert?",
"o": [
"„Vorsätze sind Quatsch.“",
"„Vorsätze helfen, sofern sie konkret sind und Rückfälle eingeplant werden.“",
"„Ich mache nie Vorsätze.“"
],
"r": 1,
"warum": "Eine Bedingung (sofern …) macht die Aussage differenziert."
},
{
"situation": "Trennbares Verb im Nebensatz – was ist richtig?",
"o": [
"„…, ob man wieder einsteigt.“",
"„…, ob man steigt wieder ein.“",
"„…, ob man ein wieder steigt.“"
],
"r": 0,
"warum": "Im Nebensatz steht das trennbare Verb zusammen am Ende: einsteigt."
},
{
"situation": "Jemand sagt: „Das war schon immer so.“ Wie reagierst du am besten?",
"o": [
"„Stimmt, dann ist es entschieden.“",
"„Das ist ein Totschlagargument. Was spricht inhaltlich dafür?“",
"„So ein Unsinn.“"
],
"r": 1,
"warum": "Benenne das Totschlagargument und frag nach Inhalten – sachlich, ohne anzugreifen."
},
{
"situation": "Was ist korrekt?",
"o": [
"„Dem kann man entgegenhalten, dass die Kosten steigen.“",
"„Dem kann man entgegenhalten, dass steigen die Kosten.“",
"„Dagegen kann man halten, die Kosten steigen.“"
],
"r": 0,
"warum": "Nebensatz mit „dass“: Das Verb steht am Ende."
}
],
"puzzle": [
[
"Es kommt darauf an,",
"ob die Ziele realistisch sind."
],
[
"Einerseits motivieren Vorsätze,",
"andererseits erzeugen sie Druck."
],
[
"Dieses Argument greift zu kurz,",
"weil es Rückfälle nicht berücksichtigt."
],
[
"Grundsätzlich bin ich dafür,",
"allerdings nur mit messbaren Zielen."
]
],
"rollen": [
{
"titel": "Talkshow: Der Zwang zur Selbstoptimierung",
"bild": "bilder/landeskunde/puenktlich-rp-homeoffice.webp",
"a": "Du bist Coach und verteidigst klare Jahresziele.",
"b": "Du bist Soziologin und kritisierst den Optimierungsdruck.",
"ziel": "Eine dritte Person moderiert. Am Ende fasst sie zusammen.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Dem kann man entgegenhalten, dass …",
"Halten wir fest: …",
"Möchtest du direkt darauf antworten?"
]
},
{
"titel": "Die Firma und das Gesundheitsprogramm",
"bild": "bilder/beruf/buero.jpg",
"a": "Du leitest die Personalabteilung und willst ein Neujahrs-Gesundheitsprogramm einführen.",
"b": "Du vertrittst den Betriebsrat und hast Bedenken (Privatsphäre, Druck).",
"ziel": "Verhandelt: Unter welchen Bedingungen ist das Programm in Ordnung?",
"hilfe": [
"Grundsätzlich …, allerdings …",
"Es kommt darauf an, ob …",
"Das mag sein, allerdings …"
]
}
],
"fragen": [
{
"q": "Ist Selbstoptimierung Freiheit oder Zwang?",
"folge": [
"Welche Rolle spielen soziale Medien?",
"Wo ziehst du die Grenze?"
],
"antw": [
"Einerseits …, andererseits …",
"Entscheidend ist meiner Ansicht nach …"
]
},
{
"q": "Gibt es Rituale des Neuanfangs in deiner Kultur?",
"folge": [
"Wie unterscheiden sie sich von Vorsätzen?",
"Was könnten Deutsche davon lernen?"
],
"antw": [
"Grundsätzlich …, allerdings …",
"Es kommt darauf an, ob …"
]
}
],
"debatte": {
"these": "Neujahrsvorsätze sind ein Ausdruck gesellschaftlichen Optimierungsdrucks und sollten abgeschafft werden.",
"bildPro": "bilder/wort-ki/feuerwerk.webp",
"bildContra": "bilder/wort-ki/sport.webp",
"pro": [
"Sie erzeugen Schuldgefühle, wenn sie scheitern.",
"Sie folgen oft Idealen aus Werbung und Social Media.",
"Veränderung braucht keinen Stichtag."
],
"contra": [
"Der Neuanfangs-Effekt kann echte Veränderung anstoßen.",
"Niemand wird gezwungen – es ist eine freie Entscheidung.",
"Konkrete Ziele fördern Selbstwirksamkeit."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"Eröffnungsplädoyer: jede Seite 90 Sekunden.",
"Kreuzverhör: Jede Seite stellt der anderen 2 kritische Fragen.",
"Freie Runde 3 Minuten – die Moderation achtet auf Zeit und Thema.",
"Schlussplädoyer: je 30 Sekunden. Moderation fasst zusammen: „Halten wir fest …“"
]
},
"challenge": [
{
"frage": "Moderiere 90 Sekunden: Fasse beide Seiten fair zusammen und stell eine Schlussfrage.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Die entscheidende Frage ist …"
]
},
{
"frage": "Wechsel die Seite: Vertritt 90 Sekunden die Position, die du nicht teilst.",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"quiz": [
{
"q": "Was beschreibt der „Neuanfangs-Effekt“?",
"o": [
"Besondere Daten motivieren zu Veränderungen",
"Man vergisst alles im Januar",
"Neue Produkte verkaufen sich besser"
],
"r": 0,
"anschluss": "Welches Datum motiviert dich?"
},
{
"q": "Wie gilt ein Rückfall in der Verhaltensforschung?",
"o": [
"als normal",
"als Beweis für Scheitern",
"als selten"
],
"r": 0,
"anschluss": "Wie gehst du mit Rückfällen um?"
},
{
"q": "Was ist ein Totschlagargument?",
"o": [
"Ein Satz, der die Diskussion beendet, ohne etwas zu beweisen",
"Ein sehr gutes Argument",
"Ein Argument mit Zahlen"
],
"r": 0,
"anschluss": "Kennst du ein typisches Totschlagargument?"
},
{
"q": "Womit fasst man als Moderator zusammen?",
"o": [
"Halten wir fest: …",
"Ruhe bitte!",
"Ich habe gewonnen."
],
"r": 0,
"anschluss": "Fasse die Debatte in einem Satz zusammen."
}
]
}
},
"debatte-bargeld": {
"ab": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Meinung sagen, mit „weil“ begründen, zustimmen und widersprechen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich finde</m>, …",
"erkl": "Der einfachste Start: Ich finde + deine Meinung. Danach normaler Satz: Verb auf Platz 2.",
"bsp": "Ich finde, das ist eine gute Idee.",
"var": [
"Ich denke, …",
"Ich glaube, …"
]
},
{
"s": "<m>Meiner Meinung nach</m> ist …",
"erkl": "Achtung: Danach kommt sofort das Verb!",
"bsp": "Meiner Meinung nach ist das zu teuer.",
"merk": "Meiner Meinung nach IST … – nicht: Meiner Meinung nach ich finde …"
},
{
"s": "<m>Für mich ist</m> … wichtig.",
"erkl": "Sag, was dir persönlich wichtig ist.",
"bsp": "Für mich ist der Preis wichtig."
}
]
},
{
"funktion": "Begründen und Beispiel geben",
"farbe": "gold",
"items": [
{
"s": "…, <m>weil</m> …",
"erkl": "Nach „weil“ steht das Verb am Ende.",
"bsp": "Ich bin dafür, weil es praktisch ist."
},
{
"s": "…, <m>denn</m> …",
"erkl": "Nach „denn“ bleibt die normale Wortstellung.",
"bsp": "Ich bin dagegen, denn es ist teuer."
},
{
"s": "<m>Zum Beispiel</m> …",
"erkl": "Jetzt kommt dein Beispiel aus dem Leben. Danach: Verb auf Platz 2.",
"bsp": "Zum Beispiel habe ich letzte Woche …"
}
]
},
{
"funktion": "Zustimmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das stimmt.</m>",
"erkl": "Kurz und klar.",
"bsp": "Das stimmt, das ist praktisch."
},
{
"s": "<m>Ich bin deiner Meinung.</m>",
"erkl": "Du denkst das Gleiche.",
"bsp": "Ich bin deiner Meinung. Das ist zu teuer.",
"merk": "NICHT: Ich bin einverstanden mit dir."
},
{
"s": "<m>Genau!</m> Das finde ich auch.",
"erkl": "Locker und freundlich.",
"bsp": "Genau! Das finde ich auch."
}
]
},
{
"funktion": "Widersprechen – freundlich",
"farbe": "rot",
"items": [
{
"s": "<m>Das sehe ich anders.</m>",
"erkl": "Höflich nein sagen.",
"bsp": "Das sehe ich anders. Für mich ist das nicht wichtig."
},
{
"s": "<m>Ja, aber</m> …",
"erkl": "Erst zustimmen, dann dein Argument.",
"bsp": "Ja, aber das kostet viel Geld."
},
{
"s": "<m>Ich bin nicht deiner Meinung</m>, weil …",
"erkl": "Klar, aber nicht unhöflich.",
"bsp": "Ich bin nicht deiner Meinung, weil das zu lange dauert."
}
]
}
],
"merk": "Ein gutes Argument = Behauptung + Begründung (weil …) + Beispiel. Widersprich immer freundlich: „Das sehe ich anders, weil …“",
"tipp": "Hör gut zu, bevor du antwortest. Wiederhole kurz, was die andere Person gesagt hat: „Du meinst also, …“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person sagt eine Meinung. Die nächste stimmt zu ODER widerspricht – mit einem Satz von der Folie."
],
"dialog": [
"Lest den Dialog noch einmal – aber die andere Person gewinnt am Ende! Ändert die letzte Zeile."
]
},
"titel": "Bargeld oder Karte?",
"emoji": "💶",
"intro": "Münzen im Portemonnaie oder Handy an die Kasse? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort/bargeld.jpg",
"titelZuruf": "Bar oder mit Karte?",
"einstieg": {
"bild": "bilder/wort/bargeld.jpg",
"frage": "Blitzumfrage: Wie bezahlt ihr beim Bäcker?",
"o": [
"Bar",
"Mit Karte",
"Mit dem Handy"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Bargeld oder Karte – was ist besser?",
"glossar": {
"Bargeld": {
"e": "💶",
"t": "Geld in Münzen und Scheinen."
},
"Kartenzahlung": {
"e": "💳",
"t": "Man bezahlt mit der Bankkarte oder Kreditkarte."
},
"Kleingeld": {
"e": "🪙",
"t": "Münzen, zum Beispiel 10 Cent, 50 Cent, 1 Euro."
}
},
"dach": [
"In Deutschland bezahlen viele Menschen gern mit <g>Bargeld</g> – besonders beim Bäcker oder auf dem Markt.",
"Seit 2025 bezahlen die Menschen aber zum ersten Mal öfter ohne Bargeld als mit Bargeld.",
"Immer mehr Leute bezahlen mit dem Handy.",
"Aber Achtung: Manche Geschäfte nehmen keine <g>Kartenzahlung</g>. Dann braucht man <g>Kleingeld</g>."
],
"dreiB": {
"beispiel": [
"Ich bezahle lieber <b>mit Karte</b>.",
"<b>Weil</b> es schneller geht.",
"<b>Zum Beispiel</b> muss ich im Supermarkt kein Kleingeld suchen."
],
"themen": [
"Beim Bäcker",
"Im Restaurant",
"Auf dem Flohmarkt",
"Im Urlaub"
],
"bilder": [
"bilder/wort-ki/girokarte.webp",
"bilder/wort-ki/ec-karte.webp",
"bilder/tabu/portemonnaie.jpg"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich finde,",
"pron"
],
[
"Bargeld",
"nomen"
],
[
"ist",
"verb"
],
[
"sicherer.",
""
]
],
"regel": "Ich finde, + normaler Satz: das Verb steht auf Platz 2."
},
{
"satz": [
[
"…,",
""
],
[
"weil",
"pron"
],
[
"ich",
"nomen"
],
[
"so",
""
],
[
"sparen",
""
],
[
"kann.",
"verb"
]
],
"regel": "weil → das Verb geht ans Ende!"
}
],
"saetze": [
{
"teile": [
[
"Ich bezahle gern bar,",
"pron"
],
[
"weil",
"pron"
],
[
"ich",
"nomen"
],
[
"mein Geld",
""
],
[
"sehe.",
"verb"
]
],
"hilfe": "Verb ans Ende!"
},
{
"teile": [
[
"Ich finde,",
"pron"
],
[
"die Karte",
"nomen"
],
[
"ist",
"verb"
],
[
"praktischer.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich bezahle mit dem Handy,",
"pron"
],
[
"denn",
"pron"
],
[
"das",
"nomen"
],
[
"geht",
"verb"
],
[
"schnell.",
""
]
],
"hilfe": "denn: Verb auf Platz 2"
},
{
"teile": [
[
"Beim Bäcker",
"pron"
],
[
"bezahle",
"verb"
],
[
"ich",
"nomen"
],
[
"immer",
""
],
[
"bar.",
""
]
],
"hilfe": "Verb auf Platz 2"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Ali und Sara sind im Café. Die Rechnung kommt.",
"zeilen": [
{
"wer": "A",
"t": "Ich bezahle mit Karte. <m>Ich finde</m>, das ist einfacher."
},
{
"wer": "B",
"t": "Oh, hier steht: „Nur Barzahlung“."
},
{
"wer": "A",
"t": "Echt? Das ist doch nicht modern!"
},
{
"wer": "B",
"t": "<m>Das sehe ich anders.</m> Ich bezahle gern bar, <m>weil</m> ich dann weiß, wie viel Geld ich noch habe."
},
{
"wer": "A",
"t": "<m>Ja, aber</m> mit der Karte sehe ich alles in der App."
},
{
"wer": "B",
"t": "<m>Das stimmt.</m> Aber heute habe ich Bargeld – ich lade dich ein!"
}
]
},
"wassagen": [
{
"situation": "Welches Argument ist am stärksten?",
"o": [
"„Bargeld ist gut.“",
"„Bargeld ist gut, weil ich so mein Geld besser sehe. Zum Beispiel spare ich so jeden Monat 50 Euro.“",
"„Bargeld, ja!“"
],
"r": 1,
"warum": "Behauptung + Begründung + Beispiel."
},
{
"situation": "Du bist im Restaurant. Was fragst du?",
"o": [
"„Kann ich mit Karte bezahlen?“",
"„Ich will Karte.“",
"„Karte geht?“"
],
"r": 0,
"warum": "„Kann ich … bezahlen?“ ist höflich und richtig."
},
{
"situation": "Du denkst das Gleiche wie deine Freundin. Was sagst du?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich bin deiner Meinung.“",
"„Ich habe Meinung.“"
],
"r": 1,
"warum": "Richtig: Ich bin deiner Meinung. „Einverstanden mit dir“ sagt man nicht."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Meiner Meinung nach ich finde das gut.“",
"„Meiner Meinung nach ist das gut.“",
"„Meiner Meinung nach das ist gut.“"
],
"r": 1,
"warum": "Nach „Meiner Meinung nach“ kommt sofort das Verb: ist."
}
],
"puzzle": [
[
"Ich bezahle lieber bar,",
"weil ich so mein Geld sehe."
],
[
"Mit der Karte geht",
"das Bezahlen schneller."
],
[
"Das sehe ich anders,",
"denn Bargeld kann man verlieren."
],
[
"Kann ich hier",
"mit Karte bezahlen?"
]
],
"rollen": [
{
"titel": "Auf dem Flohmarkt",
"bild": "bilder/tabu/portemonnaie.jpg",
"a": "Du verkaufst alte Bücher. Du nimmst nur Bargeld.",
"b": "Du willst ein Buch kaufen, aber du hast nur deine Karte.",
"ziel": "Findet eine Lösung! Jeder sagt seine Meinung mit „weil“.",
"hilfe": [
"Ich nehme nur Bargeld, weil …",
"Ich habe leider nur meine Karte.",
"Gibt es hier einen Geldautomaten?",
"Okay, dann …"
]
},
{
"titel": "Die Rechnung im Restaurant",
"bild": "bilder/wort-ki/trinkgeld.webp",
"a": "Du bist Kellnerin. Die Kartenmaschine ist kaputt.",
"b": "Du bist Gast und hast kein Bargeld dabei.",
"ziel": "Sprecht höflich. Wie bezahlt der Gast?",
"hilfe": [
"Es tut mir leid, aber …",
"Kann ich mit Karte bezahlen?",
"Wo ist der nächste Geldautomat?",
"Kein Problem."
]
}
],
"fragen": [
{
"q": "Wie viel Bargeld hast du gerade dabei?",
"folge": [
"Wo bezahlst du immer bar?",
"Wo bezahlst du immer mit Karte?"
],
"antw": [
"Ich habe ungefähr … dabei.",
"Beim … bezahle ich immer …, weil …"
]
},
{
"q": "Wie bezahlt man in deinem Land?",
"folge": [
"Ist das anders als in Deutschland?",
"Was hat dich in Deutschland überrascht?"
],
"antw": [
"In meinem Land bezahlen viele …",
"In Deutschland war ich überrascht, weil …"
]
}
],
"debatte": {
"these": "Bargeld ist besser als Karte.",
"bildPro": "bilder/wort/bargeld.jpg",
"bildContra": "bilder/wort-ki/girokarte.webp",
"pro": [
"Man sieht, wie viel Geld man noch hat.",
"Es funktioniert auch ohne Internet und Strom.",
"Niemand weiß, was ich kaufe.",
"Kinder lernen mit Geld umzugehen."
],
"contra": [
"Mit Karte geht es schneller.",
"Man braucht kein Kleingeld.",
"Wenn man die Karte verliert, kann man sie sperren.",
"Man sieht alles in der App."
],
"ablauf": [
"Rollen verteilen: eine Person dafür, eine dagegen, eine moderiert.",
"1 Minute vorbereiten: Jede Seite wählt 2 Argumente von ihrer Karte.",
"Jede Seite spricht 1 Minute (3-B-Regel!).",
"Die Moderation fragt: „Was sagst du dazu?“ – jede Seite antwortet einmal.",
"Rollen tauschen und noch einmal."
]
},
"challenge": [
{
"frage": "Überzeuge uns in 90 Sekunden: Bargeld oder Karte?",
"hilfe": [
"Ich finde …",
"weil …",
"zum Beispiel …",
"Deshalb …"
]
},
{
"frage": "Erzähl: Wann hattest du ein Problem mit Geld oder Bezahlen?",
"hilfe": [
"vergessen",
"kaputt",
"kein Kleingeld",
"zum Glück"
]
}
],
"quiz": [
{
"q": "Was ist Kleingeld?",
"o": [
"Münzen",
"Kreditkarten",
"100-Euro-Scheine"
],
"r": 0,
"anschluss": "Hast du gerade Kleingeld dabei?"
},
{
"q": "Was passierte 2025 in Deutschland zum ersten Mal?",
"o": [
"Man bezahlte öfter ohne Bargeld als mit Bargeld.",
"Man schaffte Bargeld ab.",
"Man bezahlte nur noch bar."
],
"r": 0,
"anschluss": "Hat dich das überrascht?"
},
{
"q": "Was sind die 3 B?",
"o": [
"Behauptung, Begründung, Beispiel",
"Baum, Brot, Butter",
"bitte, bitte, bitte"
],
"r": 0,
"anschluss": "Sag ein Argument mit allen 3 B!"
},
{
"q": "Was ist ein höflicher Widerspruch?",
"o": [
"Das sehe ich anders.",
"Quatsch!",
"Du bist falsch."
],
"r": 0,
"anschluss": "Widersprich jetzt jemandem höflich!"
}
]
},
"bb": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Argumente aufbauen, Gegenargumente entkräften, nachfragen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bin der Meinung, dass</m> …",
"erkl": "Nach „dass“ steht das Verb am Ende.",
"bsp": "Ich bin der Meinung, dass das sinnvoll ist."
},
{
"s": "<m>Ich bin davon überzeugt, dass</m> …",
"erkl": "Stärker: Du bist dir sehr sicher.",
"bsp": "Ich bin davon überzeugt, dass das die Zukunft ist."
},
{
"s": "<m>Für mich steht fest:</m> …",
"erkl": "Klar und deutlich.",
"bsp": "Für mich steht fest: Das ist keine gute Lösung."
}
]
},
{
"funktion": "Argumente aufbauen",
"farbe": "gold",
"items": [
{
"s": "<m>Ein wichtiger Grund ist, dass</m> …",
"erkl": "So startest du ein Argument.",
"bsp": "Ein wichtiger Grund ist, dass man Zeit spart."
},
{
"s": "<m>Außerdem</m> …",
"erkl": "Noch ein Argument. Danach kommt sofort das Verb.",
"bsp": "Außerdem ist es billiger."
},
{
"s": "<m>Das sieht man zum Beispiel daran, dass</m> …",
"erkl": "Dein Beispiel einleiten.",
"bsp": "Das sieht man zum Beispiel daran, dass viele Leute das so machen."
}
]
},
{
"funktion": "Gegenargument entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Das stimmt zwar, aber</m> …",
"erkl": "Erst etwas zugeben, dann dein stärkeres Argument.",
"bsp": "Das stimmt zwar, aber auf Dauer ist es teurer."
},
{
"s": "<m>Natürlich</m> …, <m>trotzdem</m> …",
"erkl": "Nach „trotzdem“ kommt das Verb.",
"bsp": "Natürlich ist es bequem, trotzdem finde ich es falsch."
},
{
"s": "<m>Das überzeugt mich nicht, weil</m> …",
"erkl": "Höflich, aber deutlich widersprechen.",
"bsp": "Das überzeugt mich nicht, weil es dafür keine Beweise gibt."
}
]
},
{
"funktion": "Nachfragen und unterbrechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz unterbrechen?</m>",
"erkl": "Höflich ins Gespräch kommen.",
"bsp": "Darf ich kurz unterbrechen? Das ist ein wichtiger Punkt."
},
{
"s": "<m>Habe ich dich richtig verstanden, dass</m> …?",
"erkl": "Prüfen, ob du richtig verstanden hast.",
"bsp": "Habe ich dich richtig verstanden, dass du ganz dagegen bist?"
},
{
"s": "<m>Was meinst du genau mit</m> …?",
"erkl": "Um eine Erklärung bitten.",
"bsp": "Was meinst du genau mit „unfair“?"
}
]
}
],
"merk": "Behauptung – Begründung – Beispiel. Und dann: Gegenargument nennen und entkräften („Das stimmt zwar, aber …“).",
"tipp": "Wer nachfragt, gewinnt Zeit und zeigt, dass er zuhört: „Habe ich dich richtig verstanden, dass …?“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Kettenspiel: Jede Person nimmt einen anderen Satz von der Folie und antwortet auf die Person davor."
],
"dialog": [
"Spielt den Dialog weiter: Wer findet das stärkste letzte Argument?"
]
},
"titel": "Bargeld oder Karte?",
"emoji": "💶",
"intro": "Münzen im Portemonnaie oder Handy an die Kasse? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort/bargeld.jpg",
"titelZuruf": "Bar oder mit Karte?",
"einstieg": {
"bild": "bilder/wort/bargeld.jpg",
"frage": "Blitzumfrage: Wie bezahlt ihr beim Bäcker?",
"o": [
"Bar",
"Mit Karte",
"Mit dem Handy"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Bargeld oder Karte – was ist besser?",
"glossar": {
"Privatsphäre": {
"e": "🔒",
"t": "Das, was nur dich etwas angeht und was andere nicht wissen sollen."
},
"Akzeptanz": {
"e": "✅",
"t": "Hier: Ein Geschäft nimmt eine Zahlungsart an."
},
"Ausgabenüberblick": {
"e": "📊",
"t": "Man weiß, wie viel Geld man ausgegeben hat."
}
},
"dach": [
"Laut Bundesbank wurden 2025 zum ersten Mal mehr als die Hälfte der Einkäufe bargeldlos bezahlt.",
"Trotzdem ist Bargeld an der Ladenkasse immer noch das am häufigsten genutzte Zahlungsmittel.",
"Mobiles Bezahlen mit dem Smartphone wächst schnell.",
"Die große Mehrheit der Befragten findet es wichtig, dass man weiter bar bezahlen kann – auch wegen der <g>Privatsphäre</g> und dem guten <g>Ausgabenüberblick</g>.",
"Die <g>Akzeptanz</g> ist nicht überall gleich: Mal fehlt das Kartengerät, mal nimmt ein Laden kein Bargeld."
],
"dreiB": {
"beispiel": [
"Ich bin der Meinung, dass man <b>Bargeld nicht abschaffen</b> darf.",
"<b>Ein wichtiger Grund ist</b>, dass ältere Menschen sonst ausgeschlossen werden.",
"<b>Das sieht man zum Beispiel daran</b>, dass meine Oma kein Online-Banking hat."
],
"themen": [
"Privatsphäre",
"Schnelligkeit",
"Sicherheit bei Diebstahl",
"Ältere Menschen"
],
"bilder": [
"bilder/wort/bargeld.jpg",
"bilder/wort-ki/geldautomat.webp",
"bilder/wort-ki/ec-karte.webp"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich bin der Meinung,",
"pron"
],
[
"dass",
"pron"
],
[
"Bargeld",
"nomen"
],
[
"wichtig",
""
],
[
"bleibt.",
"verb"
]
],
"regel": "dass → das Verb geht ans Ende."
},
{
"satz": [
[
"Außerdem",
"pron"
],
[
"schützt",
"verb"
],
[
"Bargeld",
"nomen"
],
[
"die Privatsphäre.",
""
]
],
"regel": "Außerdem + Verb sofort danach."
}
],
"saetze": [
{
"teile": [
[
"Das stimmt zwar,",
"pron"
],
[
"aber",
"pron"
],
[
"mit Karte",
"nomen"
],
[
"geht",
"verb"
],
[
"es schneller.",
""
]
],
"hilfe": "aber: Verb auf Platz 2"
},
{
"teile": [
[
"Natürlich ist Bargeld praktisch,",
"pron"
],
[
"trotzdem",
"pron"
],
[
"zahle",
"verb"
],
[
"ich",
"nomen"
],
[
"lieber",
""
],
[
"mit dem Handy.",
""
]
],
"hilfe": "trotzdem + Verb sofort"
},
{
"teile": [
[
"Ein wichtiger Grund ist,",
"pron"
],
[
"dass",
"pron"
],
[
"man",
"nomen"
],
[
"die Ausgaben",
""
],
[
"sieht.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich bin davon überzeugt,",
"pron"
],
[
"dass",
"pron"
],
[
"Bargeld",
"nomen"
],
[
"nicht",
""
],
[
"verschwindet.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Zwei Nachbarn treffen sich vor dem Supermarkt.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich bin der Meinung, dass</m> wir Bargeld bald gar nicht mehr brauchen."
},
{
"wer": "B",
"t": "<m>Das stimmt zwar</m> für junge Leute, <m>aber</m> meine Mutter bezahlt nur bar."
},
{
"wer": "A",
"t": "<m>Natürlich</m> gibt es Ausnahmen, <m>trotzdem</m> ist die Karte schneller und hygienischer."
},
{
"wer": "B",
"t": "<m>Habe ich dich richtig verstanden, dass</m> du Bargeld abschaffen willst?"
},
{
"wer": "A",
"t": "Nein, nicht abschaffen. Aber jeder Laden sollte Karten akzeptieren."
},
{
"wer": "B",
"t": "<m>Ein wichtiger Grund</m> für Bargeld <m>ist</m> für mich die Privatsphäre. Die Bank muss nicht alles wissen."
}
]
},
"wassagen": [
{
"situation": "Welche Antwort entkräftet „Karte ist schneller“ am besten?",
"o": [
"„Nein.“",
"„Das stimmt zwar, aber wenn das Internet ausfällt, hilft nur Bargeld.“",
"„Ich mag Münzen.“"
],
"r": 1,
"warum": "Zugeben und dann ein stärkeres Argument."
},
{
"situation": "Was ist die richtige Frage?",
"o": [
"„Nehmen Sie auch Karte?“",
"„Nehmen Sie Karte auch?“",
"„Sie nehmen Karte?“"
],
"r": 0,
"warum": "Ja/Nein-Frage: Verb auf Platz 1 – „Nehmen Sie auch Karte?“"
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Außerdem man spart Zeit.“",
"„Außerdem spart man Zeit.“",
"„Außerdem, man Zeit spart.“"
],
"r": 1,
"warum": "Nach „außerdem“ kommt sofort das Verb: spart man."
},
{
"situation": "Typischer Fehler: Was sagt man richtig?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich stimme dir zu.“",
"„Ich bin mit dir Meinung.“"
],
"r": 1,
"warum": "Ich stimme dir zu / Ich bin deiner Meinung. „Einverstanden“ benutzt man für Vorschläge: „Einverstanden, so machen wir das.“"
}
],
"puzzle": [
[
"Ich bin der Meinung, dass",
"Bargeld wichtig bleibt."
],
[
"Das stimmt zwar,",
"aber mit Karte geht es schneller."
],
[
"Natürlich ist Bargeld praktisch,",
"trotzdem zahle ich lieber mit dem Handy."
],
[
"Außerdem schützt Bargeld",
"die Privatsphäre."
]
],
"rollen": [
{
"titel": "Das Café ohne Kartenzahlung",
"bild": "bilder/wort-ki/trinkgeld.webp",
"a": "Dir gehört ein kleines Café. Du nimmst nur Bargeld – wegen der Gebühren.",
"b": "Du bist Stammgast und willst endlich mit Karte zahlen.",
"ziel": "Beide nennen 2 Argumente. Ändert das Café seine Regel?",
"hilfe": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …",
"Natürlich …, trotzdem …",
"Wie wäre es, wenn …?"
]
},
{
"titel": "Das Taschengeld",
"bild": "bilder/wort-ki/kind.webp",
"a": "Du willst deinem Kind Taschengeld in bar geben.",
"b": "Du willst lieber eine Kinder-Bankkarte mit App.",
"ziel": "Entscheidet zusammen als Eltern.",
"hilfe": [
"Ich bin davon überzeugt, dass …",
"Habe ich dich richtig verstanden, dass …?",
"Außerdem …"
]
}
],
"fragen": [
{
"q": "Hast du schon mal deine Karte oder dein Portemonnaie verloren?",
"folge": [
"Was hast du dann gemacht?",
"Was war schlimmer – Karte oder Bargeld weg?"
],
"antw": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …"
]
},
{
"q": "Wie viel Kontrolle hast du über deine Ausgaben?",
"folge": [
"Hilft dir eine App?",
"Hilft dir Bargeld?"
],
"antw": [
"Für mich steht fest: …",
"Natürlich …, trotzdem …"
]
}
],
"debatte": {
"these": "Jedes Geschäft sollte Kartenzahlung anbieten müssen.",
"bildPro": "bilder/wort-ki/girokarte.webp",
"bildContra": "bilder/wort/bargeld.jpg",
"pro": [
"Kunden haben nicht immer Bargeld dabei.",
"Es ist schneller und hygienischer.",
"Touristen und junge Menschen erwarten es.",
"Weniger Risiko bei Diebstahl im Laden."
],
"contra": [
"Kartengebühren sind für kleine Läden teuer.",
"Ohne Internet funktioniert nichts.",
"Es sollte die Entscheidung des Ladens bleiben.",
"Bargeld schützt die Privatsphäre."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"1 Minute vorbereiten: 2 Argumente und 1 mögliches Gegenargument notieren.",
"Eröffnung: jede Seite 1 Minute.",
"Freie Runde 3 Minuten: Gegenargumente entkräften, nachfragen.",
"Moderation fasst zusammen. Dann Rollen tauschen."
]
},
"challenge": [
{
"frage": "Du bist Anwalt des Bargelds: Verteidige es 90 Sekunden.",
"hilfe": [
"Ein wichtiger Grund ist …",
"Außerdem …",
"Natürlich …, trotzdem …"
]
},
{
"frage": "Fasse die Debatte in 90 Sekunden fair zusammen.",
"hilfe": [
"Die eine Seite meint …",
"Die andere Seite sagt …",
"Am stärksten fand ich …"
]
}
],
"quiz": [
{
"q": "Welches Zahlungsmittel war 2025 an der Ladenkasse noch am häufigsten?",
"o": [
"Bargeld",
"Kreditkarte",
"Überweisung"
],
"r": 0,
"anschluss": "Hast du das erwartet?"
},
{
"q": "Was ist ein Argument FÜR Bargeld?",
"o": [
"Privatsphäre",
"Man braucht kein Kleingeld",
"Es geht schneller"
],
"r": 0,
"anschluss": "Ist dir Privatsphäre wichtig?"
},
{
"q": "Wie entkräftet man ein Gegenargument?",
"o": [
"Das stimmt zwar, aber …",
"Das ist dumm.",
"Egal."
],
"r": 0,
"anschluss": "Entkräfte ein Argument der anderen Seite!"
},
{
"q": "Was kommt nach „außerdem“?",
"o": [
"sofort das Verb",
"das Verb am Ende",
"kein Verb"
],
"r": 0,
"anschluss": "Sag einen Satz mit „außerdem“."
}
]
},
"bc": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Differenziert argumentieren, abwägen, moderieren und zusammenfassen",
"redemittel": [
{
"funktion": "Differenziert Stellung nehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich vertrete die Ansicht, dass</m> …",
"erkl": "Formell und klar.",
"bsp": "Ich vertrete die Ansicht, dass Freiheit hier wichtiger ist."
},
{
"s": "<m>Es kommt darauf an, ob</m> …",
"erkl": "Zeigt: Die Antwort hat Bedingungen. Verb am Ende.",
"bsp": "Es kommt darauf an, ob man es langfristig betrachtet."
},
{
"s": "<m>Grundsätzlich</m> …, <m>allerdings</m> …",
"erkl": "Erst die Regel, dann die Einschränkung.",
"bsp": "Grundsätzlich bin ich dafür, allerdings nicht ohne Ausnahmen."
}
]
},
{
"funktion": "Abwägen und gewichten",
"farbe": "gold",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits</m> …",
"erkl": "Beide Seiten zeigen. Nach beiden Wörtern: Verb auf Platz 2.",
"bsp": "Einerseits spart man Zeit, andererseits verliert man Kontakt."
},
{
"s": "<m>Entscheidend ist meiner Ansicht nach</m> …",
"erkl": "Das wichtigste Argument hervorheben.",
"bsp": "Entscheidend ist meiner Ansicht nach die Wirkung auf die Umwelt."
},
{
"s": "<m>Dieses Argument greift zu kurz, weil</m> …",
"erkl": "Ein Argument als unvollständig zeigen.",
"bsp": "Dieses Argument greift zu kurz, weil es die Kosten ignoriert."
}
]
},
{
"funktion": "Einwände entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Dem kann man entgegenhalten, dass</m> …",
"erkl": "Elegant widersprechen.",
"bsp": "Dem kann man entgegenhalten, dass die Zahlen etwas anderes zeigen."
},
{
"s": "<m>Das mag sein, ändert aber nichts daran, dass</m> …",
"erkl": "Zugeben – und trotzdem beim Punkt bleiben.",
"bsp": "Das mag sein, ändert aber nichts daran, dass es unfair ist."
},
{
"s": "<m>Da muss ich widersprechen:</m> …",
"erkl": "Direkt, aber sachlich.",
"bsp": "Da muss ich widersprechen: Das stimmt so nicht."
}
]
},
{
"funktion": "Moderieren und zusammenfassen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Halten wir fest:</m> …",
"erkl": "Zwischenstand zusammenfassen.",
"bsp": "Halten wir fest: Beide Seiten wollen eine faire Lösung."
},
{
"s": "<m>Lass uns beim Thema bleiben.</m>",
"erkl": "Die Debatte zurückholen.",
"bsp": "Lass uns beim Thema bleiben – wir waren bei den Kosten."
},
{
"s": "<m>Möchtest du direkt darauf antworten?</m>",
"erkl": "Das Wort weitergeben.",
"bsp": "Maria, möchtest du direkt darauf antworten?"
}
]
}
],
"merk": "Gut debattieren heißt abwägen: Einerseits … andererseits … – Bedingungen nennen (Es kommt darauf an, ob …) und Einwände sachlich entkräften.",
"tipp": "Benutze Fakten mit Quelle („Laut Statistischem Bundesamt …“). Das macht dein Argument viel stärker als „Ich habe gehört …“.",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person moderiert, zwei diskutieren 2 Minuten. Die moderierende Person muss 2 Sätze von der Folie benutzen."
],
"dialog": [
"Spielt die Debatte weiter – mit einer Publikumsfrage am Schluss."
]
},
"titel": "Bargeld oder Karte?",
"emoji": "💶",
"intro": "Münzen im Portemonnaie oder Handy an die Kasse? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort/bargeld.jpg",
"titelZuruf": "Bar oder mit Karte?",
"einstieg": {
"bild": "bilder/wort/bargeld.jpg",
"frage": "Blitzumfrage: Wie bezahlt ihr beim Bäcker?",
"o": [
"Bar",
"Mit Karte",
"Mit dem Handy"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Bargeld oder Karte – was ist besser?",
"glossar": {
"Bargeldobergrenze": {
"e": "🚫",
"t": "Ein Höchstbetrag, bis zu dem man bar bezahlen darf – in mehreren EU-Ländern üblich."
},
"digitaler Euro": {
"e": "🇪🇺",
"t": "Ein geplantes digitales Zentralbankgeld der Europäischen Zentralbank."
},
"Wahlfreiheit": {
"e": "⚖️",
"t": "Die Möglichkeit, selbst zu entscheiden – hier: wie man bezahlt."
}
},
"dach": [
"Laut Bundesbank wurden 2025 erstmals 55 Prozent der erfassten Einkäufe bargeldlos bezahlt; Bargeld kam aber noch auf 45 Prozent aller Zahlungen.",
"Mobile Bezahlverfahren erreichten 10 Prozent der Zahlungen – deutlich mehr als zwei Jahre zuvor.",
"80 Prozent der Befragten halten es für wichtig, dass man weiterhin bar bezahlen kann.",
"Die Bundesbank betont: Eine vollständige <g>Wahlfreiheit</g> ist derzeit nicht gegeben – auf EU-Ebene wird über die Akzeptanz von Bargeld verhandelt.",
"Geplant ist außerdem ein <g>digitaler Euro</g> der Europäischen Zentralbank.",
"In mehreren EU-Ländern gibt es eine <g>Bargeldobergrenze</g>; Befürworter verweisen auf Geldwäsche, Gegner auf Freiheitsrechte."
],
"dreiB": {
"beispiel": [
"Bargeld ist ein Stück <b>gelebter Freiheit</b>.",
"Jede digitale Zahlung hinterlässt <b>Datenspuren</b>, die ausgewertet werden können.",
"Wer bar bezahlt, muss niemandem erklären, <b>wofür</b> er sein Geld ausgibt."
],
"themen": [
"Datenschutz",
"Geldwäsche",
"Krisensicherheit",
"Digitaler Euro"
],
"bilder": [
"bilder/wort/bargeld.jpg",
"bilder/wort-ki/ec-karte.webp",
"bilder/wort-ki/geldautomat.webp"
]
},
"satzbau": {
"titel": "Abwägen und Bedingungen nennen",
"bauplan": [
{
"satz": [
[
"Es kommt darauf an,",
"pron"
],
[
"ob",
"pron"
],
[
"die Daten",
"nomen"
],
[
"geschützt",
""
],
[
"werden.",
"verb"
]
],
"regel": "ob → das Verb am Ende (Passiv: werden ganz hinten)."
},
{
"satz": [
[
"Einerseits",
"pron"
],
[
"ist",
"verb"
],
[
"Kartenzahlung",
"nomen"
],
[
"bequem,",
""
],
[
"andererseits",
"pron"
],
[
"hinterlässt",
"verb"
],
[
"sie",
"nomen"
],
[
"Datenspuren.",
""
]
],
"regel": "einerseits / andererseits + Verb sofort."
}
],
"saetze": [
{
"teile": [
[
"Dem kann man entgegenhalten,",
"pron"
],
[
"dass",
"pron"
],
[
"Bargeld",
"nomen"
],
[
"Geldwäsche",
""
],
[
"erleichtert.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Grundsätzlich bin ich dafür,",
"pron"
],
[
"allerdings",
"pron"
],
[
"muss",
"verb"
],
[
"die Wahlfreiheit",
"nomen"
],
[
"bleiben.",
"verb"
]
],
"hilfe": "allerdings + Verb sofort"
},
{
"teile": [
[
"Entscheidend ist meiner Ansicht nach,",
"pron"
],
[
"wer",
"pron"
],
[
"die Daten",
"nomen"
],
[
"kontrolliert.",
"verb"
]
],
"hilfe": "indirekte Frage: Verb am Ende"
},
{
"teile": [
[
"Das mag sein,",
"pron"
],
[
"ändert aber nichts daran,",
"pron"
],
[
"dass",
"pron"
],
[
"Bargeld",
"nomen"
],
[
"krisensicher",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Eine Debatte im Gemeinderat über das neue Rathaus-Café.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich vertrete die Ansicht, dass</m> öffentliche Einrichtungen immer Bargeld annehmen müssen."
},
{
"wer": "B",
"t": "<m>Dem kann man entgegenhalten, dass</m> Kartenzahlung Personal und Zeit spart."
},
{
"wer": "A",
"t": "<m>Das mag sein, ändert aber nichts daran, dass</m> nicht alle Bürger ein Konto oder Smartphone nutzen."
},
{
"wer": "B",
"t": "<m>Es kommt darauf an, ob</m> wir Alternativen anbieten. <m>Entscheidend ist meiner Ansicht nach</m> die Wahlfreiheit."
},
{
"wer": "A",
"t": "<m>Halten wir fest:</m> Wir wollen beide, dass niemand ausgeschlossen wird."
}
]
},
"wassagen": [
{
"situation": "Welche Aussage wägt ab?",
"o": [
"„Bargeld gehört abgeschafft.“",
"„Einerseits schützt Bargeld die Privatsphäre, andererseits erleichtert es Schwarzarbeit.“",
"„Karten sind toll.“"
],
"r": 1,
"warum": "Einerseits … andererseits zeigt beide Seiten."
},
{
"situation": "Was ist ein Totschlagargument?",
"o": [
"„Wer nichts zu verbergen hat, braucht kein Bargeld.“",
"„Laut Bundesbank wünschen sich viele die Wahlfreiheit.“",
"„Es kommt darauf an, wie man Daten schützt.“"
],
"r": 0,
"warum": "Der Satz beendet die Diskussion, statt Gründe zu liefern."
},
{
"situation": "Jemand sagt: „Das war schon immer so.“ Wie reagierst du am besten?",
"o": [
"„Stimmt, dann ist es entschieden.“",
"„Das ist ein Totschlagargument. Was spricht inhaltlich dafür?“",
"„So ein Unsinn.“"
],
"r": 1,
"warum": "Benenne das Totschlagargument und frag nach Inhalten – sachlich, ohne anzugreifen."
},
{
"situation": "Was ist korrekt?",
"o": [
"„Dem kann man entgegenhalten, dass die Kosten steigen.“",
"„Dem kann man entgegenhalten, dass steigen die Kosten.“",
"„Dagegen kann man halten, die Kosten steigen.“"
],
"r": 0,
"warum": "Nebensatz mit „dass“: Das Verb steht am Ende."
}
],
"puzzle": [
[
"Es kommt darauf an,",
"ob die Daten geschützt werden."
],
[
"Einerseits ist Kartenzahlung bequem,",
"andererseits hinterlässt sie Datenspuren."
],
[
"Dieses Argument greift zu kurz,",
"weil es ältere Menschen vergisst."
],
[
"Grundsätzlich bin ich dafür,",
"allerdings muss die Wahlfreiheit bleiben."
]
],
"rollen": [
{
"titel": "Podium: Brauchen wir eine Bargeldobergrenze?",
"bild": "bilder/wort/bargeld.jpg",
"a": "Du arbeitest bei der Polizei und forderst eine Obergrenze gegen Geldwäsche.",
"b": "Du vertrittst einen Verein für Bürgerrechte und lehnst sie ab.",
"ziel": "Eine dritte Person moderiert. Am Ende stimmt die Gruppe ab.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Dem kann man entgegenhalten, dass …",
"Halten wir fest: …",
"Möchtest du direkt darauf antworten?"
]
},
{
"titel": "Interview: Der Bäcker ohne Kartengerät",
"bild": "bilder/wort-ki/girokarte.webp",
"a": "Du bist Journalistin und fragst kritisch, warum der Bäcker keine Karten nimmt.",
"b": "Du bist Bäcker und erklärst Gebühren, Technik und deine Kundschaft.",
"ziel": "Mindestens 4 Fragen. Der Bäcker gibt auch einen Nachteil zu.",
"hilfe": [
"Wie reagieren Sie auf den Vorwurf, dass …?",
"Das mag sein, allerdings …",
"Grundsätzlich …, allerdings …"
]
}
],
"fragen": [
{
"q": "Wie viel Kontrolle sollte der Staat über Geldflüsse haben?",
"folge": [
"Wo endet Sicherheit, wo beginnt Überwachung?",
"Wie ist das in deinem Herkunftsland geregelt?"
],
"antw": [
"Einerseits …, andererseits …",
"Entscheidend ist meiner Ansicht nach …"
]
},
{
"q": "Würdest du einen digitalen Euro nutzen?",
"folge": [
"Unter welchen Bedingungen?",
"Was wären die Risiken?"
],
"antw": [
"Es kommt darauf an, ob …",
"Grundsätzlich …, allerdings …"
]
}
],
"debatte": {
"these": "Deutschland sollte eine Bargeldobergrenze für große Beträge einführen.",
"bildPro": "bilder/wort-ki/ec-karte.webp",
"bildContra": "bilder/wort/bargeld.jpg",
"pro": [
"Erschwert Geldwäsche und Schwarzarbeit.",
"Viele EU-Länder haben bereits Obergrenzen.",
"Große Summen werden ohnehin selten bar bezahlt."
],
"contra": [
"Eingriff in die persönliche Freiheit.",
"Kriminelle finden andere Wege.",
"Misstrauen gegenüber allen Bürgern statt gegen Täter."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"Eröffnungsplädoyer: jede Seite 90 Sekunden.",
"Kreuzverhör: Jede Seite stellt der anderen 2 kritische Fragen.",
"Freie Runde 3 Minuten – die Moderation achtet auf Zeit und Thema.",
"Schlussplädoyer: je 30 Sekunden. Moderation fasst zusammen: „Halten wir fest …“"
]
},
"challenge": [
{
"frage": "Moderiere 90 Sekunden: Fasse beide Seiten fair zusammen und stell eine Schlussfrage.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Die entscheidende Frage ist …"
]
},
{
"frage": "Wechsel die Seite: Vertritt 90 Sekunden die Position, die du nicht teilst.",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"quiz": [
{
"q": "Wie viel Prozent der Befragten wollen laut Bundesbank weiter bar bezahlen können?",
"o": [
"80 Prozent",
"20 Prozent",
"50 Prozent"
],
"r": 0,
"anschluss": "Gehörst du dazu?"
},
{
"q": "Was ist eine Bargeldobergrenze?",
"o": [
"Ein Höchstbetrag für Barzahlungen",
"Eine Gebühr am Geldautomaten",
"Ein Limit für Kreditkarten"
],
"r": 0,
"anschluss": "Kennst du so etwas aus anderen Ländern?"
},
{
"q": "Was ist ein Totschlagargument?",
"o": [
"Ein Satz, der die Diskussion beendet, ohne etwas zu beweisen",
"Ein sehr gutes Argument",
"Ein Argument mit Zahlen"
],
"r": 0,
"anschluss": "Kennst du ein typisches Totschlagargument?"
},
{
"q": "Womit fasst man als Moderator zusammen?",
"o": [
"Halten wir fest: …",
"Ruhe bitte!",
"Ich habe gewonnen."
],
"r": 0,
"anschluss": "Fasse die Debatte in einem Satz zusammen."
}
]
}
},
"debatte-homeoffice": {
"ab": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Meinung sagen, mit „weil“ begründen, zustimmen und widersprechen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich finde</m>, …",
"erkl": "Der einfachste Start: Ich finde + deine Meinung. Danach normaler Satz: Verb auf Platz 2.",
"bsp": "Ich finde, das ist eine gute Idee.",
"var": [
"Ich denke, …",
"Ich glaube, …"
]
},
{
"s": "<m>Meiner Meinung nach</m> ist …",
"erkl": "Achtung: Danach kommt sofort das Verb!",
"bsp": "Meiner Meinung nach ist das zu teuer.",
"merk": "Meiner Meinung nach IST … – nicht: Meiner Meinung nach ich finde …"
},
{
"s": "<m>Für mich ist</m> … wichtig.",
"erkl": "Sag, was dir persönlich wichtig ist.",
"bsp": "Für mich ist der Preis wichtig."
}
]
},
{
"funktion": "Begründen und Beispiel geben",
"farbe": "gold",
"items": [
{
"s": "…, <m>weil</m> …",
"erkl": "Nach „weil“ steht das Verb am Ende.",
"bsp": "Ich bin dafür, weil es praktisch ist."
},
{
"s": "…, <m>denn</m> …",
"erkl": "Nach „denn“ bleibt die normale Wortstellung.",
"bsp": "Ich bin dagegen, denn es ist teuer."
},
{
"s": "<m>Zum Beispiel</m> …",
"erkl": "Jetzt kommt dein Beispiel aus dem Leben. Danach: Verb auf Platz 2.",
"bsp": "Zum Beispiel habe ich letzte Woche …"
}
]
},
{
"funktion": "Zustimmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das stimmt.</m>",
"erkl": "Kurz und klar.",
"bsp": "Das stimmt, das ist praktisch."
},
{
"s": "<m>Ich bin deiner Meinung.</m>",
"erkl": "Du denkst das Gleiche.",
"bsp": "Ich bin deiner Meinung. Das ist zu teuer.",
"merk": "NICHT: Ich bin einverstanden mit dir."
},
{
"s": "<m>Genau!</m> Das finde ich auch.",
"erkl": "Locker und freundlich.",
"bsp": "Genau! Das finde ich auch."
}
]
},
{
"funktion": "Widersprechen – freundlich",
"farbe": "rot",
"items": [
{
"s": "<m>Das sehe ich anders.</m>",
"erkl": "Höflich nein sagen.",
"bsp": "Das sehe ich anders. Für mich ist das nicht wichtig."
},
{
"s": "<m>Ja, aber</m> …",
"erkl": "Erst zustimmen, dann dein Argument.",
"bsp": "Ja, aber das kostet viel Geld."
},
{
"s": "<m>Ich bin nicht deiner Meinung</m>, weil …",
"erkl": "Klar, aber nicht unhöflich.",
"bsp": "Ich bin nicht deiner Meinung, weil das zu lange dauert."
}
]
}
],
"merk": "Ein gutes Argument = Behauptung + Begründung (weil …) + Beispiel. Widersprich immer freundlich: „Das sehe ich anders, weil …“",
"tipp": "Hör gut zu, bevor du antwortest. Wiederhole kurz, was die andere Person gesagt hat: „Du meinst also, …“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person sagt eine Meinung. Die nächste stimmt zu ODER widerspricht – mit einem Satz von der Folie."
],
"dialog": [
"Lest den Dialog noch einmal – aber die andere Person gewinnt am Ende! Ändert die letzte Zeile."
]
},
"titel": "Homeoffice oder Büro?",
"emoji": "🏠",
"intro": "Jogginghose am Küchentisch oder Kaffee mit Kollegen? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/beruf/homeoffice.jpg",
"titelZuruf": "Zu Hause oder im Büro?",
"einstieg": {
"bild": "bilder/beruf/homeoffice.jpg",
"frage": "Blitzumfrage: Wo arbeitet oder lernt ihr am liebsten?",
"o": [
"Zu Hause",
"Im Büro / in der Schule",
"Mal so, mal so"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Homeoffice oder Büro – was ist besser?",
"glossar": {
"Homeoffice": {
"e": "🏠",
"t": "Man arbeitet zu Hause am Computer, nicht im Büro."
},
"Kollegen": {
"e": "👥",
"t": "Menschen, mit denen du zusammen arbeitest."
},
"pendeln": {
"e": "🚆",
"t": "Jeden Tag von zu Hause zur Arbeit fahren – und zurück."
}
},
"dach": [
"Ungefähr jeder vierte Mensch in Deutschland arbeitet manchmal im <g>Homeoffice</g>.",
"Vor 2020 waren es viel weniger.",
"Viele Menschen <g>pendeln</g> lange zur Arbeit. Im Homeoffice sparen sie diese Zeit.",
"Aber im Büro sieht man die <g>Kollegen</g> und kann direkt sprechen."
],
"dreiB": {
"beispiel": [
"Ich arbeite lieber <b>zu Hause</b>.",
"<b>Weil</b> ich nicht pendeln muss.",
"<b>Zum Beispiel</b> spare ich jeden Tag eine Stunde im Zug."
],
"themen": [
"Zeit sparen",
"Kollegen treffen",
"Ruhe zum Arbeiten",
"Kinder und Familie"
],
"bilder": [
"bilder/beruf/homeoffice.jpg",
"bilder/beruf/pendeln.jpg",
"bilder/beruf/buero.jpg"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich finde,",
"pron"
],
[
"Homeoffice",
"nomen"
],
[
"ist",
"verb"
],
[
"praktisch.",
""
]
],
"regel": "Ich finde, + normaler Satz: das Verb steht auf Platz 2."
},
{
"satz": [
[
"…,",
""
],
[
"weil",
"pron"
],
[
"ich",
"nomen"
],
[
"nicht",
""
],
[
"pendeln",
""
],
[
"muss.",
"verb"
]
],
"regel": "weil → das Verb geht ans Ende!"
}
],
"saetze": [
{
"teile": [
[
"Ich arbeite gern im Büro,",
"pron"
],
[
"weil",
"pron"
],
[
"ich",
"nomen"
],
[
"meine Kollegen",
""
],
[
"sehe.",
"verb"
]
],
"hilfe": "Verb ans Ende!"
},
{
"teile": [
[
"Ich finde,",
"pron"
],
[
"zu Hause",
"nomen"
],
[
"ist",
"verb"
],
[
"es ruhiger.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Im Homeoffice",
"pron"
],
[
"kann",
"verb"
],
[
"ich",
"nomen"
],
[
"länger",
""
],
[
"schlafen.",
"verb"
]
],
"hilfe": "Modalverb Platz 2, Infinitiv am Ende"
},
{
"teile": [
[
"Ich gehe lieber ins Büro,",
"pron"
],
[
"denn",
"pron"
],
[
"zu Hause",
"nomen"
],
[
"ist",
"verb"
],
[
"es zu laut.",
""
]
],
"hilfe": "denn: Verb auf Platz 2"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Zwei Kollegen sprechen am Telefon.",
"zeilen": [
{
"wer": "A",
"t": "Kommst du morgen ins Büro?"
},
{
"wer": "B",
"t": "Nein, ich bleibe zu Hause. <m>Ich finde</m>, Homeoffice ist super, <m>weil</m> ich nicht pendeln muss."
},
{
"wer": "A",
"t": "<m>Das stimmt.</m> Aber ich vermisse dich in der Kaffeepause!"
},
{
"wer": "B",
"t": "Haha. <m>Ja, aber</m> zu Hause kann ich besser arbeiten."
},
{
"wer": "A",
"t": "<m>Das sehe ich anders.</m> Bei mir zu Hause sind die Kinder – das ist laut."
},
{
"wer": "B",
"t": "Okay, <m>zum Beispiel</m> komme ich am Donnerstag. Dann trinken wir Kaffee!"
}
]
},
"wassagen": [
{
"situation": "Welches Argument ist am stärksten?",
"o": [
"„Homeoffice ist gut.“",
"„Homeoffice ist gut, weil ich Zeit spare. Zum Beispiel pendle ich sonst eine Stunde.“",
"„Homeoffice, ja!“"
],
"r": 1,
"warum": "Behauptung + Begründung + Beispiel."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Im Homeoffice ich kann länger schlafen.“",
"„Im Homeoffice kann ich länger schlafen.“",
"„Im Homeoffice kann ich schlafen länger.“"
],
"r": 1,
"warum": "Verb auf Platz 2 (kann), Infinitiv am Ende (schlafen)."
},
{
"situation": "Du denkst das Gleiche wie deine Freundin. Was sagst du?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich bin deiner Meinung.“",
"„Ich habe Meinung.“"
],
"r": 1,
"warum": "Richtig: Ich bin deiner Meinung. „Einverstanden mit dir“ sagt man nicht."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Meiner Meinung nach ich finde das gut.“",
"„Meiner Meinung nach ist das gut.“",
"„Meiner Meinung nach das ist gut.“"
],
"r": 1,
"warum": "Nach „Meiner Meinung nach“ kommt sofort das Verb: ist."
}
],
"puzzle": [
[
"Ich arbeite lieber zu Hause,",
"weil ich nicht pendeln muss."
],
[
"Im Büro kann ich",
"meine Kollegen sehen."
],
[
"Das sehe ich anders,",
"denn zu Hause ist es zu laut."
],
[
"Ja, aber im Homeoffice",
"spare ich viel Zeit."
]
],
"rollen": [
{
"titel": "Das Gespräch mit der Chefin",
"bild": "bilder/beruf/buero.jpg",
"a": "Du willst zwei Tage pro Woche im Homeoffice arbeiten.",
"b": "Du bist die Chefin. Du willst das Team im Büro sehen.",
"ziel": "Jeder sagt 2 Argumente mit „weil“. Findet eine Lösung.",
"hilfe": [
"Ich möchte gern …, weil …",
"Das sehe ich anders.",
"Ja, aber …",
"Okay, wir probieren …"
]
},
{
"titel": "Die Familie und das Homeoffice",
"bild": "bilder/beruf/homeoffice.jpg",
"a": "Du arbeitest im Homeoffice und brauchst Ruhe.",
"b": "Du bist der Mitbewohner. Du willst laut Musik hören.",
"ziel": "Findet zusammen Regeln für die Wohnung.",
"hilfe": [
"Ich brauche Ruhe, weil …",
"Ich verstehe dich, aber …",
"Wie wäre es, wenn …?",
"Einverstanden!"
]
}
],
"fragen": [
{
"q": "Wie kommst du zur Arbeit oder zum Kurs?",
"folge": [
"Wie lange dauert der Weg?",
"Was machst du unterwegs?"
],
"antw": [
"Ich fahre mit …",
"Der Weg dauert …"
]
},
{
"q": "Wo kannst du am besten lernen oder arbeiten?",
"folge": [
"Was brauchst du dafür?",
"Was stört dich?"
],
"antw": [
"Am besten kann ich …, weil …",
"Mich stört …"
]
}
],
"debatte": {
"these": "Homeoffice ist besser als das Büro.",
"bildPro": "bilder/beruf/homeoffice.jpg",
"bildContra": "bilder/beruf/buero.jpg",
"pro": [
"Man muss nicht pendeln und spart Zeit.",
"Zu Hause ist es oft ruhiger.",
"Man kann Familie und Arbeit besser verbinden.",
"Man spart Geld für Fahrt und Essen."
],
"contra": [
"Im Büro trifft man die Kollegen.",
"Man kann Fragen schnell direkt stellen.",
"Zu Hause ist man oft allein.",
"Arbeit und Freizeit sind nicht getrennt."
],
"ablauf": [
"Rollen verteilen: eine Person dafür, eine dagegen, eine moderiert.",
"1 Minute vorbereiten: Jede Seite wählt 2 Argumente von ihrer Karte.",
"Jede Seite spricht 1 Minute (3-B-Regel!).",
"Die Moderation fragt: „Was sagst du dazu?“ – jede Seite antwortet einmal.",
"Rollen tauschen und noch einmal."
]
},
"challenge": [
{
"frage": "Überzeuge uns in 90 Sekunden: Homeoffice oder Büro?",
"hilfe": [
"Ich finde …",
"weil …",
"zum Beispiel …",
"Deshalb …"
]
},
{
"frage": "Beschreib deinen perfekten Arbeitsplatz.",
"hilfe": [
"ruhig",
"hell",
"Kollegen",
"Kaffee"
]
}
],
"quiz": [
{
"q": "Was bedeutet „pendeln“?",
"o": [
"jeden Tag zur Arbeit fahren und zurück",
"im Bett arbeiten",
"Urlaub machen"
],
"r": 0,
"anschluss": "Wie lange pendelst du?"
},
{
"q": "Wie viele Menschen in Deutschland arbeiten manchmal im Homeoffice?",
"o": [
"etwa jeder Vierte",
"fast alle",
"niemand"
],
"r": 0,
"anschluss": "Ist das in deinem Land ähnlich?"
},
{
"q": "Was sind die 3 B?",
"o": [
"Behauptung, Begründung, Beispiel",
"Baum, Brot, Butter",
"bitte, bitte, bitte"
],
"r": 0,
"anschluss": "Sag ein Argument mit allen 3 B!"
},
{
"q": "Was ist ein höflicher Widerspruch?",
"o": [
"Das sehe ich anders.",
"Quatsch!",
"Du bist falsch."
],
"r": 0,
"anschluss": "Widersprich jetzt jemandem höflich!"
}
]
},
"bb": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Argumente aufbauen, Gegenargumente entkräften, nachfragen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bin der Meinung, dass</m> …",
"erkl": "Nach „dass“ steht das Verb am Ende.",
"bsp": "Ich bin der Meinung, dass das sinnvoll ist."
},
{
"s": "<m>Ich bin davon überzeugt, dass</m> …",
"erkl": "Stärker: Du bist dir sehr sicher.",
"bsp": "Ich bin davon überzeugt, dass das die Zukunft ist."
},
{
"s": "<m>Für mich steht fest:</m> …",
"erkl": "Klar und deutlich.",
"bsp": "Für mich steht fest: Das ist keine gute Lösung."
}
]
},
{
"funktion": "Argumente aufbauen",
"farbe": "gold",
"items": [
{
"s": "<m>Ein wichtiger Grund ist, dass</m> …",
"erkl": "So startest du ein Argument.",
"bsp": "Ein wichtiger Grund ist, dass man Zeit spart."
},
{
"s": "<m>Außerdem</m> …",
"erkl": "Noch ein Argument. Danach kommt sofort das Verb.",
"bsp": "Außerdem ist es billiger."
},
{
"s": "<m>Das sieht man zum Beispiel daran, dass</m> …",
"erkl": "Dein Beispiel einleiten.",
"bsp": "Das sieht man zum Beispiel daran, dass viele Leute das so machen."
}
]
},
{
"funktion": "Gegenargument entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Das stimmt zwar, aber</m> …",
"erkl": "Erst etwas zugeben, dann dein stärkeres Argument.",
"bsp": "Das stimmt zwar, aber auf Dauer ist es teurer."
},
{
"s": "<m>Natürlich</m> …, <m>trotzdem</m> …",
"erkl": "Nach „trotzdem“ kommt das Verb.",
"bsp": "Natürlich ist es bequem, trotzdem finde ich es falsch."
},
{
"s": "<m>Das überzeugt mich nicht, weil</m> …",
"erkl": "Höflich, aber deutlich widersprechen.",
"bsp": "Das überzeugt mich nicht, weil es dafür keine Beweise gibt."
}
]
},
{
"funktion": "Nachfragen und unterbrechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz unterbrechen?</m>",
"erkl": "Höflich ins Gespräch kommen.",
"bsp": "Darf ich kurz unterbrechen? Das ist ein wichtiger Punkt."
},
{
"s": "<m>Habe ich dich richtig verstanden, dass</m> …?",
"erkl": "Prüfen, ob du richtig verstanden hast.",
"bsp": "Habe ich dich richtig verstanden, dass du ganz dagegen bist?"
},
{
"s": "<m>Was meinst du genau mit</m> …?",
"erkl": "Um eine Erklärung bitten.",
"bsp": "Was meinst du genau mit „unfair“?"
}
]
}
],
"merk": "Behauptung – Begründung – Beispiel. Und dann: Gegenargument nennen und entkräften („Das stimmt zwar, aber …“).",
"tipp": "Wer nachfragt, gewinnt Zeit und zeigt, dass er zuhört: „Habe ich dich richtig verstanden, dass …?“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Kettenspiel: Jede Person nimmt einen anderen Satz von der Folie und antwortet auf die Person davor."
],
"dialog": [
"Spielt den Dialog weiter: Wer findet das stärkste letzte Argument?"
]
},
"titel": "Homeoffice oder Büro?",
"emoji": "🏠",
"intro": "Jogginghose am Küchentisch oder Kaffee mit Kollegen? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/beruf/homeoffice.jpg",
"titelZuruf": "Zu Hause oder im Büro?",
"einstieg": {
"bild": "bilder/beruf/homeoffice.jpg",
"frage": "Blitzumfrage: Wo arbeitet oder lernt ihr am liebsten?",
"o": [
"Zu Hause",
"Im Büro / in der Schule",
"Mal so, mal so"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Homeoffice oder Büro – was ist besser?",
"glossar": {
"Arbeitsweg": {
"e": "🚆",
"t": "Der Weg von zu Hause zur Arbeit."
},
"hybrid": {
"e": "🔀",
"t": "Gemischt: ein paar Tage zu Hause, ein paar Tage im Büro."
},
"Austausch": {
"e": "💬",
"t": "Man spricht miteinander und teilt Ideen und Informationen."
}
},
"dach": [
"Laut Statistischem Bundesamt arbeitete 2025 etwa ein Viertel aller Erwerbstätigen zumindest gelegentlich im Homeoffice.",
"Vor der Pandemie waren es nur etwa 13 Prozent.",
"Je länger der <g>Arbeitsweg</g>, desto häufiger arbeiten Menschen von zu Hause.",
"Viele arbeiten heute <g>hybrid</g> – und sind sogar öfter im Büro als zu Hause.",
"Viele Firmen wollen mehr Präsenz, weil ihnen der direkte <g>Austausch</g> wichtig ist."
],
"dreiB": {
"beispiel": [
"Ich bin der Meinung, dass <b>hybride Arbeit</b> die beste Lösung ist.",
"<b>Ein wichtiger Grund ist</b>, dass man Ruhe und Austausch kombiniert.",
"<b>Das sieht man zum Beispiel daran</b>, dass unsere Teamtage im Büro sehr produktiv sind."
],
"themen": [
"Arbeitsweg",
"Teamgefühl",
"Konzentration",
"Kontrolle durch den Chef"
],
"bilder": [
"bilder/beruf/homeoffice.jpg",
"bilder/beruf/pendeln.jpg",
"bilder/beruf/buero.jpg"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich bin der Meinung,",
"pron"
],
[
"dass",
"pron"
],
[
"Homeoffice",
"nomen"
],
[
"produktiver",
""
],
[
"ist.",
"verb"
]
],
"regel": "dass → das Verb geht ans Ende."
},
{
"satz": [
[
"Außerdem",
"pron"
],
[
"spart",
"verb"
],
[
"man",
"nomen"
],
[
"den Arbeitsweg.",
""
]
],
"regel": "Außerdem + Verb sofort danach."
}
],
"saetze": [
{
"teile": [
[
"Das stimmt zwar,",
"pron"
],
[
"aber",
"pron"
],
[
"im Büro",
"nomen"
],
[
"ist",
"verb"
],
[
"der Austausch besser.",
""
]
],
"hilfe": "aber: Verb auf Platz 2"
},
{
"teile": [
[
"Natürlich ist es bequem,",
"pron"
],
[
"trotzdem",
"pron"
],
[
"fehlt",
"verb"
],
[
"mir",
"nomen"
],
[
"das Team.",
""
]
],
"hilfe": "trotzdem + Verb sofort"
},
{
"teile": [
[
"Ein wichtiger Grund ist,",
"pron"
],
[
"dass",
"pron"
],
[
"man",
"nomen"
],
[
"sich",
""
],
[
"besser",
""
],
[
"konzentriert.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich bin davon überzeugt,",
"pron"
],
[
"dass",
"pron"
],
[
"hybrides Arbeiten",
"nomen"
],
[
"die Zukunft",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Ein Teammeeting: Die Firma plant neue Regeln.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich bin der Meinung, dass</m> alle wieder vier Tage ins Büro kommen sollten."
},
{
"wer": "B",
"t": "<m>Darf ich kurz unterbrechen?</m> Viele von uns pendeln über eine Stunde."
},
{
"wer": "A",
"t": "<m>Das stimmt zwar, aber</m> der Austausch im Team leidet."
},
{
"wer": "B",
"t": "<m>Natürlich</m> ist der Austausch wichtig, <m>trotzdem</m> sind wir zu Hause konzentrierter."
},
{
"wer": "A",
"t": "<m>Habe ich dich richtig verstanden, dass</m> du gar nicht mehr kommen willst?"
},
{
"wer": "B",
"t": "Nein! <m>Ein wichtiger Grund</m> für hybrides Arbeiten <m>ist, dass</m> wir beides haben: Ruhe und Teamtage."
}
]
},
"wassagen": [
{
"situation": "Welche Antwort entkräftet „Im Homeoffice arbeitet niemand richtig“ am besten?",
"o": [
"„Doch.“",
"„Das stimmt zwar für manche, aber viele sind zu Hause sogar konzentrierter.“",
"„Ich mag mein Sofa.“"
],
"r": 1,
"warum": "Zugeben und dann entkräften."
},
{
"situation": "Was sagt man höflich in einem Meeting?",
"o": [
"„Darf ich kurz unterbrechen?“",
"„Stopp!“",
"„Jetzt rede ich.“"
],
"r": 0,
"warum": "Höflich ins Gespräch kommen."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Außerdem man spart Zeit.“",
"„Außerdem spart man Zeit.“",
"„Außerdem, man Zeit spart.“"
],
"r": 1,
"warum": "Nach „außerdem“ kommt sofort das Verb: spart man."
},
{
"situation": "Typischer Fehler: Was sagt man richtig?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich stimme dir zu.“",
"„Ich bin mit dir Meinung.“"
],
"r": 1,
"warum": "Ich stimme dir zu / Ich bin deiner Meinung. „Einverstanden“ benutzt man für Vorschläge: „Einverstanden, so machen wir das.“"
}
],
"puzzle": [
[
"Ich bin der Meinung, dass",
"hybrides Arbeiten die Zukunft ist."
],
[
"Das stimmt zwar,",
"aber der Austausch im Büro ist besser."
],
[
"Natürlich ist es bequem,",
"trotzdem fehlt mir das Team."
],
[
"Außerdem spart man",
"jeden Tag den Arbeitsweg."
]
],
"rollen": [
{
"titel": "Die neue Homeoffice-Regel",
"bild": "bilder/beruf/buero.jpg",
"a": "Du bist Teamleiterin. Ab Februar sollen alle 3 Tage ins Büro kommen.",
"b": "Du bist Mitarbeiter, wohnst 80 km entfernt und bist dagegen.",
"ziel": "Beide nennen Argumente und entkräften eins. Findet einen Kompromiss.",
"hilfe": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …",
"Natürlich …, trotzdem …",
"Wie wäre es, wenn …?"
]
},
{
"titel": "Bewerbungsgespräch",
"bild": "bilder/landeskunde/puenktlich-rp-homeoffice.webp",
"a": "Du bewirbst dich und fragst nach Homeoffice-Tagen.",
"b": "Du bist Personalchef. In der Firma gibt es kaum Homeoffice.",
"ziel": "Überzeugt euch gegenseitig – kommt der Vertrag zustande?",
"hilfe": [
"Habe ich Sie richtig verstanden, dass …?",
"Das überzeugt mich (nicht), weil …",
"Außerdem …"
]
}
],
"fragen": [
{
"q": "Was ist für dich wichtiger: Zeit oder Kontakt mit Menschen?",
"folge": [
"Wie war das während der Pandemie?",
"Was hast du vermisst?"
],
"antw": [
"Für mich steht fest: …",
"Das stimmt zwar, aber …"
]
},
{
"q": "Wie arbeitet man in deinem Land?",
"folge": [
"Gibt es dort viel Homeoffice?",
"Was ist anders als in Deutschland?"
],
"antw": [
"In meinem Land …",
"Ein wichtiger Unterschied ist, dass …"
]
}
],
"debatte": {
"these": "Firmen sollten Homeoffice für alle Büro-Jobs erlauben.",
"bildPro": "bilder/beruf/homeoffice.jpg",
"bildContra": "bilder/beruf/buero.jpg",
"pro": [
"Weniger Pendeln – weniger Stress und Verkehr.",
"Familie und Beruf lassen sich besser verbinden.",
"Firmen sparen Bürofläche.",
"Viele arbeiten zu Hause konzentrierter."
],
"contra": [
"Teamgefühl und spontane Ideen gehen verloren.",
"Neue Kollegen lernen schwerer.",
"Nicht jede Wohnung hat einen ruhigen Arbeitsplatz.",
"Arbeit und Freizeit verschwimmen."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"1 Minute vorbereiten: 2 Argumente und 1 mögliches Gegenargument notieren.",
"Eröffnung: jede Seite 1 Minute.",
"Freie Runde 3 Minuten: Gegenargumente entkräften, nachfragen.",
"Moderation fasst zusammen. Dann Rollen tauschen."
]
},
"challenge": [
{
"frage": "Du bist Anwältin des Büros: Verteidige es 90 Sekunden.",
"hilfe": [
"Ein wichtiger Grund ist …",
"Außerdem …",
"Natürlich …, trotzdem …"
]
},
{
"frage": "Fasse die Debatte in 90 Sekunden fair zusammen.",
"hilfe": [
"Die eine Seite meint …",
"Die andere Seite sagt …",
"Am stärksten fand ich …"
]
}
],
"quiz": [
{
"q": "Was bedeutet „hybrid arbeiten“?",
"o": [
"teils zu Hause, teils im Büro",
"nur nachts arbeiten",
"zwei Jobs haben"
],
"r": 0,
"anschluss": "Würdest du gern hybrid arbeiten?"
},
{
"q": "Wer arbeitet laut Statistik besonders oft im Homeoffice?",
"o": [
"Menschen mit langem Arbeitsweg",
"Menschen, die neben dem Büro wohnen",
"Niemand"
],
"r": 0,
"anschluss": "Wie lang ist dein Weg?"
},
{
"q": "Wie entkräftet man ein Gegenargument?",
"o": [
"Das stimmt zwar, aber …",
"Das ist dumm.",
"Egal."
],
"r": 0,
"anschluss": "Entkräfte ein Argument der anderen Seite!"
},
{
"q": "Was kommt nach „außerdem“?",
"o": [
"sofort das Verb",
"das Verb am Ende",
"kein Verb"
],
"r": 0,
"anschluss": "Sag einen Satz mit „außerdem“."
}
]
},
"bc": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Differenziert argumentieren, abwägen, moderieren und zusammenfassen",
"redemittel": [
{
"funktion": "Differenziert Stellung nehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich vertrete die Ansicht, dass</m> …",
"erkl": "Formell und klar.",
"bsp": "Ich vertrete die Ansicht, dass Freiheit hier wichtiger ist."
},
{
"s": "<m>Es kommt darauf an, ob</m> …",
"erkl": "Zeigt: Die Antwort hat Bedingungen. Verb am Ende.",
"bsp": "Es kommt darauf an, ob man es langfristig betrachtet."
},
{
"s": "<m>Grundsätzlich</m> …, <m>allerdings</m> …",
"erkl": "Erst die Regel, dann die Einschränkung.",
"bsp": "Grundsätzlich bin ich dafür, allerdings nicht ohne Ausnahmen."
}
]
},
{
"funktion": "Abwägen und gewichten",
"farbe": "gold",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits</m> …",
"erkl": "Beide Seiten zeigen. Nach beiden Wörtern: Verb auf Platz 2.",
"bsp": "Einerseits spart man Zeit, andererseits verliert man Kontakt."
},
{
"s": "<m>Entscheidend ist meiner Ansicht nach</m> …",
"erkl": "Das wichtigste Argument hervorheben.",
"bsp": "Entscheidend ist meiner Ansicht nach die Wirkung auf die Umwelt."
},
{
"s": "<m>Dieses Argument greift zu kurz, weil</m> …",
"erkl": "Ein Argument als unvollständig zeigen.",
"bsp": "Dieses Argument greift zu kurz, weil es die Kosten ignoriert."
}
]
},
{
"funktion": "Einwände entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Dem kann man entgegenhalten, dass</m> …",
"erkl": "Elegant widersprechen.",
"bsp": "Dem kann man entgegenhalten, dass die Zahlen etwas anderes zeigen."
},
{
"s": "<m>Das mag sein, ändert aber nichts daran, dass</m> …",
"erkl": "Zugeben – und trotzdem beim Punkt bleiben.",
"bsp": "Das mag sein, ändert aber nichts daran, dass es unfair ist."
},
{
"s": "<m>Da muss ich widersprechen:</m> …",
"erkl": "Direkt, aber sachlich.",
"bsp": "Da muss ich widersprechen: Das stimmt so nicht."
}
]
},
{
"funktion": "Moderieren und zusammenfassen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Halten wir fest:</m> …",
"erkl": "Zwischenstand zusammenfassen.",
"bsp": "Halten wir fest: Beide Seiten wollen eine faire Lösung."
},
{
"s": "<m>Lass uns beim Thema bleiben.</m>",
"erkl": "Die Debatte zurückholen.",
"bsp": "Lass uns beim Thema bleiben – wir waren bei den Kosten."
},
{
"s": "<m>Möchtest du direkt darauf antworten?</m>",
"erkl": "Das Wort weitergeben.",
"bsp": "Maria, möchtest du direkt darauf antworten?"
}
]
}
],
"merk": "Gut debattieren heißt abwägen: Einerseits … andererseits … – Bedingungen nennen (Es kommt darauf an, ob …) und Einwände sachlich entkräften.",
"tipp": "Benutze Fakten mit Quelle („Laut Statistischem Bundesamt …“). Das macht dein Argument viel stärker als „Ich habe gehört …“.",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person moderiert, zwei diskutieren 2 Minuten. Die moderierende Person muss 2 Sätze von der Folie benutzen."
],
"dialog": [
"Spielt die Debatte weiter – mit einer Publikumsfrage am Schluss."
]
},
"titel": "Homeoffice oder Büro?",
"emoji": "🏠",
"intro": "Jogginghose am Küchentisch oder Kaffee mit Kollegen? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/beruf/homeoffice.jpg",
"titelZuruf": "Zu Hause oder im Büro?",
"einstieg": {
"bild": "bilder/beruf/homeoffice.jpg",
"frage": "Blitzumfrage: Wo arbeitet oder lernt ihr am liebsten?",
"o": [
"Zu Hause",
"Im Büro / in der Schule",
"Mal so, mal so"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Homeoffice oder Büro – was ist besser?",
"glossar": {
"Präsenzpflicht": {
"e": "🏢",
"t": "Die Regel, an bestimmten Tagen im Büro anwesend sein zu müssen."
},
"Entgrenzung": {
"e": "🌀",
"t": "Die Grenze zwischen Arbeit und Privatleben verschwimmt."
},
"Recht auf Homeoffice": {
"e": "⚖️",
"t": "Ein gesetzlicher Anspruch, von zu Hause zu arbeiten – in Deutschland gibt es ihn nicht allgemein."
}
},
"dach": [
"2025 arbeiteten laut Destatis 25 Prozent aller Erwerbstätigen zumindest gelegentlich im Homeoffice – wieder auf dem Niveau von 2021.",
"Knapp die Hälfte der Homeoffice-Nutzenden ist häufiger am Arbeitsplatz als zu Hause.",
"Der Anteil steigt mit der Unternehmensgröße und ist in Schreibtischberufen am höchsten.",
"Ein allgemeines <g>Recht auf Homeoffice</g> gibt es in Deutschland nicht; viele Firmen führen eine <g>Präsenzpflicht</g> an festen Tagen ein.",
"Arbeitsforscher warnen vor <g>Entgrenzung</g>, betonen aber auch die bessere Vereinbarkeit von Familie und Beruf."
],
"dreiB": {
"beispiel": [
"Eine starre Präsenzpflicht ist <b>nicht mehr zeitgemäß</b>.",
"Sie ignoriert, dass <b>Aufgaben</b> unterschiedliche Arbeitsorte brauchen.",
"Konzentrierte Analyse gelingt zu Hause, <b>Kreativworkshops</b> eher vor Ort."
],
"themen": [
"Recht auf Homeoffice",
"Entgrenzung",
"Fachkräftemangel",
"Leere Büroflächen"
],
"bilder": [
"bilder/beruf/homeoffice.jpg",
"bilder/landeskunde/puenktlich-rp-homeoffice.webp",
"bilder/beruf/buero.jpg"
]
},
"satzbau": {
"titel": "Abwägen und Bedingungen nennen",
"bauplan": [
{
"satz": [
[
"Es kommt darauf an,",
"pron"
],
[
"ob",
"pron"
],
[
"die Aufgabe",
"nomen"
],
[
"Ruhe",
""
],
[
"erfordert.",
"verb"
]
],
"regel": "ob → das Verb am Ende."
},
{
"satz": [
[
"Einerseits",
"pron"
],
[
"gewinnt",
"verb"
],
[
"man",
"nomen"
],
[
"Zeit,",
""
],
[
"andererseits",
"pron"
],
[
"leidet",
"verb"
],
[
"der Austausch.",
"nomen"
]
],
"regel": "einerseits / andererseits + Verb sofort."
}
],
"saetze": [
{
"teile": [
[
"Dem kann man entgegenhalten,",
"pron"
],
[
"dass",
"pron"
],
[
"Präsenz",
"nomen"
],
[
"Vertrauen",
""
],
[
"schafft.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Grundsätzlich bin ich dafür,",
"pron"
],
[
"allerdings",
"pron"
],
[
"braucht",
"verb"
],
[
"es",
"nomen"
],
[
"feste Teamtage.",
""
]
],
"hilfe": "allerdings + Verb sofort"
},
{
"teile": [
[
"Dieses Argument greift zu kurz,",
"pron"
],
[
"weil",
"pron"
],
[
"es",
"nomen"
],
[
"die Entgrenzung",
""
],
[
"ausblendet.",
"verb"
]
],
"hilfe": "weil: Verb am Ende"
},
{
"teile": [
[
"Entscheidend ist meiner Ansicht nach,",
"pron"
],
[
"wie",
"pron"
],
[
"Führung",
"nomen"
],
[
"organisiert",
""
],
[
"wird.",
"verb"
]
],
"hilfe": "Passiv im Nebensatz: wird am Ende"
}
],
"legende": [
[
"Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Eine Podiumsdiskussion bei der IHK.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich vertrete die Ansicht, dass</m> es ein gesetzliches Recht auf Homeoffice geben sollte."
},
{
"wer": "B",
"t": "<m>Dem kann man entgegenhalten, dass</m> Firmen ihre Arbeitsorganisation selbst bestimmen müssen."
},
{
"wer": "A",
"t": "<m>Das mag sein, ändert aber nichts daran, dass</m> Beschäftigte mit langen Wegen benachteiligt sind."
},
{
"wer": "B",
"t": "<m>Es kommt darauf an, ob</m> die Tätigkeit überhaupt dafür geeignet ist. <m>Entscheidend ist meiner Ansicht nach</m> die Flexibilität im Einzelfall."
},
{
"wer": "A",
"t": "<m>Halten wir fest:</m> Wir sind uns einig, dass starre Regeln niemandem helfen."
}
]
},
"wassagen": [
{
"situation": "Welche Aussage ist differenziert?",
"o": [
"„Homeoffice ist faul.“",
"„Homeoffice funktioniert gut, sofern Teams klare Absprachen und feste Präsenztage haben.“",
"„Ich will nie ins Büro.“"
],
"r": 1,
"warum": "Eine Bedingung (sofern …) macht die Aussage differenziert."
},
{
"situation": "Als Moderator: Zwei sprechen gleichzeitig. Was sagst du?",
"o": [
"„Möchtest du direkt darauf antworten? Bitte nacheinander.“",
"„Ruhe!“",
"„Egal.“"
],
"r": 0,
"warum": "Freundlich ordnen und das Wort geben."
},
{
"situation": "Jemand sagt: „Das war schon immer so.“ Wie reagierst du am besten?",
"o": [
"„Stimmt, dann ist es entschieden.“",
"„Das ist ein Totschlagargument. Was spricht inhaltlich dafür?“",
"„So ein Unsinn.“"
],
"r": 1,
"warum": "Benenne das Totschlagargument und frag nach Inhalten – sachlich, ohne anzugreifen."
},
{
"situation": "Was ist korrekt?",
"o": [
"„Dem kann man entgegenhalten, dass die Kosten steigen.“",
"„Dem kann man entgegenhalten, dass steigen die Kosten.“",
"„Dagegen kann man halten, die Kosten steigen.“"
],
"r": 0,
"warum": "Nebensatz mit „dass“: Das Verb steht am Ende."
}
],
"puzzle": [
[
"Es kommt darauf an,",
"ob die Aufgabe Ruhe erfordert."
],
[
"Einerseits gewinnt man Zeit,",
"andererseits leidet der Austausch."
],
[
"Dieses Argument greift zu kurz,",
"weil es die Entgrenzung ausblendet."
],
[
"Grundsätzlich bin ich dafür,",
"allerdings braucht es feste Teamtage."
]
],
"rollen": [
{
"titel": "Verhandlung: Betriebsvereinbarung",
"bild": "bilder/beruf/buero.jpg",
"a": "Du vertrittst die Geschäftsführung und willst drei feste Präsenztage.",
"b": "Du vertrittst den Betriebsrat und forderst freie Wahl des Arbeitsorts.",
"ziel": "Eine dritte Person moderiert. Am Ende gibt es einen Kompromiss.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Dem kann man entgegenhalten, dass …",
"Halten wir fest: …",
"Möchtest du direkt darauf antworten?"
]
},
{
"titel": "Interview: Die leeren Bürotürme",
"bild": "bilder/thema/buero.jpg",
"a": "Du bist Journalist und fragst nach den Folgen leerer Büros für Innenstädte.",
"b": "Du bist Stadtplanerin und erklärst Chancen und Risiken.",
"ziel": "Mindestens 4 Fragen. Gibt es Ideen für die leeren Flächen?",
"hilfe": [
"Wie reagieren Sie auf den Vorwurf, dass …?",
"Das mag sein, allerdings …",
"Grundsätzlich …, allerdings …"
]
}
],
"fragen": [
{
"q": "Sollte der Staat ein Recht auf Homeoffice festschreiben?",
"folge": [
"Wer würde profitieren, wer verlieren?",
"Wie ist das in anderen Ländern?"
],
"antw": [
"Einerseits …, andererseits …",
"Entscheidend ist meiner Ansicht nach …"
]
},
{
"q": "Wie verändert Homeoffice unsere Städte und Beziehungen?",
"folge": [
"Was bedeutet das für Cafés, Büros, Verkehr?",
"Und für Freundschaften im Job?"
],
"antw": [
"Es kommt darauf an, ob …",
"Grundsätzlich …, allerdings …"
]
}
],
"debatte": {
"these": "Deutschland sollte ein gesetzliches Recht auf Homeoffice einführen.",
"bildPro": "bilder/beruf/homeoffice.jpg",
"bildContra": "bilder/beruf/buero.jpg",
"pro": [
"Mehr Gerechtigkeit für Beschäftigte mit langen Wegen oder Familie.",
"Weniger Verkehr und Emissionen.",
"Attraktiv im Wettbewerb um Fachkräfte."
],
"contra": [
"Eingriff in die unternehmerische Freiheit.",
"Nicht alle Tätigkeiten sind geeignet – neue Ungerechtigkeit.",
"Gefahr von Isolation und Entgrenzung."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"Eröffnungsplädoyer: jede Seite 90 Sekunden.",
"Kreuzverhör: Jede Seite stellt der anderen 2 kritische Fragen.",
"Freie Runde 3 Minuten – die Moderation achtet auf Zeit und Thema.",
"Schlussplädoyer: je 30 Sekunden. Moderation fasst zusammen: „Halten wir fest …“"
]
},
"challenge": [
{
"frage": "Moderiere 90 Sekunden: Fasse beide Seiten fair zusammen und stell eine Schlussfrage.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Die entscheidende Frage ist …"
]
},
{
"frage": "Wechsel die Seite: Vertritt 90 Sekunden die Position, die du nicht teilst.",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"quiz": [
{
"q": "Gibt es in Deutschland ein allgemeines Recht auf Homeoffice?",
"o": [
"Nein",
"Ja, seit 2020",
"Ja, aber nur für Beamte"
],
"r": 0,
"anschluss": "Sollte es eins geben?"
},
{
"q": "Was bedeutet „Entgrenzung“?",
"o": [
"Arbeit und Privatleben verschwimmen",
"Man arbeitet im Ausland",
"Man verliert den Job"
],
"r": 0,
"anschluss": "Kennst du das von dir?"
},
{
"q": "Was ist ein Totschlagargument?",
"o": [
"Ein Satz, der die Diskussion beendet, ohne etwas zu beweisen",
"Ein sehr gutes Argument",
"Ein Argument mit Zahlen"
],
"r": 0,
"anschluss": "Kennst du ein typisches Totschlagargument?"
},
{
"q": "Womit fasst man als Moderator zusammen?",
"o": [
"Halten wir fest: …",
"Ruhe bitte!",
"Ich habe gewonnen."
],
"r": 0,
"anschluss": "Fasse die Debatte in einem Satz zusammen."
}
]
}
},
"debatte-stadt-land": {
"ab": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Meinung sagen, mit „weil“ begründen, zustimmen und widersprechen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich finde</m>, …",
"erkl": "Der einfachste Start: Ich finde + deine Meinung. Danach normaler Satz: Verb auf Platz 2.",
"bsp": "Ich finde, das ist eine gute Idee.",
"var": [
"Ich denke, …",
"Ich glaube, …"
]
},
{
"s": "<m>Meiner Meinung nach</m> ist …",
"erkl": "Achtung: Danach kommt sofort das Verb!",
"bsp": "Meiner Meinung nach ist das zu teuer.",
"merk": "Meiner Meinung nach IST … – nicht: Meiner Meinung nach ich finde …"
},
{
"s": "<m>Für mich ist</m> … wichtig.",
"erkl": "Sag, was dir persönlich wichtig ist.",
"bsp": "Für mich ist der Preis wichtig."
}
]
},
{
"funktion": "Begründen und Beispiel geben",
"farbe": "gold",
"items": [
{
"s": "…, <m>weil</m> …",
"erkl": "Nach „weil“ steht das Verb am Ende.",
"bsp": "Ich bin dafür, weil es praktisch ist."
},
{
"s": "…, <m>denn</m> …",
"erkl": "Nach „denn“ bleibt die normale Wortstellung.",
"bsp": "Ich bin dagegen, denn es ist teuer."
},
{
"s": "<m>Zum Beispiel</m> …",
"erkl": "Jetzt kommt dein Beispiel aus dem Leben. Danach: Verb auf Platz 2.",
"bsp": "Zum Beispiel habe ich letzte Woche …"
}
]
},
{
"funktion": "Zustimmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das stimmt.</m>",
"erkl": "Kurz und klar.",
"bsp": "Das stimmt, das ist praktisch."
},
{
"s": "<m>Ich bin deiner Meinung.</m>",
"erkl": "Du denkst das Gleiche.",
"bsp": "Ich bin deiner Meinung. Das ist zu teuer.",
"merk": "NICHT: Ich bin einverstanden mit dir."
},
{
"s": "<m>Genau!</m> Das finde ich auch.",
"erkl": "Locker und freundlich.",
"bsp": "Genau! Das finde ich auch."
}
]
},
{
"funktion": "Widersprechen – freundlich",
"farbe": "rot",
"items": [
{
"s": "<m>Das sehe ich anders.</m>",
"erkl": "Höflich nein sagen.",
"bsp": "Das sehe ich anders. Für mich ist das nicht wichtig."
},
{
"s": "<m>Ja, aber</m> …",
"erkl": "Erst zustimmen, dann dein Argument.",
"bsp": "Ja, aber das kostet viel Geld."
},
{
"s": "<m>Ich bin nicht deiner Meinung</m>, weil …",
"erkl": "Klar, aber nicht unhöflich.",
"bsp": "Ich bin nicht deiner Meinung, weil das zu lange dauert."
}
]
}
],
"merk": "Ein gutes Argument = Behauptung + Begründung (weil …) + Beispiel. Widersprich immer freundlich: „Das sehe ich anders, weil …“",
"tipp": "Hör gut zu, bevor du antwortest. Wiederhole kurz, was die andere Person gesagt hat: „Du meinst also, …“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person sagt eine Meinung. Die nächste stimmt zu ODER widerspricht – mit einem Satz von der Folie."
],
"dialog": [
"Lest den Dialog noch einmal – aber die andere Person gewinnt am Ende! Ändert die letzte Zeile."
]
},
"titel": "Stadt oder Land – wo lebt man besser?",
"emoji": "🏙️",
"intro": "Großstadtleben oder Ruhe im Dorf? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort-ki/dorf.webp",
"titelZuruf": "Stadt oder Dorf?",
"einstieg": {
"bild": "bilder/wort-ki/dorf.webp",
"frage": "Blitzumfrage: Wo möchtet ihr in 10 Jahren wohnen?",
"o": [
"In einer Großstadt",
"In einer kleinen Stadt",
"Auf dem Land / im Dorf"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Wo lebt man besser?",
"glossar": {
"Dorf": {
"e": "🏡",
"t": "Ein kleiner Ort auf dem Land mit wenigen Häusern und Menschen."
},
"Miete": {
"e": "🔑",
"t": "Das Geld, das man jeden Monat für die Wohnung bezahlt."
},
"Verbindung": {
"e": "🚌",
"t": "Hier: Bus oder Bahn, mit dem man von A nach B kommt."
}
},
"dach": [
"In Großstädten wie München, Berlin oder Hamburg ist die <g>Miete</g> oft sehr hoch.",
"Auf dem Land sind die Wohnungen meistens billiger und größer.",
"In einem <g>Dorf</g> gibt es oft keinen Supermarkt und keinen Arzt.",
"Ohne Auto ist es auf dem Land schwer: Es gibt wenige <g>Verbindung</g>en mit Bus und Bahn."
],
"dreiB": {
"beispiel": [
"Ich möchte lieber <b>auf dem Land</b> wohnen.",
"<b>Weil</b> es dort ruhig ist.",
"<b>Zum Beispiel</b> höre ich in meiner Stadtwohnung jede Nacht Autos."
],
"themen": [
"Miete",
"Natur",
"Freizeit und Kultur",
"Bus und Bahn"
],
"bilder": [
"bilder/wort-ki/dorf.webp",
"bilder/thema/stadt.jpg",
"bilder/wort/miete.jpg"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich finde,",
"pron"
],
[
"das Leben auf dem Land",
"nomen"
],
[
"ist",
"verb"
],
[
"ruhiger.",
""
]
],
"regel": "Ich finde, + normaler Satz: das Verb steht auf Platz 2."
},
{
"satz": [
[
"…,",
""
],
[
"weil",
"pron"
],
[
"es",
"nomen"
],
[
"dort",
""
],
[
"mehr Natur",
""
],
[
"gibt.",
"verb"
]
],
"regel": "weil → das Verb geht ans Ende!"
}
],
"saetze": [
{
"teile": [
[
"Ich wohne gern in der Stadt,",
"pron"
],
[
"weil",
"pron"
],
[
"dort",
"nomen"
],
[
"viel",
""
],
[
"los",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "Verb ans Ende!"
},
{
"teile": [
[
"Ich finde,",
"pron"
],
[
"die Miete",
"nomen"
],
[
"ist",
"verb"
],
[
"zu hoch.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Auf dem Land",
"pron"
],
[
"braucht",
"verb"
],
[
"man",
"nomen"
],
[
"ein Auto.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich wohne lieber im Dorf,",
"pron"
],
[
"denn",
"pron"
],
[
"ich",
"nomen"
],
[
"liebe",
"verb"
],
[
"die Natur.",
""
]
],
"hilfe": "denn: Verb auf Platz 2"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Anna wohnt in Berlin. Ihr Bruder Max wohnt in einem Dorf. Sie telefonieren.",
"zeilen": [
{
"wer": "A",
"t": "Ich finde Berlin super! <m>Weil</m> hier immer etwas los ist."
},
{
"wer": "B",
"t": "<m>Das sehe ich anders.</m> Hier im Dorf ist es ruhig. Das finde ich besser."
},
{
"wer": "A",
"t": "<m>Ja, aber</m> wo gehst du am Abend hin?"
},
{
"wer": "B",
"t": "In den Garten! Und meine Wohnung ist doppelt so groß wie deine."
},
{
"wer": "A",
"t": "<m>Das stimmt.</m> Meine Miete ist wirklich zu hoch."
},
{
"wer": "B",
"t": "Komm doch am Wochenende! <m>Zum Beispiel</m> machen wir eine Fahrradtour."
}
]
},
"wassagen": [
{
"situation": "Welches Argument ist am stärksten?",
"o": [
"„Die Stadt ist gut.“",
"„Die Stadt ist gut, weil man kein Auto braucht. Zum Beispiel fahre ich überall mit der U-Bahn.“",
"„Stadt, ja!“"
],
"r": 1,
"warum": "Behauptung + Begründung + Beispiel."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Auf dem Land man braucht ein Auto.“",
"„Auf dem Land braucht man ein Auto.“",
"„Auf dem Land ein Auto man braucht.“"
],
"r": 1,
"warum": "Verb auf Platz 2: Auf dem Land BRAUCHT man …"
},
{
"situation": "Du denkst das Gleiche wie deine Freundin. Was sagst du?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich bin deiner Meinung.“",
"„Ich habe Meinung.“"
],
"r": 1,
"warum": "Richtig: Ich bin deiner Meinung. „Einverstanden mit dir“ sagt man nicht."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Meiner Meinung nach ich finde das gut.“",
"„Meiner Meinung nach ist das gut.“",
"„Meiner Meinung nach das ist gut.“"
],
"r": 1,
"warum": "Nach „Meiner Meinung nach“ kommt sofort das Verb: ist."
}
],
"puzzle": [
[
"Ich wohne lieber in der Stadt,",
"weil dort viel los ist."
],
[
"Auf dem Land sind",
"die Wohnungen billiger."
],
[
"Das sehe ich anders,",
"denn ich brauche Ruhe."
],
[
"Ja, aber im Dorf",
"gibt es keinen Arzt."
]
],
"rollen": [
{
"titel": "Die neue Wohnung",
"bild": "bilder/wort/miete.jpg",
"a": "Du willst in die Stadt ziehen – nah an der Arbeit.",
"b": "Du willst aufs Land ziehen – mit Garten.",
"ziel": "Ihr seid ein Paar. Jeder sagt 2 Argumente mit „weil“. Wo wohnt ihr?",
"hilfe": [
"Ich möchte …, weil …",
"Das sehe ich anders.",
"Ja, aber …",
"Okay, dann …"
]
},
{
"titel": "Besuch im Dorf",
"bild": "bilder/wort-ki/hofladen.webp",
"a": "Du wohnst im Dorf und zeigst deiner Freundin alles.",
"b": "Du kommst aus der Großstadt und findest alles langweilig.",
"ziel": "Überzeugt euch gegenseitig: Was ist schön im Dorf?",
"hilfe": [
"Hier gibt es …",
"Das ist langweilig, weil …",
"Das stimmt, aber …",
"Das finde ich schön!"
]
}
],
"fragen": [
{
"q": "Wo wohnst du jetzt – in der Stadt oder auf dem Land?",
"folge": [
"Was gefällt dir dort?",
"Was fehlt dir?"
],
"antw": [
"Ich wohne in …",
"Mir gefällt …, aber mir fehlt …"
]
},
{
"q": "Wo bist du aufgewachsen?",
"folge": [
"War das eine Stadt oder ein Dorf?",
"Möchtest du zurück?"
],
"antw": [
"Ich bin in … aufgewachsen.",
"Ich möchte (nicht) zurück, weil …"
]
}
],
"debatte": {
"these": "In der Stadt lebt man besser als auf dem Land.",
"bildPro": "bilder/thema/stadt.jpg",
"bildContra": "bilder/wort-ki/dorf.webp",
"pro": [
"Man braucht kein Auto – es gibt Bus und Bahn.",
"Es gibt viele Geschäfte, Kinos und Restaurants.",
"Es gibt mehr Arbeit.",
"Ärzte und Schulen sind nah."
],
"contra": [
"Auf dem Land ist es ruhiger.",
"Die Miete ist billiger und die Wohnungen sind größer.",
"Man ist in der Natur.",
"Die Nachbarn kennen sich."
],
"ablauf": [
"Rollen verteilen: eine Person dafür, eine dagegen, eine moderiert.",
"1 Minute vorbereiten: Jede Seite wählt 2 Argumente von ihrer Karte.",
"Jede Seite spricht 1 Minute (3-B-Regel!).",
"Die Moderation fragt: „Was sagst du dazu?“ – jede Seite antwortet einmal.",
"Rollen tauschen und noch einmal."
]
},
"challenge": [
{
"frage": "Überzeuge uns in 90 Sekunden: Stadt oder Land?",
"hilfe": [
"Ich finde …",
"weil …",
"zum Beispiel …",
"Deshalb …"
]
},
{
"frage": "Beschreib deinen Traumort zum Wohnen.",
"hilfe": [
"groß / klein",
"ruhig",
"Garten",
"in der Nähe von …"
]
}
],
"quiz": [
{
"q": "Was ist auf dem Land oft ein Problem?",
"o": [
"wenige Busse und Bahnen",
"zu viele Kinos",
"zu hohe Mieten"
],
"r": 0,
"anschluss": "Wie kommst du zur Arbeit?"
},
{
"q": "Wo ist die Miete meistens höher?",
"o": [
"in der Großstadt",
"im Dorf",
"überall gleich"
],
"r": 0,
"anschluss": "Wie ist das in deinem Land?"
},
{
"q": "Was sind die 3 B?",
"o": [
"Behauptung, Begründung, Beispiel",
"Baum, Brot, Butter",
"bitte, bitte, bitte"
],
"r": 0,
"anschluss": "Sag ein Argument mit allen 3 B!"
},
{
"q": "Was ist ein höflicher Widerspruch?",
"o": [
"Das sehe ich anders.",
"Quatsch!",
"Du bist falsch."
],
"r": 0,
"anschluss": "Widersprich jetzt jemandem höflich!"
}
]
},
"bb": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Argumente aufbauen, Gegenargumente entkräften, nachfragen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bin der Meinung, dass</m> …",
"erkl": "Nach „dass“ steht das Verb am Ende.",
"bsp": "Ich bin der Meinung, dass das sinnvoll ist."
},
{
"s": "<m>Ich bin davon überzeugt, dass</m> …",
"erkl": "Stärker: Du bist dir sehr sicher.",
"bsp": "Ich bin davon überzeugt, dass das die Zukunft ist."
},
{
"s": "<m>Für mich steht fest:</m> …",
"erkl": "Klar und deutlich.",
"bsp": "Für mich steht fest: Das ist keine gute Lösung."
}
]
},
{
"funktion": "Argumente aufbauen",
"farbe": "gold",
"items": [
{
"s": "<m>Ein wichtiger Grund ist, dass</m> …",
"erkl": "So startest du ein Argument.",
"bsp": "Ein wichtiger Grund ist, dass man Zeit spart."
},
{
"s": "<m>Außerdem</m> …",
"erkl": "Noch ein Argument. Danach kommt sofort das Verb.",
"bsp": "Außerdem ist es billiger."
},
{
"s": "<m>Das sieht man zum Beispiel daran, dass</m> …",
"erkl": "Dein Beispiel einleiten.",
"bsp": "Das sieht man zum Beispiel daran, dass viele Leute das so machen."
}
]
},
{
"funktion": "Gegenargument entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Das stimmt zwar, aber</m> …",
"erkl": "Erst etwas zugeben, dann dein stärkeres Argument.",
"bsp": "Das stimmt zwar, aber auf Dauer ist es teurer."
},
{
"s": "<m>Natürlich</m> …, <m>trotzdem</m> …",
"erkl": "Nach „trotzdem“ kommt das Verb.",
"bsp": "Natürlich ist es bequem, trotzdem finde ich es falsch."
},
{
"s": "<m>Das überzeugt mich nicht, weil</m> …",
"erkl": "Höflich, aber deutlich widersprechen.",
"bsp": "Das überzeugt mich nicht, weil es dafür keine Beweise gibt."
}
]
},
{
"funktion": "Nachfragen und unterbrechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz unterbrechen?</m>",
"erkl": "Höflich ins Gespräch kommen.",
"bsp": "Darf ich kurz unterbrechen? Das ist ein wichtiger Punkt."
},
{
"s": "<m>Habe ich dich richtig verstanden, dass</m> …?",
"erkl": "Prüfen, ob du richtig verstanden hast.",
"bsp": "Habe ich dich richtig verstanden, dass du ganz dagegen bist?"
},
{
"s": "<m>Was meinst du genau mit</m> …?",
"erkl": "Um eine Erklärung bitten.",
"bsp": "Was meinst du genau mit „unfair“?"
}
]
}
],
"merk": "Behauptung – Begründung – Beispiel. Und dann: Gegenargument nennen und entkräften („Das stimmt zwar, aber …“).",
"tipp": "Wer nachfragt, gewinnt Zeit und zeigt, dass er zuhört: „Habe ich dich richtig verstanden, dass …?“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Kettenspiel: Jede Person nimmt einen anderen Satz von der Folie und antwortet auf die Person davor."
],
"dialog": [
"Spielt den Dialog weiter: Wer findet das stärkste letzte Argument?"
]
},
"titel": "Stadt oder Land – wo lebt man besser?",
"emoji": "🏙️",
"intro": "Großstadtleben oder Ruhe im Dorf? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort-ki/dorf.webp",
"titelZuruf": "Stadt oder Dorf?",
"einstieg": {
"bild": "bilder/wort-ki/dorf.webp",
"frage": "Blitzumfrage: Wo möchtet ihr in 10 Jahren wohnen?",
"o": [
"In einer Großstadt",
"In einer kleinen Stadt",
"Auf dem Land / im Dorf"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Wo lebt man besser?",
"glossar": {
"Infrastruktur": {
"e": "🛤️",
"t": "Straßen, Bahn, Internet, Schulen, Ärzte – alles, was ein Ort zum Leben braucht."
},
"Landflucht": {
"e": "🏃",
"t": "Viele Menschen ziehen vom Land in die Städte."
},
"Mietpreise": {
"e": "📈",
"t": "Wie viel Geld man für eine Wohnung bezahlen muss."
}
},
"dach": [
"Die <g>Mietpreise</g> in deutschen Großstädten sind in den letzten Jahren stark gestiegen.",
"Viele junge Menschen ziehen für Studium und Arbeit in die Städte – manche Dörfer werden leerer (<g>Landflucht</g>).",
"Gleichzeitig ziehen Familien wieder an den Stadtrand oder aufs Land – auch, weil Homeoffice möglich ist.",
"Auf dem Land fehlt oft <g>Infrastruktur</g>: schnelles Internet, Ärzte, Busse."
],
"dreiB": {
"beispiel": [
"Ich bin der Meinung, dass das Land für Familien <b>attraktiver</b> ist.",
"<b>Ein wichtiger Grund ist</b>, dass Kinder dort mehr Platz und Natur haben.",
"<b>Das sieht man zum Beispiel daran</b>, dass meine Schwester mit ihren Kindern aufs Land gezogen ist."
],
"themen": [
"Mietpreise",
"Schnelles Internet",
"Kinder und Schule",
"Freizeitangebot"
],
"bilder": [
"bilder/wort-ki/dorf.webp",
"bilder/wort/miete.jpg",
"bilder/beruf/pendeln.jpg"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich bin der Meinung,",
"pron"
],
[
"dass",
"pron"
],
[
"das Land",
"nomen"
],
[
"attraktiver",
""
],
[
"wird.",
"verb"
]
],
"regel": "dass → das Verb geht ans Ende."
},
{
"satz": [
[
"Außerdem",
"pron"
],
[
"sind",
"verb"
],
[
"die Mieten",
"nomen"
],
[
"niedriger.",
""
]
],
"regel": "Außerdem + Verb sofort danach."
}
],
"saetze": [
{
"teile": [
[
"Das stimmt zwar,",
"pron"
],
[
"aber",
"pron"
],
[
"auf dem Land",
"nomen"
],
[
"fehlt",
"verb"
],
[
"die Infrastruktur.",
""
]
],
"hilfe": "aber: Verb auf Platz 2"
},
{
"teile": [
[
"Natürlich ist die Stadt teuer,",
"pron"
],
[
"trotzdem",
"pron"
],
[
"wohne",
"verb"
],
[
"ich",
"nomen"
],
[
"gern",
""
],
[
"hier.",
""
]
],
"hilfe": "trotzdem + Verb sofort"
},
{
"teile": [
[
"Ein wichtiger Grund ist,",
"pron"
],
[
"dass",
"pron"
],
[
"Kinder",
"nomen"
],
[
"mehr Platz",
""
],
[
"haben.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich bin davon überzeugt,",
"pron"
],
[
"dass",
"pron"
],
[
"Homeoffice",
"nomen"
],
[
"das Land",
""
],
[
"verändert.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Zwei Freunde suchen eine Wohnung für ihre Familien.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich bin der Meinung, dass</m> wir in der Stadt bleiben sollten. Hier ist alles nah."
},
{
"wer": "B",
"t": "<m>Das stimmt zwar, aber</m> wir zahlen 1.400 Euro für drei Zimmer!"
},
{
"wer": "A",
"t": "<m>Natürlich</m> ist die Miete hoch, <m>trotzdem</m> brauchen wir hier kein zweites Auto."
},
{
"wer": "B",
"t": "<m>Habe ich dich richtig verstanden, dass</m> du das Pendeln schlimmer findest als die Miete?"
},
{
"wer": "A",
"t": "Genau. Jeden Tag eine Stunde im Stau – nein danke."
},
{
"wer": "B",
"t": "<m>Ein wichtiger Grund</m> für das Land <m>ist</m> für mich aber der Garten für die Kinder."
}
]
},
"wassagen": [
{
"situation": "Welche Antwort entkräftet „Auf dem Land ist es langweilig“ am besten?",
"o": [
"„Nein.“",
"„Das stimmt zwar für Clubs, aber es gibt Vereine, Feste und viel Natur.“",
"„Ich mag Kühe.“"
],
"r": 1,
"warum": "Zugeben und dann entkräften."
},
{
"situation": "Was fragst du, um sicher zu sein?",
"o": [
"„Habe ich dich richtig verstanden, dass du nie umziehen willst?“",
"„Hä?“",
"„Du bist komisch.“"
],
"r": 0,
"warum": "Nachfragen zeigt: Du hörst zu."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Außerdem man spart Zeit.“",
"„Außerdem spart man Zeit.“",
"„Außerdem, man Zeit spart.“"
],
"r": 1,
"warum": "Nach „außerdem“ kommt sofort das Verb: spart man."
},
{
"situation": "Typischer Fehler: Was sagt man richtig?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich stimme dir zu.“",
"„Ich bin mit dir Meinung.“"
],
"r": 1,
"warum": "Ich stimme dir zu / Ich bin deiner Meinung. „Einverstanden“ benutzt man für Vorschläge: „Einverstanden, so machen wir das.“"
}
],
"puzzle": [
[
"Ich bin der Meinung, dass",
"das Land attraktiver wird."
],
[
"Das stimmt zwar,",
"aber auf dem Land fehlt die Infrastruktur."
],
[
"Natürlich ist die Stadt teuer,",
"trotzdem wohne ich gern hier."
],
[
"Außerdem sind",
"die Mieten auf dem Land niedriger."
]
],
"rollen": [
{
"titel": "Der Bürgermeister wirbt",
"bild": "bilder/wort-ki/dorf.webp",
"a": "Du bist Bürgermeisterin eines Dorfes und willst junge Familien gewinnen.",
"b": "Du bist Familienvater aus der Großstadt und hast Zweifel.",
"ziel": "Die Bürgermeisterin nennt 3 Gründe. Zieht die Familie um?",
"hilfe": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …",
"Außerdem …",
"Das überzeugt mich (nicht), weil …"
]
},
{
"titel": "Pendeln oder umziehen?",
"bild": "bilder/beruf/pendeln.jpg",
"a": "Du pendelst jeden Tag 70 Minuten. Du willst in die Stadt ziehen.",
"b": "Du bist der Partner und liebst euer Haus auf dem Land.",
"ziel": "Findet eine Lösung zusammen.",
"hilfe": [
"Natürlich …, trotzdem …",
"Habe ich dich richtig verstanden, dass …?",
"Wie wäre es, wenn …?"
]
}
],
"fragen": [
{
"q": "Was ist dir beim Wohnen am wichtigsten?",
"folge": [
"Lage, Preis oder Größe?",
"Worauf würdest du verzichten?"
],
"antw": [
"Für mich steht fest: …",
"Ein wichtiger Grund ist, dass …"
]
},
{
"q": "Gibt es in deinem Land auch Landflucht?",
"folge": [
"Wohin ziehen die Menschen?",
"Was passiert mit den Dörfern?"
],
"antw": [
"Das sieht man zum Beispiel daran, dass …",
"Das stimmt zwar, aber …"
]
}
],
"debatte": {
"these": "Für Familien ist das Leben auf dem Land besser als in der Stadt.",
"bildPro": "bilder/wort-ki/dorf.webp",
"bildContra": "bilder/thema/stadt.jpg",
"pro": [
"Mehr Platz und Natur für Kinder.",
"Niedrigere Mieten oder ein eigenes Haus.",
"Ruhiger und sicherer.",
"Starke Gemeinschaft in Vereinen."
],
"contra": [
"Lange Wege zu Schule, Arzt und Arbeit.",
"Ohne Auto geht fast nichts.",
"Weniger Kultur und Angebote für Jugendliche.",
"Oft langsames Internet."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"1 Minute vorbereiten: 2 Argumente und 1 mögliches Gegenargument notieren.",
"Eröffnung: jede Seite 1 Minute.",
"Freie Runde 3 Minuten: Gegenargumente entkräften, nachfragen.",
"Moderation fasst zusammen. Dann Rollen tauschen."
]
},
"challenge": [
{
"frage": "Du bist Anwalt der Großstadt: Verteidige sie 90 Sekunden.",
"hilfe": [
"Ein wichtiger Grund ist …",
"Außerdem …",
"Natürlich …, trotzdem …"
]
},
{
"frage": "Fasse die Debatte in 90 Sekunden fair zusammen.",
"hilfe": [
"Die eine Seite meint …",
"Die andere Seite sagt …",
"Am stärksten fand ich …"
]
}
],
"quiz": [
{
"q": "Was bedeutet „Landflucht“?",
"o": [
"Menschen ziehen vom Land in die Stadt",
"Menschen machen Urlaub auf dem Land",
"Tiere laufen weg"
],
"r": 0,
"anschluss": "Kennst du das aus deinem Land?"
},
{
"q": "Was gehört zur Infrastruktur?",
"o": [
"Internet, Busse, Ärzte",
"Möbel und Pflanzen",
"Hobbys"
],
"r": 0,
"anschluss": "Was fehlt bei dir in der Nähe?"
},
{
"q": "Wie entkräftet man ein Gegenargument?",
"o": [
"Das stimmt zwar, aber …",
"Das ist dumm.",
"Egal."
],
"r": 0,
"anschluss": "Entkräfte ein Argument der anderen Seite!"
},
{
"q": "Was kommt nach „außerdem“?",
"o": [
"sofort das Verb",
"das Verb am Ende",
"kein Verb"
],
"r": 0,
"anschluss": "Sag einen Satz mit „außerdem“."
}
]
},
"bc": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Differenziert argumentieren, abwägen, moderieren und zusammenfassen",
"redemittel": [
{
"funktion": "Differenziert Stellung nehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich vertrete die Ansicht, dass</m> …",
"erkl": "Formell und klar.",
"bsp": "Ich vertrete die Ansicht, dass Freiheit hier wichtiger ist."
},
{
"s": "<m>Es kommt darauf an, ob</m> …",
"erkl": "Zeigt: Die Antwort hat Bedingungen. Verb am Ende.",
"bsp": "Es kommt darauf an, ob man es langfristig betrachtet."
},
{
"s": "<m>Grundsätzlich</m> …, <m>allerdings</m> …",
"erkl": "Erst die Regel, dann die Einschränkung.",
"bsp": "Grundsätzlich bin ich dafür, allerdings nicht ohne Ausnahmen."
}
]
},
{
"funktion": "Abwägen und gewichten",
"farbe": "gold",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits</m> …",
"erkl": "Beide Seiten zeigen. Nach beiden Wörtern: Verb auf Platz 2.",
"bsp": "Einerseits spart man Zeit, andererseits verliert man Kontakt."
},
{
"s": "<m>Entscheidend ist meiner Ansicht nach</m> …",
"erkl": "Das wichtigste Argument hervorheben.",
"bsp": "Entscheidend ist meiner Ansicht nach die Wirkung auf die Umwelt."
},
{
"s": "<m>Dieses Argument greift zu kurz, weil</m> …",
"erkl": "Ein Argument als unvollständig zeigen.",
"bsp": "Dieses Argument greift zu kurz, weil es die Kosten ignoriert."
}
]
},
{
"funktion": "Einwände entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Dem kann man entgegenhalten, dass</m> …",
"erkl": "Elegant widersprechen.",
"bsp": "Dem kann man entgegenhalten, dass die Zahlen etwas anderes zeigen."
},
{
"s": "<m>Das mag sein, ändert aber nichts daran, dass</m> …",
"erkl": "Zugeben – und trotzdem beim Punkt bleiben.",
"bsp": "Das mag sein, ändert aber nichts daran, dass es unfair ist."
},
{
"s": "<m>Da muss ich widersprechen:</m> …",
"erkl": "Direkt, aber sachlich.",
"bsp": "Da muss ich widersprechen: Das stimmt so nicht."
}
]
},
{
"funktion": "Moderieren und zusammenfassen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Halten wir fest:</m> …",
"erkl": "Zwischenstand zusammenfassen.",
"bsp": "Halten wir fest: Beide Seiten wollen eine faire Lösung."
},
{
"s": "<m>Lass uns beim Thema bleiben.</m>",
"erkl": "Die Debatte zurückholen.",
"bsp": "Lass uns beim Thema bleiben – wir waren bei den Kosten."
},
{
"s": "<m>Möchtest du direkt darauf antworten?</m>",
"erkl": "Das Wort weitergeben.",
"bsp": "Maria, möchtest du direkt darauf antworten?"
}
]
}
],
"merk": "Gut debattieren heißt abwägen: Einerseits … andererseits … – Bedingungen nennen (Es kommt darauf an, ob …) und Einwände sachlich entkräften.",
"tipp": "Benutze Fakten mit Quelle („Laut Statistischem Bundesamt …“). Das macht dein Argument viel stärker als „Ich habe gehört …“.",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person moderiert, zwei diskutieren 2 Minuten. Die moderierende Person muss 2 Sätze von der Folie benutzen."
],
"dialog": [
"Spielt die Debatte weiter – mit einer Publikumsfrage am Schluss."
]
},
"titel": "Stadt oder Land – wo lebt man besser?",
"emoji": "🏙️",
"intro": "Großstadtleben oder Ruhe im Dorf? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort-ki/dorf.webp",
"titelZuruf": "Stadt oder Dorf?",
"einstieg": {
"bild": "bilder/wort-ki/dorf.webp",
"frage": "Blitzumfrage: Wo möchtet ihr in 10 Jahren wohnen?",
"o": [
"In einer Großstadt",
"In einer kleinen Stadt",
"Auf dem Land / im Dorf"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Wo lebt man besser?",
"glossar": {
"Gentrifizierung": {
"e": "🏗️",
"t": "Ein Viertel wird aufgewertet und teurer – alteingesessene Bewohner werden verdrängt."
},
"gleichwertige Lebensverhältnisse": {
"e": "⚖️",
"t": "Ein politisches Ziel in Deutschland: Überall sollen Menschen ähnlich gute Bedingungen haben."
},
"Speckgürtel": {
"e": "🍩",
"t": "Umgangssprachlich: die Orte rund um eine Großstadt, wo viele Pendler wohnen."
}
},
"dach": [
"In vielen Großstädten führt die steigende Nachfrage zu <g>Gentrifizierung</g> und Verdrängung.",
"Der <g>Speckgürtel</g> wächst, weil Menschen günstigeren Wohnraum suchen und pendeln.",
"Das Grundgesetz nennt das Ziel <g>gleichwertige Lebensverhältnisse</g> – in der Praxis gibt es große regionale Unterschiede.",
"Mit Homeoffice werden ländliche Regionen für manche Berufe attraktiver – sofern das Internet schnell genug ist."
],
"dreiB": {
"beispiel": [
"Der Staat sollte den <b>ländlichen Raum</b> gezielt stärken.",
"Nur so lässt sich der <b>Druck auf die Mietmärkte</b> der Großstädte senken.",
"Gute Zugverbindungen und Glasfaser machen <b>Kleinstädte</b> für Pendler und Homeoffice attraktiv."
],
"themen": [
"Gentrifizierung",
"Speckgürtel und Pendeln",
"Glasfaser auf dem Land",
"Gleichwertige Lebensverhältnisse"
],
"bilder": [
"bilder/thema/stadt.jpg",
"bilder/wort-ki/dorf.webp",
"bilder/beruf/pendeln.jpg"
]
},
"satzbau": {
"titel": "Abwägen und Bedingungen nennen",
"bauplan": [
{
"satz": [
[
"Es kommt darauf an,",
"pron"
],
[
"ob",
"pron"
],
[
"der ländliche Raum",
"nomen"
],
[
"angebunden",
""
],
[
"ist.",
"verb"
]
],
"regel": "ob → das Verb am Ende."
},
{
"satz": [
[
"Einerseits",
"pron"
],
[
"bietet",
"verb"
],
[
"die Stadt",
"nomen"
],
[
"Chancen,",
""
],
[
"andererseits",
"pron"
],
[
"steigen",
"verb"
],
[
"die Mieten.",
"nomen"
]
],
"regel": "einerseits / andererseits + Verb sofort."
}
],
"saetze": [
{
"teile": [
[
"Dem kann man entgegenhalten,",
"pron"
],
[
"dass",
"pron"
],
[
"Dörfer",
"nomen"
],
[
"Gemeinschaft",
""
],
[
"bieten.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Grundsätzlich bin ich dafür,",
"pron"
],
[
"allerdings",
"pron"
],
[
"muss",
"verb"
],
[
"die Bahn",
"nomen"
],
[
"ausgebaut werden.",
"verb"
]
],
"hilfe": "allerdings + Verb sofort; Passiv am Ende"
},
{
"teile": [
[
"Dieses Argument greift zu kurz,",
"pron"
],
[
"weil",
"pron"
],
[
"es",
"nomen"
],
[
"die Pendelwege",
""
],
[
"ignoriert.",
"verb"
]
],
"hilfe": "weil: Verb am Ende"
},
{
"teile": [
[
"Entscheidend ist meiner Ansicht nach,",
"pron"
],
[
"ob",
"pron"
],
[
"Arbeitsplätze",
"nomen"
],
[
"entstehen.",
"verb"
]
],
"hilfe": "ob: Verb am Ende"
}
],
"legende": [
[
"Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Eine Diskussion im Landtag über Förderprogramme.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich vertrete die Ansicht, dass</m> wir mehr Geld in den ländlichen Raum investieren müssen."
},
{
"wer": "B",
"t": "<m>Dem kann man entgegenhalten, dass</m> die meisten Menschen nun einmal in Städten leben und arbeiten."
},
{
"wer": "A",
"t": "<m>Das mag sein, ändert aber nichts daran, dass</m> die Mieten dort explodieren."
},
{
"wer": "B",
"t": "<m>Es kommt darauf an, ob</m> Förderung wirklich Arbeitsplätze schafft. <m>Entscheidend ist meiner Ansicht nach</m> die Bahnanbindung."
},
{
"wer": "A",
"t": "<m>Halten wir fest:</m> Ohne Infrastruktur funktioniert keine der beiden Lösungen."
}
]
},
"wassagen": [
{
"situation": "Welche Aussage ist differenziert?",
"o": [
"„Dörfer sind tot.“",
"„Das Land ist attraktiv, sofern Internet und Bahn funktionieren.“",
"„Städte sind laut.“"
],
"r": 1,
"warum": "Eine Bedingung macht die Aussage differenziert."
},
{
"situation": "Was bedeutet „Speckgürtel“?",
"o": [
"Die Orte rund um eine Großstadt",
"Eine regionale Wurstspezialität",
"Der Stadtkern"
],
"r": 0,
"warum": "Umgangssprache – aber in Debatten sehr häufig."
},
{
"situation": "Jemand sagt: „Das war schon immer so.“ Wie reagierst du am besten?",
"o": [
"„Stimmt, dann ist es entschieden.“",
"„Das ist ein Totschlagargument. Was spricht inhaltlich dafür?“",
"„So ein Unsinn.“"
],
"r": 1,
"warum": "Benenne das Totschlagargument und frag nach Inhalten – sachlich, ohne anzugreifen."
},
{
"situation": "Was ist korrekt?",
"o": [
"„Dem kann man entgegenhalten, dass die Kosten steigen.“",
"„Dem kann man entgegenhalten, dass steigen die Kosten.“",
"„Dagegen kann man halten, die Kosten steigen.“"
],
"r": 0,
"warum": "Nebensatz mit „dass“: Das Verb steht am Ende."
}
],
"puzzle": [
[
"Es kommt darauf an,",
"ob der ländliche Raum angebunden ist."
],
[
"Einerseits bietet die Stadt Chancen,",
"andererseits steigen die Mieten."
],
[
"Dieses Argument greift zu kurz,",
"weil es die Pendelwege ignoriert."
],
[
"Grundsätzlich bin ich dafür,",
"allerdings muss die Bahn ausgebaut werden."
]
],
"rollen": [
{
"titel": "Bürgerversammlung: Das Neubaugebiet",
"bild": "bilder/wort-ki/dorf.webp",
"a": "Du willst im Dorf ein Neubaugebiet für junge Familien.",
"b": "Du willst Felder und Natur schützen und lehnst es ab.",
"ziel": "Eine dritte Person moderiert. Am Ende stimmt die Gruppe ab.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Dem kann man entgegenhalten, dass …",
"Halten wir fest: …",
"Möchtest du direkt darauf antworten?"
]
},
{
"titel": "Interview: Mein Leben im Speckgürtel",
"bild": "bilder/beruf/pendeln.jpg",
"a": "Du bist Journalistin und fragst kritisch nach Pendeln, Kosten und Lebensqualität.",
"b": "Du pendelst seit Jahren und erzählst ehrlich von Vor- und Nachteilen.",
"ziel": "Mindestens 4 Fragen. Würde die Person wieder so entscheiden?",
"hilfe": [
"Wie reagieren Sie auf den Vorwurf, dass …?",
"Das mag sein, allerdings …",
"Grundsätzlich …, allerdings …"
]
}
],
"fragen": [
{
"q": "Ist es Aufgabe des Staates, Dörfer am Leben zu halten?",
"folge": [
"Wo ist die Grenze?",
"Wie ist das in deinem Herkunftsland?"
],
"antw": [
"Einerseits …, andererseits …",
"Entscheidend ist meiner Ansicht nach …"
]
},
{
"q": "Hast du Gentrifizierung schon selbst erlebt?",
"folge": [
"Was hat sich verändert?",
"Wer hat profitiert, wer verloren?"
],
"antw": [
"Es kommt darauf an, ob …",
"Grundsätzlich …, allerdings …"
]
}
],
"debatte": {
"these": "Der Staat sollte Umzüge aufs Land finanziell fördern, um die Großstädte zu entlasten.",
"bildPro": "bilder/wort-ki/dorf.webp",
"bildContra": "bilder/thema/stadt.jpg",
"pro": [
"Entlastet den überhitzten Wohnungsmarkt der Städte.",
"Belebt Dörfer, Schulen und Vereine.",
"Mit Homeoffice ist der Arbeitsort oft flexibel."
],
"contra": [
"Mehr Pendelverkehr und Flächenverbrauch.",
"Ohne Infrastruktur verpufft das Geld.",
"Der Staat sollte nicht lenken, wo Menschen wohnen."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"Eröffnungsplädoyer: jede Seite 90 Sekunden.",
"Kreuzverhör: Jede Seite stellt der anderen 2 kritische Fragen.",
"Freie Runde 3 Minuten – die Moderation achtet auf Zeit und Thema.",
"Schlussplädoyer: je 30 Sekunden. Moderation fasst zusammen: „Halten wir fest …“"
]
},
"challenge": [
{
"frage": "Moderiere 90 Sekunden: Fasse beide Seiten fair zusammen und stell eine Schlussfrage.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Die entscheidende Frage ist …"
]
},
{
"frage": "Wechsel die Seite: Vertritt 90 Sekunden die Position, die du nicht teilst.",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"quiz": [
{
"q": "Was bedeutet „Gentrifizierung“?",
"o": [
"Ein Viertel wird teurer, Bewohner werden verdrängt",
"Ein Dorf wird größer",
"Eine Stadt wird kleiner"
],
"r": 0,
"anschluss": "Kennst du ein Beispiel?"
},
{
"q": "Welches Ziel nennt das Grundgesetz?",
"o": [
"gleichwertige Lebensverhältnisse",
"gleich hohe Mieten",
"gleich große Städte"
],
"r": 0,
"anschluss": "Ist das realistisch?"
},
{
"q": "Was ist ein Totschlagargument?",
"o": [
"Ein Satz, der die Diskussion beendet, ohne etwas zu beweisen",
"Ein sehr gutes Argument",
"Ein Argument mit Zahlen"
],
"r": 0,
"anschluss": "Kennst du ein typisches Totschlagargument?"
},
{
"q": "Womit fasst man als Moderator zusammen?",
"o": [
"Halten wir fest: …",
"Ruhe bitte!",
"Ich habe gewonnen."
],
"r": 0,
"anschluss": "Fasse die Debatte in einem Satz zusammen."
}
]
}
},
"debatte-kinder-handy": {
"ab": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Meinung sagen, mit „weil“ begründen, zustimmen und widersprechen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich finde</m>, …",
"erkl": "Der einfachste Start: Ich finde + deine Meinung. Danach normaler Satz: Verb auf Platz 2.",
"bsp": "Ich finde, das ist eine gute Idee.",
"var": [
"Ich denke, …",
"Ich glaube, …"
]
},
{
"s": "<m>Meiner Meinung nach</m> ist …",
"erkl": "Achtung: Danach kommt sofort das Verb!",
"bsp": "Meiner Meinung nach ist das zu teuer.",
"merk": "Meiner Meinung nach IST … – nicht: Meiner Meinung nach ich finde …"
},
{
"s": "<m>Für mich ist</m> … wichtig.",
"erkl": "Sag, was dir persönlich wichtig ist.",
"bsp": "Für mich ist der Preis wichtig."
}
]
},
{
"funktion": "Begründen und Beispiel geben",
"farbe": "gold",
"items": [
{
"s": "…, <m>weil</m> …",
"erkl": "Nach „weil“ steht das Verb am Ende.",
"bsp": "Ich bin dafür, weil es praktisch ist."
},
{
"s": "…, <m>denn</m> …",
"erkl": "Nach „denn“ bleibt die normale Wortstellung.",
"bsp": "Ich bin dagegen, denn es ist teuer."
},
{
"s": "<m>Zum Beispiel</m> …",
"erkl": "Jetzt kommt dein Beispiel aus dem Leben. Danach: Verb auf Platz 2.",
"bsp": "Zum Beispiel habe ich letzte Woche …"
}
]
},
{
"funktion": "Zustimmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das stimmt.</m>",
"erkl": "Kurz und klar.",
"bsp": "Das stimmt, das ist praktisch."
},
{
"s": "<m>Ich bin deiner Meinung.</m>",
"erkl": "Du denkst das Gleiche.",
"bsp": "Ich bin deiner Meinung. Das ist zu teuer.",
"merk": "NICHT: Ich bin einverstanden mit dir."
},
{
"s": "<m>Genau!</m> Das finde ich auch.",
"erkl": "Locker und freundlich.",
"bsp": "Genau! Das finde ich auch."
}
]
},
{
"funktion": "Widersprechen – freundlich",
"farbe": "rot",
"items": [
{
"s": "<m>Das sehe ich anders.</m>",
"erkl": "Höflich nein sagen.",
"bsp": "Das sehe ich anders. Für mich ist das nicht wichtig."
},
{
"s": "<m>Ja, aber</m> …",
"erkl": "Erst zustimmen, dann dein Argument.",
"bsp": "Ja, aber das kostet viel Geld."
},
{
"s": "<m>Ich bin nicht deiner Meinung</m>, weil …",
"erkl": "Klar, aber nicht unhöflich.",
"bsp": "Ich bin nicht deiner Meinung, weil das zu lange dauert."
}
]
}
],
"merk": "Ein gutes Argument = Behauptung + Begründung (weil …) + Beispiel. Widersprich immer freundlich: „Das sehe ich anders, weil …“",
"tipp": "Hör gut zu, bevor du antwortest. Wiederhole kurz, was die andere Person gesagt hat: „Du meinst also, …“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person sagt eine Meinung. Die nächste stimmt zu ODER widerspricht – mit einem Satz von der Folie."
],
"dialog": [
"Lest den Dialog noch einmal – aber die andere Person gewinnt am Ende! Ändert die letzte Zeile."
]
},
"titel": "Ab wann ein eigenes Handy für Kinder?",
"emoji": "📱",
"intro": "Mit 8, mit 12 oder erst mit 14? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort-ki/kind.webp",
"titelZuruf": "Wann ist das richtige Alter?",
"einstieg": {
"bild": "bilder/wort-ki/kind.webp",
"frage": "Blitzumfrage: Ab wann sollte ein Kind ein eigenes Smartphone haben?",
"o": [
"Mit 8 Jahren oder früher",
"Mit 10 bis 12 Jahren",
"Mit 14 Jahren oder später"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Ab wann ein eigenes Handy?",
"glossar": {
"Smartphone": {
"e": "📱",
"t": "Ein Handy mit Internet, Apps und Kamera."
},
"erlauben": {
"e": "✅",
"t": "Ja sagen: Du darfst das machen."
},
"Bildschirmzeit": {
"e": "⏱️",
"t": "Wie lange man am Tag auf ein Handy oder einen Bildschirm schaut."
}
},
"dach": [
"In Deutschland bekommen viele Kinder ihr erstes eigenes <g>Smartphone</g> mit ungefähr 9 oder 10 Jahren.",
"Viele Kinder benutzen schon mit 7 Jahren manchmal ein Smartphone.",
"Viele Eltern machen Regeln für die <g>Bildschirmzeit</g>.",
"Fachleute sagen: Eltern sollten das Handy erst <g>erlauben</g>, wenn das Kind die Gefahren im Internet versteht."
],
"dreiB": {
"beispiel": [
"Kinder sollten <b>erst mit 12</b> ein Handy haben.",
"<b>Weil</b> sie vorher draußen spielen sollen.",
"<b>Zum Beispiel</b> spielt mein Neffe nur noch am Handy und nie mehr Fußball."
],
"themen": [
"Sicherheit auf dem Schulweg",
"Spielen und Freunde",
"Schule und Lernen",
"Gefahren im Internet"
],
"bilder": [
"bilder/wort-ki/kind.webp",
"bilder/wort-ki/handy.webp",
"bilder/wort-ki/eltern.webp"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich finde,",
"pron"
],
[
"Kinder",
"nomen"
],
[
"brauchen",
"verb"
],
[
"ein Handy.",
""
]
],
"regel": "Ich finde, + normaler Satz: das Verb steht auf Platz 2."
},
{
"satz": [
[
"…,",
""
],
[
"weil",
"pron"
],
[
"sie",
"nomen"
],
[
"die Eltern",
""
],
[
"anrufen",
""
],
[
"können.",
"verb"
]
],
"regel": "weil → das Verb geht ans Ende!"
}
],
"saetze": [
{
"teile": [
[
"Kinder sollen draußen spielen,",
"pron"
],
[
"weil",
"pron"
],
[
"das",
"nomen"
],
[
"gesund",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "Verb ans Ende!"
},
{
"teile": [
[
"Ich finde,",
"pron"
],
[
"10 Jahre",
"nomen"
],
[
"sind",
"verb"
],
[
"zu jung.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Mit 12 Jahren",
"pron"
],
[
"darf",
"verb"
],
[
"mein Kind",
"nomen"
],
[
"ein Handy",
""
],
[
"haben.",
"verb"
]
],
"hilfe": "Modalverb Platz 2, Infinitiv am Ende"
},
{
"teile": [
[
"Ich bin dafür,",
"pron"
],
[
"denn",
"pron"
],
[
"Kinder",
"nomen"
],
[
"lernen",
"verb"
],
[
"so viel.",
""
]
],
"hilfe": "denn: Verb auf Platz 2"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Paula ist 9. Sie will ein Handy. Ihre Eltern diskutieren.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich finde</m>, Paula braucht ein Handy. <m>Weil</m> sie allein zur Schule geht."
},
{
"wer": "B",
"t": "<m>Das sehe ich anders.</m> Sie ist zu jung."
},
{
"wer": "A",
"t": "<m>Ja, aber</m> alle Kinder in ihrer Klasse haben schon eins."
},
{
"wer": "B",
"t": "<m>Das stimmt.</m> Aber dann spielt sie nur noch am Handy."
},
{
"wer": "A",
"t": "Wir machen Regeln. <m>Zum Beispiel</m> nur eine halbe Stunde pro Tag."
},
{
"wer": "B",
"t": "Hm, okay. Ein einfaches Handy zum Telefonieren – <m>das finde ich auch gut.</m>"
}
]
},
"wassagen": [
{
"situation": "Welches Argument ist am stärksten?",
"o": [
"„Kinder brauchen ein Handy.“",
"„Kinder brauchen ein Handy, weil sie die Eltern anrufen können. Zum Beispiel wenn der Bus nicht kommt.“",
"„Handy, ja!“"
],
"r": 1,
"warum": "Behauptung + Begründung + Beispiel."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Mit 12 Jahren mein Kind darf ein Handy haben.“",
"„Mit 12 Jahren darf mein Kind ein Handy haben.“",
"„Mit 12 Jahren darf mein Kind haben ein Handy.“"
],
"r": 1,
"warum": "Verb auf Platz 2 (darf), Infinitiv am Ende (haben)."
},
{
"situation": "Du denkst das Gleiche wie deine Freundin. Was sagst du?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich bin deiner Meinung.“",
"„Ich habe Meinung.“"
],
"r": 1,
"warum": "Richtig: Ich bin deiner Meinung. „Einverstanden mit dir“ sagt man nicht."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Meiner Meinung nach ich finde das gut.“",
"„Meiner Meinung nach ist das gut.“",
"„Meiner Meinung nach das ist gut.“"
],
"r": 1,
"warum": "Nach „Meiner Meinung nach“ kommt sofort das Verb: ist."
}
],
"puzzle": [
[
"Kinder brauchen ein Handy,",
"weil sie die Eltern anrufen können."
],
[
"Ich finde, 10 Jahre",
"sind zu jung."
],
[
"Das sehe ich anders,",
"denn Kinder sollen draußen spielen."
],
[
"Ja, aber mit Regeln",
"ist ein Handy okay."
]
],
"rollen": [
{
"titel": "Ich will ein Handy!",
"bild": "bilder/wort-ki/kind.webp",
"a": "Du bist 10 Jahre alt und willst unbedingt ein Handy.",
"b": "Du bist die Mutter oder der Vater und bist unsicher.",
"ziel": "Das Kind sagt 2 Gründe mit „weil“. Was sagen die Eltern?",
"hilfe": [
"Ich will ein Handy, weil …",
"Du bist noch zu jung.",
"Ja, aber …",
"Okay, aber nur mit Regeln: …"
]
},
{
"titel": "Elternabend",
"bild": "bilder/wort-ki/eltern.webp",
"a": "Du willst: Keine Handys in der Grundschule.",
"b": "Du findest Handys wichtig für den Schulweg.",
"ziel": "Findet zusammen eine Regel für die Klasse.",
"hilfe": [
"Ich finde, …, weil …",
"Das sehe ich anders.",
"Wie wäre es, wenn …?",
"Einverstanden!"
]
}
],
"fragen": [
{
"q": "Wann hattest du dein erstes Handy?",
"folge": [
"Wie alt warst du?",
"Was hast du damit gemacht?"
],
"antw": [
"Ich war … Jahre alt.",
"Ich habe damit …"
]
},
{
"q": "Wie viel Zeit verbringst du am Handy?",
"folge": [
"Ist das zu viel?",
"Was machst du am meisten?"
],
"antw": [
"Ich bin ungefähr … am Handy.",
"Am meisten …"
]
}
],
"debatte": {
"these": "Kinder sollten erst mit 12 Jahren ein eigenes Smartphone bekommen.",
"bildPro": "bilder/wort-ki/kind.webp",
"bildContra": "bilder/wort-ki/handy.webp",
"pro": [
"Kleine Kinder sollen draußen spielen.",
"Im Internet gibt es Gefahren.",
"Ohne Handy schlafen Kinder besser.",
"Für Notfälle reicht ein einfaches Telefon."
],
"contra": [
"Kinder können die Eltern immer anrufen.",
"Alle Freunde haben ein Handy.",
"Kinder lernen mit Technik umzugehen.",
"Es gibt gute Lern-Apps."
],
"ablauf": [
"Rollen verteilen: eine Person dafür, eine dagegen, eine moderiert.",
"1 Minute vorbereiten: Jede Seite wählt 2 Argumente von ihrer Karte.",
"Jede Seite spricht 1 Minute (3-B-Regel!).",
"Die Moderation fragt: „Was sagst du dazu?“ – jede Seite antwortet einmal.",
"Rollen tauschen und noch einmal."
]
},
"challenge": [
{
"frage": "Überzeuge uns in 90 Sekunden: Ab wann ein Handy?",
"hilfe": [
"Ich finde …",
"weil …",
"zum Beispiel …",
"Deshalb …"
]
},
{
"frage": "Mach 3 Handy-Regeln für Kinder.",
"hilfe": [
"nur …",
"nicht beim Essen",
"am Abend",
"pro Tag"
]
}
],
"quiz": [
{
"q": "Wie alt sind Kinder in Deutschland ungefähr beim ersten eigenen Smartphone?",
"o": [
"9 bis 10 Jahre",
"3 Jahre",
"18 Jahre"
],
"r": 0,
"anschluss": "Und in deinem Land?"
},
{
"q": "Was ist „Bildschirmzeit“?",
"o": [
"die Zeit am Handy oder Bildschirm",
"die Uhrzeit auf dem Handy",
"die Zeit im Kino"
],
"r": 0,
"anschluss": "Wie viel Bildschirmzeit hast du heute?"
},
{
"q": "Was sind die 3 B?",
"o": [
"Behauptung, Begründung, Beispiel",
"Baum, Brot, Butter",
"bitte, bitte, bitte"
],
"r": 0,
"anschluss": "Sag ein Argument mit allen 3 B!"
},
{
"q": "Was ist ein höflicher Widerspruch?",
"o": [
"Das sehe ich anders.",
"Quatsch!",
"Du bist falsch."
],
"r": 0,
"anschluss": "Widersprich jetzt jemandem höflich!"
}
]
},
"bb": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Argumente aufbauen, Gegenargumente entkräften, nachfragen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bin der Meinung, dass</m> …",
"erkl": "Nach „dass“ steht das Verb am Ende.",
"bsp": "Ich bin der Meinung, dass das sinnvoll ist."
},
{
"s": "<m>Ich bin davon überzeugt, dass</m> …",
"erkl": "Stärker: Du bist dir sehr sicher.",
"bsp": "Ich bin davon überzeugt, dass das die Zukunft ist."
},
{
"s": "<m>Für mich steht fest:</m> …",
"erkl": "Klar und deutlich.",
"bsp": "Für mich steht fest: Das ist keine gute Lösung."
}
]
},
{
"funktion": "Argumente aufbauen",
"farbe": "gold",
"items": [
{
"s": "<m>Ein wichtiger Grund ist, dass</m> …",
"erkl": "So startest du ein Argument.",
"bsp": "Ein wichtiger Grund ist, dass man Zeit spart."
},
{
"s": "<m>Außerdem</m> …",
"erkl": "Noch ein Argument. Danach kommt sofort das Verb.",
"bsp": "Außerdem ist es billiger."
},
{
"s": "<m>Das sieht man zum Beispiel daran, dass</m> …",
"erkl": "Dein Beispiel einleiten.",
"bsp": "Das sieht man zum Beispiel daran, dass viele Leute das so machen."
}
]
},
{
"funktion": "Gegenargument entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Das stimmt zwar, aber</m> …",
"erkl": "Erst etwas zugeben, dann dein stärkeres Argument.",
"bsp": "Das stimmt zwar, aber auf Dauer ist es teurer."
},
{
"s": "<m>Natürlich</m> …, <m>trotzdem</m> …",
"erkl": "Nach „trotzdem“ kommt das Verb.",
"bsp": "Natürlich ist es bequem, trotzdem finde ich es falsch."
},
{
"s": "<m>Das überzeugt mich nicht, weil</m> …",
"erkl": "Höflich, aber deutlich widersprechen.",
"bsp": "Das überzeugt mich nicht, weil es dafür keine Beweise gibt."
}
]
},
{
"funktion": "Nachfragen und unterbrechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz unterbrechen?</m>",
"erkl": "Höflich ins Gespräch kommen.",
"bsp": "Darf ich kurz unterbrechen? Das ist ein wichtiger Punkt."
},
{
"s": "<m>Habe ich dich richtig verstanden, dass</m> …?",
"erkl": "Prüfen, ob du richtig verstanden hast.",
"bsp": "Habe ich dich richtig verstanden, dass du ganz dagegen bist?"
},
{
"s": "<m>Was meinst du genau mit</m> …?",
"erkl": "Um eine Erklärung bitten.",
"bsp": "Was meinst du genau mit „unfair“?"
}
]
}
],
"merk": "Behauptung – Begründung – Beispiel. Und dann: Gegenargument nennen und entkräften („Das stimmt zwar, aber …“).",
"tipp": "Wer nachfragt, gewinnt Zeit und zeigt, dass er zuhört: „Habe ich dich richtig verstanden, dass …?“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Kettenspiel: Jede Person nimmt einen anderen Satz von der Folie und antwortet auf die Person davor."
],
"dialog": [
"Spielt den Dialog weiter: Wer findet das stärkste letzte Argument?"
]
},
"titel": "Ab wann ein eigenes Handy für Kinder?",
"emoji": "📱",
"intro": "Mit 8, mit 12 oder erst mit 14? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort-ki/kind.webp",
"titelZuruf": "Wann ist das richtige Alter?",
"einstieg": {
"bild": "bilder/wort-ki/kind.webp",
"frage": "Blitzumfrage: Ab wann sollte ein Kind ein eigenes Smartphone haben?",
"o": [
"Mit 8 Jahren oder früher",
"Mit 10 bis 12 Jahren",
"Mit 14 Jahren oder später"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Ab wann ein eigenes Handy?",
"glossar": {
"Medienkompetenz": {
"e": "🧠",
"t": "Die Fähigkeit, Medien sinnvoll, kritisch und sicher zu nutzen."
},
"Cybermobbing": {
"e": "😢",
"t": "Jemand wird im Internet oder per Handy beleidigt oder ausgegrenzt."
},
"Jugendschutz": {
"e": "🛡️",
"t": "Regeln und Programme, die Kinder vor gefährlichen Inhalten schützen."
}
},
"dach": [
"Laut einer Bitkom-Studie von 2025 bekommen Kinder in Deutschland ihr erstes eigenes Smartphone im Durchschnitt mit etwa 9 Jahren.",
"Viele Eltern wünschen sich, dass ihre Kinder weniger Zeit am Smartphone verbringen.",
"Viele Eltern haben Angst vor <g>Cybermobbing</g> in sozialen Netzwerken.",
"Fachleute empfehlen Programme für den <g>Jugendschutz</g> – und vor allem <g>Medienkompetenz</g>: Kinder sollen lernen, Gefahren zu erkennen."
],
"dreiB": {
"beispiel": [
"Ich bin der Meinung, dass ein Verbot <b>nichts bringt</b>.",
"<b>Ein wichtiger Grund ist</b>, dass Kinder Medienkompetenz lernen müssen.",
"<b>Das sieht man zum Beispiel daran</b>, dass Jugendliche ohne Übung viel leichter auf Fake News hereinfallen."
],
"themen": [
"Cybermobbing",
"Gruppendruck in der Klasse",
"Medienkompetenz",
"Schlaf und Konzentration"
],
"bilder": [
"bilder/wort-ki/handy.webp",
"bilder/wort-ki/kind.webp",
"bilder/wort-ki/streit.webp"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich bin der Meinung,",
"pron"
],
[
"dass",
"pron"
],
[
"Kinder",
"nomen"
],
[
"Regeln",
""
],
[
"brauchen.",
"verb"
]
],
"regel": "dass → das Verb geht ans Ende."
},
{
"satz": [
[
"Außerdem",
"pron"
],
[
"lernen",
"verb"
],
[
"Kinder",
"nomen"
],
[
"Medienkompetenz.",
""
]
],
"regel": "Außerdem + Verb sofort danach."
}
],
"saetze": [
{
"teile": [
[
"Das stimmt zwar,",
"pron"
],
[
"aber",
"pron"
],
[
"der Gruppendruck",
"nomen"
],
[
"ist",
"verb"
],
[
"groß.",
""
]
],
"hilfe": "aber: Verb auf Platz 2"
},
{
"teile": [
[
"Natürlich gibt es Gefahren,",
"pron"
],
[
"trotzdem",
"pron"
],
[
"braucht",
"verb"
],
[
"mein Kind",
"nomen"
],
[
"ein Handy.",
""
]
],
"hilfe": "trotzdem + Verb sofort"
},
{
"teile": [
[
"Ein wichtiger Grund ist,",
"pron"
],
[
"dass",
"pron"
],
[
"Kinder",
"nomen"
],
[
"schlechter",
""
],
[
"schlafen.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich bin davon überzeugt,",
"pron"
],
[
"dass",
"pron"
],
[
"Verbote",
"nomen"
],
[
"nichts",
""
],
[
"bringen.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Zwei Mütter auf dem Spielplatz.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich bin der Meinung, dass</m> mein Sohn mit 10 zu jung für ein Smartphone ist."
},
{
"wer": "B",
"t": "<m>Das stimmt zwar</m> irgendwie, <m>aber</m> dann ist er in der Klasse der Einzige ohne."
},
{
"wer": "A",
"t": "<m>Natürlich</m> ist der Gruppendruck groß, <m>trotzdem</m> mache ich mir Sorgen wegen Cybermobbing."
},
{
"wer": "B",
"t": "<m>Habe ich dich richtig verstanden, dass</m> du ihm gar kein Handy geben willst?"
},
{
"wer": "A",
"t": "Doch – ein einfaches Handy zum Telefonieren."
},
{
"wer": "B",
"t": "<m>Ein wichtiger Grund</m> für ein Smartphone <m>ist</m> für mich aber, dass er Medienkompetenz lernt."
}
]
},
"wassagen": [
{
"situation": "Welche Antwort entkräftet „Alle haben schon eins“ am besten?",
"o": [
"„Mir egal.“",
"„Das stimmt zwar, aber das ist kein Grund – wichtig ist, ob mein Kind bereit ist.“",
"„Handys sind teuer.“"
],
"r": 1,
"warum": "Zugeben und dann ein stärkeres Kriterium nennen."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Ich bin der Meinung, dass Kinder brauchen Regeln.“",
"„Ich bin der Meinung, dass Kinder Regeln brauchen.“",
"„Ich bin der Meinung, Kinder dass Regeln brauchen.“"
],
"r": 1,
"warum": "Nach „dass“: Verb ans Ende."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Außerdem man spart Zeit.“",
"„Außerdem spart man Zeit.“",
"„Außerdem, man Zeit spart.“"
],
"r": 1,
"warum": "Nach „außerdem“ kommt sofort das Verb: spart man."
},
{
"situation": "Typischer Fehler: Was sagt man richtig?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich stimme dir zu.“",
"„Ich bin mit dir Meinung.“"
],
"r": 1,
"warum": "Ich stimme dir zu / Ich bin deiner Meinung. „Einverstanden“ benutzt man für Vorschläge: „Einverstanden, so machen wir das.“"
}
],
"puzzle": [
[
"Ich bin der Meinung, dass",
"Kinder klare Regeln brauchen."
],
[
"Das stimmt zwar,",
"aber der Gruppendruck ist groß."
],
[
"Natürlich gibt es Gefahren,",
"trotzdem braucht mein Kind ein Handy."
],
[
"Außerdem lernen Kinder",
"so Medienkompetenz."
]
],
"rollen": [
{
"titel": "Der Handy-Vertrag",
"bild": "bilder/wort-ki/handy.webp",
"a": "Du bist 11 und bekommst dein erstes Smartphone. Du willst wenige Regeln.",
"b": "Du bist der Vater und willst einen „Handy-Vertrag“ mit klaren Regeln.",
"ziel": "Schreibt zusammen 4 Regeln, mit denen beide leben können.",
"hilfe": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …",
"Natürlich …, trotzdem …",
"Einverstanden, wenn …"
]
},
{
"titel": "Handyverbot in der Schule?",
"bild": "bilder/wort-ki/streit.webp",
"a": "Du bist Schulleiterin und willst Handys in der Schule verbieten.",
"b": "Du bist Schülersprecher und bist dagegen.",
"ziel": "Beide nennen Argumente und entkräften eins. Was entscheidet ihr?",
"hilfe": [
"Habe ich Sie richtig verstanden, dass …?",
"Das überzeugt mich nicht, weil …",
"Außerdem …"
]
}
],
"fragen": [
{
"q": "Welche Regeln für Handys gab es in deiner Kindheit?",
"folge": [
"Was findest du heute davon richtig?",
"Was würdest du anders machen?"
],
"antw": [
"Für mich steht fest: …",
"Natürlich …, trotzdem …"
]
},
{
"q": "Wie schützt man Kinder im Internet?",
"folge": [
"Reichen Apps zum Jugendschutz?",
"Was können Schulen tun?"
],
"antw": [
"Ein wichtiger Grund ist, dass …",
"Das sieht man zum Beispiel daran, dass …"
]
}
],
"debatte": {
"these": "Smartphones sollten in Grundschulen komplett verboten sein.",
"bildPro": "bilder/wort-ki/kind.webp",
"bildContra": "bilder/wort-ki/handy.webp",
"pro": [
"Kinder konzentrieren sich besser.",
"Weniger Cybermobbing und Streit.",
"In der Pause spielen Kinder wieder zusammen.",
"Kein Druck, das neueste Handy zu haben."
],
"contra": [
"Kinder müssen Medienkompetenz lernen – auch in der Schule.",
"Für den Schulweg ist das Handy wichtig.",
"Verbote machen Handys nur spannender.",
"Lern-Apps können im Unterricht helfen."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"1 Minute vorbereiten: 2 Argumente und 1 mögliches Gegenargument notieren.",
"Eröffnung: jede Seite 1 Minute.",
"Freie Runde 3 Minuten: Gegenargumente entkräften, nachfragen.",
"Moderation fasst zusammen. Dann Rollen tauschen."
]
},
"challenge": [
{
"frage": "Du bist Anwalt der Kinder: Verteidige ihr Recht auf ein Handy 90 Sekunden.",
"hilfe": [
"Ein wichtiger Grund ist …",
"Außerdem …",
"Natürlich …, trotzdem …"
]
},
{
"frage": "Fasse die Debatte in 90 Sekunden fair zusammen.",
"hilfe": [
"Die eine Seite meint …",
"Die andere Seite sagt …",
"Am stärksten fand ich …"
]
}
],
"quiz": [
{
"q": "Was ist Medienkompetenz?",
"o": [
"Medien sinnvoll und kritisch nutzen können",
"ein schnelles Handy haben",
"viele Follower haben"
],
"r": 0,
"anschluss": "Wie hast du Medienkompetenz gelernt?"
},
{
"q": "Was ist Cybermobbing?",
"o": [
"Beleidigen und Ausgrenzen im Internet",
"ein Computerspiel",
"eine Sicherheits-App"
],
"r": 0,
"anschluss": "Wie kann man helfen?"
},
{
"q": "Wie entkräftet man ein Gegenargument?",
"o": [
"Das stimmt zwar, aber …",
"Das ist dumm.",
"Egal."
],
"r": 0,
"anschluss": "Entkräfte ein Argument der anderen Seite!"
},
{
"q": "Was kommt nach „außerdem“?",
"o": [
"sofort das Verb",
"das Verb am Ende",
"kein Verb"
],
"r": 0,
"anschluss": "Sag einen Satz mit „außerdem“."
}
]
},
"bc": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Differenziert argumentieren, abwägen, moderieren und zusammenfassen",
"redemittel": [
{
"funktion": "Differenziert Stellung nehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich vertrete die Ansicht, dass</m> …",
"erkl": "Formell und klar.",
"bsp": "Ich vertrete die Ansicht, dass Freiheit hier wichtiger ist."
},
{
"s": "<m>Es kommt darauf an, ob</m> …",
"erkl": "Zeigt: Die Antwort hat Bedingungen. Verb am Ende.",
"bsp": "Es kommt darauf an, ob man es langfristig betrachtet."
},
{
"s": "<m>Grundsätzlich</m> …, <m>allerdings</m> …",
"erkl": "Erst die Regel, dann die Einschränkung.",
"bsp": "Grundsätzlich bin ich dafür, allerdings nicht ohne Ausnahmen."
}
]
},
{
"funktion": "Abwägen und gewichten",
"farbe": "gold",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits</m> …",
"erkl": "Beide Seiten zeigen. Nach beiden Wörtern: Verb auf Platz 2.",
"bsp": "Einerseits spart man Zeit, andererseits verliert man Kontakt."
},
{
"s": "<m>Entscheidend ist meiner Ansicht nach</m> …",
"erkl": "Das wichtigste Argument hervorheben.",
"bsp": "Entscheidend ist meiner Ansicht nach die Wirkung auf die Umwelt."
},
{
"s": "<m>Dieses Argument greift zu kurz, weil</m> …",
"erkl": "Ein Argument als unvollständig zeigen.",
"bsp": "Dieses Argument greift zu kurz, weil es die Kosten ignoriert."
}
]
},
{
"funktion": "Einwände entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Dem kann man entgegenhalten, dass</m> …",
"erkl": "Elegant widersprechen.",
"bsp": "Dem kann man entgegenhalten, dass die Zahlen etwas anderes zeigen."
},
{
"s": "<m>Das mag sein, ändert aber nichts daran, dass</m> …",
"erkl": "Zugeben – und trotzdem beim Punkt bleiben.",
"bsp": "Das mag sein, ändert aber nichts daran, dass es unfair ist."
},
{
"s": "<m>Da muss ich widersprechen:</m> …",
"erkl": "Direkt, aber sachlich.",
"bsp": "Da muss ich widersprechen: Das stimmt so nicht."
}
]
},
{
"funktion": "Moderieren und zusammenfassen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Halten wir fest:</m> …",
"erkl": "Zwischenstand zusammenfassen.",
"bsp": "Halten wir fest: Beide Seiten wollen eine faire Lösung."
},
{
"s": "<m>Lass uns beim Thema bleiben.</m>",
"erkl": "Die Debatte zurückholen.",
"bsp": "Lass uns beim Thema bleiben – wir waren bei den Kosten."
},
{
"s": "<m>Möchtest du direkt darauf antworten?</m>",
"erkl": "Das Wort weitergeben.",
"bsp": "Maria, möchtest du direkt darauf antworten?"
}
]
}
],
"merk": "Gut debattieren heißt abwägen: Einerseits … andererseits … – Bedingungen nennen (Es kommt darauf an, ob …) und Einwände sachlich entkräften.",
"tipp": "Benutze Fakten mit Quelle („Laut Statistischem Bundesamt …“). Das macht dein Argument viel stärker als „Ich habe gehört …“.",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person moderiert, zwei diskutieren 2 Minuten. Die moderierende Person muss 2 Sätze von der Folie benutzen."
],
"dialog": [
"Spielt die Debatte weiter – mit einer Publikumsfrage am Schluss."
]
},
"titel": "Ab wann ein eigenes Handy für Kinder?",
"emoji": "📱",
"intro": "Mit 8, mit 12 oder erst mit 14? Erst eure Meinung – dann debattiert ihr fair.",
"titelBild": "bilder/wort-ki/kind.webp",
"titelZuruf": "Wann ist das richtige Alter?",
"einstieg": {
"bild": "bilder/wort-ki/kind.webp",
"frage": "Blitzumfrage: Ab wann sollte ein Kind ein eigenes Smartphone haben?",
"o": [
"Mit 8 Jahren oder früher",
"Mit 10 bis 12 Jahren",
"Mit 14 Jahren oder später"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Ab wann ein eigenes Handy?",
"glossar": {
"Altersgrenze": {
"e": "🔞",
"t": "Ein Mindestalter, ab dem etwas erlaubt ist – hier z. B. für soziale Netzwerke."
},
"Aufmerksamkeitsökonomie": {
"e": "🧲",
"t": "Apps verdienen Geld, indem sie möglichst viel Zeit und Aufmerksamkeit der Nutzer binden."
},
"elterliche Verantwortung": {
"e": "👪",
"t": "Die Pflicht der Eltern, über Erziehung und Schutz ihrer Kinder zu entscheiden."
}
},
"dach": [
"Laut Bitkom (2025) nutzen Kinder in Deutschland ab etwa 7 Jahren ein Smartphone und besitzen mit rund 9 Jahren ihr erstes eigenes.",
"Die meisten Eltern öffnen ihren Kindern ab etwa 13 Jahren soziale Netzwerke.",
"In mehreren Ländern wird über eine gesetzliche <g>Altersgrenze</g> für soziale Medien diskutiert – Australien hat ein Mindestalter von 16 Jahren beschlossen.",
"Kritiker verweisen auf die <g>Aufmerksamkeitsökonomie</g>: Apps sind darauf ausgelegt, Nutzer möglichst lange zu binden.",
"Gegner gesetzlicher Verbote betonen die <g>elterliche Verantwortung</g> und die Bedeutung von Medienbildung."
],
"dreiB": {
"beispiel": [
"Eine gesetzliche Altersgrenze für soziale Medien ist <b>überfällig</b>.",
"Eltern allein können sich gegen <b>Konzerne und Gruppendruck</b> kaum durchsetzen.",
"Wenn alle in der Klasse eine App nutzen, wird das <b>Verbot zu Hause</b> zur sozialen Ausgrenzung."
],
"themen": [
"Altersgrenze für Social Media",
"Aufmerksamkeitsökonomie",
"Medienbildung an Schulen",
"Elterliche Verantwortung"
],
"bilder": [
"bilder/wort-ki/handy.webp",
"bilder/wort-ki/kind.webp",
"bilder/wort-ki/eltern.webp"
]
},
"satzbau": {
"titel": "Abwägen und Bedingungen nennen",
"bauplan": [
{
"satz": [
[
"Es kommt darauf an,",
"pron"
],
[
"ob",
"pron"
],
[
"das Kind",
"nomen"
],
[
"reif genug",
""
],
[
"ist.",
"verb"
]
],
"regel": "ob → das Verb am Ende."
},
{
"satz": [
[
"Einerseits",
"pron"
],
[
"schützt",
"verb"
],
[
"ein Verbot,",
"nomen"
],
[
"andererseits",
"pron"
],
[
"verhindert",
"verb"
],
[
"es",
"nomen"
],
[
"Lernen.",
""
]
],
"regel": "einerseits / andererseits + Verb sofort."
}
],
"saetze": [
{
"teile": [
[
"Dem kann man entgegenhalten,",
"pron"
],
[
"dass",
"pron"
],
[
"Verbote",
"nomen"
],
[
"leicht",
""
],
[
"umgangen werden.",
"verb"
]
],
"hilfe": "Passiv im Nebensatz: werden am Ende"
},
{
"teile": [
[
"Grundsätzlich bin ich dafür,",
"pron"
],
[
"allerdings",
"pron"
],
[
"muss",
"verb"
],
[
"die Kontrolle",
"nomen"
],
[
"datensicher sein.",
"verb"
]
],
"hilfe": "allerdings + Verb sofort"
},
{
"teile": [
[
"Dieses Argument greift zu kurz,",
"pron"
],
[
"weil",
"pron"
],
[
"es",
"nomen"
],
[
"die Plattformen",
""
],
[
"entlastet.",
"verb"
]
],
"hilfe": "weil: Verb am Ende"
},
{
"teile": [
[
"Entscheidend ist meiner Ansicht nach,",
"pron"
],
[
"wer",
"pron"
],
[
"die Verantwortung",
"nomen"
],
[
"trägt.",
"verb"
]
],
"hilfe": "indirekte Frage: Verb am Ende"
}
],
"legende": [
[
"Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Eine Fernsehdebatte über Social Media für Kinder.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich vertrete die Ansicht, dass</m> Deutschland eine Altersgrenze von 16 Jahren für soziale Netzwerke braucht."
},
{
"wer": "B",
"t": "<m>Dem kann man entgegenhalten, dass</m> solche Verbote technisch leicht umgangen werden."
},
{
"wer": "A",
"t": "<m>Das mag sein, ändert aber nichts daran, dass</m> Eltern Unterstützung durch klare Regeln brauchen."
},
{
"wer": "B",
"t": "<m>Es kommt darauf an, ob</m> gleichzeitig Medienbildung stattfindet. <m>Entscheidend ist meiner Ansicht nach</m> die Verantwortung der Plattformen."
},
{
"wer": "A",
"t": "<m>Halten wir fest:</m> Wir wollen beide Kinder schützen – streiten aber über das Werkzeug."
}
]
},
"wassagen": [
{
"situation": "Welche Aussage wägt ab?",
"o": [
"„Social Media ist Gift.“",
"„Einerseits bieten Netzwerke Austausch, andererseits fördern sie Vergleich und Druck.“",
"„Kinder sind heute faul.“"
],
"r": 1,
"warum": "Einerseits … andererseits zeigt beide Seiten."
},
{
"situation": "Passiv im Nebensatz – was ist richtig?",
"o": [
"„…, dass Verbote leicht umgangen werden.“",
"„…, dass Verbote werden leicht umgangen.“",
"„…, dass werden Verbote leicht umgangen.“"
],
"r": 0,
"warum": "Im Nebensatz steht „werden“ ganz am Ende."
},
{
"situation": "Jemand sagt: „Das war schon immer so.“ Wie reagierst du am besten?",
"o": [
"„Stimmt, dann ist es entschieden.“",
"„Das ist ein Totschlagargument. Was spricht inhaltlich dafür?“",
"„So ein Unsinn.“"
],
"r": 1,
"warum": "Benenne das Totschlagargument und frag nach Inhalten – sachlich, ohne anzugreifen."
},
{
"situation": "Was ist korrekt?",
"o": [
"„Dem kann man entgegenhalten, dass die Kosten steigen.“",
"„Dem kann man entgegenhalten, dass steigen die Kosten.“",
"„Dagegen kann man halten, die Kosten steigen.“"
],
"r": 0,
"warum": "Nebensatz mit „dass“: Das Verb steht am Ende."
}
],
"puzzle": [
[
"Es kommt darauf an,",
"ob das Kind reif genug ist."
],
[
"Einerseits schützt ein Verbot,",
"andererseits verhindert es Lernen."
],
[
"Dieses Argument greift zu kurz,",
"weil es die Plattformen entlastet."
],
[
"Grundsätzlich bin ich dafür,",
"allerdings muss die Kontrolle datensicher sein."
]
],
"rollen": [
{
"titel": "Anhörung im Bundestag",
"bild": "bilder/wort-ki/handy.webp",
"a": "Du bist Kinderärztin und forderst eine Altersgrenze von 16 Jahren.",
"b": "Du vertrittst einen Digitalverband und lehnst Verbote ab.",
"ziel": "Eine dritte Person moderiert. Am Ende stimmt die Gruppe ab.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Dem kann man entgegenhalten, dass …",
"Halten wir fest: …",
"Möchtest du direkt darauf antworten?"
]
},
{
"titel": "Interview: Eine Familie ohne Smartphone",
"bild": "bilder/wort-ki/eltern.webp",
"a": "Du bist Journalist und fragst kritisch nach Ausgrenzung und Alltag.",
"b": "Deine Kinder (11 und 13) haben kein Smartphone – du erklärst die Entscheidung.",
"ziel": "Mindestens 4 Fragen. Die Mutter nennt auch Nachteile.",
"hilfe": [
"Wie reagieren Sie auf den Vorwurf, dass …?",
"Das mag sein, allerdings …",
"Grundsätzlich …, allerdings …"
]
}
],
"fragen": [
{
"q": "Wer trägt die Verantwortung: Eltern, Schule, Staat oder Plattformen?",
"folge": [
"Wie wird das in deinem Herkunftsland gesehen?",
"Wo sind die Grenzen staatlicher Regeln?"
],
"antw": [
"Einerseits …, andererseits …",
"Entscheidend ist meiner Ansicht nach …"
]
},
{
"q": "Wie hat das Smartphone deine eigene Kindheit oder die deiner Kinder verändert?",
"folge": [
"Was ist besser, was schlechter?",
"Was sollte man bewahren?"
],
"antw": [
"Es kommt darauf an, ob …",
"Grundsätzlich …, allerdings …"
]
}
],
"debatte": {
"these": "Deutschland sollte soziale Netzwerke für Kinder unter 16 Jahren gesetzlich verbieten.",
"bildPro": "bilder/wort-ki/kind.webp",
"bildContra": "bilder/wort-ki/handy.webp",
"pro": [
"Schützt vor Cybermobbing, Vergleichsdruck und Suchtmechanismen.",
"Entlastet Eltern gegenüber dem Gruppendruck.",
"Plattformen müssten endlich Verantwortung übernehmen."
],
"contra": [
"Verbote lassen sich leicht umgehen.",
"Altersprüfungen gefährden den Datenschutz.",
"Medienkompetenz lernt man nicht durch Fernhalten."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"Eröffnungsplädoyer: jede Seite 90 Sekunden.",
"Kreuzverhör: Jede Seite stellt der anderen 2 kritische Fragen.",
"Freie Runde 3 Minuten – die Moderation achtet auf Zeit und Thema.",
"Schlussplädoyer: je 30 Sekunden. Moderation fasst zusammen: „Halten wir fest …“"
]
},
"challenge": [
{
"frage": "Moderiere 90 Sekunden: Fasse beide Seiten fair zusammen und stell eine Schlussfrage.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Die entscheidende Frage ist …"
]
},
{
"frage": "Wechsel die Seite: Vertritt 90 Sekunden die Position, die du nicht teilst.",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"quiz": [
{
"q": "Was beschreibt „Aufmerksamkeitsökonomie“?",
"o": [
"Apps verdienen mit unserer Zeit und Aufmerksamkeit",
"Sparen beim Einkaufen",
"Konzentrationstraining"
],
"r": 0,
"anschluss": "Welche App kostet dich die meiste Zeit?"
},
{
"q": "Mit wie vielen Jahren besitzen Kinder laut Bitkom 2025 ihr erstes Smartphone?",
"o": [
"mit etwa 9 Jahren",
"mit etwa 14 Jahren",
"mit etwa 5 Jahren"
],
"r": 0,
"anschluss": "Ist das zu früh?"
},
{
"q": "Was ist ein Totschlagargument?",
"o": [
"Ein Satz, der die Diskussion beendet, ohne etwas zu beweisen",
"Ein sehr gutes Argument",
"Ein Argument mit Zahlen"
],
"r": 0,
"anschluss": "Kennst du ein typisches Totschlagargument?"
},
{
"q": "Womit fasst man als Moderator zusammen?",
"o": [
"Halten wir fest: …",
"Ruhe bitte!",
"Ich habe gewonnen."
],
"r": 0,
"anschluss": "Fasse die Debatte in einem Satz zusammen."
}
]
}
},
"debatte-sonntag": {
"ab": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Meinung sagen, mit „weil“ begründen, zustimmen und widersprechen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich finde</m>, …",
"erkl": "Der einfachste Start: Ich finde + deine Meinung. Danach normaler Satz: Verb auf Platz 2.",
"bsp": "Ich finde, das ist eine gute Idee.",
"var": [
"Ich denke, …",
"Ich glaube, …"
]
},
{
"s": "<m>Meiner Meinung nach</m> ist …",
"erkl": "Achtung: Danach kommt sofort das Verb!",
"bsp": "Meiner Meinung nach ist das zu teuer.",
"merk": "Meiner Meinung nach IST … – nicht: Meiner Meinung nach ich finde …"
},
{
"s": "<m>Für mich ist</m> … wichtig.",
"erkl": "Sag, was dir persönlich wichtig ist.",
"bsp": "Für mich ist der Preis wichtig."
}
]
},
{
"funktion": "Begründen und Beispiel geben",
"farbe": "gold",
"items": [
{
"s": "…, <m>weil</m> …",
"erkl": "Nach „weil“ steht das Verb am Ende.",
"bsp": "Ich bin dafür, weil es praktisch ist."
},
{
"s": "…, <m>denn</m> …",
"erkl": "Nach „denn“ bleibt die normale Wortstellung.",
"bsp": "Ich bin dagegen, denn es ist teuer."
},
{
"s": "<m>Zum Beispiel</m> …",
"erkl": "Jetzt kommt dein Beispiel aus dem Leben. Danach: Verb auf Platz 2.",
"bsp": "Zum Beispiel habe ich letzte Woche …"
}
]
},
{
"funktion": "Zustimmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das stimmt.</m>",
"erkl": "Kurz und klar.",
"bsp": "Das stimmt, das ist praktisch."
},
{
"s": "<m>Ich bin deiner Meinung.</m>",
"erkl": "Du denkst das Gleiche.",
"bsp": "Ich bin deiner Meinung. Das ist zu teuer.",
"merk": "NICHT: Ich bin einverstanden mit dir."
},
{
"s": "<m>Genau!</m> Das finde ich auch.",
"erkl": "Locker und freundlich.",
"bsp": "Genau! Das finde ich auch."
}
]
},
{
"funktion": "Widersprechen – freundlich",
"farbe": "rot",
"items": [
{
"s": "<m>Das sehe ich anders.</m>",
"erkl": "Höflich nein sagen.",
"bsp": "Das sehe ich anders. Für mich ist das nicht wichtig."
},
{
"s": "<m>Ja, aber</m> …",
"erkl": "Erst zustimmen, dann dein Argument.",
"bsp": "Ja, aber das kostet viel Geld."
},
{
"s": "<m>Ich bin nicht deiner Meinung</m>, weil …",
"erkl": "Klar, aber nicht unhöflich.",
"bsp": "Ich bin nicht deiner Meinung, weil das zu lange dauert."
}
]
}
],
"merk": "Ein gutes Argument = Behauptung + Begründung (weil …) + Beispiel. Widersprich immer freundlich: „Das sehe ich anders, weil …“",
"tipp": "Hör gut zu, bevor du antwortest. Wiederhole kurz, was die andere Person gesagt hat: „Du meinst also, …“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person sagt eine Meinung. Die nächste stimmt zu ODER widerspricht – mit einem Satz von der Folie."
],
"dialog": [
"Lest den Dialog noch einmal – aber die andere Person gewinnt am Ende! Ändert die letzte Zeile."
]
},
"titel": "Sollen Geschäfte sonntags öffnen?",
"emoji": "🛍️",
"intro": "Typisch deutsch: Sonntags ist fast alles zu. Gut so – oder unpraktisch? Erst eure Meinung, dann die Debatte.",
"titelBild": "bilder/wort-ki/geschaeft.webp",
"titelZuruf": "Sonntag: Ruhe oder Shopping?",
"einstieg": {
"bild": "bilder/wort-ki/geschaeft.webp",
"frage": "Blitzumfrage: Sonntags sind in Deutschland fast alle Geschäfte zu. Wie findet ihr das?",
"o": [
"Super – Sonntag ist Ruhetag",
"Unpraktisch – ich will einkaufen",
"Mir egal"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Sollen Geschäfte sonntags öffnen?",
"glossar": {
"Ruhetag": {
"e": "😴",
"t": "Ein Tag, an dem man nicht arbeitet und sich ausruht."
},
"geschlossen": {
"e": "🚪",
"t": "zu – man kann nicht hineingehen."
},
"verkaufsoffenen Sonntag": {
"e": "🛍️",
"t": "Ein besonderer Sonntag, an dem die Geschäfte ausnahmsweise offen sind."
}
},
"dach": [
"In Deutschland ist der Sonntag ein <g>Ruhetag</g>. Fast alle Geschäfte sind <g>geschlossen</g>.",
"Bäckereien, Tankstellen und Geschäfte am Bahnhof dürfen oft öffnen.",
"Ein paar Mal im Jahr gibt es einen <g>verkaufsoffenen Sonntag</g> – zum Beispiel bei einem Stadtfest.",
"Viele Menschen aus anderen Ländern finden das am Anfang komisch."
],
"dreiB": {
"beispiel": [
"Geschäfte sollen am Sonntag <b>geschlossen</b> bleiben.",
"<b>Weil</b> die Verkäufer auch frei haben müssen.",
"<b>Zum Beispiel</b> arbeitet meine Freundin im Supermarkt – sie braucht den Sonntag für ihre Kinder."
],
"themen": [
"Familie am Sonntag",
"Einkaufen nach der Arbeit",
"Arbeit für Verkäufer",
"Touristen"
],
"bilder": [
"bilder/wort-ki/geschaeft.webp",
"bilder/wort-ki/eltern.webp",
"bilder/thema/einkaufen.jpg"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich finde,",
"pron"
],
[
"der Sonntag",
"nomen"
],
[
"ist",
"verb"
],
[
"wichtig.",
""
]
],
"regel": "Ich finde, + normaler Satz: das Verb steht auf Platz 2."
},
{
"satz": [
[
"…,",
""
],
[
"weil",
"pron"
],
[
"die Familie",
"nomen"
],
[
"Zeit",
""
],
[
"hat.",
"verb"
]
],
"regel": "weil → das Verb geht ans Ende!"
}
],
"saetze": [
{
"teile": [
[
"Ich will sonntags einkaufen,",
"pron"
],
[
"weil",
"pron"
],
[
"ich",
"nomen"
],
[
"unter der Woche",
""
],
[
"arbeite.",
"verb"
]
],
"hilfe": "Verb ans Ende!"
},
{
"teile": [
[
"Am Sonntag",
"pron"
],
[
"sind",
"verb"
],
[
"die Geschäfte",
"nomen"
],
[
"zu.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich finde,",
"pron"
],
[
"Verkäufer",
"nomen"
],
[
"brauchen",
"verb"
],
[
"einen freien Tag.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich bin dagegen,",
"pron"
],
[
"denn",
"pron"
],
[
"der Sonntag",
"nomen"
],
[
"ist",
"verb"
],
[
"für die Familie.",
""
]
],
"hilfe": "denn: Verb auf Platz 2"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Samira ist neu in Deutschland. Es ist Sonntag. Sie spricht mit ihrer Nachbarin.",
"zeilen": [
{
"wer": "A",
"t": "Entschuldigung, wissen Sie, warum der Supermarkt zu ist?"
},
{
"wer": "B",
"t": "Heute ist Sonntag. Da sind die Geschäfte <m>geschlossen</m>."
},
{
"wer": "A",
"t": "Wirklich? <m>Ich finde</m>, das ist unpraktisch. <m>Weil</m> ich nur am Wochenende Zeit habe."
},
{
"wer": "B",
"t": "<m>Das sehe ich anders.</m> Am Sonntag ist es ruhig. Wir gehen spazieren."
},
{
"wer": "A",
"t": "<m>Ja, aber</m> ich brauche Milch!"
},
{
"wer": "B",
"t": "Haha, <m>zum Beispiel</m> gibt es am Bahnhof einen Laden. Der ist offen!"
}
]
},
"wassagen": [
{
"situation": "Welches Argument ist am stärksten?",
"o": [
"„Sonntag ist gut.“",
"„Der Sonntag ist wichtig, weil Familien Zeit zusammen haben. Zum Beispiel essen wir sonntags immer zusammen.“",
"„Sonntag, ja!“"
],
"r": 1,
"warum": "Behauptung + Begründung + Beispiel."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Am Sonntag die Geschäfte sind zu.“",
"„Am Sonntag sind die Geschäfte zu.“",
"„Am Sonntag sind zu die Geschäfte.“"
],
"r": 1,
"warum": "Verb auf Platz 2: Am Sonntag SIND die Geschäfte zu."
},
{
"situation": "Du denkst das Gleiche wie deine Freundin. Was sagst du?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich bin deiner Meinung.“",
"„Ich habe Meinung.“"
],
"r": 1,
"warum": "Richtig: Ich bin deiner Meinung. „Einverstanden mit dir“ sagt man nicht."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Meiner Meinung nach ich finde das gut.“",
"„Meiner Meinung nach ist das gut.“",
"„Meiner Meinung nach das ist gut.“"
],
"r": 1,
"warum": "Nach „Meiner Meinung nach“ kommt sofort das Verb: ist."
}
],
"puzzle": [
[
"Ich will sonntags einkaufen,",
"weil ich unter der Woche arbeite."
],
[
"Am Sonntag sind",
"die meisten Geschäfte zu."
],
[
"Das sehe ich anders,",
"denn Verkäufer brauchen auch frei."
],
[
"Ja, aber am Bahnhof",
"kann man einkaufen."
]
],
"rollen": [
{
"titel": "Sonntag ohne Milch",
"bild": "bilder/wort-ki/hofladen.webp",
"a": "Es ist Sonntag. Du hast keine Milch und keinen Kaffee. Du ärgerst dich.",
"b": "Du bist die Nachbarin und findest den Ruhetag super.",
"ziel": "Jeder sagt 2 Argumente mit „weil“. Hilft die Nachbarin?",
"hilfe": [
"Ich ärgere mich, weil …",
"Ich finde den Sonntag gut, weil …",
"Ja, aber …",
"Ich gebe dir Milch!"
]
},
{
"titel": "Die Verkäuferin und der Chef",
"bild": "bilder/wort-ki/geschaeft.webp",
"a": "Du bist der Chef. Du willst am verkaufsoffenen Sonntag öffnen.",
"b": "Du bist Verkäuferin und willst sonntags frei haben.",
"ziel": "Sprecht höflich. Findet eine Lösung.",
"hilfe": [
"Ich möchte …, weil …",
"Das sehe ich anders.",
"Wie wäre es, wenn …?",
"Okay, einverstanden."
]
}
],
"fragen": [
{
"q": "Was machst du am Sonntag?",
"folge": [
"Arbeitest du manchmal sonntags?",
"Was ist dein liebstes Sonntagsritual?"
],
"antw": [
"Am Sonntag …",
"Am liebsten …"
]
},
{
"q": "Sind die Geschäfte in deinem Land sonntags offen?",
"folge": [
"Wie findest du das?",
"Was hat dich in Deutschland überrascht?"
],
"antw": [
"In meinem Land …",
"Mich hat überrascht, dass …"
]
}
],
"debatte": {
"these": "Alle Geschäfte sollen auch am Sonntag öffnen dürfen.",
"bildPro": "bilder/thema/einkaufen.jpg",
"bildContra": "bilder/wort-ki/kirche.webp",
"pro": [
"Viele Menschen haben nur am Wochenende Zeit.",
"Man kann ruhig und entspannt einkaufen.",
"Touristen können einkaufen.",
"In vielen Ländern ist das normal."
],
"contra": [
"Verkäufer brauchen auch einen freien Tag.",
"Familien haben Zeit zusammen.",
"Der Sonntag ist ruhig – das ist gesund.",
"Man kann auch am Samstag einkaufen."
],
"ablauf": [
"Rollen verteilen: eine Person dafür, eine dagegen, eine moderiert.",
"1 Minute vorbereiten: Jede Seite wählt 2 Argumente von ihrer Karte.",
"Jede Seite spricht 1 Minute (3-B-Regel!).",
"Die Moderation fragt: „Was sagst du dazu?“ – jede Seite antwortet einmal.",
"Rollen tauschen und noch einmal."
]
},
"challenge": [
{
"frage": "Überzeuge uns in 90 Sekunden: Sonntags einkaufen – ja oder nein?",
"hilfe": [
"Ich finde …",
"weil …",
"zum Beispiel …",
"Deshalb …"
]
},
{
"frage": "Beschreib deinen perfekten Sonntag.",
"hilfe": [
"ausschlafen",
"frühstücken",
"spazieren gehen",
"Freunde"
]
}
],
"quiz": [
{
"q": "Welche Geschäfte dürfen sonntags oft öffnen?",
"o": [
"Bäckereien und Läden am Bahnhof",
"alle Supermärkte",
"keine"
],
"r": 0,
"anschluss": "Wo kaufst du sonntags ein?"
},
{
"q": "Was ist ein verkaufsoffener Sonntag?",
"o": [
"ein Sonntag, an dem Geschäfte ausnahmsweise offen sind",
"jeder Sonntag",
"ein Feiertag ohne Geschäfte"
],
"r": 0,
"anschluss": "Warst du schon mal bei einem?"
},
{
"q": "Was sind die 3 B?",
"o": [
"Behauptung, Begründung, Beispiel",
"Baum, Brot, Butter",
"bitte, bitte, bitte"
],
"r": 0,
"anschluss": "Sag ein Argument mit allen 3 B!"
},
{
"q": "Was ist ein höflicher Widerspruch?",
"o": [
"Das sehe ich anders.",
"Quatsch!",
"Du bist falsch."
],
"r": 0,
"anschluss": "Widersprich jetzt jemandem höflich!"
}
]
},
"bb": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Argumente aufbauen, Gegenargumente entkräften, nachfragen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bin der Meinung, dass</m> …",
"erkl": "Nach „dass“ steht das Verb am Ende.",
"bsp": "Ich bin der Meinung, dass das sinnvoll ist."
},
{
"s": "<m>Ich bin davon überzeugt, dass</m> …",
"erkl": "Stärker: Du bist dir sehr sicher.",
"bsp": "Ich bin davon überzeugt, dass das die Zukunft ist."
},
{
"s": "<m>Für mich steht fest:</m> …",
"erkl": "Klar und deutlich.",
"bsp": "Für mich steht fest: Das ist keine gute Lösung."
}
]
},
{
"funktion": "Argumente aufbauen",
"farbe": "gold",
"items": [
{
"s": "<m>Ein wichtiger Grund ist, dass</m> …",
"erkl": "So startest du ein Argument.",
"bsp": "Ein wichtiger Grund ist, dass man Zeit spart."
},
{
"s": "<m>Außerdem</m> …",
"erkl": "Noch ein Argument. Danach kommt sofort das Verb.",
"bsp": "Außerdem ist es billiger."
},
{
"s": "<m>Das sieht man zum Beispiel daran, dass</m> …",
"erkl": "Dein Beispiel einleiten.",
"bsp": "Das sieht man zum Beispiel daran, dass viele Leute das so machen."
}
]
},
{
"funktion": "Gegenargument entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Das stimmt zwar, aber</m> …",
"erkl": "Erst etwas zugeben, dann dein stärkeres Argument.",
"bsp": "Das stimmt zwar, aber auf Dauer ist es teurer."
},
{
"s": "<m>Natürlich</m> …, <m>trotzdem</m> …",
"erkl": "Nach „trotzdem“ kommt das Verb.",
"bsp": "Natürlich ist es bequem, trotzdem finde ich es falsch."
},
{
"s": "<m>Das überzeugt mich nicht, weil</m> …",
"erkl": "Höflich, aber deutlich widersprechen.",
"bsp": "Das überzeugt mich nicht, weil es dafür keine Beweise gibt."
}
]
},
{
"funktion": "Nachfragen und unterbrechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz unterbrechen?</m>",
"erkl": "Höflich ins Gespräch kommen.",
"bsp": "Darf ich kurz unterbrechen? Das ist ein wichtiger Punkt."
},
{
"s": "<m>Habe ich dich richtig verstanden, dass</m> …?",
"erkl": "Prüfen, ob du richtig verstanden hast.",
"bsp": "Habe ich dich richtig verstanden, dass du ganz dagegen bist?"
},
{
"s": "<m>Was meinst du genau mit</m> …?",
"erkl": "Um eine Erklärung bitten.",
"bsp": "Was meinst du genau mit „unfair“?"
}
]
}
],
"merk": "Behauptung – Begründung – Beispiel. Und dann: Gegenargument nennen und entkräften („Das stimmt zwar, aber …“).",
"tipp": "Wer nachfragt, gewinnt Zeit und zeigt, dass er zuhört: „Habe ich dich richtig verstanden, dass …?“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Kettenspiel: Jede Person nimmt einen anderen Satz von der Folie und antwortet auf die Person davor."
],
"dialog": [
"Spielt den Dialog weiter: Wer findet das stärkste letzte Argument?"
]
},
"titel": "Sollen Geschäfte sonntags öffnen?",
"emoji": "🛍️",
"intro": "Typisch deutsch: Sonntags ist fast alles zu. Gut so – oder unpraktisch? Erst eure Meinung, dann die Debatte.",
"titelBild": "bilder/wort-ki/geschaeft.webp",
"titelZuruf": "Sonntag: Ruhe oder Shopping?",
"einstieg": {
"bild": "bilder/wort-ki/geschaeft.webp",
"frage": "Blitzumfrage: Sonntags sind in Deutschland fast alle Geschäfte zu. Wie findet ihr das?",
"o": [
"Super – Sonntag ist Ruhetag",
"Unpraktisch – ich will einkaufen",
"Mir egal"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Sollen Geschäfte sonntags öffnen?",
"glossar": {
"Sonntagsruhe": {
"e": "🔔",
"t": "Der Sonntag als Tag der Ruhe – in Deutschland gesetzlich geschützt."
},
"Ladenöffnungszeiten": {
"e": "🕘",
"t": "Die Zeiten, zu denen Geschäfte offen sein dürfen."
},
"Gewerkschaft": {
"e": "✊",
"t": "Eine Organisation, die die Interessen von Arbeitnehmern vertritt."
}
},
"dach": [
"In Deutschland ist die <g>Sonntagsruhe</g> im Grundgesetz geschützt.",
"Die <g>Ladenöffnungszeiten</g> regeln die Bundesländer. Verkaufsoffene Sonntage brauchen meistens einen besonderen Anlass, zum Beispiel ein Stadtfest.",
"In den meisten Bundesländern sind nur wenige verkaufsoffene Sonntage pro Jahr erlaubt – in NRW und Berlin bis zu acht.",
"Der Handelsverband will mehr verkaufsoffene Sonntage, Kirchen und <g>Gewerkschaft</g>en sind dagegen."
],
"dreiB": {
"beispiel": [
"Ich bin der Meinung, dass die Sonntagsruhe <b>bleiben</b> sollte.",
"<b>Ein wichtiger Grund ist</b>, dass die Gesellschaft einen gemeinsamen freien Tag braucht.",
"<b>Das sieht man zum Beispiel daran</b>, dass Vereine und Familien ihre Treffen auf den Sonntag legen."
],
"themen": [
"Arbeitszeit im Handel",
"Leere Innenstädte",
"Familie und Vereine",
"Konkurrenz durch Online-Shops"
],
"bilder": [
"bilder/wort-ki/kirche.webp",
"bilder/wort-ki/geschaeft.webp",
"bilder/thema/stadt.jpg"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich bin der Meinung,",
"pron"
],
[
"dass",
"pron"
],
[
"der Sonntag",
"nomen"
],
[
"geschützt",
""
],
[
"bleiben",
""
],
[
"sollte.",
"verb"
]
],
"regel": "dass → das Verb (sollte) geht ganz ans Ende."
},
{
"satz": [
[
"Außerdem",
"pron"
],
[
"kauft",
"verb"
],
[
"man",
"nomen"
],
[
"sonntags",
""
],
[
"online.",
""
]
],
"regel": "Außerdem + Verb sofort danach."
}
],
"saetze": [
{
"teile": [
[
"Das stimmt zwar,",
"pron"
],
[
"aber",
"pron"
],
[
"die Innenstädte",
"nomen"
],
[
"brauchen",
"verb"
],
[
"Kunden.",
""
]
],
"hilfe": "aber: Verb auf Platz 2"
},
{
"teile": [
[
"Natürlich ist es praktisch,",
"pron"
],
[
"trotzdem",
"pron"
],
[
"brauchen",
"verb"
],
[
"Verkäufer",
"nomen"
],
[
"Freizeit.",
""
]
],
"hilfe": "trotzdem + Verb sofort"
},
{
"teile": [
[
"Ein wichtiger Grund ist,",
"pron"
],
[
"dass",
"pron"
],
[
"Familien",
"nomen"
],
[
"Zeit",
""
],
[
"brauchen.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich bin davon überzeugt,",
"pron"
],
[
"dass",
"pron"
],
[
"mehr offene Sonntage",
"nomen"
],
[
"den Läden",
""
],
[
"helfen.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Ein Ladenbesitzer und eine Verkäuferin diskutieren.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich bin der Meinung, dass</m> wir mehr verkaufsoffene Sonntage brauchen. Online-Shops haben immer offen."
},
{
"wer": "B",
"t": "<m>Das stimmt zwar, aber</m> wir arbeiten schon sechs Tage pro Woche."
},
{
"wer": "A",
"t": "<m>Natürlich</m> ist das anstrengend, <m>trotzdem</m> verlieren wir sonst Kunden."
},
{
"wer": "B",
"t": "<m>Habe ich Sie richtig verstanden, dass</m> ich dann auch sonntags arbeiten muss?"
},
{
"wer": "A",
"t": "Nur freiwillig – und mit Zuschlag."
},
{
"wer": "B",
"t": "<m>Für mich steht fest:</m> Der Sonntag gehört meiner Familie."
}
]
},
"wassagen": [
{
"situation": "Welche Antwort entkräftet „Sonntags einkaufen ist bequem“ am besten?",
"o": [
"„Nein.“",
"„Das stimmt zwar, aber dafür müssen viele Menschen am Wochenende arbeiten.“",
"„Ich mag Montag.“"
],
"r": 1,
"warum": "Zugeben und dann entkräften."
},
{
"situation": "Höflich nachfragen beim Chef:",
"o": [
"„Habe ich Sie richtig verstanden, dass …?“",
"„Hast du richtig verstanden?“",
"„Was soll das?“"
],
"r": 0,
"warum": "Beim Chef: „Sie“ und eine höfliche Nachfrage."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Außerdem man spart Zeit.“",
"„Außerdem spart man Zeit.“",
"„Außerdem, man Zeit spart.“"
],
"r": 1,
"warum": "Nach „außerdem“ kommt sofort das Verb: spart man."
},
{
"situation": "Typischer Fehler: Was sagt man richtig?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich stimme dir zu.“",
"„Ich bin mit dir Meinung.“"
],
"r": 1,
"warum": "Ich stimme dir zu / Ich bin deiner Meinung. „Einverstanden“ benutzt man für Vorschläge: „Einverstanden, so machen wir das.“"
}
],
"puzzle": [
[
"Ich bin der Meinung, dass",
"der Sonntag geschützt bleiben sollte."
],
[
"Das stimmt zwar,",
"aber die Innenstädte brauchen Kunden."
],
[
"Natürlich ist es praktisch,",
"trotzdem brauchen Verkäufer Freizeit."
],
[
"Außerdem kann man",
"sonntags auch online einkaufen."
]
],
"rollen": [
{
"titel": "Die Stadt plant ein Fest",
"bild": "bilder/thema/stadt.jpg",
"a": "Du bist vom Stadtmarketing und willst einen verkaufsoffenen Sonntag zum Stadtfest.",
"b": "Du bist Pfarrerin und hast Bedenken.",
"ziel": "Beide nennen Argumente und entkräften eins. Gibt es eine Lösung?",
"hilfe": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …",
"Natürlich …, trotzdem …",
"Wie wäre es, wenn …?"
]
},
{
"titel": "Der neue Mini-Supermarkt",
"bild": "bilder/wort-ki/hofladen.webp",
"a": "Du willst einen Laden ohne Personal eröffnen – mit Karte, auch sonntags.",
"b": "Du bist Nachbar und skeptisch.",
"ziel": "Überzeugt euch gegenseitig.",
"hilfe": [
"Habe ich Sie richtig verstanden, dass …?",
"Das überzeugt mich (nicht), weil …",
"Außerdem …"
]
}
],
"fragen": [
{
"q": "Würdest du sonntags arbeiten – für mehr Geld?",
"folge": [
"Was wäre für dich ein fairer Ausgleich?",
"Wer muss sowieso sonntags arbeiten?"
],
"antw": [
"Für mich steht fest: …",
"Das stimmt zwar, aber …"
]
},
{
"q": "Was bedeutet der Sonntag in deiner Kultur?",
"folge": [
"Gibt es einen anderen Ruhetag?",
"Wie wird er gefeiert?"
],
"antw": [
"Ein wichtiger Unterschied ist, dass …",
"In meinem Land …"
]
}
],
"debatte": {
"these": "Es sollte mehr verkaufsoffene Sonntage geben.",
"bildPro": "bilder/thema/einkaufen.jpg",
"bildContra": "bilder/wort-ki/kirche.webp",
"pro": [
"Läden in der Stadt können mit Online-Shops konkurrieren.",
"Mehr Leben in den Innenstädten.",
"Bequemer für Berufstätige.",
"Zusätzliche Einnahmen für Händler."
],
"contra": [
"Beschäftigte im Handel verlieren ihren freien Tag.",
"Der Sonntag ist im Grundgesetz geschützt.",
"Familien und Vereine brauchen einen gemeinsamen Tag.",
"Die Leute geben das Geld nur an einem anderen Tag aus."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"1 Minute vorbereiten: 2 Argumente und 1 mögliches Gegenargument notieren.",
"Eröffnung: jede Seite 1 Minute.",
"Freie Runde 3 Minuten: Gegenargumente entkräften, nachfragen.",
"Moderation fasst zusammen. Dann Rollen tauschen."
]
},
"challenge": [
{
"frage": "Du bist Anwältin der Sonntagsruhe: Verteidige sie 90 Sekunden.",
"hilfe": [
"Ein wichtiger Grund ist …",
"Außerdem …",
"Natürlich …, trotzdem …"
]
},
{
"frage": "Fasse die Debatte in 90 Sekunden fair zusammen.",
"hilfe": [
"Die eine Seite meint …",
"Die andere Seite sagt …",
"Am stärksten fand ich …"
]
}
],
"quiz": [
{
"q": "Wer regelt in Deutschland die Ladenöffnungszeiten?",
"o": [
"die Bundesländer",
"die Kirchen",
"jede Firma selbst"
],
"r": 0,
"anschluss": "Wie lange haben die Läden bei dir offen?"
},
{
"q": "Was brauchen verkaufsoffene Sonntage meistens?",
"o": [
"einen besonderen Anlass",
"gutes Wetter",
"eine App"
],
"r": 0,
"anschluss": "Welcher Anlass wäre gut?"
},
{
"q": "Wie entkräftet man ein Gegenargument?",
"o": [
"Das stimmt zwar, aber …",
"Das ist dumm.",
"Egal."
],
"r": 0,
"anschluss": "Entkräfte ein Argument der anderen Seite!"
},
{
"q": "Was kommt nach „außerdem“?",
"o": [
"sofort das Verb",
"das Verb am Ende",
"kein Verb"
],
"r": 0,
"anschluss": "Sag einen Satz mit „außerdem“."
}
]
},
"bc": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Differenziert argumentieren, abwägen, moderieren und zusammenfassen",
"redemittel": [
{
"funktion": "Differenziert Stellung nehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich vertrete die Ansicht, dass</m> …",
"erkl": "Formell und klar.",
"bsp": "Ich vertrete die Ansicht, dass Freiheit hier wichtiger ist."
},
{
"s": "<m>Es kommt darauf an, ob</m> …",
"erkl": "Zeigt: Die Antwort hat Bedingungen. Verb am Ende.",
"bsp": "Es kommt darauf an, ob man es langfristig betrachtet."
},
{
"s": "<m>Grundsätzlich</m> …, <m>allerdings</m> …",
"erkl": "Erst die Regel, dann die Einschränkung.",
"bsp": "Grundsätzlich bin ich dafür, allerdings nicht ohne Ausnahmen."
}
]
},
{
"funktion": "Abwägen und gewichten",
"farbe": "gold",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits</m> …",
"erkl": "Beide Seiten zeigen. Nach beiden Wörtern: Verb auf Platz 2.",
"bsp": "Einerseits spart man Zeit, andererseits verliert man Kontakt."
},
{
"s": "<m>Entscheidend ist meiner Ansicht nach</m> …",
"erkl": "Das wichtigste Argument hervorheben.",
"bsp": "Entscheidend ist meiner Ansicht nach die Wirkung auf die Umwelt."
},
{
"s": "<m>Dieses Argument greift zu kurz, weil</m> …",
"erkl": "Ein Argument als unvollständig zeigen.",
"bsp": "Dieses Argument greift zu kurz, weil es die Kosten ignoriert."
}
]
},
{
"funktion": "Einwände entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Dem kann man entgegenhalten, dass</m> …",
"erkl": "Elegant widersprechen.",
"bsp": "Dem kann man entgegenhalten, dass die Zahlen etwas anderes zeigen."
},
{
"s": "<m>Das mag sein, ändert aber nichts daran, dass</m> …",
"erkl": "Zugeben – und trotzdem beim Punkt bleiben.",
"bsp": "Das mag sein, ändert aber nichts daran, dass es unfair ist."
},
{
"s": "<m>Da muss ich widersprechen:</m> …",
"erkl": "Direkt, aber sachlich.",
"bsp": "Da muss ich widersprechen: Das stimmt so nicht."
}
]
},
{
"funktion": "Moderieren und zusammenfassen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Halten wir fest:</m> …",
"erkl": "Zwischenstand zusammenfassen.",
"bsp": "Halten wir fest: Beide Seiten wollen eine faire Lösung."
},
{
"s": "<m>Lass uns beim Thema bleiben.</m>",
"erkl": "Die Debatte zurückholen.",
"bsp": "Lass uns beim Thema bleiben – wir waren bei den Kosten."
},
{
"s": "<m>Möchtest du direkt darauf antworten?</m>",
"erkl": "Das Wort weitergeben.",
"bsp": "Maria, möchtest du direkt darauf antworten?"
}
]
}
],
"merk": "Gut debattieren heißt abwägen: Einerseits … andererseits … – Bedingungen nennen (Es kommt darauf an, ob …) und Einwände sachlich entkräften.",
"tipp": "Benutze Fakten mit Quelle („Laut Statistischem Bundesamt …“). Das macht dein Argument viel stärker als „Ich habe gehört …“.",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person moderiert, zwei diskutieren 2 Minuten. Die moderierende Person muss 2 Sätze von der Folie benutzen."
],
"dialog": [
"Spielt die Debatte weiter – mit einer Publikumsfrage am Schluss."
]
},
"titel": "Sollen Geschäfte sonntags öffnen?",
"emoji": "🛍️",
"intro": "Typisch deutsch: Sonntags ist fast alles zu. Gut so – oder unpraktisch? Erst eure Meinung, dann die Debatte.",
"titelBild": "bilder/wort-ki/geschaeft.webp",
"titelZuruf": "Sonntag: Ruhe oder Shopping?",
"einstieg": {
"bild": "bilder/wort-ki/geschaeft.webp",
"frage": "Blitzumfrage: Sonntags sind in Deutschland fast alle Geschäfte zu. Wie findet ihr das?",
"o": [
"Super – Sonntag ist Ruhetag",
"Unpraktisch – ich will einkaufen",
"Mir egal"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Sollen Geschäfte sonntags öffnen?",
"glossar": {
"Verfassungsrang": {
"e": "📜",
"t": "Etwas ist im Grundgesetz geschützt und hat damit höchste rechtliche Bedeutung."
},
"Anlassbezug": {
"e": "🎪",
"t": "Ein verkaufsoffener Sonntag muss an eine Veranstaltung (z. B. Markt, Fest) gebunden sein."
},
"Liberalisierung": {
"e": "🔓",
"t": "Regeln werden gelockert und der Markt bekommt mehr Freiheit."
}
},
"dach": [
"Die Sonn- und Feiertagsruhe hat in Deutschland <g>Verfassungsrang</g>: Ein Artikel der Weimarer Verfassung wurde ins Grundgesetz übernommen.",
"Das Bundesverfassungsgericht hat 2009 entschieden, dass Ladenöffnung an allen vier Adventssonntagen in Berlin verfassungswidrig war.",
"Verkaufsoffene Sonntage brauchen einen <g>Anlassbezug</g>; Gerichte kippen immer wieder Genehmigungen.",
"Der Handelsverband HDE fordert zehn bis zwölf verkaufsoffene Sonntage pro Jahr und eine <g>Liberalisierung</g>; Kirchen und Gewerkschaften lehnen das ab.",
"In Tourismusregionen an der Küste gelten Sonderregeln mit deutlich mehr offenen Sonntagen."
],
"dreiB": {
"beispiel": [
"Der strikte Sonntagsschutz ist <b>nicht mehr zeitgemäß</b>.",
"Er benachteiligt den <b>stationären Handel</b> gegenüber Online-Shops, die rund um die Uhr verkaufen.",
"Am Sonntag sind Innenstädte <b>leer</b>, während Pakete am Montag schon unterwegs sind."
],
"themen": [
"Verfassungsrang des Sonntags",
"Online-Konkurrenz",
"Arbeitnehmerschutz",
"Säkulare Gesellschaft"
],
"bilder": [
"bilder/wort-ki/kirche.webp",
"bilder/wort-ki/paket.webp",
"bilder/thema/stadt.jpg"
]
},
"satzbau": {
"titel": "Abwägen und Bedingungen nennen",
"bauplan": [
{
"satz": [
[
"Es kommt darauf an,",
"pron"
],
[
"ob",
"pron"
],
[
"die Arbeit",
"nomen"
],
[
"freiwillig",
""
],
[
"ist.",
"verb"
]
],
"regel": "ob → das Verb am Ende."
},
{
"satz": [
[
"Einerseits",
"pron"
],
[
"profitiert",
"verb"
],
[
"der Handel,",
"nomen"
],
[
"andererseits",
"pron"
],
[
"verlieren",
"verb"
],
[
"Beschäftigte",
"nomen"
],
[
"Freizeit.",
""
]
],
"regel": "einerseits / andererseits + Verb sofort."
}
],
"saetze": [
{
"teile": [
[
"Dem kann man entgegenhalten,",
"pron"
],
[
"dass",
"pron"
],
[
"der Sonntag",
"nomen"
],
[
"Verfassungsrang",
""
],
[
"hat.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Grundsätzlich bin ich dafür,",
"pron"
],
[
"allerdings",
"pron"
],
[
"muss",
"verb"
],
[
"es",
"nomen"
],
[
"einen Ausgleich geben.",
"verb"
]
],
"hilfe": "allerdings + Verb sofort"
},
{
"teile": [
[
"Dieses Argument greift zu kurz,",
"pron"
],
[
"weil",
"pron"
],
[
"es",
"nomen"
],
[
"den Onlinehandel",
""
],
[
"ignoriert.",
"verb"
]
],
"hilfe": "weil: Verb am Ende"
},
{
"teile": [
[
"Entscheidend ist meiner Ansicht nach,",
"pron"
],
[
"ob",
"pron"
],
[
"die Innenstädte",
"nomen"
],
[
"davon",
""
],
[
"profitieren.",
"verb"
]
],
"hilfe": "ob: Verb am Ende"
}
],
"legende": [
[
"Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Eine Diskussion im Stadtrat.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich vertrete die Ansicht, dass</m> unsere Innenstadt mehr verkaufsoffene Sonntage braucht."
},
{
"wer": "B",
"t": "<m>Dem kann man entgegenhalten, dass</m> der Sonntagsschutz Verfassungsrang hat."
},
{
"wer": "A",
"t": "<m>Das mag sein, ändert aber nichts daran, dass</m> der Onlinehandel sonntags Umsatz macht – und wir nicht."
},
{
"wer": "B",
"t": "<m>Es kommt darauf an, ob</m> das Geld wirklich zusätzlich ausgegeben wird. <m>Entscheidend ist meiner Ansicht nach</m> der Schutz der Beschäftigten."
},
{
"wer": "A",
"t": "<m>Halten wir fest:</m> Wir wollen beide eine lebendige Innenstadt – aber nicht um jeden Preis."
}
]
},
"wassagen": [
{
"situation": "Welche Aussage ist differenziert?",
"o": [
"„Sonntagsöffnung ist Ausbeutung.“",
"„Sonntagsöffnung ist vertretbar, sofern die Arbeit freiwillig ist und gut ausgeglichen wird.“",
"„Ich mag Shopping.“"
],
"r": 1,
"warum": "Eine Bedingung macht die Aussage differenziert."
},
{
"situation": "Was ist ein Totschlagargument in dieser Debatte?",
"o": [
"„Das war schon immer so, also bleibt es so.“",
"„Laut Gerichten braucht es einen Anlass.“",
"„Es kommt auf den Ausgleich an.“"
],
"r": 0,
"warum": "Tradition allein ist kein Argument – man muss begründen, warum sie wichtig ist."
},
{
"situation": "Jemand sagt: „Das war schon immer so.“ Wie reagierst du am besten?",
"o": [
"„Stimmt, dann ist es entschieden.“",
"„Das ist ein Totschlagargument. Was spricht inhaltlich dafür?“",
"„So ein Unsinn.“"
],
"r": 1,
"warum": "Benenne das Totschlagargument und frag nach Inhalten – sachlich, ohne anzugreifen."
},
{
"situation": "Was ist korrekt?",
"o": [
"„Dem kann man entgegenhalten, dass die Kosten steigen.“",
"„Dem kann man entgegenhalten, dass steigen die Kosten.“",
"„Dagegen kann man halten, die Kosten steigen.“"
],
"r": 0,
"warum": "Nebensatz mit „dass“: Das Verb steht am Ende."
}
],
"puzzle": [
[
"Es kommt darauf an,",
"ob die Arbeit freiwillig ist."
],
[
"Einerseits profitiert der Handel,",
"andererseits verlieren Beschäftigte Freizeit."
],
[
"Dieses Argument greift zu kurz,",
"weil es den Onlinehandel ignoriert."
],
[
"Grundsätzlich bin ich dafür,",
"allerdings muss es einen Ausgleich geben."
]
],
"rollen": [
{
"titel": "Podium: Sonntagsschutz im 21. Jahrhundert",
"bild": "bilder/wort-ki/kirche.webp",
"a": "Du vertrittst den Handelsverband und forderst mehr Freiheit.",
"b": "Du vertrittst eine Gewerkschaft und verteidigst den Sonntagsschutz.",
"ziel": "Eine dritte Person moderiert. Am Ende stimmt die Gruppe ab.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Dem kann man entgegenhalten, dass …",
"Halten wir fest: …",
"Möchtest du direkt darauf antworten?"
]
},
{
"titel": "Interview: Arbeiten am Sonntag",
"bild": "bilder/wort-ki/geschaeft.webp",
"a": "Du bist Journalistin und fragst kritisch nach Belastung, Geld und Familie.",
"b": "Du arbeitest in einem Laden am Bahnhof und arbeitest oft sonntags.",
"ziel": "Mindestens 4 Fragen. Was sollte sich ändern?",
"hilfe": [
"Wie reagieren Sie auf den Vorwurf, dass …?",
"Das mag sein, allerdings …",
"Grundsätzlich …, allerdings …"
]
}
],
"fragen": [
{
"q": "Braucht eine Gesellschaft einen gemeinsamen Ruhetag?",
"folge": [
"Was ist mit Menschen anderer Religionen?",
"Was ginge verloren?"
],
"antw": [
"Einerseits …, andererseits …",
"Entscheidend ist meiner Ansicht nach …"
]
},
{
"q": "Wie viel Konsum ist genug?",
"folge": [
"Was würde sich ändern, wenn alles immer offen wäre?",
"Wie ist das in deinem Herkunftsland?"
],
"antw": [
"Es kommt darauf an, ob …",
"Grundsätzlich …, allerdings …"
]
}
],
"debatte": {
"these": "Die Ladenöffnung am Sonntag sollte vollständig freigegeben werden.",
"bildPro": "bilder/thema/einkaufen.jpg",
"bildContra": "bilder/wort-ki/kirche.webp",
"pro": [
"Fairer Wettbewerb mit dem Onlinehandel.",
"Mehr Freiheit für Händler und Kunden.",
"Die Gesellschaft ist vielfältiger und weniger religiös geprägt."
],
"contra": [
"Der Sonntagsschutz hat Verfassungsrang.",
"Beschäftigte im Handel würden unter Druck gesetzt.",
"Ein gemeinsamer freier Tag stärkt Familie, Vereine und Erholung."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"Eröffnungsplädoyer: jede Seite 90 Sekunden.",
"Kreuzverhör: Jede Seite stellt der anderen 2 kritische Fragen.",
"Freie Runde 3 Minuten – die Moderation achtet auf Zeit und Thema.",
"Schlussplädoyer: je 30 Sekunden. Moderation fasst zusammen: „Halten wir fest …“"
]
},
"challenge": [
{
"frage": "Moderiere 90 Sekunden: Fasse beide Seiten fair zusammen und stell eine Schlussfrage.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Die entscheidende Frage ist …"
]
},
{
"frage": "Wechsel die Seite: Vertritt 90 Sekunden die Position, die du nicht teilst.",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"quiz": [
{
"q": "Warum ist der Sonntag in Deutschland besonders geschützt?",
"o": [
"Er hat Verfassungsrang.",
"Es gibt zu wenig Personal.",
"Die Läden wollen es so."
],
"r": 0,
"anschluss": "Findest du das richtig?"
},
{
"q": "Was bedeutet „Anlassbezug“?",
"o": [
"Der offene Sonntag muss an ein Fest oder einen Markt gebunden sein.",
"Man braucht einen Grund zum Einkaufen.",
"Läden öffnen nur bei Sonne."
],
"r": 0,
"anschluss": "Welchen Anlass gibt es in deiner Stadt?"
},
{
"q": "Was ist ein Totschlagargument?",
"o": [
"Ein Satz, der die Diskussion beendet, ohne etwas zu beweisen",
"Ein sehr gutes Argument",
"Ein Argument mit Zahlen"
],
"r": 0,
"anschluss": "Kennst du ein typisches Totschlagargument?"
},
{
"q": "Womit fasst man als Moderator zusammen?",
"o": [
"Halten wir fest: …",
"Ruhe bitte!",
"Ich habe gewonnen."
],
"r": 0,
"anschluss": "Fasse die Debatte in einem Satz zusammen."
}
]
}
},
"debatte-tempolimit": {
"ab": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Meinung sagen, mit „weil“ begründen, zustimmen und widersprechen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich finde</m>, …",
"erkl": "Der einfachste Start: Ich finde + deine Meinung. Danach normaler Satz: Verb auf Platz 2.",
"bsp": "Ich finde, das ist eine gute Idee.",
"var": [
"Ich denke, …",
"Ich glaube, …"
]
},
{
"s": "<m>Meiner Meinung nach</m> ist …",
"erkl": "Achtung: Danach kommt sofort das Verb!",
"bsp": "Meiner Meinung nach ist das zu teuer.",
"merk": "Meiner Meinung nach IST … – nicht: Meiner Meinung nach ich finde …"
},
{
"s": "<m>Für mich ist</m> … wichtig.",
"erkl": "Sag, was dir persönlich wichtig ist.",
"bsp": "Für mich ist der Preis wichtig."
}
]
},
{
"funktion": "Begründen und Beispiel geben",
"farbe": "gold",
"items": [
{
"s": "…, <m>weil</m> …",
"erkl": "Nach „weil“ steht das Verb am Ende.",
"bsp": "Ich bin dafür, weil es praktisch ist."
},
{
"s": "…, <m>denn</m> …",
"erkl": "Nach „denn“ bleibt die normale Wortstellung.",
"bsp": "Ich bin dagegen, denn es ist teuer."
},
{
"s": "<m>Zum Beispiel</m> …",
"erkl": "Jetzt kommt dein Beispiel aus dem Leben. Danach: Verb auf Platz 2.",
"bsp": "Zum Beispiel habe ich letzte Woche …"
}
]
},
{
"funktion": "Zustimmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das stimmt.</m>",
"erkl": "Kurz und klar.",
"bsp": "Das stimmt, das ist praktisch."
},
{
"s": "<m>Ich bin deiner Meinung.</m>",
"erkl": "Du denkst das Gleiche.",
"bsp": "Ich bin deiner Meinung. Das ist zu teuer.",
"merk": "NICHT: Ich bin einverstanden mit dir."
},
{
"s": "<m>Genau!</m> Das finde ich auch.",
"erkl": "Locker und freundlich.",
"bsp": "Genau! Das finde ich auch."
}
]
},
{
"funktion": "Widersprechen – freundlich",
"farbe": "rot",
"items": [
{
"s": "<m>Das sehe ich anders.</m>",
"erkl": "Höflich nein sagen.",
"bsp": "Das sehe ich anders. Für mich ist das nicht wichtig."
},
{
"s": "<m>Ja, aber</m> …",
"erkl": "Erst zustimmen, dann dein Argument.",
"bsp": "Ja, aber das kostet viel Geld."
},
{
"s": "<m>Ich bin nicht deiner Meinung</m>, weil …",
"erkl": "Klar, aber nicht unhöflich.",
"bsp": "Ich bin nicht deiner Meinung, weil das zu lange dauert."
}
]
}
],
"merk": "Ein gutes Argument = Behauptung + Begründung (weil …) + Beispiel. Widersprich immer freundlich: „Das sehe ich anders, weil …“",
"tipp": "Hör gut zu, bevor du antwortest. Wiederhole kurz, was die andere Person gesagt hat: „Du meinst also, …“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person sagt eine Meinung. Die nächste stimmt zu ODER widerspricht – mit einem Satz von der Folie."
],
"dialog": [
"Lest den Dialog noch einmal – aber die andere Person gewinnt am Ende! Ändert die letzte Zeile."
]
},
"titel": "Tempolimit auf der Autobahn?",
"emoji": "🚗",
"intro": "Deutschland ist bekannt für Autobahnen ohne Tempolimit. Soll das so bleiben? Erst eure Meinung – dann die Debatte.",
"titelBild": "bilder/wort-ki/stau.webp",
"titelZuruf": "Freie Fahrt oder 130?",
"einstieg": {
"bild": "bilder/wort-ki/stau.webp",
"frage": "Blitzumfrage: Soll es auf deutschen Autobahnen ein Tempolimit geben?",
"o": [
"Ja, auf jeden Fall",
"Nein, auf keinen Fall",
"Ich weiß es noch nicht"
],
"aufloesung": "Ein echtes Streitthema in Deutschland – hier gibt es kein Richtig oder Falsch. Am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Tempolimit auf der Autobahn?",
"glossar": {
"Autobahn": {
"e": "🛣️",
"t": "Eine große, schnelle Straße zwischen Städten."
},
"Tempolimit": {
"e": "🚦",
"t": "Die höchste Geschwindigkeit, die man fahren darf – zum Beispiel 130 km/h."
},
"Richtgeschwindigkeit": {
"e": "ℹ️",
"t": "Eine Empfehlung: 130 km/h. Man darf aber schneller fahren."
}
},
"dach": [
"Auf vielen deutschen <g>Autobahn</g>en gibt es kein <g>Tempolimit</g>.",
"Es gibt aber eine <g>Richtgeschwindigkeit</g> von 130 km/h – das ist nur eine Empfehlung.",
"Viele andere Länder in Europa haben ein Tempolimit, zum Beispiel 120 oder 130 km/h.",
"Die meisten Autofahrer fahren auch ohne Tempolimit langsamer als 130 km/h."
],
"dreiB": {
"beispiel": [
"Ich bin <b>für ein Tempolimit</b>.",
"<b>Weil</b> langsames Fahren sicherer ist.",
"<b>Zum Beispiel</b> hatte ich auf der Autobahn Angst, als ein Auto mit 200 km/h kam."
],
"themen": [
"Sicherheit",
"Umwelt",
"Freiheit",
"Stau"
],
"bilder": [
"bilder/wort-ki/stau.webp",
"bilder/wort/auto.jpg",
"bilder/lesen/auto.webp"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich finde,",
"pron"
],
[
"ein Tempolimit",
"nomen"
],
[
"ist",
"verb"
],
[
"sinnvoll.",
""
]
],
"regel": "Ich finde, + normaler Satz: das Verb steht auf Platz 2."
},
{
"satz": [
[
"…,",
""
],
[
"weil",
"pron"
],
[
"es",
"nomen"
],
[
"sicherer",
""
],
[
"ist.",
"verb"
]
],
"regel": "weil → das Verb geht ans Ende!"
}
],
"saetze": [
{
"teile": [
[
"Ich bin dagegen,",
"pron"
],
[
"weil",
"pron"
],
[
"ich",
"nomen"
],
[
"gern",
""
],
[
"schnell",
""
],
[
"fahre.",
"verb"
]
],
"hilfe": "Verb ans Ende!"
},
{
"teile": [
[
"Ich finde,",
"pron"
],
[
"130 km/h",
"nomen"
],
[
"sind",
"verb"
],
[
"genug.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Auf der Autobahn",
"pron"
],
[
"darf",
"verb"
],
[
"man",
"nomen"
],
[
"oft",
""
],
[
"schnell",
""
],
[
"fahren.",
"verb"
]
],
"hilfe": "Modalverb Platz 2, Infinitiv am Ende"
},
{
"teile": [
[
"Ich bin dafür,",
"pron"
],
[
"denn",
"pron"
],
[
"das",
"nomen"
],
[
"spart",
"verb"
],
[
"Benzin.",
""
]
],
"hilfe": "denn: Verb auf Platz 2"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Familie Yilmaz fährt in den Urlaub. Auf der Autobahn diskutieren die Eltern.",
"zeilen": [
{
"wer": "A",
"t": "Warum fährst du so schnell? <m>Ich finde</m>, 130 ist genug."
},
{
"wer": "B",
"t": "<m>Das sehe ich anders.</m> Hier gibt es kein Tempolimit – wir sind schneller da!"
},
{
"wer": "A",
"t": "<m>Ja, aber</m> das ist gefährlich. Die Kinder sind im Auto."
},
{
"wer": "B",
"t": "<m>Das stimmt.</m> Aber ich fahre sehr gut."
},
{
"wer": "A",
"t": "Und wir brauchen mehr Benzin! <m>Zum Beispiel</m> war die Tankstelle letzte Woche sehr teuer."
},
{
"wer": "B",
"t": "Okay, okay … <m>Ich bin deiner Meinung.</m> Ich fahre 130."
}
]
},
"wassagen": [
{
"situation": "Welches Argument ist am stärksten?",
"o": [
"„Tempolimit ist gut.“",
"„Ein Tempolimit ist gut, weil es sicherer ist. Zum Beispiel kann man langsamer besser bremsen.“",
"„130, ja!“"
],
"r": 1,
"warum": "Behauptung + Begründung + Beispiel."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Auf der Autobahn man darf schnell fahren.“",
"„Auf der Autobahn darf man schnell fahren.“",
"„Auf der Autobahn darf man fahren schnell.“"
],
"r": 1,
"warum": "Verb auf Platz 2 (darf), Infinitiv am Ende (fahren)."
},
{
"situation": "Du denkst das Gleiche wie deine Freundin. Was sagst du?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich bin deiner Meinung.“",
"„Ich habe Meinung.“"
],
"r": 1,
"warum": "Richtig: Ich bin deiner Meinung. „Einverstanden mit dir“ sagt man nicht."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Meiner Meinung nach ich finde das gut.“",
"„Meiner Meinung nach ist das gut.“",
"„Meiner Meinung nach das ist gut.“"
],
"r": 1,
"warum": "Nach „Meiner Meinung nach“ kommt sofort das Verb: ist."
}
],
"puzzle": [
[
"Ich bin für ein Tempolimit,",
"weil es sicherer ist."
],
[
"Auf der Autobahn darf man",
"oft so schnell fahren, wie man will."
],
[
"Das sehe ich anders,",
"denn ich fahre gern schnell."
],
[
"Ja, aber langsam fahren",
"spart Benzin."
]
],
"rollen": [
{
"titel": "Der Fahrlehrer",
"bild": "bilder/wort/auto.jpg",
"a": "Du lernst Autofahren und willst auf der Autobahn schnell fahren.",
"b": "Du bist Fahrlehrer und erklärst, warum 130 besser ist.",
"ziel": "Jeder sagt 2 Argumente mit „weil“.",
"hilfe": [
"Ich möchte schnell fahren, weil …",
"Das sehe ich anders.",
"Ja, aber …",
"Okay, du hast recht."
]
},
{
"titel": "Im Urlaub in Deutschland",
"bild": "bilder/wort-ki/stau.webp",
"a": "Du kommst aus einem Land mit Tempolimit und bist überrascht.",
"b": "Du bist Deutscher und erklärst, warum du die freie Autobahn magst.",
"ziel": "Erzählt euch eure Meinung. Wer überzeugt wen?",
"hilfe": [
"In meinem Land …",
"Ich finde, …, weil …",
"Das stimmt, aber …",
"Interessant!"
]
}
],
"fragen": [
{
"q": "Fährst du Auto? Wie schnell fährst du auf der Autobahn?",
"folge": [
"Fährst du gern Auto?",
"Oder lieber Bahn?"
],
"antw": [
"Ich fahre …",
"Ich fahre lieber …, weil …"
]
},
{
"q": "Wie schnell darf man in deinem Land fahren?",
"folge": [
"Halten sich alle daran?",
"Was passiert, wenn man zu schnell fährt?"
],
"antw": [
"In meinem Land darf man …",
"Wenn man zu schnell fährt, …"
]
}
],
"debatte": {
"these": "Auf deutschen Autobahnen soll es ein Tempolimit von 130 km/h geben.",
"bildPro": "bilder/wort-ki/stau.webp",
"bildContra": "bilder/wort/auto.jpg",
"pro": [
"Langsamer fahren ist sicherer.",
"Man braucht weniger Benzin.",
"Es ist besser für die Umwelt.",
"Das Fahren ist entspannter."
],
"contra": [
"Viele fahren sowieso schon langsamer.",
"Man ist schneller am Ziel.",
"Freiheit ist wichtig.",
"Deutsche Autobahnen sind sehr sicher gebaut."
],
"ablauf": [
"Rollen verteilen: eine Person dafür, eine dagegen, eine moderiert.",
"1 Minute vorbereiten: Jede Seite wählt 2 Argumente von ihrer Karte.",
"Jede Seite spricht 1 Minute (3-B-Regel!).",
"Die Moderation fragt: „Was sagst du dazu?“ – jede Seite antwortet einmal.",
"Rollen tauschen und noch einmal."
]
},
"challenge": [
{
"frage": "Überzeuge uns in 90 Sekunden: Tempolimit – ja oder nein?",
"hilfe": [
"Ich finde …",
"weil …",
"zum Beispiel …",
"Deshalb …"
]
},
{
"frage": "Erzähl von deiner schönsten oder schlimmsten Autofahrt.",
"hilfe": [
"Stau",
"Urlaub",
"zu spät",
"Pause"
]
}
],
"quiz": [
{
"q": "Was ist die Richtgeschwindigkeit auf deutschen Autobahnen?",
"o": [
"130 km/h",
"100 km/h",
"200 km/h"
],
"r": 0,
"anschluss": "Fährst du schneller oder langsamer?"
},
{
"q": "Was bedeutet „Richtgeschwindigkeit“?",
"o": [
"eine Empfehlung",
"ein strenges Verbot",
"die Mindestgeschwindigkeit"
],
"r": 0,
"anschluss": "Ist eine Empfehlung genug?"
},
{
"q": "Was sind die 3 B?",
"o": [
"Behauptung, Begründung, Beispiel",
"Baum, Brot, Butter",
"bitte, bitte, bitte"
],
"r": 0,
"anschluss": "Sag ein Argument mit allen 3 B!"
},
{
"q": "Was ist ein höflicher Widerspruch?",
"o": [
"Das sehe ich anders.",
"Quatsch!",
"Du bist falsch."
],
"r": 0,
"anschluss": "Widersprich jetzt jemandem höflich!"
}
]
},
"bb": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Argumente aufbauen, Gegenargumente entkräften, nachfragen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bin der Meinung, dass</m> …",
"erkl": "Nach „dass“ steht das Verb am Ende.",
"bsp": "Ich bin der Meinung, dass das sinnvoll ist."
},
{
"s": "<m>Ich bin davon überzeugt, dass</m> …",
"erkl": "Stärker: Du bist dir sehr sicher.",
"bsp": "Ich bin davon überzeugt, dass das die Zukunft ist."
},
{
"s": "<m>Für mich steht fest:</m> …",
"erkl": "Klar und deutlich.",
"bsp": "Für mich steht fest: Das ist keine gute Lösung."
}
]
},
{
"funktion": "Argumente aufbauen",
"farbe": "gold",
"items": [
{
"s": "<m>Ein wichtiger Grund ist, dass</m> …",
"erkl": "So startest du ein Argument.",
"bsp": "Ein wichtiger Grund ist, dass man Zeit spart."
},
{
"s": "<m>Außerdem</m> …",
"erkl": "Noch ein Argument. Danach kommt sofort das Verb.",
"bsp": "Außerdem ist es billiger."
},
{
"s": "<m>Das sieht man zum Beispiel daran, dass</m> …",
"erkl": "Dein Beispiel einleiten.",
"bsp": "Das sieht man zum Beispiel daran, dass viele Leute das so machen."
}
]
},
{
"funktion": "Gegenargument entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Das stimmt zwar, aber</m> …",
"erkl": "Erst etwas zugeben, dann dein stärkeres Argument.",
"bsp": "Das stimmt zwar, aber auf Dauer ist es teurer."
},
{
"s": "<m>Natürlich</m> …, <m>trotzdem</m> …",
"erkl": "Nach „trotzdem“ kommt das Verb.",
"bsp": "Natürlich ist es bequem, trotzdem finde ich es falsch."
},
{
"s": "<m>Das überzeugt mich nicht, weil</m> …",
"erkl": "Höflich, aber deutlich widersprechen.",
"bsp": "Das überzeugt mich nicht, weil es dafür keine Beweise gibt."
}
]
},
{
"funktion": "Nachfragen und unterbrechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz unterbrechen?</m>",
"erkl": "Höflich ins Gespräch kommen.",
"bsp": "Darf ich kurz unterbrechen? Das ist ein wichtiger Punkt."
},
{
"s": "<m>Habe ich dich richtig verstanden, dass</m> …?",
"erkl": "Prüfen, ob du richtig verstanden hast.",
"bsp": "Habe ich dich richtig verstanden, dass du ganz dagegen bist?"
},
{
"s": "<m>Was meinst du genau mit</m> …?",
"erkl": "Um eine Erklärung bitten.",
"bsp": "Was meinst du genau mit „unfair“?"
}
]
}
],
"merk": "Behauptung – Begründung – Beispiel. Und dann: Gegenargument nennen und entkräften („Das stimmt zwar, aber …“).",
"tipp": "Wer nachfragt, gewinnt Zeit und zeigt, dass er zuhört: „Habe ich dich richtig verstanden, dass …?“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Kettenspiel: Jede Person nimmt einen anderen Satz von der Folie und antwortet auf die Person davor."
],
"dialog": [
"Spielt den Dialog weiter: Wer findet das stärkste letzte Argument?"
]
},
"titel": "Tempolimit auf der Autobahn?",
"emoji": "🚗",
"intro": "Deutschland ist bekannt für Autobahnen ohne Tempolimit. Soll das so bleiben? Erst eure Meinung – dann die Debatte.",
"titelBild": "bilder/wort-ki/stau.webp",
"titelZuruf": "Freie Fahrt oder 130?",
"einstieg": {
"bild": "bilder/wort-ki/stau.webp",
"frage": "Blitzumfrage: Soll es auf deutschen Autobahnen ein Tempolimit geben?",
"o": [
"Ja, auf jeden Fall",
"Nein, auf keinen Fall",
"Ich weiß es noch nicht"
],
"aufloesung": "Ein echtes Streitthema in Deutschland – hier gibt es kein Richtig oder Falsch. Am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Tempolimit auf der Autobahn?",
"glossar": {
"Verkehrstote": {
"e": "🕯️",
"t": "Menschen, die bei einem Verkehrsunfall sterben."
},
"CO₂-Ausstoß": {
"e": "💨",
"t": "Wie viel Kohlendioxid ein Auto in die Luft bläst – schlecht für das Klima."
},
"Bevormundung": {
"e": "☝️",
"t": "Der Staat entscheidet etwas für die Menschen, statt sie selbst entscheiden zu lassen."
}
},
"dach": [
"Auf rund 70 Prozent der deutschen Autobahnen gibt es kein dauerhaftes Tempolimit – Deutschland ist damit in Europa eine Ausnahme.",
"Laut Institut der deutschen Wirtschaft fahren auf Strecken ohne Limit über 80 Prozent der Autos langsamer als 130 km/h.",
"Das Umweltbundesamt sagt: Ein Tempolimit würde den <g>CO₂-Ausstoß</g> sofort und fast ohne Kosten senken.",
"Befürworter sprechen über weniger <g>Verkehrstote</g>, Gegner über <g>Bevormundung</g> und Freiheit. Die Debatte läuft seit Jahrzehnten."
],
"dreiB": {
"beispiel": [
"Ich bin der Meinung, dass ein Tempolimit <b>überflüssig</b> ist.",
"<b>Ein wichtiger Grund ist</b>, dass die meisten sowieso langsamer als 130 fahren.",
"<b>Das sieht man zum Beispiel daran</b>, dass auf vielen Strecken ohnehin Baustellen und Stau sind."
],
"themen": [
"Verkehrssicherheit",
"Klimaschutz",
"Freiheit",
"Stress beim Fahren"
],
"bilder": [
"bilder/wort-ki/stau.webp",
"bilder/wort/auto.jpg",
"bilder/lesen/auto.webp"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich bin der Meinung,",
"pron"
],
[
"dass",
"pron"
],
[
"ein Tempolimit",
"nomen"
],
[
"Leben",
""
],
[
"rettet.",
"verb"
]
],
"regel": "dass → das Verb geht ans Ende."
},
{
"satz": [
[
"Außerdem",
"pron"
],
[
"spart",
"verb"
],
[
"man",
"nomen"
],
[
"Benzin.",
""
]
],
"regel": "Außerdem + Verb sofort danach."
}
],
"saetze": [
{
"teile": [
[
"Das stimmt zwar,",
"pron"
],
[
"aber",
"pron"
],
[
"die meisten",
"nomen"
],
[
"fahren",
"verb"
],
[
"schon langsam.",
""
]
],
"hilfe": "aber: Verb auf Platz 2"
},
{
"teile": [
[
"Natürlich ist Freiheit wichtig,",
"pron"
],
[
"trotzdem",
"pron"
],
[
"bin",
"verb"
],
[
"ich",
"nomen"
],
[
"für 130.",
""
]
],
"hilfe": "trotzdem + Verb sofort"
},
{
"teile": [
[
"Ein wichtiger Grund ist,",
"pron"
],
[
"dass",
"pron"
],
[
"das Klima",
"nomen"
],
[
"davon",
""
],
[
"profitiert.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich bin davon überzeugt,",
"pron"
],
[
"dass",
"pron"
],
[
"ein Limit",
"nomen"
],
[
"nichts",
""
],
[
"ändert.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Zwei Kollegen in der Kantine.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich bin der Meinung, dass</m> wir endlich ein Tempolimit brauchen. Fast alle Länder haben eins."
},
{
"wer": "B",
"t": "<m>Das stimmt zwar, aber</m> unsere Autobahnen sind sehr sicher."
},
{
"wer": "A",
"t": "<m>Natürlich</m> sind sie gut gebaut, <m>trotzdem</m> passieren bei hoher Geschwindigkeit schwerere Unfälle."
},
{
"wer": "B",
"t": "<m>Habe ich dich richtig verstanden, dass</m> du auch auf leeren Strecken nachts 130 fahren willst?"
},
{
"wer": "A",
"t": "Ja. Und <m>außerdem</m> spart man CO₂."
},
{
"wer": "B",
"t": "<m>Für mich steht fest:</m> Das sollte jeder selbst entscheiden."
}
]
},
"wassagen": [
{
"situation": "Welche Antwort entkräftet „Ohne Limit ist man schneller da“ am besten?",
"o": [
"„Nein.“",
"„Das stimmt zwar, aber wegen Stau und Baustellen spart man kaum Zeit.“",
"„Ich hasse Autos.“"
],
"r": 1,
"warum": "Zugeben und dann entkräften."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Ich bin der Meinung, dass ein Tempolimit rettet Leben.“",
"„Ich bin der Meinung, dass ein Tempolimit Leben rettet.“",
"„Ich bin der Meinung, ein Tempolimit dass Leben rettet.“"
],
"r": 1,
"warum": "Nach „dass“: Verb ans Ende."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Außerdem man spart Zeit.“",
"„Außerdem spart man Zeit.“",
"„Außerdem, man Zeit spart.“"
],
"r": 1,
"warum": "Nach „außerdem“ kommt sofort das Verb: spart man."
},
{
"situation": "Typischer Fehler: Was sagt man richtig?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich stimme dir zu.“",
"„Ich bin mit dir Meinung.“"
],
"r": 1,
"warum": "Ich stimme dir zu / Ich bin deiner Meinung. „Einverstanden“ benutzt man für Vorschläge: „Einverstanden, so machen wir das.“"
}
],
"puzzle": [
[
"Ich bin der Meinung, dass",
"ein Tempolimit Leben rettet."
],
[
"Das stimmt zwar,",
"aber die meisten fahren schon langsam."
],
[
"Natürlich ist Freiheit wichtig,",
"trotzdem bin ich für 130."
],
[
"Außerdem spart man",
"mit einem Tempolimit Benzin."
]
],
"rollen": [
{
"titel": "Die Fahrgemeinschaft",
"bild": "bilder/wort/auto.jpg",
"a": "Du fährst die Fahrgemeinschaft zur Arbeit und fährst gern 180.",
"b": "Du fährst mit und hast jeden Morgen Angst.",
"ziel": "Beide nennen Argumente und entkräften eins. Findet eine Regel.",
"hilfe": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …",
"Natürlich …, trotzdem …",
"Wie wäre es, wenn …?"
]
},
{
"titel": "Radio-Umfrage",
"bild": "bilder/wort-ki/stau.webp",
"a": "Du bist Radioreporterin und fragst Menschen an der Raststätte.",
"b": "Du bist Lkw-Fahrer und hast eine klare Meinung.",
"ziel": "Mindestens 4 Fragen und Antworten.",
"hilfe": [
"Habe ich Sie richtig verstanden, dass …?",
"Das überzeugt mich (nicht), weil …",
"Außerdem …"
]
}
],
"fragen": [
{
"q": "Ist ein Tempolimit Bevormundung oder Vernunft?",
"folge": [
"Wo sollte der Staat Regeln machen?",
"Wo nicht?"
],
"antw": [
"Für mich steht fest: …",
"Das stimmt zwar, aber …"
]
},
{
"q": "Wie wichtig ist dir das Auto?",
"folge": [
"Könntest du ohne Auto leben?",
"Was wäre dann anders?"
],
"antw": [
"Ein wichtiger Grund ist, dass …",
"Natürlich …, trotzdem …"
]
}
],
"debatte": {
"these": "Deutschland braucht ein allgemeines Tempolimit von 130 km/h.",
"bildPro": "bilder/wort-ki/stau.webp",
"bildContra": "bilder/wort/auto.jpg",
"pro": [
"Weniger schwere Unfälle.",
"Weniger CO₂ – sofort und fast ohne Kosten.",
"Entspannteres Fahren, weniger Stress.",
"Fast alle Nachbarländer haben ein Limit."
],
"contra": [
"Die meisten fahren ohnehin unter 130.",
"Persönliche Freiheit und Eigenverantwortung.",
"Deutsche Autobahnen gehören zu den sichersten Straßen.",
"Moderne Verkehrssteuerung kann flexibel begrenzen."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"1 Minute vorbereiten: 2 Argumente und 1 mögliches Gegenargument notieren.",
"Eröffnung: jede Seite 1 Minute.",
"Freie Runde 3 Minuten: Gegenargumente entkräften, nachfragen.",
"Moderation fasst zusammen. Dann Rollen tauschen."
]
},
"challenge": [
{
"frage": "Du bist Anwältin der freien Autobahn: Verteidige sie 90 Sekunden.",
"hilfe": [
"Ein wichtiger Grund ist …",
"Außerdem …",
"Natürlich …, trotzdem …"
]
},
{
"frage": "Fasse die Debatte in 90 Sekunden fair zusammen.",
"hilfe": [
"Die eine Seite meint …",
"Die andere Seite sagt …",
"Am stärksten fand ich …"
]
}
],
"quiz": [
{
"q": "Auf wie viel Prozent der Autobahnen gibt es ungefähr kein dauerhaftes Tempolimit?",
"o": [
"etwa 70 Prozent",
"etwa 10 Prozent",
"100 Prozent"
],
"r": 0,
"anschluss": "Hat dich das überrascht?"
},
{
"q": "Was bedeutet „Bevormundung“?",
"o": [
"Der Staat entscheidet für die Menschen.",
"Man fährt vor dem Mond.",
"Eine Strafe für zu schnelles Fahren."
],
"r": 0,
"anschluss": "Wo fühlst du dich bevormundet?"
},
{
"q": "Wie entkräftet man ein Gegenargument?",
"o": [
"Das stimmt zwar, aber …",
"Das ist dumm.",
"Egal."
],
"r": 0,
"anschluss": "Entkräfte ein Argument der anderen Seite!"
},
{
"q": "Was kommt nach „außerdem“?",
"o": [
"sofort das Verb",
"das Verb am Ende",
"kein Verb"
],
"r": 0,
"anschluss": "Sag einen Satz mit „außerdem“."
}
]
},
"bc": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Differenziert argumentieren, abwägen, moderieren und zusammenfassen",
"redemittel": [
{
"funktion": "Differenziert Stellung nehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich vertrete die Ansicht, dass</m> …",
"erkl": "Formell und klar.",
"bsp": "Ich vertrete die Ansicht, dass Freiheit hier wichtiger ist."
},
{
"s": "<m>Es kommt darauf an, ob</m> …",
"erkl": "Zeigt: Die Antwort hat Bedingungen. Verb am Ende.",
"bsp": "Es kommt darauf an, ob man es langfristig betrachtet."
},
{
"s": "<m>Grundsätzlich</m> …, <m>allerdings</m> …",
"erkl": "Erst die Regel, dann die Einschränkung.",
"bsp": "Grundsätzlich bin ich dafür, allerdings nicht ohne Ausnahmen."
}
]
},
{
"funktion": "Abwägen und gewichten",
"farbe": "gold",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits</m> …",
"erkl": "Beide Seiten zeigen. Nach beiden Wörtern: Verb auf Platz 2.",
"bsp": "Einerseits spart man Zeit, andererseits verliert man Kontakt."
},
{
"s": "<m>Entscheidend ist meiner Ansicht nach</m> …",
"erkl": "Das wichtigste Argument hervorheben.",
"bsp": "Entscheidend ist meiner Ansicht nach die Wirkung auf die Umwelt."
},
{
"s": "<m>Dieses Argument greift zu kurz, weil</m> …",
"erkl": "Ein Argument als unvollständig zeigen.",
"bsp": "Dieses Argument greift zu kurz, weil es die Kosten ignoriert."
}
]
},
{
"funktion": "Einwände entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Dem kann man entgegenhalten, dass</m> …",
"erkl": "Elegant widersprechen.",
"bsp": "Dem kann man entgegenhalten, dass die Zahlen etwas anderes zeigen."
},
{
"s": "<m>Das mag sein, ändert aber nichts daran, dass</m> …",
"erkl": "Zugeben – und trotzdem beim Punkt bleiben.",
"bsp": "Das mag sein, ändert aber nichts daran, dass es unfair ist."
},
{
"s": "<m>Da muss ich widersprechen:</m> …",
"erkl": "Direkt, aber sachlich.",
"bsp": "Da muss ich widersprechen: Das stimmt so nicht."
}
]
},
{
"funktion": "Moderieren und zusammenfassen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Halten wir fest:</m> …",
"erkl": "Zwischenstand zusammenfassen.",
"bsp": "Halten wir fest: Beide Seiten wollen eine faire Lösung."
},
{
"s": "<m>Lass uns beim Thema bleiben.</m>",
"erkl": "Die Debatte zurückholen.",
"bsp": "Lass uns beim Thema bleiben – wir waren bei den Kosten."
},
{
"s": "<m>Möchtest du direkt darauf antworten?</m>",
"erkl": "Das Wort weitergeben.",
"bsp": "Maria, möchtest du direkt darauf antworten?"
}
]
}
],
"merk": "Gut debattieren heißt abwägen: Einerseits … andererseits … – Bedingungen nennen (Es kommt darauf an, ob …) und Einwände sachlich entkräften.",
"tipp": "Benutze Fakten mit Quelle („Laut Statistischem Bundesamt …“). Das macht dein Argument viel stärker als „Ich habe gehört …“.",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person moderiert, zwei diskutieren 2 Minuten. Die moderierende Person muss 2 Sätze von der Folie benutzen."
],
"dialog": [
"Spielt die Debatte weiter – mit einer Publikumsfrage am Schluss."
]
},
"titel": "Tempolimit auf der Autobahn?",
"emoji": "🚗",
"intro": "Deutschland ist bekannt für Autobahnen ohne Tempolimit. Soll das so bleiben? Erst eure Meinung – dann die Debatte.",
"titelBild": "bilder/wort-ki/stau.webp",
"titelZuruf": "Freie Fahrt oder 130?",
"einstieg": {
"bild": "bilder/wort-ki/stau.webp",
"frage": "Blitzumfrage: Soll es auf deutschen Autobahnen ein Tempolimit geben?",
"o": [
"Ja, auf jeden Fall",
"Nein, auf keinen Fall",
"Ich weiß es noch nicht"
],
"aufloesung": "Ein echtes Streitthema in Deutschland – hier gibt es kein Richtig oder Falsch. Am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Tempolimit auf der Autobahn?",
"glossar": {
"Verkehrsbeeinflussungsanlage": {
"e": "🖥️",
"t": "Elektronische Schilder, die je nach Verkehr und Wetter die Geschwindigkeit begrenzen."
},
"Symbolpolitik": {
"e": "🎭",
"t": "Politik, die vor allem ein Zeichen setzt, aber wenig konkrete Wirkung hat."
}
},
"dach": [
"Auf rund 70 Prozent des deutschen Autobahnnetzes gilt kein dauerhaftes Tempolimit; Deutschland ist das einzige Land in Europa ohne generelle Begrenzung.",
"Laut IW-Analysen aus NRW fahren dort rund 83 Prozent der Fahrzeuge auf unbegrenzten Abschnitten langsamer als 130 km/h.",
"Das Umweltbundesamt hält ein Tempolimit für eine schnelle und fast kostenlose Klimaschutzmaßnahme; Kritiker sprechen von <g>Symbolpolitik</g>.",
"Der ADAC verweist darauf, dass Autobahnen einen unterdurchschnittlichen Anteil an Verkehrstoten haben, hat seine strikte Ablehnung aber gelockert.",
"Ein Teil des Netzes wird über <g>Verkehrsbeeinflussungsanlage</g>n situativ begrenzt."
],
"dreiB": {
"beispiel": [
"Ein generelles Tempolimit ist <b>Symbolpolitik</b>.",
"Der <b>Klimaeffekt</b> ist im Vergleich zum gesamten Verkehrssektor gering.",
"Mehr Wirkung hätten <b>Investitionen in die Bahn</b>, die Pendler wirklich vom Auto wegbringen."
],
"themen": [
"Klimaeffekt",
"Unfallstatistik",
"Freiheit und Eigenverantwortung",
"Situative Begrenzung"
],
"bilder": [
"bilder/wort-ki/stau.webp",
"bilder/wort/auto.jpg",
"bilder/beruf/pendeln.jpg"
]
},
"satzbau": {
"titel": "Abwägen und Bedingungen nennen",
"bauplan": [
{
"satz": [
[
"Es kommt darauf an,",
"pron"
],
[
"ob",
"pron"
],
[
"man",
"nomen"
],
[
"den Klimaeffekt",
""
],
[
"überschätzt.",
"verb"
]
],
"regel": "ob → das Verb am Ende."
},
{
"satz": [
[
"Einerseits",
"pron"
],
[
"sinkt",
"verb"
],
[
"der CO₂-Ausstoß,",
"nomen"
],
[
"andererseits",
"pron"
],
[
"bleibt",
"verb"
],
[
"die Wirkung",
"nomen"
],
[
"begrenzt.",
""
]
],
"regel": "einerseits / andererseits + Verb sofort."
}
],
"saetze": [
{
"teile": [
[
"Dem kann man entgegenhalten,",
"pron"
],
[
"dass",
"pron"
],
[
"Autobahnen",
"nomen"
],
[
"vergleichsweise sicher",
""
],
[
"sind.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Grundsätzlich bin ich dafür,",
"pron"
],
[
"allerdings",
"pron"
],
[
"sollte",
"verb"
],
[
"es",
"nomen"
],
[
"flexibel sein.",
"verb"
]
],
"hilfe": "allerdings + Verb sofort"
},
{
"teile": [
[
"Dieses Argument greift zu kurz,",
"pron"
],
[
"weil",
"pron"
],
[
"es",
"nomen"
],
[
"die Schwere der Unfälle",
""
],
[
"ausblendet.",
"verb"
]
],
"hilfe": "weil: Verb am Ende"
},
{
"teile": [
[
"Entscheidend ist meiner Ansicht nach,",
"pron"
],
[
"was",
"pron"
],
[
"die Maßnahme",
"nomen"
],
[
"kostet.",
"verb"
]
],
"hilfe": "indirekte Frage: Verb am Ende"
}
],
"legende": [
[
"Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Eine Fernsehdebatte zur Verkehrspolitik.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich vertrete die Ansicht, dass</m> ein Tempolimit sofort Emissionen und schwere Unfälle reduziert."
},
{
"wer": "B",
"t": "<m>Dem kann man entgegenhalten, dass</m> der Großteil der Fahrer ohnehin unter 130 km/h bleibt."
},
{
"wer": "A",
"t": "<m>Das mag sein, ändert aber nichts daran, dass</m> gerade die schnellen Fahrten das Risiko erhöhen."
},
{
"wer": "B",
"t": "<m>Es kommt darauf an, ob</m> man nicht mit flexiblen Systemen mehr erreicht. <m>Entscheidend ist meiner Ansicht nach</m> die Verhältnismäßigkeit."
},
{
"wer": "A",
"t": "<m>Halten wir fest:</m> Beide wollen sichere Autobahnen – wir streiten über das richtige Mittel."
}
]
},
"wassagen": [
{
"situation": "Welche Aussage wägt ab?",
"o": [
"„Raser gehören ins Gefängnis.“",
"„Einerseits senkt ein Limit Emissionen, andererseits fahren viele schon heute langsamer.“",
"„Autos sind toll.“"
],
"r": 1,
"warum": "Einerseits … andererseits zeigt beide Seiten."
},
{
"situation": "Was ist ein Totschlagargument?",
"o": [
"„Freie Fahrt für freie Bürger – Punkt.“",
"„Laut IW fahren die meisten unter 130.“",
"„Es kommt auf den Klimaeffekt an.“"
],
"r": 0,
"warum": "Ein Slogan ersetzt keine Begründung."
},
{
"situation": "Jemand sagt: „Das war schon immer so.“ Wie reagierst du am besten?",
"o": [
"„Stimmt, dann ist es entschieden.“",
"„Das ist ein Totschlagargument. Was spricht inhaltlich dafür?“",
"„So ein Unsinn.“"
],
"r": 1,
"warum": "Benenne das Totschlagargument und frag nach Inhalten – sachlich, ohne anzugreifen."
},
{
"situation": "Was ist korrekt?",
"o": [
"„Dem kann man entgegenhalten, dass die Kosten steigen.“",
"„Dem kann man entgegenhalten, dass steigen die Kosten.“",
"„Dagegen kann man halten, die Kosten steigen.“"
],
"r": 0,
"warum": "Nebensatz mit „dass“: Das Verb steht am Ende."
}
],
"puzzle": [
[
"Es kommt darauf an,",
"ob man den Klimaeffekt überschätzt."
],
[
"Einerseits sinkt der CO₂-Ausstoß,",
"andererseits bleibt die Wirkung begrenzt."
],
[
"Dieses Argument greift zu kurz,",
"weil es die Schwere der Unfälle ausblendet."
],
[
"Grundsätzlich bin ich dafür,",
"allerdings sollte es flexibel sein."
]
],
"rollen": [
{
"titel": "Verkehrsausschuss",
"bild": "bilder/wort-ki/stau.webp",
"a": "Du vertrittst einen Umweltverband und forderst Tempo 130.",
"b": "Du vertrittst einen Automobilclub und lehnst ein generelles Limit ab.",
"ziel": "Eine dritte Person moderiert. Am Ende stimmt die Gruppe ab.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Dem kann man entgegenhalten, dass …",
"Halten wir fest: …",
"Möchtest du direkt darauf antworten?"
]
},
{
"titel": "Interview: Die Unfallchirurgin",
"bild": "bilder/wort/auto.jpg",
"a": "Du bist Journalist und fragst nach Erfahrungen mit schweren Unfällen.",
"b": "Du bist Unfallchirurgin und erzählst sachlich – auch über Grenzen der Statistik.",
"ziel": "Mindestens 4 Fragen. Welche Maßnahme hält sie für wichtig?",
"hilfe": [
"Wie reagieren Sie auf den Vorwurf, dass …?",
"Das mag sein, allerdings …",
"Grundsätzlich …, allerdings …"
]
}
],
"fragen": [
{
"q": "Wann ist eine staatliche Regel verhältnismäßig?",
"folge": [
"Wer sollte das entscheiden?",
"Wie ist das in deinem Herkunftsland?"
],
"antw": [
"Einerseits …, andererseits …",
"Entscheidend ist meiner Ansicht nach …"
]
},
{
"q": "Warum ist das Tempolimit in Deutschland so emotional?",
"folge": [
"Was sagt das über die Kultur?",
"Gibt es ähnliche Themen in deinem Land?"
],
"antw": [
"Es kommt darauf an, ob …",
"Grundsätzlich …, allerdings …"
]
}
],
"debatte": {
"these": "Ein generelles Tempolimit von 130 km/h ist überfällig.",
"bildPro": "bilder/wort-ki/stau.webp",
"bildContra": "bilder/wort/auto.jpg",
"pro": [
"Schnelle, fast kostenlose Senkung der Emissionen.",
"Weniger schwere Unfälle bei hohen Geschwindigkeiten.",
"Deutschland ist in Europa eine Ausnahme."
],
"contra": [
"Die meisten fahren ohnehin unter 130 – Symbolpolitik.",
"Autobahnen haben einen geringen Anteil an Verkehrstoten.",
"Situative Systeme sind zielgenauer als ein starres Limit."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"Eröffnungsplädoyer: jede Seite 90 Sekunden.",
"Kreuzverhör: Jede Seite stellt der anderen 2 kritische Fragen.",
"Freie Runde 3 Minuten – die Moderation achtet auf Zeit und Thema.",
"Schlussplädoyer: je 30 Sekunden. Moderation fasst zusammen: „Halten wir fest …“"
]
},
"challenge": [
{
"frage": "Moderiere 90 Sekunden: Fasse beide Seiten fair zusammen und stell eine Schlussfrage.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Die entscheidende Frage ist …"
]
},
{
"frage": "Wechsel die Seite: Vertritt 90 Sekunden die Position, die du nicht teilst.",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"quiz": [
{
"q": "Was ist „Symbolpolitik“?",
"o": [
"Politik mit viel Zeichen, aber wenig Wirkung",
"Politik mit Verkehrsschildern",
"Politik für Künstler"
],
"r": 0,
"anschluss": "Kennst du ein Beispiel?"
},
{
"q": "Was macht eine Verkehrsbeeinflussungsanlage?",
"o": [
"Sie begrenzt die Geschwindigkeit je nach Lage",
"Sie misst die Luft",
"Sie zählt Unfälle"
],
"r": 0,
"anschluss": "Hast du so etwas schon gesehen?"
},
{
"q": "Was ist ein Totschlagargument?",
"o": [
"Ein Satz, der die Diskussion beendet, ohne etwas zu beweisen",
"Ein sehr gutes Argument",
"Ein Argument mit Zahlen"
],
"r": 0,
"anschluss": "Kennst du ein typisches Totschlagargument?"
},
{
"q": "Womit fasst man als Moderator zusammen?",
"o": [
"Halten wir fest: …",
"Ruhe bitte!",
"Ich habe gewonnen."
],
"r": 0,
"anschluss": "Fasse die Debatte in einem Satz zusammen."
}
]
}
},
"debatte-muell": {
"ab": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Meinung sagen, mit „weil“ begründen, zustimmen und widersprechen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich finde</m>, …",
"erkl": "Der einfachste Start: Ich finde + deine Meinung. Danach normaler Satz: Verb auf Platz 2.",
"bsp": "Ich finde, das ist eine gute Idee.",
"var": [
"Ich denke, …",
"Ich glaube, …"
]
},
{
"s": "<m>Meiner Meinung nach</m> ist …",
"erkl": "Achtung: Danach kommt sofort das Verb!",
"bsp": "Meiner Meinung nach ist das zu teuer.",
"merk": "Meiner Meinung nach IST … – nicht: Meiner Meinung nach ich finde …"
},
{
"s": "<m>Für mich ist</m> … wichtig.",
"erkl": "Sag, was dir persönlich wichtig ist.",
"bsp": "Für mich ist der Preis wichtig."
}
]
},
{
"funktion": "Begründen und Beispiel geben",
"farbe": "gold",
"items": [
{
"s": "…, <m>weil</m> …",
"erkl": "Nach „weil“ steht das Verb am Ende.",
"bsp": "Ich bin dafür, weil es praktisch ist."
},
{
"s": "…, <m>denn</m> …",
"erkl": "Nach „denn“ bleibt die normale Wortstellung.",
"bsp": "Ich bin dagegen, denn es ist teuer."
},
{
"s": "<m>Zum Beispiel</m> …",
"erkl": "Jetzt kommt dein Beispiel aus dem Leben. Danach: Verb auf Platz 2.",
"bsp": "Zum Beispiel habe ich letzte Woche …"
}
]
},
{
"funktion": "Zustimmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das stimmt.</m>",
"erkl": "Kurz und klar.",
"bsp": "Das stimmt, das ist praktisch."
},
{
"s": "<m>Ich bin deiner Meinung.</m>",
"erkl": "Du denkst das Gleiche.",
"bsp": "Ich bin deiner Meinung. Das ist zu teuer.",
"merk": "NICHT: Ich bin einverstanden mit dir."
},
{
"s": "<m>Genau!</m> Das finde ich auch.",
"erkl": "Locker und freundlich.",
"bsp": "Genau! Das finde ich auch."
}
]
},
{
"funktion": "Widersprechen – freundlich",
"farbe": "rot",
"items": [
{
"s": "<m>Das sehe ich anders.</m>",
"erkl": "Höflich nein sagen.",
"bsp": "Das sehe ich anders. Für mich ist das nicht wichtig."
},
{
"s": "<m>Ja, aber</m> …",
"erkl": "Erst zustimmen, dann dein Argument.",
"bsp": "Ja, aber das kostet viel Geld."
},
{
"s": "<m>Ich bin nicht deiner Meinung</m>, weil …",
"erkl": "Klar, aber nicht unhöflich.",
"bsp": "Ich bin nicht deiner Meinung, weil das zu lange dauert."
}
]
}
],
"merk": "Ein gutes Argument = Behauptung + Begründung (weil …) + Beispiel. Widersprich immer freundlich: „Das sehe ich anders, weil …“",
"tipp": "Hör gut zu, bevor du antwortest. Wiederhole kurz, was die andere Person gesagt hat: „Du meinst also, …“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person sagt eine Meinung. Die nächste stimmt zu ODER widerspricht – mit einem Satz von der Folie."
],
"dialog": [
"Lest den Dialog noch einmal – aber die andere Person gewinnt am Ende! Ändert die letzte Zeile."
]
},
"titel": "Mülltrennung – lohnt sich das wirklich?",
"emoji": "♻️",
"intro": "Gelbe Tonne, Biomüll, Pfandflaschen: Deutschland trennt viel. Aber bringt das etwas? Erst eure Meinung – dann die Debatte.",
"titelBild": "bilder/wort-ki/muell-trennen.webp",
"titelZuruf": "Welche Tonne?",
"einstieg": {
"bild": "bilder/wort-ki/muell-trennen.webp",
"frage": "Blitzumfrage: Trennt ihr euren Müll?",
"o": [
"Ja, immer ganz genau",
"Manchmal",
"Nein, das ist zu kompliziert"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Lohnt sich Mülltrennung?",
"glossar": {
"Mülltrennung": {
"e": "🗑️",
"t": "Man sortiert den Müll: Papier, Plastik, Bio, Glas und Restmüll."
},
"Pfand": {
"e": "🍾",
"t": "Geld, das man zurückbekommt, wenn man die leere Flasche zurückbringt."
},
"Biomüll": {
"e": "🍌",
"t": "Essensreste, Obst- und Gemüseschalen."
}
},
"dach": [
"In Deutschland gibt es <g>Mülltrennung</g>: Papier in die blaue Tonne, Verpackungen in die gelbe Tonne, <g>Biomüll</g> in die braune Tonne.",
"Glas bringt man zum Glascontainer – nach Farben: weiß, grün, braun.",
"Für viele Flaschen und Dosen bezahlt man <g>Pfand</g> – oft 25 Cent. Im Supermarkt bekommt man das Geld zurück.",
"Für neue Leute in Deutschland ist das am Anfang oft kompliziert."
],
"dreiB": {
"beispiel": [
"Mülltrennung ist <b>wichtig</b>.",
"<b>Weil</b> man Papier und Glas wieder benutzen kann.",
"<b>Zum Beispiel</b> wird aus altem Papier neues Papier."
],
"themen": [
"Pfandflaschen",
"Biomüll",
"Plastik",
"Nachbarn und Mülltonnen"
],
"bilder": [
"bilder/wort-ki/muell-trennen.webp",
"bilder/wort-ki/pfandautomat.webp",
"bilder/wort/recycling.jpg"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich finde,",
"pron"
],
[
"Mülltrennung",
"nomen"
],
[
"ist",
"verb"
],
[
"wichtig.",
""
]
],
"regel": "Ich finde, + normaler Satz: das Verb steht auf Platz 2."
},
{
"satz": [
[
"…,",
""
],
[
"weil",
"pron"
],
[
"das",
"nomen"
],
[
"gut für die Umwelt",
""
],
[
"ist.",
"verb"
]
],
"regel": "weil → das Verb geht ans Ende!"
}
],
"saetze": [
{
"teile": [
[
"Ich trenne meinen Müll,",
"pron"
],
[
"weil",
"pron"
],
[
"ich",
"nomen"
],
[
"die Umwelt",
""
],
[
"schützen",
""
],
[
"will.",
"verb"
]
],
"hilfe": "Verb ans Ende!"
},
{
"teile": [
[
"Ich finde,",
"pron"
],
[
"das System",
"nomen"
],
[
"ist",
"verb"
],
[
"zu kompliziert.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Im Supermarkt",
"pron"
],
[
"bekomme",
"verb"
],
[
"ich",
"nomen"
],
[
"das Pfand",
""
],
[
"zurück.",
""
]
],
"hilfe": "trennbares Verb: zurück am Ende"
},
{
"teile": [
[
"Ich bin dafür,",
"pron"
],
[
"denn",
"pron"
],
[
"Recycling",
"nomen"
],
[
"spart",
"verb"
],
[
"Rohstoffe.",
""
]
],
"hilfe": "denn: Verb auf Platz 2"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Luca wohnt neu in einer WG. Seine Mitbewohnerin Jana erklärt den Müll.",
"zeilen": [
{
"wer": "A",
"t": "Wohin kommt der Joghurtbecher?"
},
{
"wer": "B",
"t": "In den gelben Sack. <m>Ich finde</m>, Mülltrennung ist wichtig, <m>weil</m> man vieles recyceln kann."
},
{
"wer": "A",
"t": "<m>Das sehe ich anders.</m> Das ist so kompliziert! Vier Tonnen!"
},
{
"wer": "B",
"t": "<m>Ja, aber</m> man gewöhnt sich daran. Und für die Flaschen bekommst du Geld."
},
{
"wer": "A",
"t": "Wirklich? Das wusste ich nicht!"
},
{
"wer": "B",
"t": "Ja! <m>Zum Beispiel</m> habe ich letzte Woche 3 Euro Pfand bekommen."
}
]
},
"wassagen": [
{
"situation": "Welches Argument ist am stärksten?",
"o": [
"„Mülltrennung ist gut.“",
"„Mülltrennung ist gut, weil man Rohstoffe spart. Zum Beispiel macht man aus altem Glas neues Glas.“",
"„Müll, ja!“"
],
"r": 1,
"warum": "Behauptung + Begründung + Beispiel."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Im Supermarkt ich bekomme das Pfand zurück.“",
"„Im Supermarkt bekomme ich das Pfand zurück.“",
"„Im Supermarkt bekomme zurück ich das Pfand.“"
],
"r": 1,
"warum": "Verb auf Platz 2 (bekomme), „zurück“ am Ende."
},
{
"situation": "Du denkst das Gleiche wie deine Freundin. Was sagst du?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich bin deiner Meinung.“",
"„Ich habe Meinung.“"
],
"r": 1,
"warum": "Richtig: Ich bin deiner Meinung. „Einverstanden mit dir“ sagt man nicht."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Meiner Meinung nach ich finde das gut.“",
"„Meiner Meinung nach ist das gut.“",
"„Meiner Meinung nach das ist gut.“"
],
"r": 1,
"warum": "Nach „Meiner Meinung nach“ kommt sofort das Verb: ist."
}
],
"puzzle": [
[
"Ich trenne meinen Müll,",
"weil ich die Umwelt schützen will."
],
[
"Im Supermarkt bekomme ich",
"das Pfand zurück."
],
[
"Das sehe ich anders,",
"denn das System ist zu kompliziert."
],
[
"Ja, aber man",
"gewöhnt sich daran."
]
],
"rollen": [
{
"titel": "Der Nachbar und die Mülltonne",
"bild": "bilder/wort-ki/muelltonne.webp",
"a": "Dein Nachbar wirft Plastik in die Papiertonne. Du sprichst freundlich mit ihm.",
"b": "Du bist neu im Haus und verstehst das System nicht.",
"ziel": "Erklärt und diskutiert. Jeder sagt 2 Sätze mit „weil“.",
"hilfe": [
"Entschuldigung, aber …",
"Ich wusste das nicht, weil …",
"Das ist kompliziert.",
"Danke für die Hilfe!"
]
},
{
"titel": "Am Pfandautomaten",
"bild": "bilder/wort-ki/pfandautomat.webp",
"a": "Du bringst viele Flaschen zurück. Der Automat ist voll.",
"b": "Du arbeitest im Supermarkt.",
"ziel": "Sprecht höflich. Findet eine Lösung.",
"hilfe": [
"Entschuldigung, der Automat …",
"Es tut mir leid, …",
"Kann ich …?",
"Kein Problem."
]
}
],
"fragen": [
{
"q": "Wie ist Mülltrennung in deinem Land?",
"folge": [
"Gibt es Pfand?",
"Was ist anders als in Deutschland?"
],
"antw": [
"In meinem Land …",
"In Deutschland ist es anders, weil …"
]
},
{
"q": "Was war für dich am Anfang schwer?",
"folge": [
"Welcher Müll kommt wohin?",
"Wer hat dir geholfen?"
],
"antw": [
"Am Anfang war … schwer.",
"Jetzt weiß ich: …"
]
}
],
"debatte": {
"these": "Mülltrennung lohnt sich.",
"bildPro": "bilder/wort/recycling.jpg",
"bildContra": "bilder/wort-ki/restmuell.webp",
"pro": [
"Man kann Papier, Glas und Metall wieder benutzen.",
"Man spart Rohstoffe.",
"Mit Pfand bekommt man Geld zurück.",
"Weniger Müll in der Natur."
],
"contra": [
"Das System ist kompliziert.",
"Viele Menschen trennen falsch.",
"Man braucht viel Platz für viele Tonnen.",
"Nicht alles wird wirklich recycelt."
],
"ablauf": [
"Rollen verteilen: eine Person dafür, eine dagegen, eine moderiert.",
"1 Minute vorbereiten: Jede Seite wählt 2 Argumente von ihrer Karte.",
"Jede Seite spricht 1 Minute (3-B-Regel!).",
"Die Moderation fragt: „Was sagst du dazu?“ – jede Seite antwortet einmal.",
"Rollen tauschen und noch einmal."
]
},
"challenge": [
{
"frage": "Überzeuge uns in 90 Sekunden: Mülltrennung – sinnvoll oder nicht?",
"hilfe": [
"Ich finde …",
"weil …",
"zum Beispiel …",
"Deshalb …"
]
},
{
"frage": "Erklär einer neuen Person: Welcher Müll kommt wohin?",
"hilfe": [
"Papier",
"gelbe Tonne",
"Bio",
"Glas"
]
}
],
"quiz": [
{
"q": "Wohin kommt Biomüll?",
"o": [
"in die braune Tonne",
"in die blaue Tonne",
"zum Glascontainer"
],
"r": 0,
"anschluss": "Hast du eine Biotonne?"
},
{
"q": "Was ist Pfand?",
"o": [
"Geld, das man für leere Flaschen zurückbekommt",
"eine Strafe",
"eine Mülltonne"
],
"r": 0,
"anschluss": "Bringst du Flaschen zurück?"
},
{
"q": "Was sind die 3 B?",
"o": [
"Behauptung, Begründung, Beispiel",
"Baum, Brot, Butter",
"bitte, bitte, bitte"
],
"r": 0,
"anschluss": "Sag ein Argument mit allen 3 B!"
},
{
"q": "Was ist ein höflicher Widerspruch?",
"o": [
"Das sehe ich anders.",
"Quatsch!",
"Du bist falsch."
],
"r": 0,
"anschluss": "Widersprich jetzt jemandem höflich!"
}
]
},
"bb": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Argumente aufbauen, Gegenargumente entkräften, nachfragen",
"redemittel": [
{
"funktion": "Meinung sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bin der Meinung, dass</m> …",
"erkl": "Nach „dass“ steht das Verb am Ende.",
"bsp": "Ich bin der Meinung, dass das sinnvoll ist."
},
{
"s": "<m>Ich bin davon überzeugt, dass</m> …",
"erkl": "Stärker: Du bist dir sehr sicher.",
"bsp": "Ich bin davon überzeugt, dass das die Zukunft ist."
},
{
"s": "<m>Für mich steht fest:</m> …",
"erkl": "Klar und deutlich.",
"bsp": "Für mich steht fest: Das ist keine gute Lösung."
}
]
},
{
"funktion": "Argumente aufbauen",
"farbe": "gold",
"items": [
{
"s": "<m>Ein wichtiger Grund ist, dass</m> …",
"erkl": "So startest du ein Argument.",
"bsp": "Ein wichtiger Grund ist, dass man Zeit spart."
},
{
"s": "<m>Außerdem</m> …",
"erkl": "Noch ein Argument. Danach kommt sofort das Verb.",
"bsp": "Außerdem ist es billiger."
},
{
"s": "<m>Das sieht man zum Beispiel daran, dass</m> …",
"erkl": "Dein Beispiel einleiten.",
"bsp": "Das sieht man zum Beispiel daran, dass viele Leute das so machen."
}
]
},
{
"funktion": "Gegenargument entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Das stimmt zwar, aber</m> …",
"erkl": "Erst etwas zugeben, dann dein stärkeres Argument.",
"bsp": "Das stimmt zwar, aber auf Dauer ist es teurer."
},
{
"s": "<m>Natürlich</m> …, <m>trotzdem</m> …",
"erkl": "Nach „trotzdem“ kommt das Verb.",
"bsp": "Natürlich ist es bequem, trotzdem finde ich es falsch."
},
{
"s": "<m>Das überzeugt mich nicht, weil</m> …",
"erkl": "Höflich, aber deutlich widersprechen.",
"bsp": "Das überzeugt mich nicht, weil es dafür keine Beweise gibt."
}
]
},
{
"funktion": "Nachfragen und unterbrechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz unterbrechen?</m>",
"erkl": "Höflich ins Gespräch kommen.",
"bsp": "Darf ich kurz unterbrechen? Das ist ein wichtiger Punkt."
},
{
"s": "<m>Habe ich dich richtig verstanden, dass</m> …?",
"erkl": "Prüfen, ob du richtig verstanden hast.",
"bsp": "Habe ich dich richtig verstanden, dass du ganz dagegen bist?"
},
{
"s": "<m>Was meinst du genau mit</m> …?",
"erkl": "Um eine Erklärung bitten.",
"bsp": "Was meinst du genau mit „unfair“?"
}
]
}
],
"merk": "Behauptung – Begründung – Beispiel. Und dann: Gegenargument nennen und entkräften („Das stimmt zwar, aber …“).",
"tipp": "Wer nachfragt, gewinnt Zeit und zeigt, dass er zuhört: „Habe ich dich richtig verstanden, dass …?“",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Kettenspiel: Jede Person nimmt einen anderen Satz von der Folie und antwortet auf die Person davor."
],
"dialog": [
"Spielt den Dialog weiter: Wer findet das stärkste letzte Argument?"
]
},
"titel": "Mülltrennung – lohnt sich das wirklich?",
"emoji": "♻️",
"intro": "Gelbe Tonne, Biomüll, Pfandflaschen: Deutschland trennt viel. Aber bringt das etwas? Erst eure Meinung – dann die Debatte.",
"titelBild": "bilder/wort-ki/muell-trennen.webp",
"titelZuruf": "Welche Tonne?",
"einstieg": {
"bild": "bilder/wort-ki/muell-trennen.webp",
"frage": "Blitzumfrage: Trennt ihr euren Müll?",
"o": [
"Ja, immer ganz genau",
"Manchmal",
"Nein, das ist zu kompliziert"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Lohnt sich Mülltrennung?",
"glossar": {
"Wertstoffe": {
"e": "♻️",
"t": "Abfall, aus dem man neue Produkte machen kann – Papier, Glas, Metall, manche Kunststoffe."
},
"Verpackungsmüll": {
"e": "📦",
"t": "Müll aus Verpackungen: Folie, Becher, Kartons."
},
"Mehrweg": {
"e": "🔁",
"t": "Flaschen oder Becher, die gespült und viele Male wieder benutzt werden."
}
},
"dach": [
"Deutschland gilt als Land der Mülltrennung: Viele Haushalte sortieren Papier, Verpackungen, Bio, Glas und Restmüll.",
"Für Einwegflaschen und Dosen gibt es in Deutschland Pfand. <g>Mehrweg</g>flaschen werden gespült und wieder benutzt.",
"Kritiker sagen: Ein Teil der Kunststoff-<g>Wertstoffe</g> wird nicht recycelt, sondern verbrannt.",
"Deutschland produziert pro Kopf viel <g>Verpackungsmüll</g> – Vermeiden ist deshalb noch wichtiger als Trennen."
],
"dreiB": {
"beispiel": [
"Ich bin der Meinung, dass <b>Vermeiden</b> wichtiger ist als Trennen.",
"<b>Ein wichtiger Grund ist</b>, dass nicht jedes Plastik recycelt wird.",
"<b>Das sieht man zum Beispiel daran</b>, dass viele Verpackungen aus mehreren Materialien bestehen."
],
"themen": [
"Pfandsystem",
"Mehrweg statt Einweg",
"Plastik-Recycling",
"Verpackungen im Supermarkt"
],
"bilder": [
"bilder/wort-ki/pfand.webp",
"bilder/wort-ki/muell-trennen.webp",
"bilder/wort/recycling.jpg"
]
},
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich bin der Meinung,",
"pron"
],
[
"dass",
"pron"
],
[
"Mülltrennung",
"nomen"
],
[
"sinnvoll",
""
],
[
"ist.",
"verb"
]
],
"regel": "dass → das Verb geht ans Ende."
},
{
"satz": [
[
"Außerdem",
"pron"
],
[
"bekommt",
"verb"
],
[
"man",
"nomen"
],
[
"Pfand",
""
],
[
"zurück.",
""
]
],
"regel": "Außerdem + Verb sofort danach; trennbares Verb: zurück am Ende."
}
],
"saetze": [
{
"teile": [
[
"Das stimmt zwar,",
"pron"
],
[
"aber",
"pron"
],
[
"viel Plastik",
"nomen"
],
[
"wird",
"verb"
],
[
"verbrannt.",
""
]
],
"hilfe": "Passiv: wird … verbrannt"
},
{
"teile": [
[
"Natürlich ist es kompliziert,",
"pron"
],
[
"trotzdem",
"pron"
],
[
"trenne",
"verb"
],
[
"ich",
"nomen"
],
[
"meinen Müll.",
""
]
],
"hilfe": "trotzdem + Verb sofort"
},
{
"teile": [
[
"Ein wichtiger Grund ist,",
"pron"
],
[
"dass",
"pron"
],
[
"man",
"nomen"
],
[
"Rohstoffe",
""
],
[
"spart.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich bin davon überzeugt,",
"pron"
],
[
"dass",
"pron"
],
[
"Mehrweg",
"nomen"
],
[
"besser",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
}
],
"legende": [
[
"Satzanfang / Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Zwei Nachbarinnen an den Mülltonnen im Hof.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich bin der Meinung, dass</m> Mülltrennung nichts bringt. Am Ende wird doch alles verbrannt."
},
{
"wer": "B",
"t": "<m>Das stimmt zwar</m> für einen Teil vom Plastik, <m>aber</m> Papier und Glas werden sehr gut recycelt."
},
{
"wer": "A",
"t": "<m>Natürlich</m>, <m>trotzdem</m> ist es so viel Arbeit."
},
{
"wer": "B",
"t": "<m>Habe ich dich richtig verstanden, dass</m> du gar nicht mehr trennen willst?"
},
{
"wer": "A",
"t": "Nein … aber ich finde, die Supermärkte sollten weniger Verpackung benutzen."
},
{
"wer": "B",
"t": "Da bin ich deiner Meinung! <m>Ein wichtiger Grund ist, dass</m> der beste Müll gar nicht erst entsteht."
}
]
},
"wassagen": [
{
"situation": "Welche Antwort entkräftet „Es wird eh alles verbrannt“ am besten?",
"o": [
"„Nein.“",
"„Das stimmt zwar für einen Teil des Plastiks, aber Papier und Glas werden zum großen Teil recycelt.“",
"„Ich mag Tonnen.“"
],
"r": 1,
"warum": "Zugeben und dann genauer werden."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Viel Plastik wird verbrannt.“",
"„Viel Plastik verbrannt wird.“",
"„Viel Plastik wird verbrennt.“"
],
"r": 0,
"warum": "Passiv: werden + Partizip II (verbrannt)."
},
{
"situation": "Welcher Satz ist richtig?",
"o": [
"„Außerdem man spart Zeit.“",
"„Außerdem spart man Zeit.“",
"„Außerdem, man Zeit spart.“"
],
"r": 1,
"warum": "Nach „außerdem“ kommt sofort das Verb: spart man."
},
{
"situation": "Typischer Fehler: Was sagt man richtig?",
"o": [
"„Ich bin einverstanden mit dir.“",
"„Ich stimme dir zu.“",
"„Ich bin mit dir Meinung.“"
],
"r": 1,
"warum": "Ich stimme dir zu / Ich bin deiner Meinung. „Einverstanden“ benutzt man für Vorschläge: „Einverstanden, so machen wir das.“"
}
],
"puzzle": [
[
"Ich bin der Meinung, dass",
"Vermeiden wichtiger ist als Trennen."
],
[
"Das stimmt zwar,",
"aber viel Plastik wird verbrannt."
],
[
"Natürlich ist es kompliziert,",
"trotzdem trenne ich meinen Müll."
],
[
"Außerdem bekommt man",
"für Flaschen Pfand zurück."
]
],
"rollen": [
{
"titel": "Die Hausversammlung",
"bild": "bilder/dialog/muell-trennen.jpg",
"a": "Du bist Hausmeisterin. Die Tonnen sind ein Chaos. Du willst strengere Regeln.",
"b": "Du bist Mieter und findest, die Stadt soll das Problem lösen.",
"ziel": "Beide nennen Argumente und entkräften eins. Was beschließt ihr?",
"hilfe": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …",
"Natürlich …, trotzdem …",
"Wie wäre es, wenn …?"
]
},
{
"titel": "Unverpackt-Laden",
"bild": "bilder/wort-ki/hofladen.webp",
"a": "Du eröffnest einen Laden ohne Verpackung.",
"b": "Du bist Kundin und findest das zu teuer und unpraktisch.",
"ziel": "Die Ladenbesitzerin nennt 3 Gründe. Kommt die Kundin wieder?",
"hilfe": [
"Habe ich Sie richtig verstanden, dass …?",
"Das überzeugt mich (nicht), weil …",
"Außerdem …"
]
}
],
"fragen": [
{
"q": "Wie kann man im Alltag Müll vermeiden?",
"folge": [
"Was machst du schon?",
"Was ist schwer?"
],
"antw": [
"Für mich steht fest: …",
"Natürlich …, trotzdem …"
]
},
{
"q": "Sollte es Pfand auf mehr Produkte geben?",
"folge": [
"Zum Beispiel auf Kaffeebecher oder Handys?",
"Wie ist das in deinem Land?"
],
"antw": [
"Ein wichtiger Grund ist, dass …",
"Das stimmt zwar, aber …"
]
}
],
"debatte": {
"these": "Mülltrennung bringt weniger als gedacht – wir sollten lieber Verpackungen verbieten.",
"bildPro": "bilder/wort-ki/restmuell.webp",
"bildContra": "bilder/wort/recycling.jpg",
"pro": [
"Nicht jedes Plastik wird recycelt.",
"Weniger Verpackung ist besser als jedes Recycling.",
"Firmen müssen Verantwortung übernehmen.",
"Das Trennsystem ist für viele zu kompliziert."
],
"contra": [
"Papier, Glas und Metall werden gut recycelt.",
"Verbote sind schwer umzusetzen.",
"Pfand funktioniert sehr gut.",
"Jeder kann etwas tun – Trennen ist ein Anfang."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"1 Minute vorbereiten: 2 Argumente und 1 mögliches Gegenargument notieren.",
"Eröffnung: jede Seite 1 Minute.",
"Freie Runde 3 Minuten: Gegenargumente entkräften, nachfragen.",
"Moderation fasst zusammen. Dann Rollen tauschen."
]
},
"challenge": [
{
"frage": "Du bist Anwalt der Mülltrennung: Verteidige sie 90 Sekunden.",
"hilfe": [
"Ein wichtiger Grund ist …",
"Außerdem …",
"Natürlich …, trotzdem …"
]
},
{
"frage": "Fasse die Debatte in 90 Sekunden fair zusammen.",
"hilfe": [
"Die eine Seite meint …",
"Die andere Seite sagt …",
"Am stärksten fand ich …"
]
}
],
"quiz": [
{
"q": "Was ist Mehrweg?",
"o": [
"Flaschen, die viele Male benutzt werden",
"Müll, der verbrannt wird",
"ein langer Weg zum Supermarkt"
],
"r": 0,
"anschluss": "Kaufst du Mehrweg?"
},
{
"q": "Was ist laut vielen Fachleuten noch besser als Trennen?",
"o": [
"Müll vermeiden",
"Müll verstecken",
"mehr Tonnen kaufen"
],
"r": 0,
"anschluss": "Wie vermeidest du Müll?"
},
{
"q": "Wie entkräftet man ein Gegenargument?",
"o": [
"Das stimmt zwar, aber …",
"Das ist dumm.",
"Egal."
],
"r": 0,
"anschluss": "Entkräfte ein Argument der anderen Seite!"
},
{
"q": "Was kommt nach „außerdem“?",
"o": [
"sofort das Verb",
"das Verb am Ende",
"kein Verb"
],
"r": 0,
"anschluss": "Sag einen Satz mit „außerdem“."
}
]
},
"bc": {
"bereich": "Debatte",
"nivWahl": true,
"nwText": "Fakten, Sätze zum Debattieren, Satzbau, Übungen und die Debatte",
"dachTitel": "Fakten zum Thema",
"ablaufListe": [
[
"Blitzumfrage",
"Jeder sagt seine Meinung – noch ohne Regeln."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Fakten zum Thema",
"Kurz lesen: Was ist wichtig? Gelbe Wörter antippen."
],
[
"Die 3-B-Regel",
"Behauptung, Begründung, Beispiel – so baut ihr Argumente."
],
[
"Sätze zum Debattieren",
"Meinung sagen, begründen, zustimmen, widersprechen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Debatte",
"Ihr lest einen kurzen Dialog mit verteilten Rollen."
],
[
"Üben",
"Starke Argumente erkennen, typische Fehler, Satz-Puzzle."
],
[
"Rollenspiel zu dritt",
"Zwei diskutieren, eine Person hört zu und hilft."
],
[
"Die Debatte",
"Dafür, dagegen, Moderation – mit Argumentkarten."
],
[
"Schlussabstimmung",
"Hat jemand seine Meinung geändert?"
]
],
"nivText": "Differenziert argumentieren, abwägen, moderieren und zusammenfassen",
"redemittel": [
{
"funktion": "Differenziert Stellung nehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich vertrete die Ansicht, dass</m> …",
"erkl": "Formell und klar.",
"bsp": "Ich vertrete die Ansicht, dass Freiheit hier wichtiger ist."
},
{
"s": "<m>Es kommt darauf an, ob</m> …",
"erkl": "Zeigt: Die Antwort hat Bedingungen. Verb am Ende.",
"bsp": "Es kommt darauf an, ob man es langfristig betrachtet."
},
{
"s": "<m>Grundsätzlich</m> …, <m>allerdings</m> …",
"erkl": "Erst die Regel, dann die Einschränkung.",
"bsp": "Grundsätzlich bin ich dafür, allerdings nicht ohne Ausnahmen."
}
]
},
{
"funktion": "Abwägen und gewichten",
"farbe": "gold",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits</m> …",
"erkl": "Beide Seiten zeigen. Nach beiden Wörtern: Verb auf Platz 2.",
"bsp": "Einerseits spart man Zeit, andererseits verliert man Kontakt."
},
{
"s": "<m>Entscheidend ist meiner Ansicht nach</m> …",
"erkl": "Das wichtigste Argument hervorheben.",
"bsp": "Entscheidend ist meiner Ansicht nach die Wirkung auf die Umwelt."
},
{
"s": "<m>Dieses Argument greift zu kurz, weil</m> …",
"erkl": "Ein Argument als unvollständig zeigen.",
"bsp": "Dieses Argument greift zu kurz, weil es die Kosten ignoriert."
}
]
},
{
"funktion": "Einwände entkräften",
"farbe": "rot",
"items": [
{
"s": "<m>Dem kann man entgegenhalten, dass</m> …",
"erkl": "Elegant widersprechen.",
"bsp": "Dem kann man entgegenhalten, dass die Zahlen etwas anderes zeigen."
},
{
"s": "<m>Das mag sein, ändert aber nichts daran, dass</m> …",
"erkl": "Zugeben – und trotzdem beim Punkt bleiben.",
"bsp": "Das mag sein, ändert aber nichts daran, dass es unfair ist."
},
{
"s": "<m>Da muss ich widersprechen:</m> …",
"erkl": "Direkt, aber sachlich.",
"bsp": "Da muss ich widersprechen: Das stimmt so nicht."
}
]
},
{
"funktion": "Moderieren und zusammenfassen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Halten wir fest:</m> …",
"erkl": "Zwischenstand zusammenfassen.",
"bsp": "Halten wir fest: Beide Seiten wollen eine faire Lösung."
},
{
"s": "<m>Lass uns beim Thema bleiben.</m>",
"erkl": "Die Debatte zurückholen.",
"bsp": "Lass uns beim Thema bleiben – wir waren bei den Kosten."
},
{
"s": "<m>Möchtest du direkt darauf antworten?</m>",
"erkl": "Das Wort weitergeben.",
"bsp": "Maria, möchtest du direkt darauf antworten?"
}
]
}
],
"merk": "Gut debattieren heißt abwägen: Einerseits … andererseits … – Bedingungen nennen (Es kommt darauf an, ob …) und Einwände sachlich entkräften.",
"tipp": "Benutze Fakten mit Quelle („Laut Statistischem Bundesamt …“). Das macht dein Argument viel stärker als „Ich habe gehört …“.",
"anwenden": {
"quiz": [],
"einstieg": [],
"dach": [],
"redemittel": [
"Eine Person moderiert, zwei diskutieren 2 Minuten. Die moderierende Person muss 2 Sätze von der Folie benutzen."
],
"dialog": [
"Spielt die Debatte weiter – mit einer Publikumsfrage am Schluss."
]
},
"titel": "Mülltrennung – lohnt sich das wirklich?",
"emoji": "♻️",
"intro": "Gelbe Tonne, Biomüll, Pfandflaschen: Deutschland trennt viel. Aber bringt das etwas? Erst eure Meinung – dann die Debatte.",
"titelBild": "bilder/wort-ki/muell-trennen.webp",
"titelZuruf": "Welche Tonne?",
"einstieg": {
"bild": "bilder/wort-ki/muell-trennen.webp",
"frage": "Blitzumfrage: Trennt ihr euren Müll?",
"o": [
"Ja, immer ganz genau",
"Manchmal",
"Nein, das ist zu kompliziert"
],
"aufloesung": "Kein Richtig oder Falsch. Merkt euch eure Antwort – am Ende stimmt ihr noch einmal ab."
},
"abstimmung": "Schlussabstimmung: Lohnt sich Mülltrennung?",
"glossar": {
"Kreislaufwirtschaft": {
"e": "🔄",
"t": "Ein Wirtschaftssystem, in dem Materialien möglichst lange im Kreislauf bleiben, statt Abfall zu werden."
},
"thermische Verwertung": {
"e": "🔥",
"t": "Müll wird verbrannt, um Energie zu gewinnen – kein echtes Recycling."
},
"Herstellerverantwortung": {
"e": "🏭",
"t": "Hersteller müssen sich um Entsorgung und Recycling ihrer Produkte kümmern und dafür zahlen."
}
},
"dach": [
"Deutschland hat ein ausgeprägtes Trennsystem und ein Pfandsystem für Einwegflaschen und Dosen.",
"Bei Kunststoffverpackungen wird ein erheblicher Teil nicht stofflich recycelt, sondern geht in die <g>thermische Verwertung</g>.",
"Die EU setzt auf <g>Kreislaufwirtschaft</g>: Produkte sollen langlebiger, reparierbar und besser recycelbar werden.",
"Über die <g>Herstellerverantwortung</g> zahlen Firmen für die Entsorgung ihrer Verpackungen – Kritiker halten die Anreize für zu schwach."
],
"dreiB": {
"beispiel": [
"Die Verantwortung für Müll liegt <b>vor allem bei den Herstellern</b>.",
"Verbraucher können nur trennen, was <b>überhaupt recycelbar</b> gestaltet ist.",
"Verbundverpackungen aus Plastik und Aluminium landen trotz <b>korrekter Trennung</b> oft in der Verbrennung."
],
"themen": [
"Herstellerverantwortung",
"Thermische Verwertung",
"Kreislaufwirtschaft",
"Verbraucher vs. Industrie"
],
"bilder": [
"bilder/wort/recycling.jpg",
"bilder/wort-ki/muell-trennen.webp",
"bilder/wort-ki/pfandautomat.webp"
]
},
"satzbau": {
"titel": "Abwägen und Bedingungen nennen",
"bauplan": [
{
"satz": [
[
"Es kommt darauf an,",
"pron"
],
[
"ob",
"pron"
],
[
"Verpackungen",
"nomen"
],
[
"recycelbar",
""
],
[
"sind.",
"verb"
]
],
"regel": "ob → das Verb am Ende."
},
{
"satz": [
[
"Einerseits",
"pron"
],
[
"trennen",
"verb"
],
[
"Verbraucher",
"nomen"
],
[
"fleißig,",
""
],
[
"andererseits",
"pron"
],
[
"fehlen",
"verb"
],
[
"Anreize",
"nomen"
],
[
"für Hersteller.",
""
]
],
"regel": "einerseits / andererseits + Verb sofort."
}
],
"saetze": [
{
"teile": [
[
"Dem kann man entgegenhalten,",
"pron"
],
[
"dass",
"pron"
],
[
"das Pfandsystem",
"nomen"
],
[
"sehr gut",
""
],
[
"funktioniert.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Grundsätzlich bin ich dafür,",
"pron"
],
[
"allerdings",
"pron"
],
[
"müssen",
"verb"
],
[
"Hersteller",
"nomen"
],
[
"mehr zahlen.",
"verb"
]
],
"hilfe": "allerdings + Verb sofort"
},
{
"teile": [
[
"Dieses Argument greift zu kurz,",
"pron"
],
[
"weil",
"pron"
],
[
"es",
"nomen"
],
[
"die Verbrennung",
""
],
[
"verschweigt.",
"verb"
]
],
"hilfe": "weil: Verb am Ende"
},
{
"teile": [
[
"Entscheidend ist meiner Ansicht nach,",
"pron"
],
[
"wie",
"pron"
],
[
"Produkte",
"nomen"
],
[
"gestaltet",
""
],
[
"werden.",
"verb"
]
],
"hilfe": "Passiv im Nebensatz: werden am Ende"
}
],
"legende": [
[
"Verbindung",
"pron"
],
[
"Wer? Was?",
"nomen"
],
[
"Verb",
"verb"
]
]
},
"dialog": {
"situation": "Eine Diskussion bei einer Umweltkonferenz.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich vertrete die Ansicht, dass</m> die Mülltrennung im Haushalt vor allem das Gewissen beruhigt."
},
{
"wer": "B",
"t": "<m>Dem kann man entgegenhalten, dass</m> Glas und Papier zu hohen Anteilen recycelt werden."
},
{
"wer": "A",
"t": "<m>Das mag sein, ändert aber nichts daran, dass</m> viele Kunststoffe thermisch verwertet werden."
},
{
"wer": "B",
"t": "<m>Es kommt darauf an, ob</m> die Industrie recycelbare Verpackungen entwickelt. <m>Entscheidend ist meiner Ansicht nach</m> die Herstellerverantwortung."
},
{
"wer": "A",
"t": "<m>Halten wir fest:</m> Trennen allein reicht nicht – aber es ist ein Baustein."
}
]
},
"wassagen": [
{
"situation": "Welche Aussage ist differenziert?",
"o": [
"„Recycling ist eine Lüge.“",
"„Recycling funktioniert bei Glas und Papier gut, bei Verbundverpackungen dagegen kaum.“",
"„Müll ist eklig.“"
],
"r": 1,
"warum": "Unterscheiden statt pauschal urteilen."
},
{
"situation": "Was bedeutet „thermische Verwertung“?",
"o": [
"Müll wird verbrannt, um Energie zu gewinnen",
"Müll wird gewaschen",
"Müll wird exportiert"
],
"r": 0,
"warum": "Das klingt besser, als es ist – in Debatten oft ein Streitpunkt."
},
{
"situation": "Jemand sagt: „Das war schon immer so.“ Wie reagierst du am besten?",
"o": [
"„Stimmt, dann ist es entschieden.“",
"„Das ist ein Totschlagargument. Was spricht inhaltlich dafür?“",
"„So ein Unsinn.“"
],
"r": 1,
"warum": "Benenne das Totschlagargument und frag nach Inhalten – sachlich, ohne anzugreifen."
},
{
"situation": "Was ist korrekt?",
"o": [
"„Dem kann man entgegenhalten, dass die Kosten steigen.“",
"„Dem kann man entgegenhalten, dass steigen die Kosten.“",
"„Dagegen kann man halten, die Kosten steigen.“"
],
"r": 0,
"warum": "Nebensatz mit „dass“: Das Verb steht am Ende."
}
],
"puzzle": [
[
"Es kommt darauf an,",
"ob Verpackungen recycelbar sind."
],
[
"Einerseits trennen Verbraucher fleißig,",
"andererseits fehlen Anreize für Hersteller."
],
[
"Dieses Argument greift zu kurz,",
"weil es die Verbrennung verschweigt."
],
[
"Grundsätzlich bin ich dafür,",
"allerdings müssen Hersteller mehr zahlen."
]
],
"rollen": [
{
"titel": "Podium: Wer ist verantwortlich?",
"bild": "bilder/wort/recycling.jpg",
"a": "Du vertrittst einen Verpackungshersteller und verweist auf die Verbraucher.",
"b": "Du vertrittst eine Umweltorganisation und forderst strengere Herstellerpflichten.",
"ziel": "Eine dritte Person moderiert. Am Ende stimmt die Gruppe ab.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Dem kann man entgegenhalten, dass …",
"Halten wir fest: …",
"Möchtest du direkt darauf antworten?"
]
},
{
"titel": "Interview: Ein Tag in der Sortieranlage",
"bild": "bilder/wort-ki/muell-trennen.webp",
"a": "Du bist Journalistin und fragst, was mit dem Müll wirklich passiert.",
"b": "Du arbeitest in einer Sortieranlage und erzählst ehrlich.",
"ziel": "Mindestens 4 Fragen. Was sollten Verbraucher anders machen?",
"hilfe": [
"Wie reagieren Sie auf den Vorwurf, dass …?",
"Das mag sein, allerdings …",
"Grundsätzlich …, allerdings …"
]
}
],
"fragen": [
{
"q": "Wie viel Verantwortung trägt der Einzelne für die Umwelt?",
"folge": [
"Und wie viel Industrie und Politik?",
"Wie ist das in deinem Herkunftsland?"
],
"antw": [
"Einerseits …, andererseits …",
"Entscheidend ist meiner Ansicht nach …"
]
},
{
"q": "Wäre ein Recht auf Reparatur sinnvoll?",
"folge": [
"Für welche Produkte?",
"Wer würde profitieren?"
],
"antw": [
"Es kommt darauf an, ob …",
"Grundsätzlich …, allerdings …"
]
}
],
"debatte": {
"these": "Nicht die Verbraucher, sondern die Hersteller sollten die volle Verantwortung für Verpackungsmüll tragen.",
"bildPro": "bilder/wort-ki/restmuell.webp",
"bildContra": "bilder/wort-ki/muell-trennen.webp",
"pro": [
"Nur Hersteller entscheiden, ob Verpackungen recycelbar sind.",
"Finanzielle Anreize wirken schneller als Appelle.",
"Verbraucher haben im Supermarkt oft keine Wahl."
],
"contra": [
"Ohne korrekte Trennung funktioniert kein Recycling.",
"Konsumenten bestimmen mit ihrem Kaufverhalten das Angebot.",
"Kosten würden ohnehin an die Kunden weitergegeben."
],
"ablauf": [
"Rollen: dafür, dagegen, Moderation.",
"Eröffnungsplädoyer: jede Seite 90 Sekunden.",
"Kreuzverhör: Jede Seite stellt der anderen 2 kritische Fragen.",
"Freie Runde 3 Minuten – die Moderation achtet auf Zeit und Thema.",
"Schlussplädoyer: je 30 Sekunden. Moderation fasst zusammen: „Halten wir fest …“"
]
},
"challenge": [
{
"frage": "Moderiere 90 Sekunden: Fasse beide Seiten fair zusammen und stell eine Schlussfrage.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Die entscheidende Frage ist …"
]
},
{
"frage": "Wechsel die Seite: Vertritt 90 Sekunden die Position, die du nicht teilst.",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"quiz": [
{
"q": "Was ist das Ziel der Kreislaufwirtschaft?",
"o": [
"Materialien möglichst lange nutzen",
"mehr Müll verbrennen",
"Müll ins Ausland bringen"
],
"r": 0,
"anschluss": "Was reparierst du selbst?"
},
{
"q": "Was bedeutet „Herstellerverantwortung“?",
"o": [
"Hersteller zahlen für Entsorgung und Recycling",
"Kunden bezahlen alles",
"Die Stadt entscheidet über Produkte"
],
"r": 0,
"anschluss": "Ist das fair?"
},
{
"q": "Was ist ein Totschlagargument?",
"o": [
"Ein Satz, der die Diskussion beendet, ohne etwas zu beweisen",
"Ein sehr gutes Argument",
"Ein Argument mit Zahlen"
],
"r": 0,
"anschluss": "Kennst du ein typisches Totschlagargument?"
},
{
"q": "Womit fasst man als Moderator zusammen?",
"o": [
"Halten wir fest: …",
"Ruhe bitte!",
"Ich habe gewonnen."
],
"r": 0,
"anschluss": "Fasse die Debatte in einem Satz zusammen."
}
]
}
}
};
