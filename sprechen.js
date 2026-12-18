/* sprechen.js – Freies-Sprechen-Bibliothek (Julia 13.12.2026). Rollenspiele + freie Gesprächsthemen, 3 Niveaus.
   Präsi: einheit-wow.html?bib=sprechen · Vorbereitung: vorbereitung-sprechen.html?thema=<id>. Neues Thema: Datei s_<thema>.py + build_sp.py. */
window.SPR_KAT=[["Einkaufen & Alltag", "🛒"], ["Unterwegs & Reisen", "🚆"], ["Gesundheit", "💊"], ["Wohnen & Behörden", "🏠"], ["Beruf & Arbeit", "💼"]];
window.SPR_THEMEN=[{"id": "sp-apotheke", "titel": "In der Apotheke", "em": "💊", "kat": "Gesundheit"}, {"id": "sp-supermarkt", "titel": "Im Supermarkt", "em": "🛒", "kat": "Einkaufen & Alltag"}, {"id": "sp-restaurant", "titel": "Im Restaurant", "em": "🍽️", "kat": "Einkaufen & Alltag"}, {"id": "sp-friseur", "titel": "Beim Friseur", "em": "💇", "kat": "Einkaufen & Alltag"}, {"id": "sp-reklamation", "titel": "Reklamation im Geschäft", "em": "🧾", "kat": "Einkaufen & Alltag"}, {"id": "sp-bank", "titel": "Bei der Bank", "em": "🏦", "kat": "Einkaufen & Alltag"}, {"id": "sp-post", "titel": "Auf der Post", "em": "📮", "kat": "Einkaufen & Alltag"}, {"id": "sp-bahn", "titel": "In der Bahn", "em": "🚆", "kat": "Unterwegs & Reisen"}, {"id": "sp-flughafen", "titel": "Am Flughafen", "em": "✈️", "kat": "Unterwegs & Reisen"}, {"id": "sp-hotel", "titel": "Im Hotel", "em": "🏨", "kat": "Unterwegs & Reisen"}, {"id": "sp-arzt", "titel": "Beim Arzt", "em": "🩺", "kat": "Gesundheit"}, {"id": "sp-amt", "titel": "Auf dem Bürgeramt", "em": "🏛️", "kat": "Wohnen & Behörden"}, {"id": "sp-wohnung", "titel": "Die Wohnungsbesichtigung", "em": "🔑", "kat": "Wohnen & Behörden"}, {"id": "sp-nachbar", "titel": "Ärger mit dem Nachbarn", "em": "🏘️", "kat": "Wohnen & Behörden"}, {"id": "sp-handwerker", "titel": "Der Handwerker kommt", "em": "🔧", "kat": "Wohnen & Behörden"}, {"id": "sp-buero", "titel": "Im Büro", "em": "💼", "kat": "Beruf & Arbeit"}, {"id": "sp-pflege", "titel": "Im Pflegeheim", "em": "🧓", "kat": "Beruf & Arbeit"}, {"id": "sp-bewerbung", "titel": "Das Vorstellungsgespräch", "em": "🤝", "kat": "Beruf & Arbeit"}, {"id": "sp-telefon", "titel": "Am Telefon mit Kunden", "em": "📞", "kat": "Beruf & Arbeit"}, {"id": "sp-kita", "titel": "Im Kindergarten", "em": "🧸", "kat": "Beruf & Arbeit"}];
window.SPR_PLAN=[];
window.SPRECHEN={
"sp-apotheke": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was kaufst du in der Apotheke, wenn du erkältet bist?",
"bsp": "<m>Ich hätte gern etwas gegen</m> Husten und Halsschmerzen.",
"folge": [
"Hilft das bei dir?",
"Was machst du noch, wenn du krank bist?"
],
"achtung": "etwas <m>gegen</m> + Beschwerde: gegen Kopfschmerzen, gegen Husten.",
"bild": "bilder/wort/apotheke.jpg"
},
{
"f": "Was sagst du in der Apotheke, wenn dir der Hals wehtut?",
"bsp": "<m>Mir tut der Hals weh.</m> <m>Haben Sie etwas gegen</m> Halsschmerzen?",
"folge": [
"Seit wann?",
"Hast du auch Fieber?"
],
"achtung": "<m>Mir</m> tut … weh – nicht „Ich tut“.",
"bild": "bilder/wort/erkaeltung.jpg"
}
],
"dialog": [
{
"f": "Herr Ali hat jetzt Kopfschmerzen und Fieber. Was sagt er in der Apotheke?",
"bsp": "<m>Ich habe Fieber</m> und Kopfschmerzen – <m>seit zwei Tagen</m>.",
"folge": [
"Was fragt die Apothekerin?",
"Was ist dein Tipp für Herrn Ali?"
],
"achtung": "Seit + Zeit: <m>seit</m> zwei Tagen, <m>seit</m> gestern.",
"bild": "bilder/dialog/apotheke-rezept.jpg"
}
],
"luecken": []
},
"titel": "In der Apotheke",
"emoji": "💊",
"intro": "Erkältet, Kopfschmerzen, ein Rezept vom Arzt? So kommst du in der Apotheke sicher durch.",
"titelBild": "bilder/dialog/apotheke-rezept.jpg",
"titelZuruf": "Was brauchen Sie?",
"einstieg": {
"bild": "bilder/wort/apotheke.jpg",
"frage": "Warst du in Deutschland schon mal in der Apotheke?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzähl kurz: Was hast du gekauft? War es leicht oder schwer?"
},
"wortfeld": [
{
"w": "die Apotheke",
"bild": "bilder/wort/apotheke.jpg",
"bsp": "Die Apotheke ist neben dem Supermarkt."
},
{
"w": "das Rezept",
"bild": "bilder/dialog/apotheke-rezept.jpg",
"bsp": "Ich habe ein Rezept vom Arzt."
},
{
"w": "das Medikament",
"bild": "bilder/wort/medikament.jpg",
"bsp": "Brauchen Sie ein Medikament?"
},
{
"w": "die Erkältung",
"bild": "bilder/wort/erkaeltung.jpg",
"bsp": "Ich habe eine Erkältung."
},
{
"w": "das Fieber",
"bild": "bilder/wort/fieber.jpg",
"bsp": "Mein Kind hat Fieber."
},
{
"w": "die Schmerzen",
"bild": "bilder/wort/schmerzen.jpg",
"bsp": "Ich habe Kopfschmerzen."
},
{
"w": "der Hustensaft",
"bild": "bilder/wort-ki/dosis.webp",
"bsp": "Nehmen Sie den Saft dreimal am Tag."
},
{
"w": "die Salbe",
"bild": "bilder/wort-ki/salbe.webp",
"bsp": "Die Salbe ist für die Haut."
}
],
"redemittel": [
{
"funktion": "Sagen, was man braucht",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich hätte gern</m> etwas gegen Kopfschmerzen.",
"erkl": "So fragt man höflich nach einem Medikament.",
"bsp": "Ich hätte gern etwas gegen Husten."
},
{
"s": "<m>Ich habe ein Rezept</m> vom Arzt.",
"erkl": "Das Rezept gibt man an der Kasse ab.",
"bsp": "Guten Tag, ich habe ein Rezept vom Arzt."
},
{
"s": "<m>Haben Sie</m> etwas gegen Halsschmerzen?",
"erkl": "Eine einfache Frage.",
"bsp": "Haben Sie etwas gegen Schnupfen?"
}
]
},
{
"funktion": "Sagen, was man hat",
"farbe": "gold",
"items": [
{
"s": "<m>Ich habe</m> Fieber / Husten / Schnupfen.",
"erkl": "Ich habe + Problem.",
"bsp": "Ich habe seit gestern Fieber."
},
{
"s": "<m>Mir tut</m> der Hals <m>weh</m>.",
"erkl": "Mir tut … weh = Ich habe Schmerzen.",
"bsp": "Mir tut der Kopf weh."
},
{
"s": "<m>Seit</m> zwei Tagen.",
"erkl": "So sagt man, wie lange.",
"bsp": "Ich habe seit drei Tagen Husten."
}
]
},
{
"funktion": "Nachfragen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wie oft</m> muss ich das nehmen?",
"erkl": "Fragen nach der Dosis.",
"bsp": "Wie oft muss ich die Tabletten nehmen?"
},
{
"s": "<m>Vor oder nach</m> dem Essen?",
"erkl": "Wichtige Frage bei Medikamenten.",
"bsp": "Nehme ich das vor oder nach dem Essen?"
},
{
"s": "<m>Können Sie das bitte wiederholen?</m>",
"erkl": "Wenn man nicht alles versteht.",
"bsp": "Entschuldigung, können Sie das bitte wiederholen?"
}
]
},
{
"funktion": "Bezahlen und gehen",
"farbe": "rot",
"items": [
{
"s": "<m>Was kostet</m> das?",
"erkl": "Nach dem Preis fragen.",
"bsp": "Was kostet der Hustensaft?"
},
{
"s": "<m>Kann ich mit Karte bezahlen?</m>",
"erkl": "Nicht überall geht Karte.",
"bsp": "Kann ich mit Karte bezahlen?"
},
{
"s": "<m>Vielen Dank, schönen Tag noch!</m>",
"erkl": "Freundlich verabschieden.",
"bsp": "Vielen Dank für die Hilfe, schönen Tag noch!"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"hätte",
"verb"
],
[
"gern",
""
],
[
"etwas gegen Husten.",
""
]
],
"regel": "Ich + hätte gern + was ich brauche."
},
{
"satz": [
[
"Mir",
"nomen"
],
[
"tut",
"verb"
],
[
"der Kopf",
""
],
[
"weh.",
"verb"
]
],
"regel": "tut … weh: „weh“ steht am Ende."
}
],
"saetze": [
{
"teile": [
[
"Ich",
"nomen"
],
[
"habe",
"verb"
],
[
"seit zwei Tagen",
""
],
[
"Fieber.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Wie oft",
"pron"
],
[
"muss",
"verb"
],
[
"ich",
"nomen"
],
[
"das",
""
],
[
"nehmen?",
"verb"
]
],
"hilfe": "Frage: Modalverb Platz 2, Infinitiv am Ende"
},
{
"teile": [
[
"Mir",
"nomen"
],
[
"tut",
"verb"
],
[
"der Hals",
""
],
[
"weh.",
"verb"
]
],
"hilfe": "weh am Ende"
},
{
"teile": [
[
"Kann",
"verb"
],
[
"ich",
"nomen"
],
[
"mit Karte",
""
],
[
"bezahlen?",
"verb"
]
],
"hilfe": "Ja/Nein-Frage: Verb auf Platz 1"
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
"situation": "Herr Ali hat eine Erkältung. Er geht in die Apotheke.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag! Was kann ich für Sie tun?"
},
{
"wer": "B",
"t": "Guten Tag. <m>Ich hätte gern</m> etwas gegen Husten."
},
{
"wer": "A",
"t": "Haben Sie auch Fieber?"
},
{
"wer": "B",
"t": "Nein, aber <m>mir tut</m> der Hals <m>weh</m>. <m>Seit</m> drei Tagen."
},
{
"wer": "A",
"t": "Dann empfehle ich diesen Hustensaft und Halstabletten."
},
{
"wer": "B",
"t": "<m>Wie oft</m> muss ich den Saft nehmen?"
},
{
"wer": "A",
"t": "Dreimal am Tag, nach dem Essen."
},
{
"wer": "B",
"t": "<m>Was kostet</m> das? … Danke, <m>schönen Tag noch!</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Guten Tag! Was ___ ich für Sie tun?",
"loes": "kann"
},
{
"wer": "B",
"t": "Ich hätte ___ etwas gegen Kopfschmerzen.",
"loes": "gern"
},
{
"wer": "A",
"t": "Seit wann haben Sie die ___?",
"loes": "Schmerzen"
},
{
"wer": "B",
"t": "___ gestern.",
"loes": "Seit"
},
{
"wer": "A",
"t": "Nehmen Sie eine Tablette, aber nicht mehr als drei am ___.",
"loes": "Tag"
},
{
"wer": "B",
"t": "Danke! Kann ich mit ___ bezahlen?",
"loes": "Karte"
}
],
"woerter": [
"kann",
"gern",
"Schmerzen",
"Seit",
"Tag",
"Karte"
]
},
"wassagen": [
{
"situation": "Du hast Halsschmerzen. Was sagst du?",
"o": [
"„Ich habe Hals.“",
"„Mir tut der Hals weh.“",
"„Hals kaputt.“"
],
"r": 1,
"warum": "Mir tut … weh = Ich habe Schmerzen."
},
{
"situation": "Du hast ein Rezept vom Arzt. Was sagst du?",
"o": [
"„Ich habe ein Rezept vom Arzt.“",
"„Rezept, bitte!“",
"„Ich bin Rezept.“"
],
"r": 0,
"warum": "Das Rezept gibt man an der Kasse ab."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Ich bin erkältet",
"bild": "bilder/wort/erkaeltung.jpg",
"a": "Du hast Husten und Schnupfen. Du fragst nach einem Medikament.",
"b": "Du arbeitest in der Apotheke. Frag nach: Fieber? Seit wann?",
"ziel": "A kauft ein Medikament und weiß, wie oft man es nimmt.",
"hilfe": [
"Ich hätte gern etwas gegen …",
"Haben Sie auch Fieber?",
"Seit wann haben Sie …?",
"Wie oft muss ich das nehmen?",
"Was kostet das?"
],
"beispiel": [
{
"wer": "A",
"t": "Guten Tag, ich hätte gern etwas gegen Husten."
},
{
"wer": "B",
"t": "Seit wann haben Sie Husten?"
},
{
"wer": "A",
"t": "Seit zwei Tagen."
},
{
"wer": "B",
"t": "Dann nehmen Sie diesen Saft, dreimal am Tag."
}
],
"c": "Du hörst zu und hilfst, wenn A oder B nicht weiterwissen.",
"wendung": "Das Medikament ist leider ausverkauft. B schlägt etwas anderes vor."
},
{
"titel": "Das Rezept vom Arzt",
"bild": "bilder/wort-ki/zuzahlung.webp",
"a": "Du gibst ein Rezept ab. Du verstehst nicht alles.",
"b": "Du erklärst, wie man das Medikament nimmt. Die Zuzahlung ist 5 Euro.",
"ziel": "A versteht: wie oft, wann und was es kostet.",
"hilfe": [
"Ich habe ein Rezept.",
"Das kostet 5 Euro Zuzahlung.",
"Vor oder nach dem Essen?",
"Können Sie das bitte wiederholen?"
],
"c": "Du bist die Begleitung von A und hilfst beim Nachfragen.",
"wendung": "A hat die Versichertenkarte zu Hause vergessen."
},
{
"titel": "Mein Kind hat Fieber",
"bild": "bilder/wort/fieber.jpg",
"a": "Dein Kind (5 Jahre) hat Fieber. Du brauchst Hilfe.",
"b": "Du arbeitest in der Apotheke und fragst nach: Wie hoch ist das Fieber? Wie alt ist das Kind?",
"ziel": "A bekommt ein Mittel und einen Tipp, wann man zum Arzt gehen soll.",
"hilfe": [
"Mein Kind hat Fieber.",
"Wie alt ist Ihr Kind?",
"Seit wann?",
"Wann muss ich zum Arzt?"
],
"c": "Du bist Kunde in der Schlange und gibst einen Tipp.",
"wendung": "Es ist Sonntag – die Apotheke hat Notdienst und es ist sehr voll."
}
],
"fragen": [
{
"q": "Was machst du, wenn du erkältet bist? Nenne zwei Dinge.",
"bsp": "Ich trinke viel <m>Tee</m> und gehe in die <m>Apotheke</m>. Ich kaufe Halstabletten.",
"folge": [
"Gehst du zum Arzt?",
"Was hilft dir am besten?"
],
"antw": [
"Ich trinke …",
"Ich kaufe …",
"Ich bleibe im Bett."
]
},
{
"q": "Was hast du immer zu Hause, wenn du krank bist?",
"bsp": "Ich habe immer <m>Tabletten gegen Kopfschmerzen</m> und Pflaster zu Hause.",
"folge": [
"Wo kaufst du das?",
"Was fehlt dir oft?"
],
"antw": [
"Ich habe immer … zu Hause.",
"Tabletten gegen …",
"Ich brauche oft …"
]
},
{
"q": "Welches Hausmittel aus deinem Land hilft bei Erkältung?",
"bsp": "In meinem Land trinkt man <m>heiße Milch mit Honig</m>. Das hilft gegen Halsschmerzen.",
"folge": [
"Machst du das hier auch?",
"Was macht man in Deutschland?"
],
"antw": [
"In meinem Land trinkt / isst man …",
"Das hilft gegen …",
"Meine Oma sagt: …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden: Wann warst du zuletzt krank?",
"hilfe": [
"Ich hatte …",
"seit …",
"Ich bin zur Apotheke gegangen.",
"Ich habe … genommen."
]
},
{
"frage": "Erklär einer neuen Person in Deutschland: Wie funktioniert die Apotheke?",
"hilfe": [
"Rezept",
"ohne Rezept",
"bezahlen",
"Notdienst"
]
}
],
"mission": {
"titel": "Deine Mission in der Apotheke",
"aufgaben": [
"Frag nach einem Mittel: „Haben Sie etwas gegen Halsschmerzen?“",
"Frag, wie man es nimmt: „Wie oft muss ich das nehmen?“",
"Sag, wenn du etwas nicht verstehst: „Können Sie das bitte wiederholen?“"
],
"satz": "Erzähl uns nächstes Mal: Was hast du gekauft – und was hat die Apothekerin gesagt?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was würdest du einer Freundin mit Schlafproblemen empfehlen?",
"bsp": "<m>Ich würde dir empfehlen</m>, abends kein Handy mehr zu benutzen.",
"folge": [
"Hast du selbst manchmal Schlafprobleme?",
"Was hilft dir am besten?"
],
"achtung": "empfehlen + <m>zu</m> + Infinitiv am Ende.",
"bild": "bilder/wort/apotheke.jpg"
},
{
"f": "Du bekommst ein neues Medikament. Was fragst du in der Apotheke?",
"bsp": "<m>Gibt es dazu Nebenwirkungen?</m> <m>Kann ich das zusammen mit</m> Ibuprofen <m>nehmen?</m>",
"folge": [
"Was fragst du noch?",
"Liest du den Beipackzettel?"
],
"achtung": "Ja/Nein-Frage: Verb zuerst – <m>Gibt</m> es …? <m>Kann</m> ich …?",
"bild": "bilder/wort-ki/dosis.webp"
}
],
"dialog": [
{
"f": "Was würdest du Frau Novak raten, wenn es nach zwei Wochen nicht besser ist?",
"bsp": "<m>Ich würde</m> an Ihrer Stelle zum Arzt gehen, <m>weil</m> es schon so lange dauert.",
"folge": [
"Warum nicht noch warten?",
"Gehst du schnell zum Arzt?"
],
"achtung": "weil → Verb ans Ende: …, weil es so lange <m>dauert</m>.",
"bild": "bilder/dialog/apotheke-rezept.jpg"
}
],
"luecken": []
},
"titel": "In der Apotheke",
"emoji": "💊",
"intro": "Erkältet, Kopfschmerzen, ein Rezept vom Arzt? So kommst du in der Apotheke sicher durch.",
"titelBild": "bilder/dialog/apotheke-rezept.jpg",
"titelZuruf": "Was brauchen Sie?",
"einstieg": {
"bild": "bilder/wort/apotheke.jpg",
"frage": "Warst du in Deutschland schon mal in der Apotheke?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzähl kurz: Was hast du gekauft? War es leicht oder schwer?"
},
"wortfeld": [
{
"w": "das Rezept",
"bild": "bilder/dialog/apotheke-rezept.jpg",
"bsp": "Für dieses Medikament brauchen Sie ein Rezept."
},
{
"w": "rezeptfrei",
"bild": "bilder/wort/medikament.jpg",
"bsp": "Dieses Mittel ist rezeptfrei."
},
{
"w": "die Zuzahlung",
"bild": "bilder/wort-ki/zuzahlung.webp",
"bsp": "Die Zuzahlung beträgt 5 Euro."
},
{
"w": "die Nebenwirkung",
"bild": "bilder/wort-ki/nebenwirkung.webp",
"bsp": "Hat das Mittel Nebenwirkungen?"
},
{
"w": "die Dosis",
"bild": "bilder/wort-ki/dosis.webp",
"bsp": "Die Dosis steht im Beipackzettel."
},
{
"w": "die Allergie",
"bild": "bilder/wort-ki/allergie.webp",
"bsp": "Ich habe eine Allergie gegen Penicillin."
},
{
"w": "der Notdienst",
"bild": "bilder/wort-ki/notdienst.webp",
"bsp": "Am Sonntag hat nur die Notdienst-Apotheke offen."
},
{
"w": "die Versichertenkarte",
"bild": "bilder/wort-ki/versichertenkarte.webp",
"bsp": "Haben Sie Ihre Versichertenkarte dabei?"
}
],
"redemittel": [
{
"funktion": "Beschwerden genau beschreiben",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich leide seit</m> einigen Tagen <m>an</m> …",
"erkl": "leiden an + Dativ.",
"bsp": "Ich leide seit einer Woche an Schlafproblemen."
},
{
"s": "<m>Es wird immer schlimmer.</m>",
"erkl": "Die Beschwerden werden stärker.",
"bsp": "Der Husten wird immer schlimmer."
},
{
"s": "<m>Ich vertrage</m> … <m>nicht.</m>",
"erkl": "Allergie oder Unverträglichkeit.",
"bsp": "Ich vertrage kein Ibuprofen."
}
]
},
{
"funktion": "Beratung bekommen",
"farbe": "gold",
"items": [
{
"s": "<m>Was würden Sie mir empfehlen?</m>",
"erkl": "Höflich um Rat bitten.",
"bsp": "Ich habe Schnupfen. Was würden Sie mir empfehlen?"
},
{
"s": "<m>Gibt es dazu Nebenwirkungen?</m>",
"erkl": "Wichtige Frage.",
"bsp": "Gibt es bei diesem Spray Nebenwirkungen?"
},
{
"s": "<m>Kann ich das zusammen mit</m> … <m>nehmen?</m>",
"erkl": "Nach Wechselwirkungen fragen.",
"bsp": "Kann ich das zusammen mit meinen Blutdrucktabletten nehmen?"
}
]
},
{
"funktion": "Verständnis sichern",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Habe ich das richtig verstanden:</m> …?",
"erkl": "Zusammenfassen und prüfen.",
"bsp": "Habe ich das richtig verstanden: zweimal täglich nach dem Essen?"
},
{
"s": "<m>Was bedeutet</m> „nüchtern“?",
"erkl": "Nach einem Wort fragen.",
"bsp": "Was bedeutet „auf nüchternen Magen“?"
},
{
"s": "<m>Könnten Sie mir das aufschreiben?</m>",
"erkl": "Sehr hilfreich bei Medikamenten.",
"bsp": "Könnten Sie mir die Dosis bitte aufschreiben?"
}
]
},
{
"funktion": "Probleme lösen",
"farbe": "rot",
"items": [
{
"s": "<m>Haben Sie das vorrätig?</m>",
"erkl": "Ist das Mittel da?",
"bsp": "Haben Sie das Medikament vorrätig?"
},
{
"s": "<m>Können Sie das bestellen?</m>",
"erkl": "Apotheken bestellen oft bis zum Nachmittag.",
"bsp": "Können Sie das bis morgen bestellen?"
},
{
"s": "<m>Gibt es eine günstigere Alternative?</m>",
"erkl": "Nach einem anderen Produkt fragen.",
"bsp": "Gibt es eine günstigere Alternative mit demselben Wirkstoff?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Könnten",
"verb"
],
[
"Sie",
"nomen"
],
[
"mir",
""
],
[
"etwas",
""
],
[
"empfehlen?",
"verb"
]
],
"regel": "Höfliche Bitte: Könnten Sie … + Infinitiv am Ende."
},
{
"satz": [
[
"Ich weiß nicht,",
"pron"
],
[
"ob",
"pron"
],
[
"ich",
"nomen"
],
[
"das",
""
],
[
"vertrage.",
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
"Ich leide",
"verb"
],
[
"seit einer Woche",
""
],
[
"an Husten.",
""
]
],
"hilfe": "leiden an + Dativ"
},
{
"teile": [
[
"Kann",
"verb"
],
[
"ich",
"nomen"
],
[
"das",
""
],
[
"zusammen mit Aspirin",
""
],
[
"nehmen?",
"verb"
]
],
"hilfe": "Modalverb Platz 1, Infinitiv am Ende"
},
{
"teile": [
[
"Könnten",
"verb"
],
[
"Sie",
"nomen"
],
[
"mir",
""
],
[
"die Dosis",
""
],
[
"aufschreiben?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Ich weiß nicht,",
"pron"
],
[
"ob",
"pron"
],
[
"das Medikament",
"nomen"
],
[
"Nebenwirkungen",
""
],
[
"hat.",
"verb"
]
],
"hilfe": "ob: Verb am Ende"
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
"situation": "Frau Novak hat Schlafprobleme und fragt in der Apotheke um Rat.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag, wie kann ich Ihnen helfen?"
},
{
"wer": "B",
"t": "Guten Tag. <m>Ich leide seit</m> zwei Wochen <m>an</m> Schlafproblemen. <m>Was würden Sie mir empfehlen?</m>"
},
{
"wer": "A",
"t": "Nehmen Sie andere Medikamente?"
},
{
"wer": "B",
"t": "Ja, Blutdrucktabletten. <m>Kann ich das zusammen mit</m> einem Schlafmittel <m>nehmen?</m>"
},
{
"wer": "A",
"t": "Ich empfehle Ihnen ein pflanzliches Mittel. Das ist rezeptfrei und hat kaum Nebenwirkungen."
},
{
"wer": "B",
"t": "<m>Habe ich das richtig verstanden:</m> eine Tablette eine halbe Stunde vor dem Schlafen?"
},
{
"wer": "A",
"t": "Genau. Wenn es nach zwei Wochen nicht besser wird, gehen Sie bitte zum Arzt."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Haben Sie Ihre ___ dabei?",
"loes": "Versichertenkarte"
},
{
"wer": "B",
"t": "Ja, hier. Wie hoch ist die ___?",
"loes": "Zuzahlung"
},
{
"wer": "A",
"t": "Fünf Euro. Das Medikament ist leider nicht ___. Ich kann es bis morgen bestellen.",
"loes": "vorrätig"
},
{
"wer": "B",
"t": "Gibt es eine ___ Alternative?",
"loes": "günstigere"
},
{
"wer": "A",
"t": "Ja, mit demselben Wirkstoff. Haben Sie ___?",
"loes": "Allergien"
},
{
"wer": "B",
"t": "Ich ___ kein Penicillin.",
"loes": "vertrage"
}
],
"woerter": [
"Versichertenkarte",
"Zuzahlung",
"vorrätig",
"günstigere",
"Allergien",
"vertrage"
]
},
"wassagen": [
{
"situation": "Du willst wissen, ob zwei Medikamente zusammenpassen. Was fragst du?",
"o": [
"„Kann ich das zusammen mit meinen Tabletten nehmen?“",
"„Ist das gut?“",
"„Zusammen?“"
],
"r": 0,
"warum": "So fragt man nach Wechselwirkungen."
},
{
"situation": "Das Medikament ist nicht da. Was sagst du?",
"o": [
"„Schade, tschüss.“",
"„Können Sie das bis morgen bestellen?“",
"„Das ist schlecht.“"
],
"r": 1,
"warum": "Apotheken können fast alles schnell bestellen."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Beratung bei Schlafproblemen",
"bild": "bilder/wort-ki/dosis.webp",
"a": "Du schläfst seit Wochen schlecht und nimmst schon andere Medikamente.",
"b": "Du berätst in der Apotheke: Fragen stellen, Mittel empfehlen, Grenzen nennen.",
"ziel": "A versteht Dosis, Wechselwirkungen und wann man zum Arzt geht.",
"hilfe": [
"Ich leide seit … an …",
"Nehmen Sie andere Medikamente?",
"Habe ich das richtig verstanden: …?"
],
"c": "Du achtest darauf, dass A alles richtig zusammenfasst.",
"wendung": "B merkt: Das Mittel passt nicht zu den Blutdrucktabletten von A."
},
{
"titel": "Das fehlende Medikament",
"bild": "bilder/wort/medikament.jpg",
"a": "Du brauchst dein Medikament heute. Du fährst morgen in den Urlaub.",
"b": "Das Medikament ist nicht vorrätig. Du suchst eine Lösung.",
"ziel": "Findet eine Lösung, die für A funktioniert.",
"hilfe": [
"Haben Sie das vorrätig?",
"Können Sie das bestellen?",
"Gibt es eine Alternative?"
],
"c": "Du bist eine zweite Kundin und hast es eilig.",
"wendung": "Eine andere Apotheke in der Nähe hat das Medikament – aber sie schließt in 20 Minuten."
},
{
"titel": "Allergie oder Erkältung?",
"bild": "bilder/wort-ki/allergie.webp",
"a": "Deine Augen tränen und du niest seit Tagen.",
"b": "Du fragst genau nach und findest heraus: Allergie oder Erkältung?",
"ziel": "B gibt einen klaren Rat.",
"hilfe": [
"Seit wann haben Sie …?",
"Ist es draußen schlimmer?",
"Was würden Sie mir empfehlen?"
],
"c": "Du hast dieselben Symptome und erzählst deine Erfahrung.",
"wendung": "A erinnert sich: Es begann, als die neue Katze in die Wohnung kam."
}
],
"fragen": [
{
"q": "Was machst du gegen Stress oder schlechten Schlaf?",
"bsp": "Ich gehe abends <m>spazieren</m> und trinke einen Tee. Tabletten nehme ich nicht so gern.",
"folge": [
"Was hilft dir wirklich?",
"Was hast du schon probiert?"
],
"antw": [
"Wenn ich gestresst bin, …",
"Mir hilft …",
"Ich nehme nicht gern …"
]
},
{
"q": "Kaufst du Medikamente lieber in der Apotheke oder online? Warum?",
"bsp": "Ich kaufe sie <m>online</m>, weil es billiger ist. Aber bei Fragen gehe ich in die Apotheke.",
"folge": [
"Ist online sicher?",
"Wann brauchst du eine Beratung?"
],
"antw": [
"Ich kaufe lieber …, weil …",
"Bei Fragen …",
"Ein Vorteil ist, dass …"
]
},
{
"q": "Was ist in Apotheken in deinem Land anders als in Deutschland?",
"bsp": "Bei uns bekommt man <m>viele Medikamente ohne Rezept</m>. Hier braucht man oft ein Rezept.",
"folge": [
"Was findest du besser?",
"Was hat dich überrascht?"
],
"antw": [
"Bei uns …, hier …",
"Mich hat überrascht, dass …",
"Besser finde ich …"
]
}
],
"challenge": [
{
"frage": "Beschreibe 90 Sekunden eine Situation, in der du in Deutschland krank warst.",
"hilfe": [
"Ich litt an …",
"Ich bin zur Apotheke / zum Arzt …",
"Schwierig war, dass …"
]
},
{
"frage": "Gib einer Freundin 90 Sekunden Tipps gegen Erkältung.",
"hilfe": [
"Ich würde dir empfehlen, …",
"Außerdem solltest du …",
"Wenn es nicht besser wird, …"
]
}
],
"mission": {
"titel": "Deine Mission in der Apotheke",
"aufgaben": [
"Lass dich beraten: „Was würden Sie mir empfehlen?“",
"Frag nach Nebenwirkungen: „Gibt es dazu Nebenwirkungen?“",
"Prüf, ob du alles verstanden hast: „Habe ich das richtig verstanden: …?“"
],
"satz": "Erzähl uns nächstes Mal: Was hat man dir empfohlen?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Nimmst du lieber Generika oder Originalpräparate – und warum?",
"bsp": "<m>Mich würde interessieren, ob</m> Generika wirklich gleich wirken. Meistens nehme ich aber das günstigere.",
"folge": [
"Worauf achtest du beim Kauf?",
"Vertraust du der Beratung in der Apotheke?"
],
"achtung": "indirekte Frage: <m>ob</m> … Verb am Ende.",
"bild": "bilder/wort/apotheke.jpg"
},
{
"f": "Was sagst du, wenn dir die Beratung in der Apotheke zu schnell geht?",
"bsp": "<m>Mir ist aufgefallen, dass</m> ich noch nicht alles verstanden habe. <m>Wäre es nicht sinnvoller</m>, das kurz aufzuschreiben?",
"folge": [
"Wie reagiert die Apothekerin?",
"Fragst du im Alltag oft nach?"
],
"achtung": "höflich kritisieren: <m>Wäre es nicht sinnvoller</m>, … zu …?",
"bild": "bilder/wort-ki/notdienst.webp"
}
],
"dialog": [
{
"f": "Der Kunde möchte trotzdem das Original. Kannst du ihn verstehen?",
"bsp": "Ja, <m>ich habe Bedenken, was</m> neue Mittel <m>betrifft</m>, deshalb würde ich auch beim Original bleiben.",
"folge": [
"Welche Rolle spielt der Preis?",
"Wem vertraust du mehr: Arzt oder Apotheke?"
],
"achtung": "<m>was … betrifft</m> = in Bezug auf …",
"bild": "bilder/dialog/apotheke-rezept.jpg"
}
],
"luecken": []
},
"titel": "In der Apotheke",
"emoji": "💊",
"intro": "Erkältet, Kopfschmerzen, ein Rezept vom Arzt? So kommst du in der Apotheke sicher durch.",
"titelBild": "bilder/dialog/apotheke-rezept.jpg",
"titelZuruf": "Was brauchen Sie?",
"einstieg": {
"bild": "bilder/wort/apotheke.jpg",
"frage": "Warst du in Deutschland schon mal in der Apotheke?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzähl kurz: Was hast du gekauft? War es leicht oder schwer?"
},
"wortfeld": [
{
"w": "die Wechselwirkung",
"bild": "bilder/wort-ki/wechselwirkung.webp",
"bsp": "Bei diesen beiden Präparaten kann es zu Wechselwirkungen kommen."
},
{
"w": "der Beipackzettel",
"bild": "bilder/wort/medikament.jpg",
"bsp": "Laut Beipackzettel sollte man nicht Auto fahren."
},
{
"w": "die Nebenwirkung",
"bild": "bilder/wort-ki/nebenwirkung.webp",
"bsp": "Häufige Nebenwirkungen sind Müdigkeit und Schwindel."
},
{
"w": "die Dosierung",
"bild": "bilder/wort-ki/dosis.webp",
"bsp": "Die Dosierung richtet sich nach dem Körpergewicht."
},
{
"w": "verschreibungspflichtig",
"bild": "bilder/dialog/apotheke-rezept.jpg",
"bsp": "Antibiotika sind verschreibungspflichtig."
},
{
"w": "die Zuzahlung",
"bild": "bilder/wort-ki/zuzahlung.webp",
"bsp": "Unter bestimmten Bedingungen kann man sich von der Zuzahlung befreien lassen."
},
{
"w": "das Generikum",
"bild": "bilder/wort/apotheke.jpg",
"bsp": "Das Generikum enthält denselben Wirkstoff, ist aber günstiger."
},
{
"w": "der Notdienst",
"bild": "bilder/wort-ki/notdienst.webp",
"bsp": "Welche Apotheke Notdienst hat, steht im Internet."
}
],
"redemittel": [
{
"funktion": "Präzise nachfragen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Mich würde interessieren, ob</m> …",
"erkl": "Indirekte, höfliche Frage.",
"bsp": "Mich würde interessieren, ob es ein Generikum gibt."
},
{
"s": "<m>Inwiefern unterscheidet sich</m> … <m>von</m> …?",
"erkl": "Genau vergleichen.",
"bsp": "Inwiefern unterscheidet sich das Generikum vom Original?"
},
{
"s": "<m>Worauf muss ich achten, wenn</m> …?",
"erkl": "Nach Risiken fragen.",
"bsp": "Worauf muss ich achten, wenn ich gleichzeitig Alkohol trinke?"
}
]
},
{
"funktion": "Bedenken äußern",
"farbe": "gold",
"items": [
{
"s": "<m>Ich habe Bedenken, was</m> … <m>betrifft.</m>",
"erkl": "Sachlich Sorgen benennen.",
"bsp": "Ich habe Bedenken, was die Nebenwirkungen betrifft."
},
{
"s": "<m>Mir ist aufgefallen, dass</m> …",
"erkl": "Eine Beobachtung einbringen.",
"bsp": "Mir ist aufgefallen, dass ich seitdem sehr müde bin."
},
{
"s": "<m>Wäre es nicht sinnvoller,</m> …?",
"erkl": "Eine Alternative vorschlagen.",
"bsp": "Wäre es nicht sinnvoller, die Dosis zu reduzieren?"
}
]
},
{
"funktion": "Beraten (als Fachkraft)",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich würde Ihnen dringend raten,</m> …",
"erkl": "Deutliche Empfehlung.",
"bsp": "Ich würde Ihnen dringend raten, das mit Ihrem Arzt abzuklären."
},
{
"s": "<m>In Ihrem Fall wäre es ratsam,</m> …",
"erkl": "Individuell beraten.",
"bsp": "In Ihrem Fall wäre es ratsam, abends keine Tablette mehr zu nehmen."
},
{
"s": "<m>Das kann ich Ihnen leider nicht ohne Rezept geben.</m>",
"erkl": "Freundlich, aber klar ablehnen.",
"bsp": "Es tut mir leid, das kann ich Ihnen leider nicht ohne Rezept geben."
}
]
},
{
"funktion": "Konflikte lösen",
"farbe": "rot",
"items": [
{
"s": "<m>Ich verstehe Ihren Ärger, allerdings</m> …",
"erkl": "Verständnis zeigen, Grenze halten.",
"bsp": "Ich verstehe Ihren Ärger, allerdings sind wir an die Vorschriften gebunden."
},
{
"s": "<m>Was halten Sie davon, wenn</m> …?",
"erkl": "Lösung anbieten.",
"bsp": "Was halten Sie davon, wenn ich kurz in der Praxis anrufe?"
},
{
"s": "<m>Lassen Sie uns gemeinsam überlegen,</m> …",
"erkl": "Kooperativ bleiben.",
"bsp": "Lassen Sie uns gemeinsam überlegen, wie wir das lösen."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Mich würde interessieren,",
"pron"
],
[
"ob",
"pron"
],
[
"es",
"nomen"
],
[
"ein Generikum",
""
],
[
"gibt.",
"verb"
]
],
"regel": "indirekte Frage mit ob → Verb am Ende."
},
{
"satz": [
[
"In Ihrem Fall",
"pron"
],
[
"wäre",
"verb"
],
[
"es",
"nomen"
],
[
"ratsam,",
""
],
[
"weniger",
""
],
[
"zu nehmen.",
"verb"
]
],
"regel": "Konjunktiv II + zu-Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Ich habe Bedenken,",
"pron"
],
[
"was",
"pron"
],
[
"die Dosierung",
"nomen"
],
[
"betrifft.",
"verb"
]
],
"hilfe": "was … betrifft: Verb am Ende"
},
{
"teile": [
[
"Worauf",
"pron"
],
[
"muss",
"verb"
],
[
"ich",
"nomen"
],
[
"achten,",
""
],
[
"wenn",
"pron"
],
[
"ich",
"nomen"
],
[
"Auto",
""
],
[
"fahre?",
"verb"
]
],
"hilfe": "zwei Verben: Platz 2 und Nebensatz-Ende"
},
{
"teile": [
[
"Es wäre sinnvoll,",
"pron"
],
[
"das",
""
],
[
"mit dem Arzt",
""
],
[
"abzuklären.",
"verb"
]
],
"hilfe": "zu-Infinitiv bei trennbarem Verb: abzuklären"
},
{
"teile": [
[
"Ich würde Ihnen raten,",
"pron"
],
[
"das Medikament",
"nomen"
],
[
"abends",
""
],
[
"nicht mehr",
""
],
[
"einzunehmen.",
"verb"
]
],
"hilfe": "einnehmen → einzunehmen"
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
"situation": "Ein Kunde bekommt ein neues Medikament und hat Bedenken.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag, ich hätte eine Frage zu diesem Medikament. <m>Ich habe Bedenken, was</m> die Nebenwirkungen <m>betrifft.</m>"
},
{
"wer": "B",
"t": "Gern. <m>Mir ist aufgefallen, dass</m> Sie auch ein Blutdruckmittel bekommen. Nehmen Sie das regelmäßig?"
},
{
"wer": "A",
"t": "Ja, jeden Morgen. <m>Worauf muss ich achten, wenn</m> ich beides kombiniere?"
},
{
"wer": "B",
"t": "Es kann zu Schwindel kommen. <m>In Ihrem Fall wäre es ratsam,</m> die neue Tablette abends einzunehmen."
},
{
"wer": "A",
"t": "<m>Mich würde</m> außerdem <m>interessieren, ob</m> es ein günstigeres Generikum gibt."
},
{
"wer": "B",
"t": "Ja, mit demselben Wirkstoff. <m>Ich würde Ihnen</m> trotzdem <m>raten,</m> die Kombination mit Ihrer Ärztin zu besprechen."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Inwiefern ___ sich das Generikum vom Original?",
"loes": "unterscheidet"
},
{
"wer": "B",
"t": "Der Wirkstoff ist identisch, nur die ___ sind teilweise andere.",
"loes": "Hilfsstoffe"
},
{
"wer": "A",
"t": "Ich habe Bedenken, was die Verträglichkeit ___.",
"loes": "betrifft"
},
{
"wer": "B",
"t": "In Ihrem Fall wäre es ___, mit einer niedrigen Dosierung zu beginnen.",
"loes": "ratsam"
},
{
"wer": "A",
"t": "Und ohne Rezept? Das ___ verschreibungspflichtig, oder?",
"loes": "ist"
},
{
"wer": "B",
"t": "Genau, das kann ich Ihnen leider nicht ohne ___ geben.",
"loes": "Rezept"
}
]
},
"wassagen": [
{
"situation": "Ein Kunde will ein verschreibungspflichtiges Mittel ohne Rezept. Du arbeitest in der Apotheke. Was sagst du?",
"o": [
"„Nein, verboten!“",
"„Ich verstehe Ihre Lage, allerdings darf ich es Ihnen ohne Rezept nicht geben. Was halten Sie davon, wenn ich in der Praxis anrufe?“",
"„Okay, ausnahmsweise.“"
],
"r": 1,
"warum": "Verständnis zeigen, Grenze halten, Lösung anbieten."
},
{
"situation": "Du willst höflich nach einem günstigeren Produkt fragen.",
"o": [
"„Das ist zu teuer.“",
"„Mich würde interessieren, ob es ein Generikum mit demselben Wirkstoff gibt.“",
"„Billiger?“"
],
"r": 1,
"warum": "Indirekte Frage – präzise und höflich."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Ohne Rezept geht es nicht",
"bild": "bilder/wort-ki/notdienst.webp",
"a": "Du brauchst dringend ein Antibiotikum. Dein Rezept liegt zu Hause. Du bist verärgert.",
"b": "Du arbeitest in der Apotheke. Du darfst es nicht ohne Rezept abgeben – bleib freundlich und finde eine Lösung.",
"ziel": "Eine Lösung, ohne Regeln zu brechen.",
"hilfe": [
"Ich verstehe Ihren Ärger, allerdings …",
"Was halten Sie davon, wenn …?",
"Wäre es nicht sinnvoller, …?"
],
"c": "Du beobachtest: Bleiben beide sachlich? Gib am Ende Feedback.",
"wendung": "Die Arztpraxis ist heute geschlossen."
},
{
"titel": "Wechselwirkungen",
"bild": "bilder/wort-ki/wechselwirkung.webp",
"a": "Du pflegst deinen Vater und organisierst seine 6 Medikamente. Du hast Fragen.",
"b": "Du berätst ausführlich zu Wechselwirkungen und Einnahmezeiten.",
"ziel": "Ein klarer, sicherer Einnahmeplan.",
"hilfe": [
"Worauf muss ich achten, wenn …?",
"In Ihrem Fall wäre es ratsam, …",
"Mir ist aufgefallen, dass …"
],
"c": "Du bist der Vater und bringst eigene Wünsche ein.",
"wendung": "Der Vater nimmt heimlich noch ein pflanzliches Mittel."
},
{
"titel": "Beschwerde über eine Verwechslung",
"bild": "bilder/wort/medikament.jpg",
"a": "Du hast gestern ein falsches Produkt bekommen und beschwerst dich – bestimmt, aber höflich.",
"b": "Du leitest die Apotheke. Kläre den Fall und biete eine Lösung an.",
"ziel": "Entschuldigung, Lösung und Vertrauen zurückgewinnen.",
"hilfe": [
"Ich muss gestehen, dass …",
"Lassen Sie uns gemeinsam überlegen, …",
"Ich würde vorschlagen, dass …"
],
"c": "Du bist die Mitarbeiterin, die den Fehler gemacht hat.",
"wendung": "A hat das falsche Medikament schon einmal eingenommen."
}
],
"fragen": [
{
"q": "Sollten Medikamente im Supermarkt verkauft werden dürfen – wie in anderen Ländern?",
"bsp": "Ich sehe das kritisch. <m>Ich habe Bedenken, was</m> die Beratung <m>betrifft</m> – viele wissen nicht, was sie nehmen.",
"folge": [
"Was spricht dafür?",
"Wo ist die Grenze?"
],
"antw": [
"Ich habe Bedenken, was … betrifft.",
"Einerseits …, andererseits …",
"Sinnvoll wäre …"
]
},
{
"q": "Vertraust du eher der Schulmedizin oder Hausmitteln? Nenne ein Beispiel.",
"bsp": "Bei Erkältung nehme ich Hausmittel, bei Fieber gehe ich zum Arzt. <m>Mich würde interessieren, ob</m> Hausmittel wirklich wirken.",
"folge": [
"Was sagen deine Eltern dazu?",
"Hast du schlechte Erfahrungen gemacht?"
],
"antw": [
"Bei … nehme ich …",
"Mich würde interessieren, ob …",
"Ich vertraue eher …"
]
},
{
"q": "Sollten Medikamente für alle kostenlos sein? Warum (nicht)?",
"bsp": "<m>Wäre es nicht sinnvoller</m>, nur wichtige Medikamente kostenlos zu machen? Sonst steigen die Kosten zu stark.",
"folge": [
"Wer soll das bezahlen?",
"Wie ist das in deinem Land?"
],
"antw": [
"Wäre es nicht sinnvoller, …?",
"Das hätte zur Folge, dass …",
"In meinem Land …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden das deutsche Apothekensystem einer Person, die neu im Land ist.",
"hilfe": [
"verschreibungspflichtig",
"Zuzahlung",
"Notdienst",
"Generikum"
]
},
{
"frage": "Überzeuge 90 Sekunden: Sollten Apotheken auch impfen und mehr beraten dürfen?",
"hilfe": [
"Ich vertrete die Ansicht, …",
"Dem kann man entgegenhalten, …",
"Entscheidend ist …"
]
}
],
"mission": {
"titel": "Deine Mission in der Apotheke",
"aufgaben": [
"Frag nach dem Unterschied: „Inwiefern unterscheidet sich das Generikum vom Original?“",
"Frag nach Wechselwirkungen mit etwas, das du schon nimmst.",
"Lies einen Beipackzettel und erklär uns ein schwieriges Wort daraus."
],
"satz": "Erzähl uns nächstes Mal: Was hast du Neues erfahren?"
}
}
},
"sp-supermarkt": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was kaufst du im Supermarkt immer?",
"bsp": "Ich kaufe immer Brot, Milch und Obst. <m>Ich hätte gern</m> auch frischen Käse.",
"folge": [
"Was kaufst du nie?",
"In welchem Supermarkt kaufst du ein?"
],
"achtung": "Ich <m>hätte gern</m> … = höflich.",
"bild": "bilder/wort-ki/supermarkt.webp"
},
{
"f": "Du findest den Reis nicht. Was fragst du?",
"bsp": "<m>Entschuldigung, wo finde ich</m> den Reis? – <m>In welchem Gang</m> ist das?",
"folge": [
"Was antwortet der Mitarbeiter?",
"Fragst du oft im Laden?"
],
"achtung": "Wo <m>finde</m> ich …? – Verb auf Platz 2.",
"bild": "bilder/wort-ki/regal.webp"
}
],
"dialog": [
{
"f": "Wie bezahlst du im Supermarkt: mit Karte oder bar?",
"bsp": "Meistens mit Karte. An der Kasse frage ich: <m>Kann ich mit Karte bezahlen?</m>",
"folge": [
"Nimmst du eine Tüte?",
"Brauchst du den Bon?"
],
"achtung": "<m>mit</m> Karte, <m>bar</m> (ohne mit).",
"bild": "bilder/dialog/supermarkt.jpg"
}
],
"luecken": []
},
"titel": "Im Supermarkt",
"emoji": "🛒",
"intro": "Etwas suchen, nach Angeboten fragen, an der Kasse bezahlen – so klappt der Einkauf auf Deutsch.",
"titelBild": "bilder/dialog/supermarkt.jpg",
"titelZuruf": "Wo finde ich …?",
"einstieg": {
"bild": "bilder/wort-ki/supermarkt.webp",
"frage": "Wie oft gehst du in den Supermarkt?",
"o": [
"Fast jeden Tag",
"Einmal pro Woche",
"Ich bestelle lieber online"
],
"aufloesung": "Erzähl kurz: Welcher Supermarkt ist dein Lieblingssupermarkt – und warum?"
},
"wortfeld": [
{
"w": "der Supermarkt",
"bild": "bilder/wort-ki/supermarkt.webp",
"bsp": "Der Supermarkt ist bis 22 Uhr offen."
},
{
"w": "der Einkaufswagen",
"bild": "bilder/wort/einkaufswagen.jpg",
"bsp": "Ich brauche einen Euro für den Einkaufswagen."
},
{
"w": "das Regal",
"bild": "bilder/wort-ki/regal.webp",
"bsp": "Die Nudeln sind oben im Regal."
},
{
"w": "das Obst",
"bild": "bilder/wort-ki/obst.webp",
"bsp": "Das Obst ist heute im Angebot."
},
{
"w": "das Gemüse",
"bild": "bilder/wort-ki/gemuese.webp",
"bsp": "Ich kaufe Gemüse für die Suppe."
},
{
"w": "die Kasse",
"bild": "bilder/wort/kasse.jpg",
"bsp": "An der Kasse ist eine lange Schlange."
},
{
"w": "der Kassenbon",
"bild": "bilder/wort-ki/kassenbon.webp",
"bsp": "Möchten Sie den Kassenbon?"
},
{
"w": "das Pfand",
"bild": "bilder/wort-ki/pfandautomat.webp",
"bsp": "Ich bringe die Flaschen zum Pfandautomaten."
}
],
"redemittel": [
{
"funktion": "Etwas suchen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Entschuldigung, wo finde ich</m> den Reis?",
"erkl": "Höflich nach dem Weg im Laden fragen.",
"bsp": "Entschuldigung, wo finde ich die Milch?"
},
{
"s": "<m>Haben Sie</m> auch Hafermilch?",
"erkl": "Fragen, ob es etwas gibt.",
"bsp": "Haben Sie auch glutenfreies Brot?"
},
{
"s": "<m>In welchem Gang</m> ist das?",
"erkl": "Der Gang = der Weg zwischen den Regalen.",
"bsp": "In welchem Gang sind die Gewürze?"
}
]
},
{
"funktion": "An der Fleisch- und Käsetheke",
"farbe": "gold",
"items": [
{
"s": "<m>Ich hätte gern</m> 200 Gramm Käse.",
"erkl": "Menge + Produkt.",
"bsp": "Ich hätte gern 300 Gramm Hackfleisch."
},
{
"s": "<m>Ein bisschen mehr / weniger, bitte.</m>",
"erkl": "Die Menge korrigieren.",
"bsp": "Ein bisschen weniger, bitte."
},
{
"s": "<m>Das ist alles, danke.</m>",
"erkl": "Man braucht nichts mehr.",
"bsp": "Nein danke, das ist alles."
}
]
},
{
"funktion": "An der Kasse",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Kann ich mit Karte bezahlen?</m>",
"erkl": "Nach der Zahlungsart fragen.",
"bsp": "Kann ich hier mit Karte bezahlen?"
},
{
"s": "<m>Brauchen Sie eine Tüte?</m> – Nein, danke.",
"erkl": "Tüten kosten oft Geld.",
"bsp": "Ich habe eine eigene Tasche, danke."
},
{
"s": "<m>Den Bon, bitte.</m>",
"erkl": "Den Kassenbon mitnehmen.",
"bsp": "Können Sie mir den Bon geben?"
}
]
},
{
"funktion": "Ein Problem",
"farbe": "rot",
"items": [
{
"s": "<m>Der Preis stimmt nicht.</m>",
"erkl": "Am Regal stand ein anderer Preis.",
"bsp": "Entschuldigung, der Preis stimmt nicht. Im Regal steht 1,99 €."
},
{
"s": "<m>Das ist abgelaufen.</m>",
"erkl": "Das Datum ist vorbei.",
"bsp": "Die Milch hier ist abgelaufen."
},
{
"s": "<m>Der Automat funktioniert nicht.</m>",
"erkl": "Für den Pfandautomaten.",
"bsp": "Der Pfandautomat funktioniert nicht."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Wo",
"pron"
],
[
"finde",
"verb"
],
[
"ich",
"nomen"
],
[
"die Milch?",
""
]
],
"regel": "W-Frage: Fragewort + Verb + ich."
},
{
"satz": [
[
"Ich",
"nomen"
],
[
"hätte",
"verb"
],
[
"gern",
""
],
[
"200 Gramm Käse.",
""
]
],
"regel": "Ich hätte gern + Menge + Produkt."
}
],
"saetze": [
{
"teile": [
[
"Wo",
"pron"
],
[
"finde",
"verb"
],
[
"ich",
"nomen"
],
[
"den Reis?",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Haben",
"verb"
],
[
"Sie",
"nomen"
],
[
"auch",
""
],
[
"Hafermilch?",
""
]
],
"hilfe": "Ja/Nein-Frage: Verb zuerst"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"hätte",
"verb"
],
[
"gern",
""
],
[
"ein Kilo Äpfel.",
""
]
],
"hilfe": "hätte gern"
},
{
"teile": [
[
"Kann",
"verb"
],
[
"ich",
"nomen"
],
[
"mit Karte",
""
],
[
"bezahlen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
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
"situation": "Maria sucht im Supermarkt etwas und geht dann zur Kasse.",
"zeilen": [
{
"wer": "A",
"t": "<m>Entschuldigung, wo finde ich</m> die Nudeln?"
},
{
"wer": "B",
"t": "Im Gang drei, ganz oben im Regal."
},
{
"wer": "A",
"t": "Danke! Und <m>haben Sie</m> auch frisches Basilikum?"
},
{
"wer": "B",
"t": "Ja, beim Gemüse, gleich am Eingang."
},
{
"wer": "C",
"t": "Das macht 18,40 Euro. <m>Brauchen Sie eine Tüte?</m>"
},
{
"wer": "A",
"t": "Nein, danke. <m>Kann ich mit Karte bezahlen?</m>"
},
{
"wer": "C",
"t": "Natürlich. Möchten Sie den Bon?"
},
{
"wer": "A",
"t": "Ja, bitte. Schönen Tag noch!"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Entschuldigung, wo ___ ich die Milch?",
"loes": "finde"
},
{
"wer": "B",
"t": "Hinten links im ___.",
"loes": "Regal"
},
{
"wer": "A",
"t": "Ich ___ gern 200 Gramm Käse.",
"loes": "hätte"
},
{
"wer": "B",
"t": "Darf es ein bisschen ___ sein?",
"loes": "mehr"
},
{
"wer": "A",
"t": "Ja, gern. Kann ich mit ___ bezahlen?",
"loes": "Karte"
},
{
"wer": "B",
"t": "Natürlich. Brauchen Sie eine ___?",
"loes": "Tüte"
}
],
"woerter": [
"finde",
"Regal",
"hätte",
"mehr",
"Karte",
"Tüte"
]
},
"wassagen": [
{
"situation": "Du suchst die Eier. Was fragst du?",
"o": [
"„Eier wo?“",
"„Entschuldigung, wo finde ich die Eier?“",
"„Wo sind du Eier?“"
],
"r": 1,
"warum": "Entschuldigung + wo finde ich …?"
},
{
"situation": "An der Käsetheke: Du willst 300 Gramm Gouda.",
"o": [
"„Ich hätte gern 300 Gramm Gouda.“",
"„Gib mir Käse.“",
"„300 Gouda!“"
],
"r": 0,
"warum": "Ich hätte gern + Menge + Produkt."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Ich finde nichts!",
"bild": "bilder/wort-ki/regal.webp",
"a": "Du kochst heute Abend und suchst 3 Dinge: Reis, Kokosmilch, Koriander.",
"b": "Du arbeitest im Supermarkt und hilfst.",
"ziel": "A findet alle 3 Dinge.",
"hilfe": [
"Entschuldigung, wo finde ich …?",
"Im Gang …, oben / unten",
"Haben Sie auch …?",
"Leider haben wir keinen …"
],
"beispiel": [
{
"wer": "A",
"t": "Entschuldigung, wo finde ich den Reis?"
},
{
"wer": "B",
"t": "Im Gang vier, unten links."
},
{
"wer": "A",
"t": "Danke! Und haben Sie Koriander?"
},
{
"wer": "B",
"t": "Ja, beim Gemüse."
}
],
"c": "Du kaufst auch ein und kennst den Laden gut.",
"wendung": "Die Kokosmilch ist ausverkauft. Was nimmt A stattdessen?"
},
{
"titel": "An der Käsetheke",
"bild": "bilder/wort-ki/kaese.webp",
"a": "Du kaufst Käse und Wurst für ein Frühstück mit Freunden.",
"b": "Du arbeitest an der Theke. Frag: Wie viel? Darf es etwas mehr sein?",
"ziel": "A bekommt genau, was er braucht.",
"hilfe": [
"Ich hätte gern … Gramm …",
"Darf es etwas mehr sein?",
"Sonst noch etwas?",
"Das ist alles, danke."
],
"c": "Du stehst hinter A und hast es eilig.",
"wendung": "B schneidet viel zu viel Käse ab."
},
{
"titel": "Probleme an der Kasse",
"bild": "bilder/wort/kasse.jpg",
"a": "Du bezahlst. Der Preis an der Kasse ist höher als im Regal.",
"b": "Du sitzt an der Kasse und klärst das freundlich.",
"ziel": "Das Problem ist freundlich gelöst.",
"hilfe": [
"Entschuldigung, der Preis stimmt nicht.",
"Im Regal steht …",
"Ich frage kurz nach.",
"Kein Problem."
],
"c": "Du bist die Kundin hinter A und hilfst mit.",
"wendung": "Die Kartenzahlung funktioniert nicht – A hat wenig Bargeld."
}
],
"fragen": [
{
"q": "Was kaufst du jede Woche im Supermarkt? Nenne drei Sachen.",
"bsp": "Jede Woche kaufe ich <m>Brot</m>, <m>Milch</m> und <m>Äpfel</m>.",
"folge": [
"Was kaufst du nie?",
"Schreibst du eine Einkaufsliste?"
],
"antw": [
"Jede Woche kaufe ich …",
"Ich kaufe nie …",
"Ich schreibe (keine) Liste."
]
},
{
"q": "Was gibt es in deinem Land im Supermarkt – aber nicht in Deutschland?",
"bsp": "In meinem Land gibt es <m>frische Mangos</m>. In Deutschland finde ich sie nicht.",
"folge": [
"Was vermisst du am meisten?",
"Wo kaufst du das hier?"
],
"antw": [
"In meinem Land gibt es …",
"Hier finde ich kein / keine …",
"Ich vermisse …"
]
},
{
"q": "Wo kaufst du lieber ein: im Supermarkt, auf dem Markt oder online? Warum?",
"bsp": "Ich kaufe lieber <m>auf dem Markt</m> ein, weil das Obst frischer ist.",
"folge": [
"Ist der Markt teurer?",
"Wann gehst du einkaufen?"
],
"antw": [
"Ich kaufe lieber … ein, weil …",
"Am Samstag gehe ich …",
"Online ist praktisch, aber …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von deinem letzten Einkauf.",
"hilfe": [
"Ich war im …",
"Ich habe … gekauft.",
"Es hat … gekostet.",
"Lustig / schwierig war …"
]
},
{
"frage": "Erklär einer neuen Person in Deutschland: Wie funktioniert der Pfandautomat?",
"hilfe": [
"die Flasche",
"einwerfen",
"der Bon",
"an der Kasse"
]
}
],
"mission": {
"titel": "Deine Mission im Supermarkt",
"aufgaben": [
"Frag eine Mitarbeiterin nach einem Produkt: „Entschuldigung, wo finde ich …?“",
"Kauf etwas an der Käse- oder Wursttheke: „Ich hätte gern 200 Gramm …“",
"Sag an der Kasse: „Nein, danke, ich brauche keine Tüte.“"
],
"satz": "Erzähl uns nächstes Mal: Was hast du gefragt – und was hat man geantwortet?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Worauf achtest du beim Einkaufen: Preis, Bio oder Region?",
"bsp": "Mir ist Region wichtig. Ich frage oft: <m>Wissen Sie, ob</m> die Eier aus der Region sind?",
"folge": [
"Kaufst du Sonderangebote?",
"Was ist dir zu teuer?"
],
"achtung": "<m>Wissen Sie, ob</m> … – Verb am Ende.",
"bild": "bilder/wort-ki/supermarkt.webp"
},
{
"f": "Was sagst du, wenn der Preis an der Kasse höher ist als im Regal?",
"bsp": "<m>Mir ist aufgefallen, dass</m> der Preis nicht stimmt. Im Regal steht 1,99 Euro. <m>Da muss ein Fehler sein.</m>",
"folge": [
"Was macht die Kassiererin?",
"Ist dir das schon passiert?"
],
"achtung": "<m>dass</m> → Verb ans Ende: …, dass der Preis nicht <m>stimmt</m>.",
"bild": "bilder/wort-ki/milch.webp"
}
],
"dialog": [
{
"f": "Was hättest du an Herrn Kleins Stelle gemacht?",
"bsp": "<m>Ich hätte</m> auch nachgefragt – das Geld ist ja mein Geld.",
"folge": [
"Sagst du immer etwas?",
"Wann sagst du lieber nichts?"
],
"achtung": "hätte + Partizip: Ich <m>hätte</m> nachgefragt.",
"bild": "bilder/dialog/supermarkt.jpg"
}
],
"luecken": []
},
"titel": "Im Supermarkt",
"emoji": "🛒",
"intro": "Etwas suchen, nach Angeboten fragen, an der Kasse bezahlen – so klappt der Einkauf auf Deutsch.",
"titelBild": "bilder/dialog/supermarkt.jpg",
"titelZuruf": "Wo finde ich …?",
"einstieg": {
"bild": "bilder/wort-ki/supermarkt.webp",
"frage": "Wie oft gehst du in den Supermarkt?",
"o": [
"Fast jeden Tag",
"Einmal pro Woche",
"Ich bestelle lieber online"
],
"aufloesung": "Erzähl kurz: Welcher Supermarkt ist dein Lieblingssupermarkt – und warum?"
},
"wortfeld": [
{
"w": "das Sonderangebot",
"bild": "bilder/wort-ki/sonderangebot.webp",
"bsp": "Die Erdbeeren sind diese Woche im Sonderangebot."
},
{
"w": "das Haltbarkeitsdatum",
"bild": "bilder/wort-ki/milch.webp",
"bsp": "Achte auf das Haltbarkeitsdatum."
},
{
"w": "die Theke",
"bild": "bilder/wort-ki/kaese.webp",
"bsp": "An der Theke wird der Käse frisch geschnitten."
},
{
"w": "regional",
"bild": "bilder/wort-ki/gemuese.webp",
"bsp": "Ich kaufe lieber regionales Gemüse."
},
{
"w": "die Kundenkarte",
"bild": "bilder/tabu/kundenkarte.jpg",
"bsp": "Mit der Kundenkarte bekommt man Punkte."
},
{
"w": "die Selbstbedienungskasse",
"bild": "bilder/wort/kasse.jpg",
"bsp": "An der Selbstbedienungskasse scannt man selbst."
},
{
"w": "der Pfandautomat",
"bild": "bilder/wort-ki/pfandautomat.webp",
"bsp": "Der Pfandautomat nimmt keine Glasflaschen."
},
{
"w": "der Kassenbon",
"bild": "bilder/wort-ki/kassenbon.webp",
"bsp": "Ohne Kassenbon kann man nichts umtauschen."
}
],
"redemittel": [
{
"funktion": "Genauer nachfragen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wissen Sie, ob</m> das Brot von heute ist?",
"erkl": "Indirekte Frage: Verb am Ende.",
"bsp": "Wissen Sie, ob die Eier aus der Region sind?"
},
{
"s": "<m>Ist das auch</m> ohne Laktose <m>erhältlich?</m>",
"erkl": "Nach einer Variante fragen.",
"bsp": "Ist das auch in Bio-Qualität erhältlich?"
},
{
"s": "<m>Bis wann gilt</m> das Angebot?",
"erkl": "Nach dem Zeitraum fragen.",
"bsp": "Bis wann gilt das Sonderangebot?"
}
]
},
{
"funktion": "Höflich bitten",
"farbe": "gold",
"items": [
{
"s": "<m>Könnten Sie mir</m> die Nudeln von oben <m>geben?</m>",
"erkl": "Konjunktiv II = höflich.",
"bsp": "Könnten Sie mir das Mehl aus dem Regal geben?"
},
{
"s": "<m>Würden Sie bitte nachschauen, ob</m> …?",
"erkl": "Um eine Prüfung bitten.",
"bsp": "Würden Sie bitte nachschauen, ob noch Hefe im Lager ist?"
},
{
"s": "<m>Darf ich vorgehen?</m> Ich habe nur eine Sache.",
"erkl": "An der Kasse vorlassen.",
"bsp": "Entschuldigung, darf ich vorgehen? Ich habe nur Milch."
}
]
},
{
"funktion": "Probleme klären",
"farbe": "rot",
"items": [
{
"s": "<m>Mir ist aufgefallen, dass</m> …",
"erkl": "Ein Problem freundlich einleiten.",
"bsp": "Mir ist aufgefallen, dass der Joghurt abgelaufen ist."
},
{
"s": "<m>Da muss ein Fehler sein.</m>",
"erkl": "Bei falschem Preis.",
"bsp": "Da muss ein Fehler sein – im Regal steht ein anderer Preis."
},
{
"s": "<m>Kann ich das zurückgeben?</m>",
"erkl": "Nach Umtausch fragen.",
"bsp": "Kann ich die Packung zurückgeben? Sie war offen."
}
]
},
{
"funktion": "Smalltalk an der Kasse",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ganz schön voll heute, oder?</m>",
"erkl": "Lockerer Einstieg.",
"bsp": "Ganz schön voll heute, oder?"
},
{
"s": "<m>Kennen Sie</m> das Produkt? Ist das gut?",
"erkl": "Andere Kunden fragen.",
"bsp": "Kennen Sie diesen Käse? Ist der gut?"
},
{
"s": "<m>Ich wünsche Ihnen ein schönes Wochenende!</m>",
"erkl": "Freundlicher Abschied.",
"bsp": "Danke, ich wünsche Ihnen ein schönes Wochenende!"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Wissen Sie,",
"pron"
],
[
"ob",
"pron"
],
[
"das Brot",
"nomen"
],
[
"von heute",
""
],
[
"ist?",
"verb"
]
],
"regel": "ob → Verb am Ende."
},
{
"satz": [
[
"Könnten",
"verb"
],
[
"Sie",
"nomen"
],
[
"mir",
""
],
[
"das Mehl",
""
],
[
"geben?",
"verb"
]
],
"regel": "Könnten Sie … + Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Wissen Sie,",
"pron"
],
[
"ob",
"pron"
],
[
"die Eier",
"nomen"
],
[
"aus der Region",
""
],
[
"sind?",
"verb"
]
],
"hilfe": "ob: Verb am Ende"
},
{
"teile": [
[
"Könnten",
"verb"
],
[
"Sie",
"nomen"
],
[
"bitte",
""
],
[
"im Lager",
""
],
[
"nachschauen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Mir ist aufgefallen,",
"pron"
],
[
"dass",
"pron"
],
[
"der Joghurt",
"nomen"
],
[
"abgelaufen",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Bis wann",
"pron"
],
[
"gilt",
"verb"
],
[
"das Angebot?",
"nomen"
]
],
"hilfe": "Fragewort + Verb"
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
"situation": "Herr Klein findet ein Problem und spricht mit einer Mitarbeiterin.",
"zeilen": [
{
"wer": "A",
"t": "Entschuldigung, <m>mir ist aufgefallen, dass</m> die Milch hier abgelaufen ist."
},
{
"wer": "B",
"t": "Oh, danke für den Hinweis! Ich räume sie sofort weg."
},
{
"wer": "A",
"t": "<m>Würden Sie bitte nachschauen, ob</m> noch frische im Lager ist?"
},
{
"wer": "B",
"t": "Natürlich, einen Moment … Ja, hier bitte."
},
{
"wer": "A",
"t": "Super. Und <m>bis wann gilt</m> das Angebot für den Kaffee?"
},
{
"wer": "B",
"t": "Bis Samstag. Mit Kundenkarte bekommen Sie noch zehn Prozent extra."
},
{
"wer": "A",
"t": "Prima, vielen Dank! <m>Ich wünsche Ihnen ein schönes Wochenende!</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Wissen Sie, ___ das Brot von heute ist?",
"loes": "ob"
},
{
"wer": "B",
"t": "Ja, es ist heute früh ___ worden.",
"loes": "gebacken"
},
{
"wer": "A",
"t": "Bis ___ gilt das Sonderangebot?",
"loes": "wann"
},
{
"wer": "B",
"t": "Bis Samstag – mit der ___ gibt es noch Rabatt.",
"loes": "Kundenkarte"
},
{
"wer": "A",
"t": "Mir ist aufgefallen, dass der Preis an der Kasse höher ___.",
"loes": "ist"
},
{
"wer": "B",
"t": "Da muss ein ___ sein. Ich prüfe das.",
"loes": "Fehler"
}
],
"woerter": [
"ob",
"gebacken",
"wann",
"Kundenkarte",
"ist",
"Fehler"
]
},
"wassagen": [
{
"situation": "Der Preis an der Kasse ist zu hoch. Was sagst du?",
"o": [
"„Sie betrügen mich!“",
"„Da muss ein Fehler sein – im Regal steht ein anderer Preis.“",
"„Egal.“"
],
"r": 1,
"warum": "Freundlich auf den Fehler hinweisen."
},
{
"situation": "Du hast nur eine Flasche Wasser, vor dir ist ein voller Wagen.",
"o": [
"„Darf ich vorgehen? Ich habe nur eine Sache.“",
"„Lass mich vor!“",
"„Schnell!“"
],
"r": 0,
"warum": "Höflich fragen – oft sagen die Leute ja."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Das abgelaufene Produkt",
"bild": "bilder/wort-ki/milch.webp",
"a": "Du hast gestern Joghurt gekauft. Er war abgelaufen. Du hast den Bon.",
"b": "Du arbeitest im Kundenservice und findest eine Lösung.",
"ziel": "A bekommt Geld zurück oder neue Ware.",
"hilfe": [
"Mir ist aufgefallen, dass …",
"Haben Sie den Bon dabei?",
"Kann ich das zurückgeben?"
],
"c": "Du bist die Filialleiterin und kommst dazu.",
"wendung": "A hat den Bon zu Hause vergessen."
},
{
"titel": "Die neue Selbstbedienungskasse",
"bild": "bilder/wort/kasse.jpg",
"a": "Du benutzt zum ersten Mal die Selbstbedienungskasse und hast Probleme.",
"b": "Du hilfst als Mitarbeiter und erklärst Schritt für Schritt.",
"ziel": "A bezahlt erfolgreich.",
"hilfe": [
"Könnten Sie mir helfen?",
"Zuerst scannen Sie …",
"Was muss ich jetzt drücken?"
],
"c": "Du stehst hinter A und wirst ungeduldig.",
"wendung": "Das Gemüse hat keinen Barcode."
},
{
"titel": "Einkauf für die Nachbarin",
"bild": "bilder/wort-ki/regal.webp",
"a": "Du kaufst für deine ältere Nachbarin ein – sie hat dir eine Liste gegeben, aber nicht alles ist klar.",
"b": "Du arbeitest im Supermarkt und berätst.",
"ziel": "A kauft das Richtige.",
"hilfe": [
"Wissen Sie, ob …?",
"Ist das auch … erhältlich?",
"Ich rufe kurz an und frage."
],
"c": "Du bist die Nachbarin am Telefon.",
"wendung": "Die Nachbarin will plötzlich etwas, das es nur an einem anderen Ort gibt."
}
],
"fragen": [
{
"q": "Worauf achtest du beim Einkaufen am meisten: Preis, Bio oder Region? Warum?",
"bsp": "Ich achte vor allem auf <m>den Preis</m>, weil alles teurer geworden ist. Aber Eier kaufe ich immer bio.",
"folge": [
"Was kaufst du immer im Angebot?",
"Wofür gibst du gern mehr Geld aus?"
],
"antw": [
"Ich achte vor allem auf …, weil …",
"Bei … ist mir … wichtig.",
"Dafür gebe ich gern mehr aus."
]
},
{
"q": "Welche Fehler oder Probleme hattest du schon im Supermarkt?",
"bsp": "Einmal war <m>der Preis an der Kasse höher</m> als im Regal. Ich habe gesagt: „Da muss ein Fehler sein.“",
"folge": [
"Was hast du dann gemacht?",
"Sagst du immer etwas?"
],
"antw": [
"Einmal war … / Einmal hatte ich …",
"Ich habe gesagt: …",
"Am Ende …"
]
},
{
"q": "Selbstbedienungskasse oder normale Kasse – was findest du besser?",
"bsp": "Ich finde die <m>Selbstbedienungskasse</m> besser, weil es schneller geht. Aber manchmal funktioniert der Scanner nicht.",
"folge": [
"Was ist das Problem dabei?",
"Werden Kassierer bald überflüssig?"
],
"antw": [
"Ich finde … besser, weil …",
"Ein Nachteil ist, dass …",
"Manchmal …"
]
}
],
"challenge": [
{
"frage": "Gib in 90 Sekunden Tipps: Wie kauft man in Deutschland günstig ein?",
"hilfe": [
"Angebote",
"Kundenkarte",
"Eigenmarke",
"Wochenmarkt"
]
},
{
"frage": "Beschreibe 90 Sekunden einen typisch deutschen Supermarkt für jemanden, der nie hier war.",
"hilfe": [
"Pfand",
"sonntags",
"Kasse",
"schnell"
]
}
],
"mission": {
"titel": "Deine Mission im Supermarkt",
"aufgaben": [
"Frag nach einer Variante: „Haben Sie das auch ohne Laktose / in Bio-Qualität?“",
"Frag nach dem Angebot: „Bis wann gilt das Angebot?“",
"Lass dir an der Theke etwas empfehlen: „Was würden Sie mir empfehlen?“"
],
"satz": "Erzähl uns nächstes Mal: Was hast du Neues erfahren?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was ärgert dich im Supermarkt am meisten?",
"bsp": "<m>Ich finde es bedenklich, dass</m> so viel Plastik verwendet wird.",
"folge": [
"Was sollte sich ändern?",
"Kaufst du deshalb anders ein?"
],
"achtung": "<m>dass</m>-Satz: Verb am Ende.",
"bild": "bilder/wort-ki/supermarkt.webp"
},
{
"f": "Du entdeckst eine Mogelpackung. Was sagst du dem Kundenservice?",
"bsp": "<m>Es ist nicht nachvollziehbar, warum</m> weniger drin ist, aber der Preis gleich bleibt.",
"folge": [
"Was erwartest du als Lösung?",
"Würdest du die Marke boykottieren?"
],
"achtung": "<m>warum</m> → Verb am Ende: … gleich <m>bleibt</m>.",
"bild": "bilder/wort-ki/sonderangebot.webp"
}
],
"dialog": [
{
"f": "Gutschein oder Geld zurück – was ist dir lieber, und warum?",
"bsp": "<m>Ich würde mir wünschen, dass</m> ich das Geld zurückbekomme, weil ich nicht wieder dort einkaufen will.",
"folge": [
"Wann ist ein Gutschein okay?",
"Wie verhandelst du?"
],
"achtung": "<m>Ich würde mir wünschen, dass</m> … = höflich, aber klar.",
"bild": "bilder/dialog/supermarkt.jpg"
}
],
"luecken": []
},
"titel": "Im Supermarkt",
"emoji": "🛒",
"intro": "Etwas suchen, nach Angeboten fragen, an der Kasse bezahlen – so klappt der Einkauf auf Deutsch.",
"titelBild": "bilder/dialog/supermarkt.jpg",
"titelZuruf": "Wo finde ich …?",
"einstieg": {
"bild": "bilder/wort-ki/supermarkt.webp",
"frage": "Wie oft gehst du in den Supermarkt?",
"o": [
"Fast jeden Tag",
"Einmal pro Woche",
"Ich bestelle lieber online"
],
"aufloesung": "Erzähl kurz: Welcher Supermarkt ist dein Lieblingssupermarkt – und warum?"
},
"wortfeld": [
{
"w": "die Eigenmarke",
"bild": "bilder/wort-ki/regal.webp",
"bsp": "Die Eigenmarke ist oft genauso gut wie das Markenprodukt."
},
{
"w": "die Lebensmittelverschwendung",
"bild": "bilder/wort-ki/gemuese.webp",
"bsp": "Viele Supermärkte kämpfen gegen Lebensmittelverschwendung."
},
{
"w": "das Mindesthaltbarkeitsdatum",
"bild": "bilder/wort-ki/milch.webp",
"bsp": "Nach dem Mindesthaltbarkeitsdatum ist vieles noch genießbar."
},
{
"w": "die Preiserhöhung",
"bild": "bilder/wort-ki/kassenbon.webp",
"bsp": "Die Preiserhöhungen machen vielen Familien zu schaffen."
},
{
"w": "die Mogelpackung",
"bild": "bilder/wort-ki/sonderangebot.webp",
"bsp": "Weniger Inhalt zum gleichen Preis – eine typische Mogelpackung."
},
{
"w": "die Herkunft",
"bild": "bilder/wort-ki/obst.webp",
"bsp": "Die Herkunft der Produkte ist mir wichtig."
},
{
"w": "das Kundenbindungsprogramm",
"bild": "bilder/tabu/kundenkarte.jpg",
"bsp": "Kundenbindungsprogramme sammeln viele Daten."
},
{
"w": "die Beschwerde",
"bild": "bilder/wort/kasse.jpg",
"bsp": "Ich möchte eine Beschwerde einreichen."
}
],
"redemittel": [
{
"funktion": "Kritik sachlich äußern",
"farbe": "rot",
"items": [
{
"s": "<m>Ich finde es bedenklich, dass</m> …",
"erkl": "Kritik ohne Angriff.",
"bsp": "Ich finde es bedenklich, dass die Packung kleiner geworden ist."
},
{
"s": "<m>Es ist nicht nachvollziehbar, warum</m> …",
"erkl": "Fehlende Logik benennen.",
"bsp": "Es ist nicht nachvollziehbar, warum der Preis gestiegen ist."
},
{
"s": "<m>Ich würde mir wünschen, dass</m> …",
"erkl": "Wunsch statt Vorwurf.",
"bsp": "Ich würde mir wünschen, dass die Herkunft klarer gekennzeichnet wird."
}
]
},
{
"funktion": "Informationen einholen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Könnten Sie mir erläutern, wie</m> …?",
"erkl": "Genaue Erklärung erbitten.",
"bsp": "Könnten Sie mir erläutern, wie Ihr Bonusprogramm funktioniert?"
},
{
"s": "<m>Mich würde interessieren, woher</m> …",
"erkl": "Nach Herkunft fragen.",
"bsp": "Mich würde interessieren, woher das Fleisch stammt."
},
{
"s": "<m>Gibt es eine Möglichkeit,</m> …?",
"erkl": "Nach Optionen fragen.",
"bsp": "Gibt es eine Möglichkeit, das online zu reservieren?"
}
]
},
{
"funktion": "Eine Lösung verhandeln",
"farbe": "gold",
"items": [
{
"s": "<m>Ich schlage vor, dass</m> …",
"erkl": "Eigene Lösung anbieten.",
"bsp": "Ich schlage vor, dass Sie mir die Differenz erstatten."
},
{
"s": "<m>Wären Sie bereit,</m> …?",
"erkl": "Entgegenkommen erbitten.",
"bsp": "Wären Sie bereit, mir einen Gutschein zu geben?"
},
{
"s": "<m>Damit wäre ich einverstanden.</m>",
"erkl": "Kompromiss annehmen.",
"bsp": "Ein Gutschein über fünf Euro – damit wäre ich einverstanden."
}
]
},
{
"funktion": "Als Mitarbeiter reagieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich kann Ihren Ärger gut nachvollziehen.</m>",
"erkl": "Empathie zeigen.",
"bsp": "Ich kann Ihren Ärger gut nachvollziehen."
},
{
"s": "<m>Ich werde das an die Filialleitung weitergeben.</m>",
"erkl": "Verantwortung übernehmen.",
"bsp": "Ihre Anregung werde ich an die Filialleitung weitergeben."
},
{
"s": "<m>Als kleine Entschädigung</m> …",
"erkl": "Wiedergutmachung anbieten.",
"bsp": "Als kleine Entschädigung schenke ich Ihnen den Kaffee."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Es ist nicht nachvollziehbar,",
"pron"
],
[
"warum",
"pron"
],
[
"der Preis",
"nomen"
],
[
"gestiegen",
""
],
[
"ist.",
"verb"
]
],
"regel": "indirekte Frage mit warum → Verb am Ende."
},
{
"satz": [
[
"Wären",
"verb"
],
[
"Sie",
"nomen"
],
[
"bereit,",
""
],
[
"mir",
""
],
[
"einen Gutschein",
""
],
[
"zu geben?",
"verb"
]
],
"regel": "bereit + zu-Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Ich finde es bedenklich,",
"pron"
],
[
"dass",
"pron"
],
[
"die Packung",
"nomen"
],
[
"kleiner",
""
],
[
"geworden ist.",
"verb"
]
],
"hilfe": "Perfekt im Nebensatz: geworden ist"
},
{
"teile": [
[
"Mich würde interessieren,",
"pron"
],
[
"woher",
"pron"
],
[
"das Fleisch",
"nomen"
],
[
"stammt.",
"verb"
]
],
"hilfe": "woher: Verb am Ende"
},
{
"teile": [
[
"Ich schlage vor,",
"pron"
],
[
"dass",
"pron"
],
[
"Sie",
"nomen"
],
[
"mir",
""
],
[
"die Differenz",
""
],
[
"erstatten.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Gibt",
"verb"
],
[
"es",
"nomen"
],
[
"eine Möglichkeit,",
""
],
[
"das",
""
],
[
"online",
""
],
[
"zu reservieren?",
"verb"
]
],
"hilfe": "zu-Infinitiv am Ende"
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
"situation": "Eine Kundin beschwert sich über eine Mogelpackung.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. <m>Ich finde es bedenklich, dass</m> diese Packung zwanzig Prozent weniger Inhalt hat – zum gleichen Preis."
},
{
"wer": "B",
"t": "<m>Ich kann Ihren Ärger gut nachvollziehen.</m> Die Hersteller ändern das leider oft ohne Hinweis."
},
{
"wer": "A",
"t": "<m>Es ist nicht nachvollziehbar, warum</m> das nicht deutlicher gekennzeichnet wird."
},
{
"wer": "B",
"t": "Da haben Sie recht. <m>Ich werde das an die Filialleitung weitergeben.</m>"
},
{
"wer": "A",
"t": "<m>Ich würde mir wünschen, dass</m> Sie die Eigenmarke daneben stellen – damit man vergleichen kann."
},
{
"wer": "B",
"t": "Gute Idee. <m>Als kleine Entschädigung</m> gebe ich Ihnen einen Gutschein."
},
{
"wer": "A",
"t": "<m>Damit wäre ich einverstanden.</m> Danke für Ihr Verständnis."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Mich würde interessieren, woher das Fleisch ___.",
"loes": "stammt"
},
{
"wer": "B",
"t": "Es kommt von einem Hof aus der ___.",
"loes": "Region"
},
{
"wer": "A",
"t": "Es ist nicht nachvollziehbar, warum der Preis ___ ist.",
"loes": "gestiegen"
},
{
"wer": "B",
"t": "Ich kann Ihren Ärger gut ___.",
"loes": "nachvollziehen"
},
{
"wer": "A",
"t": "Wären Sie bereit, mir die Differenz zu ___?",
"loes": "erstatten"
},
{
"wer": "B",
"t": "Selbstverständlich. Damit wären wir ___.",
"loes": "quitt"
}
]
},
"wassagen": [
{
"situation": "Du willst eine Mogelpackung kritisieren – sachlich.",
"o": [
"„Das ist Betrug!“",
"„Ich finde es bedenklich, dass weniger Inhalt zum gleichen Preis verkauft wird.“",
"„Ihr seid schlecht.“"
],
"r": 1,
"warum": "Kritik sachlich formulieren – so wird man ernst genommen."
},
{
"situation": "Als Mitarbeiter: Ein Kunde ist verärgert.",
"o": [
"„Ist nicht mein Problem.“",
"„Ich kann Ihren Ärger gut nachvollziehen. Lassen Sie uns eine Lösung finden.“",
"„Beruhigen Sie sich!“"
],
"r": 1,
"warum": "Empathie + Lösung."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die Mogelpackung",
"bild": "bilder/wort-ki/sonderangebot.webp",
"a": "Du hast eine Mogelpackung entdeckt und beschwerst dich – sachlich, aber bestimmt.",
"b": "Du leitest die Filiale. Du bist freundlich, kannst aber nicht alles ändern.",
"ziel": "Eine faire Lösung und ein konkretes Versprechen.",
"hilfe": [
"Ich finde es bedenklich, dass …",
"Ich kann Ihren Ärger nachvollziehen.",
"Wären Sie bereit, …?"
],
"c": "Du bist Journalist und beobachtest für einen Artikel.",
"wendung": "A kündigt an, ein Video für Social Media zu drehen."
},
{
"titel": "Lebensmittel retten",
"bild": "bilder/wort-ki/gemuese.webp",
"a": "Du willst mit dem Supermarkt kooperieren: Übrige Lebensmittel sollen an die Tafel gehen.",
"b": "Du leitest den Markt und hast Bedenken (Haftung, Aufwand).",
"ziel": "Eine konkrete Vereinbarung.",
"hilfe": [
"Ich schlage vor, dass …",
"Gibt es eine Möglichkeit, …?",
"Damit wäre ich einverstanden."
],
"c": "Du arbeitest bei der Tafel und bringst Erfahrungen ein.",
"wendung": "Die Zentrale des Supermarkts verbietet Spenden von Kühlware."
},
{
"titel": "Das Bonusprogramm",
"bild": "bilder/tabu/kundenkarte.jpg",
"a": "Man will dir am Eingang eine Kundenkarte verkaufen. Du hast Fragen zum Datenschutz.",
"b": "Du wirbst für das Bonusprogramm und erklärst die Vorteile.",
"ziel": "A entscheidet begründet: ja oder nein.",
"hilfe": [
"Könnten Sie mir erläutern, wie …?",
"Mich würde interessieren, …",
"Ich finde es bedenklich, dass …"
],
"c": "Du bist eine zufriedene Kundin mit Karte.",
"wendung": "B weiß nicht, an wen die Daten weitergegeben werden."
}
],
"fragen": [
{
"q": "Sollten Supermärkte Lebensmittel, die sie nicht verkaufen, verschenken müssen?",
"bsp": "Ja, <m>ich finde es bedenklich, dass</m> so viel weggeworfen wird. Ein Gesetz wie in Frankreich wäre sinnvoll.",
"folge": [
"Was spricht dagegen?",
"Was machst du selbst gegen Verschwendung?"
],
"antw": [
"Ich finde es bedenklich, dass …",
"Einerseits …, andererseits …",
"Sinnvoll wäre, wenn …"
]
},
{
"q": "Wie haben die steigenden Preise dein Einkaufen verändert? Nenne ein konkretes Beispiel.",
"bsp": "Ich kaufe jetzt öfter <m>Eigenmarken</m> und plane die Woche genauer. Kaffee kaufe ich nur noch im Angebot.",
"folge": [
"Worauf verzichtest du?",
"Wo sparst du nicht?"
],
"antw": [
"Seit die Preise gestiegen sind, …",
"Inzwischen kaufe ich …",
"Darauf verzichte ich nicht: …"
]
},
{
"q": "Mogelpackung: Gleicher Preis, aber weniger Inhalt – ist das Betrug oder normales Marketing?",
"bsp": "<m>Es ist nicht nachvollziehbar, warum</m> man das nicht deutlich auf die Packung schreibt. Für mich ist das versteckter Betrug.",
"folge": [
"Hast du so etwas schon bemerkt?",
"Was sollte der Staat tun?"
],
"antw": [
"Es ist nicht nachvollziehbar, warum …",
"Für mich ist das …",
"Man müsste …"
]
}
],
"challenge": [
{
"frage": "Halte 90 Sekunden eine kleine Rede: Wie können wir Lebensmittelverschwendung reduzieren?",
"hilfe": [
"Zunächst …",
"Außerdem …",
"Nicht zuletzt …"
]
},
{
"frage": "Moderiere 90 Sekunden eine Diskussion über Kundenkarten und Datenschutz.",
"hilfe": [
"Halten wir fest …",
"Einerseits …, andererseits …",
"Was meinen Sie dazu?"
]
}
],
"mission": {
"titel": "Deine Mission im Supermarkt",
"aufgaben": [
"Frag nach der Herkunft: „Können Sie mir sagen, woher das Fleisch kommt?“",
"Vergleich bei einem Produkt den Grundpreis (Preis pro Kilo) von Marke und Eigenmarke.",
"Sprich eine Kritik höflich an: „Mir ist aufgefallen, dass …“"
],
"satz": "Erzähl uns nächstes Mal: Was hast du herausgefunden?"
}
}
},
"sp-restaurant": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was bestellst du im Restaurant am liebsten?",
"bsp": "<m>Ich nehme</m> meistens Pasta. <m>Für mich bitte</m> ein Wasser.",
"folge": [
"Was trinkst du gern dazu?",
"Was isst du nie?"
],
"achtung": "<m>Ich nehme</m> den / die / das …",
"bild": "bilder/wort-ki/restaurant.webp"
},
{
"f": "Du bist allergisch gegen Nüsse. Was sagst du dem Kellner?",
"bsp": "<m>Ich bin allergisch gegen</m> Nüsse. <m>Ist da</m> etwas <m>drin</m>?",
"folge": [
"Was sagt der Kellner?",
"Musst du beim Essen auf etwas achten?"
],
"achtung": "allergisch <m>gegen</m> + Akkusativ.",
"bild": "bilder/dialog/restaurant.jpg"
}
],
"dialog": [
{
"f": "Wohin gehst du essen, wenn du etwas feiern möchtest?",
"bsp": "Ich gehe gern zum Italiener. <m>Haben Sie einen Tisch für</m> vier Personen?",
"folge": [
"Reservierst du vorher?",
"Sitzt du lieber drinnen oder draußen?"
],
"achtung": "einen Tisch <m>für</m> + Zahl + Personen.",
"bild": "bilder/dialog/restaurant.jpg"
}
],
"luecken": []
},
"titel": "Im Restaurant",
"emoji": "🍽️",
"intro": "Einen Tisch reservieren, bestellen, nach Allergien fragen, bezahlen – entspannt essen gehen auf Deutsch.",
"titelBild": "bilder/dialog/restaurant.jpg",
"titelZuruf": "Was darf es sein?",
"einstieg": {
"bild": "bilder/wort-ki/restaurant.webp",
"frage": "Wie oft gehst du essen?",
"o": [
"Jede Woche",
"Ein- bis zweimal im Monat",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Welches Restaurant magst du – und was bestellst du dort?"
},
"wortfeld": [
{
"w": "die Speisekarte",
"bild": "bilder/wort-ki/speisekarte.webp",
"bsp": "Können wir bitte die Speisekarte haben?"
},
{
"w": "der Tisch",
"bild": "bilder/wort-ki/tisch.webp",
"bsp": "Wir haben einen Tisch für vier Personen reserviert."
},
{
"w": "die Vorspeise",
"bild": "bilder/wort-ki/vorspeise.webp",
"bsp": "Als Vorspeise nehme ich die Suppe."
},
{
"w": "der Nachtisch",
"bild": "bilder/wort-ki/nachtisch.webp",
"bsp": "Möchten Sie noch einen Nachtisch?"
},
{
"w": "vegetarisch",
"bild": "bilder/wort-ki/vegetarisch.webp",
"bsp": "Haben Sie auch etwas Vegetarisches?"
},
{
"w": "die Rechnung",
"bild": "bilder/wort/rechnung.jpg",
"bsp": "Die Rechnung, bitte!"
},
{
"w": "das Trinkgeld",
"bild": "bilder/wort-ki/trinkgeld.webp",
"bsp": "In Deutschland gibt man ungefähr zehn Prozent Trinkgeld."
},
{
"w": "reservieren",
"bild": "bilder/wort-ki/reservieren.webp",
"bsp": "Ich möchte einen Tisch reservieren."
}
],
"redemittel": [
{
"funktion": "Ankommen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wir haben reserviert</m> – auf den Namen Müller.",
"erkl": "Wenn man reserviert hat.",
"bsp": "Guten Abend, wir haben auf den Namen Ali reserviert."
},
{
"s": "<m>Haben Sie einen Tisch für</m> zwei Personen?",
"erkl": "Ohne Reservierung fragen.",
"bsp": "Haben Sie noch einen Tisch für drei Personen?"
},
{
"s": "<m>Können wir draußen sitzen?</m>",
"erkl": "Einen Wunsch sagen.",
"bsp": "Können wir am Fenster sitzen?"
}
]
},
{
"funktion": "Bestellen",
"farbe": "gold",
"items": [
{
"s": "<m>Ich nehme</m> die Tomatensuppe.",
"erkl": "Ganz einfach bestellen.",
"bsp": "Ich nehme das Schnitzel mit Pommes."
},
{
"s": "<m>Für mich bitte</m> ein Wasser.",
"erkl": "Getränk bestellen.",
"bsp": "Für mich bitte eine Apfelschorle."
},
{
"s": "<m>Was können Sie empfehlen?</m>",
"erkl": "Um einen Tipp bitten.",
"bsp": "Was können Sie heute empfehlen?"
}
]
},
{
"funktion": "Wünsche und Probleme",
"farbe": "rot",
"items": [
{
"s": "<m>Ist da</m> Fleisch <m>drin?</m>",
"erkl": "Nach Zutaten fragen.",
"bsp": "Ist da Milch drin?"
},
{
"s": "<m>Ich bin allergisch gegen</m> Nüsse.",
"erkl": "Allergie sagen.",
"bsp": "Ich bin allergisch gegen Erdnüsse."
},
{
"s": "<m>Das ist leider kalt.</m>",
"erkl": "Ein Problem mit dem Essen.",
"bsp": "Entschuldigung, die Suppe ist leider kalt."
}
]
},
{
"funktion": "Bezahlen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Die Rechnung, bitte!</m>",
"erkl": "So ruft man zum Bezahlen.",
"bsp": "Entschuldigung, die Rechnung, bitte!"
},
{
"s": "<m>Zusammen oder getrennt?</m>",
"erkl": "Die Frage der Bedienung.",
"bsp": "Getrennt, bitte."
},
{
"s": "<m>Stimmt so.</m>",
"erkl": "Der Rest ist Trinkgeld.",
"bsp": "Das macht 27 Euro? – Hier sind 30, stimmt so."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"nehme",
"verb"
],
[
"die Tomatensuppe.",
""
]
],
"regel": "Ich nehme + Essen."
},
{
"satz": [
[
"Für mich",
"pron"
],
[
"bitte",
""
],
[
"ein Wasser.",
"nomen"
]
],
"regel": "Kurz und höflich: Für mich bitte …"
}
],
"saetze": [
{
"teile": [
[
"Haben",
"verb"
],
[
"Sie",
"nomen"
],
[
"einen Tisch",
""
],
[
"für zwei Personen?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Als Vorspeise",
"pron"
],
[
"nehme",
"verb"
],
[
"ich",
"nomen"
],
[
"den Salat.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Was",
"pron"
],
[
"können",
"verb"
],
[
"Sie",
"nomen"
],
[
"empfehlen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"bin",
"verb"
],
[
"allergisch",
""
],
[
"gegen Nüsse.",
""
]
],
"hilfe": "allergisch gegen"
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
"situation": "Lena und Tom gehen essen.",
"zeilen": [
{
"wer": "A",
"t": "Guten Abend! <m>Haben Sie einen Tisch für</m> zwei Personen?"
},
{
"wer": "B",
"t": "Ja, gern. Hier am Fenster. Hier ist die Speisekarte."
},
{
"wer": "B",
"t": "Was darf es sein?"
},
{
"wer": "A",
"t": "<m>Ich nehme</m> die Gemüsesuppe. <m>Ist da</m> Fleisch <m>drin?</m>"
},
{
"wer": "B",
"t": "Nein, die ist vegetarisch."
},
{
"wer": "A",
"t": "Super. Und <m>für mich bitte</m> ein Wasser."
},
{
"wer": "A",
"t": "… Entschuldigung, <m>die Rechnung, bitte!</m>"
},
{
"wer": "B",
"t": "<m>Zusammen oder getrennt?</m>"
},
{
"wer": "A",
"t": "Zusammen, bitte."
},
{
"wer": "B",
"t": "Das macht 32 Euro."
},
{
"wer": "A",
"t": "Hier sind 35 – <m>stimmt so.</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Wir ___ einen Tisch reserviert.",
"loes": "haben"
},
{
"wer": "B",
"t": "Auf welchen ___?",
"loes": "Namen"
},
{
"wer": "A",
"t": "Ich ___ das Schnitzel.",
"loes": "nehme"
},
{
"wer": "B",
"t": "Und zu ___?",
"loes": "trinken"
},
{
"wer": "A",
"t": "Die ___, bitte!",
"loes": "Rechnung"
},
{
"wer": "B",
"t": "Zusammen oder ___?",
"loes": "getrennt"
}
],
"woerter": [
"haben",
"Namen",
"nehme",
"trinken",
"Rechnung",
"getrennt"
]
},
"wassagen": [
{
"situation": "Du willst bezahlen. Was sagst du?",
"o": [
"„Geld!“",
"„Die Rechnung, bitte!“",
"„Ich gehe jetzt.“"
],
"r": 1,
"warum": "So ruft man in Deutschland zum Bezahlen."
},
{
"situation": "Die Rechnung ist 18 €. Du gibst 20 € und willst kein Wechselgeld.",
"o": [
"„Stimmt so.“",
"„Behalten Sie alles!“",
"„Zwei Euro für dich.“"
],
"r": 0,
"warum": "„Stimmt so“ = der Rest ist Trinkgeld."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Essen mit Freunden",
"bild": "bilder/dialog/restaurant.jpg",
"a": "Du bestellst Essen und ein Getränk. Du bist Vegetarier.",
"b": "Du bist Kellner. Nimm die Bestellung auf und empfiehl etwas.",
"ziel": "Alle haben bestellt und bezahlen am Ende.",
"hilfe": [
"Ich nehme …",
"Was können Sie empfehlen?",
"Ist da Fleisch drin?",
"Die Rechnung, bitte!",
"Zusammen oder getrennt?"
],
"beispiel": [
{
"wer": "B",
"t": "Was darf es sein?"
},
{
"wer": "A",
"t": "Ich nehme die Pasta. Ist da Fleisch drin?"
},
{
"wer": "B",
"t": "Nein, nur Gemüse."
},
{
"wer": "A",
"t": "Super, und ein Wasser, bitte."
}
],
"c": "Du bist eine Freundin von A und bestellst auch.",
"wendung": "Das Gericht von A ist leider aus. Der Kellner empfiehlt etwas anderes."
},
{
"titel": "Einen Tisch reservieren",
"bild": "bilder/wort-ki/reservieren.webp",
"a": "Du rufst im Restaurant an und reservierst für Samstag, 19 Uhr, 6 Personen.",
"b": "Du arbeitest im Restaurant. Um 19 Uhr ist alles voll – biete eine andere Zeit an.",
"ziel": "Die Reservierung steht.",
"hilfe": [
"Ich möchte einen Tisch reservieren.",
"Für wie viele Personen?",
"Um 19 Uhr ist leider alles voll.",
"Geht es auch um …?"
],
"c": "Du bist der Partner von A und sagst, welche Zeit passt.",
"wendung": "Ein Gast hat einen Rollstuhl – gibt es Platz?"
},
{
"titel": "Das Essen ist kalt",
"bild": "bilder/dialog/essen-reklamieren.jpg",
"a": "Dein Essen ist kalt. Du sagst es freundlich.",
"b": "Du bist Kellnerin und entschuldigst dich.",
"ziel": "A bekommt warmes Essen.",
"hilfe": [
"Entschuldigung, das ist leider kalt.",
"Das tut mir leid!",
"Ich bringe Ihnen ein neues.",
"Danke!"
],
"c": "Du sitzt am Nachbartisch und dein Essen ist super.",
"wendung": "Auch das neue Essen ist nicht richtig – es ist das falsche Gericht."
}
],
"fragen": [
{
"q": "Was ist dein Lieblingsessen im Restaurant?",
"bsp": "Mein Lieblingsessen ist <m>Pizza Margherita</m>. Ich bestelle immer ein Wasser dazu.",
"folge": [
"Wie oft gehst du essen?",
"Was isst du nie?"
],
"antw": [
"Mein Lieblingsessen ist …",
"Ich bestelle immer …",
"Ich esse nie …"
]
},
{
"q": "Gibst du in Deutschland Trinkgeld? Wie viel?",
"bsp": "Ja, ich gebe ungefähr <m>10 Prozent</m>. Ich sage: „Stimmt so.“",
"folge": [
"Wie ist das in deinem Land?",
"Wann gibst du kein Trinkgeld?"
],
"antw": [
"Ich gebe ungefähr …",
"In meinem Land …",
"Ich sage: „Stimmt so.“"
]
},
{
"q": "Mit wem gehst du gern essen – und wohin?",
"bsp": "Ich gehe gern mit <m>meiner Familie</m> zum Italiener. Das Essen ist gut und nicht teuer.",
"folge": [
"Wer bezahlt?",
"Kochst du lieber selbst?"
],
"antw": [
"Ich gehe gern mit … essen.",
"Wir gehen zum …",
"Das Essen ist …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von deinem besten Restaurantbesuch.",
"hilfe": [
"Ich war in …",
"Ich habe … gegessen.",
"Das Essen war …",
"Besonders schön war …"
]
},
{
"frage": "Erklär einer neuen Person: Wie geht man in Deutschland essen?",
"hilfe": [
"reservieren",
"bestellen",
"getrennt",
"Trinkgeld"
]
}
],
"mission": {
"titel": "Deine Mission im Restaurant oder Café",
"aufgaben": [
"Bestell auf Deutsch: „Für mich bitte …“",
"Frag nach einer Empfehlung: „Was können Sie empfehlen?“",
"Bezahl und sag: „Zusammen, bitte. Stimmt so.“"
],
"satz": "Erzähl uns nächstes Mal: Was hast du bestellt?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was machst du, wenn dir ein Gericht nicht schmeckt?",
"bsp": "Ich sage es höflich: <m>Entschuldigung, ich glaube, hier</m> fehlt Salz.",
"folge": [
"Schickst du Essen zurück?",
"Gibst du dann trotzdem Trinkgeld?"
],
"achtung": "höflich einleiten: <m>Entschuldigung, ich glaube, …</m>",
"bild": "bilder/wort-ki/restaurant.webp"
},
{
"f": "Du möchtest etwas ändern lassen. Wie fragst du?",
"bsp": "<m>Könnte ich statt</m> Pommes <m>Salat bekommen?</m>",
"folge": [
"Kostet das extra?",
"Was änderst du oft beim Bestellen?"
],
"achtung": "<m>statt</m> + Nomen: statt Pommes, statt Reis.",
"bild": "bilder/wort-ki/reservierung.webp"
}
],
"dialog": [
{
"f": "Was würdest du machen, wenn der Kuchen auf einer Feier plötzlich Nüsse hat?",
"bsp": "<m>Ich würde</m> sofort den Kellner holen und fragen, ob es einen anderen Nachtisch gibt.",
"folge": [
"Wer ist verantwortlich?",
"Was sollte das Restaurant tun?"
],
"achtung": "würde + Infinitiv am Ende.",
"bild": "bilder/dialog/restaurant.jpg"
}
],
"luecken": []
},
"titel": "Im Restaurant",
"emoji": "🍽️",
"intro": "Einen Tisch reservieren, bestellen, nach Allergien fragen, bezahlen – entspannt essen gehen auf Deutsch.",
"titelBild": "bilder/dialog/restaurant.jpg",
"titelZuruf": "Was darf es sein?",
"einstieg": {
"bild": "bilder/wort-ki/restaurant.webp",
"frage": "Wie oft gehst du essen?",
"o": [
"Jede Woche",
"Ein- bis zweimal im Monat",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Welches Restaurant magst du – und was bestellst du dort?"
},
"wortfeld": [
{
"w": "die Reservierung",
"bild": "bilder/wort-ki/reservierung.webp",
"bsp": "Ich möchte meine Reservierung ändern."
},
{
"w": "die Allergie",
"bild": "bilder/wort-ki/allergie.webp",
"bsp": "Bitte beachten Sie meine Allergie."
},
{
"w": "die Zutat",
"bild": "bilder/wort-ki/speisekarte.webp",
"bsp": "Welche Zutaten sind in der Soße?"
},
{
"w": "das Tagesgericht",
"bild": "bilder/wort-ki/vorspeise.webp",
"bsp": "Das Tagesgericht kostet 12 Euro."
},
{
"w": "die Beilage",
"bild": "bilder/wort-ki/vegetarisch.webp",
"bsp": "Als Beilage gibt es Kartoffeln oder Reis."
},
{
"w": "reklamieren",
"bild": "bilder/dialog/essen-reklamieren.jpg",
"bsp": "Ich muss das Essen leider reklamieren."
},
{
"w": "getrennt zahlen",
"bild": "bilder/wort/rechnung.jpg",
"bsp": "Können wir getrennt zahlen?"
},
{
"w": "die Bedienung",
"bild": "bilder/dialog/restaurant.jpg",
"bsp": "Die Bedienung war sehr freundlich."
}
],
"redemittel": [
{
"funktion": "Reservieren und ändern",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich würde gern einen Tisch für</m> Freitag <m>reservieren.</m>",
"erkl": "Höflich reservieren.",
"bsp": "Ich würde gern einen Tisch für Samstagabend reservieren."
},
{
"s": "<m>Wäre es möglich, die Reservierung</m> auf 20 Uhr <m>zu verschieben?</m>",
"erkl": "Termin ändern.",
"bsp": "Wäre es möglich, die Reservierung auf Sonntag zu verschieben?"
},
{
"s": "<m>Wir kommen</m> etwa zehn Minuten <m>später.</m>",
"erkl": "Bei Verspätung anrufen.",
"bsp": "Wir kommen leider etwa 15 Minuten später."
}
]
},
{
"funktion": "Genau bestellen",
"farbe": "gold",
"items": [
{
"s": "<m>Könnte ich statt</m> Pommes <m>Salat bekommen?</m>",
"erkl": "Etwas tauschen.",
"bsp": "Könnte ich statt Reis Gemüse bekommen?"
},
{
"s": "<m>Ist das Gericht</m> scharf / glutenfrei?",
"erkl": "Nach Eigenschaften fragen.",
"bsp": "Ist das Gericht laktosefrei?"
},
{
"s": "<m>Was ist das Tagesgericht?</m>",
"erkl": "Nach dem Mittagsangebot fragen.",
"bsp": "Was ist heute das Tagesgericht?"
}
]
},
{
"funktion": "Höflich reklamieren",
"farbe": "rot",
"items": [
{
"s": "<m>Entschuldigung, ich glaube, hier liegt ein Fehler vor.</m>",
"erkl": "Freundlicher Einstieg.",
"bsp": "Entschuldigung, ich glaube, auf der Rechnung liegt ein Fehler vor."
},
{
"s": "<m>Ich hatte</m> ohne Zwiebeln <m>bestellt.</m>",
"erkl": "Sagen, was falsch ist.",
"bsp": "Ich hatte das Steak medium bestellt."
},
{
"s": "<m>Könnten Sie das bitte zurückgehen lassen?</m>",
"erkl": "Essen zurückschicken.",
"bsp": "Das ist leider nicht durch – könnten Sie das bitte zurückgehen lassen?"
}
]
},
{
"funktion": "Lob und Abschied",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Es hat ausgezeichnet geschmeckt.</m>",
"erkl": "Das Essen loben.",
"bsp": "Vielen Dank, es hat ausgezeichnet geschmeckt."
},
{
"s": "<m>Kompliment an die Küche!</m>",
"erkl": "Lob für den Koch.",
"bsp": "Kompliment an die Küche – die Soße war fantastisch."
},
{
"s": "<m>Wir kommen gern wieder.</m>",
"erkl": "Freundlicher Abschied.",
"bsp": "Danke für den schönen Abend, wir kommen gern wieder."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Könnte",
"verb"
],
[
"ich",
"nomen"
],
[
"statt Pommes",
""
],
[
"Salat",
""
],
[
"bekommen?",
"verb"
]
],
"regel": "Höfliche Bitte: Infinitiv am Ende."
},
{
"satz": [
[
"Ich",
"nomen"
],
[
"hatte",
"verb"
],
[
"ohne Zwiebeln",
""
],
[
"bestellt.",
"verb"
]
],
"regel": "Plusquamperfekt: hatte … bestellt."
}
],
"saetze": [
{
"teile": [
[
"Ich würde gern",
"pron"
],
[
"einen Tisch",
"nomen"
],
[
"für Freitag",
""
],
[
"reservieren.",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Wir",
"nomen"
],
[
"kommen",
"verb"
],
[
"etwa zehn Minuten",
""
],
[
"später.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ist",
"verb"
],
[
"das Gericht",
"nomen"
],
[
"glutenfrei?",
""
]
],
"hilfe": "Ja/Nein-Frage"
},
{
"teile": [
[
"Es",
"nomen"
],
[
"hat",
"verb"
],
[
"ausgezeichnet",
""
],
[
"geschmeckt.",
"verb"
]
],
"hilfe": "Perfekt: hat … geschmeckt"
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
"situation": "Familie Kaya feiert einen Geburtstag im Restaurant.",
"zeilen": [
{
"wer": "B",
"t": "Guten Abend! Haben Sie reserviert?"
},
{
"wer": "A",
"t": "Ja, auf Kaya. Wir sind sechs Personen. Meine Tochter hat eine Nussallergie."
},
{
"wer": "B",
"t": "Danke für den Hinweis. Ich sage es der Küche."
},
{
"wer": "A",
"t": "<m>Könnte ich statt</m> Pommes <m>Salat bekommen?</m> Und <m>ist das Gericht</m> scharf?"
},
{
"wer": "B",
"t": "Nur ein bisschen. Ich bringe die Soße extra."
},
{
"wer": "A",
"t": "… Entschuldigung, <m>ich hatte</m> das Steak medium <m>bestellt</m> – das ist ganz durch."
},
{
"wer": "B",
"t": "Oh, das tut mir leid. Ich lasse ein neues machen."
},
{
"wer": "A",
"t": "Danke! <m>Es hat ausgezeichnet geschmeckt</m> – <m>wir kommen gern wieder.</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich würde gern einen Tisch für Freitag ___.",
"loes": "reservieren"
},
{
"wer": "B",
"t": "Für wie viele ___?",
"loes": "Personen"
},
{
"wer": "A",
"t": "Könnte ich statt Pommes Salat ___?",
"loes": "bekommen"
},
{
"wer": "A",
"t": "Ich ___ ohne Zwiebeln bestellt.",
"loes": "hatte"
},
{
"wer": "B",
"t": "Das tut mir leid, ich lasse es ___ machen.",
"loes": "neu"
},
{
"wer": "A",
"t": "Kompliment an die ___!",
"loes": "Küche"
}
],
"woerter": [
"reservieren",
"Personen",
"bekommen",
"hatte",
"neu",
"Küche"
]
},
"wassagen": [
{
"situation": "Du willst Gemüse statt Reis.",
"o": [
"„Kein Reis!“",
"„Könnte ich statt Reis Gemüse bekommen?“",
"„Reis ist schlecht.“"
],
"r": 1,
"warum": "statt + Höflichkeit mit könnte."
},
{
"situation": "Dein Essen ist falsch. Was sagst du?",
"o": [
"„Falsch!“",
"„Entschuldigung, ich hatte eigentlich die Pasta bestellt.“",
"„Das esse ich nicht.“"
],
"r": 1,
"warum": "Freundlich sagen, was man bestellt hatte."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Die Reservierung ändern",
"bild": "bilder/wort-ki/reservierung.webp",
"a": "Du rufst an: Deine Reservierung für 6 Personen soll auf 9 Personen und eine Stunde später geändert werden.",
"b": "Du arbeitest im Restaurant. Es wird eng – finde eine Lösung.",
"ziel": "Eine neue Reservierung, die passt.",
"hilfe": [
"Wäre es möglich, …?",
"Wir sind jetzt … Personen.",
"Ich schaue kurz nach.",
"Ich könnte Ihnen … anbieten."
],
"c": "Du bist die Chefin des Restaurants und hilfst.",
"wendung": "Ein Gast braucht einen Hochstuhl für ein Baby."
},
{
"titel": "Allergie im Restaurant",
"bild": "bilder/dialog/allergie-erklaeren.jpg",
"a": "Du hast eine Glutenallergie und fragst genau nach.",
"b": "Du bist Kellner und fragst in der Küche nach.",
"ziel": "A bestellt sicher etwas.",
"hilfe": [
"Ist das Gericht glutenfrei?",
"Welche Zutaten sind in …?",
"Ich frage in der Küche nach.",
"Wir könnten … anpassen."
],
"c": "Du bist der Koch und erklärst die Zutaten.",
"wendung": "Die Soße enthält Mehl – aber das steht nicht auf der Karte."
},
{
"titel": "Fehler auf der Rechnung",
"bild": "bilder/wort/rechnung.jpg",
"a": "Auf der Rechnung stehen zwei Getränke, die du nicht bestellt hast.",
"b": "Du bist Kellnerin und prüfst die Rechnung.",
"ziel": "Die Rechnung stimmt.",
"hilfe": [
"Ich glaube, hier liegt ein Fehler vor.",
"Wir hatten nur … bestellt.",
"Ich prüfe das sofort."
],
"c": "Du bist die Freundin von A und erinnerst dich anders.",
"wendung": "C erinnert sich plötzlich: Doch, sie hatte noch eine Cola bestellt."
}
],
"fragen": [
{
"q": "Was war dein bestes Restauranterlebnis? Erzähl kurz.",
"bsp": "Mein bestes Erlebnis war in <m>Lissabon</m>. Der Kellner hat uns einen Fisch empfohlen – er war fantastisch.",
"folge": [
"Was war das Besondere?",
"Würdest du wieder hingehen?"
],
"antw": [
"Mein bestes Erlebnis war …",
"Besonders gut war …",
"Ich würde …"
]
},
{
"q": "Was machst du, wenn das Essen kalt oder falsch ist?",
"bsp": "Ich sage es <m>höflich</m>: „Entschuldigung, ich glaube, das ist nicht mein Gericht.“",
"folge": [
"Bist du dann eher still oder direkt?",
"Wie reagieren Kellner meistens?"
],
"antw": [
"Ich sage es höflich: …",
"Meistens …",
"Ich würde nie …"
]
},
{
"q": "Teilst du die Rechnung lieber oder bezahlt einer für alle?",
"bsp": "Mit Freunden <m>teilen wir</m> die Rechnung. Wenn ich einlade, bezahle ich natürlich alles.",
"folge": [
"Wie ist das in deinem Land?",
"Was ist dir unangenehm?"
],
"antw": [
"Mit Freunden …",
"Wenn ich einlade, …",
"In meinem Land …"
]
}
],
"challenge": [
{
"frage": "Beschreibe 90 Sekunden ein Restaurant, das du empfehlen würdest.",
"hilfe": [
"Es liegt …",
"Besonders gut ist …",
"Man sollte …"
]
},
{
"frage": "Erklär 90 Sekunden, wie man in deinem Land essen geht.",
"hilfe": [
"Anders als in Deutschland …",
"Normalerweise …",
"Trinkgeld …"
]
}
],
"mission": {
"titel": "Deine Mission im Restaurant",
"aufgaben": [
"Reservier einen Tisch am Telefon: „Ich würde gern einen Tisch für Freitag reservieren.“",
"Ändere etwas an deinem Gericht: „Könnte ich statt … bekommen?“",
"Frag nach dem Tagesgericht."
],
"satz": "Erzähl uns nächstes Mal: Hat alles geklappt?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was war dein schlechtestes Restauranterlebnis?",
"bsp": "<m>Wir waren insgesamt enttäuscht, weil</m> wir eine Stunde auf das Essen gewartet haben.",
"folge": [
"Hast du dich beschwert?",
"Bist du wieder hingegangen?"
],
"achtung": "weil → Verb ans Ende.",
"bild": "bilder/wort-ki/restaurant.webp"
},
{
"f": "Du planst eine Firmenfeier. Was fragst du das Restaurant?",
"bsp": "<m>Welche Konditionen bieten Sie für Gruppen?</m> <m>Wäre es denkbar</m>, ein eigenes Menü zusammenzustellen?",
"folge": [
"Was ist dir am wichtigsten?",
"Wie viel Budget hättest du?"
],
"achtung": "<m>Wäre es denkbar</m>, … zu … = sehr höflich.",
"bild": "bilder/wort-ki/reservierung.webp"
}
],
"dialog": [
{
"f": "Rabatt oder Nachtisch aufs Haus – was findest du fairer nach einem misslungenen Abend?",
"bsp": "<m>Ich erwarte, dass</m> man uns einen Teil der Rechnung erlässt – ein Nachtisch allein reicht nicht.",
"folge": [
"Was wäre für dich fair?",
"Schreibst du danach eine Bewertung?"
],
"achtung": "<m>Ich erwarte, dass</m> … – klar, aber nicht unhöflich.",
"bild": "bilder/dialog/restaurant.jpg"
}
],
"luecken": []
},
"titel": "Im Restaurant",
"emoji": "🍽️",
"intro": "Einen Tisch reservieren, bestellen, nach Allergien fragen, bezahlen – entspannt essen gehen auf Deutsch.",
"titelBild": "bilder/dialog/restaurant.jpg",
"titelZuruf": "Was darf es sein?",
"einstieg": {
"bild": "bilder/wort-ki/restaurant.webp",
"frage": "Wie oft gehst du essen?",
"o": [
"Jede Woche",
"Ein- bis zweimal im Monat",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Welches Restaurant magst du – und was bestellst du dort?"
},
"wortfeld": [
{
"w": "die Unverträglichkeit",
"bild": "bilder/wort-ki/allergie.webp",
"bsp": "Ich habe eine Laktoseunverträglichkeit."
},
{
"w": "die Kundenbeschwerde",
"bild": "bilder/dialog/essen-reklamieren.jpg",
"bsp": "Die Kundenbeschwerde wurde professionell bearbeitet."
},
{
"w": "das Preis-Leistungs-Verhältnis",
"bild": "bilder/wort/rechnung.jpg",
"bsp": "Das Preis-Leistungs-Verhältnis stimmt hier einfach."
},
{
"w": "die Bewertung",
"bild": "bilder/wort-ki/restaurant.webp",
"bsp": "Nach dem Abend schrieb sie eine ausführliche Bewertung."
},
{
"w": "die Gastfreundschaft",
"bild": "bilder/dialog/restaurant.jpg",
"bsp": "Die Gastfreundschaft hier ist beeindruckend."
},
{
"w": "der Gruppenvertrag",
"bild": "bilder/wort-ki/reservierung.webp",
"bsp": "Für Firmenfeiern gibt es einen Gruppenvertrag."
},
{
"w": "die Personalnot",
"bild": "bilder/wort-ki/tisch.webp",
"bsp": "Wegen der Personalnot öffnet das Lokal nur noch abends."
},
{
"w": "die Entschädigung",
"bild": "bilder/wort-ki/trinkgeld.webp",
"bsp": "Als Entschädigung ging der Wein aufs Haus."
}
],
"redemittel": [
{
"funktion": "Eine Feier organisieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wir planen</m> eine Firmenfeier <m>und würden gern wissen,</m> …",
"erkl": "Anfrage formulieren.",
"bsp": "Wir planen ein Jubiläum und würden gern wissen, ob Sie einen Raum haben."
},
{
"s": "<m>Welche Konditionen bieten Sie für</m> Gruppen?",
"erkl": "Nach Bedingungen fragen.",
"bsp": "Welche Konditionen bieten Sie für 30 Personen?"
},
{
"s": "<m>Wäre es denkbar,</m> ein eigenes Menü zusammenzustellen?",
"erkl": "Sonderwunsch.",
"bsp": "Wäre es denkbar, ein veganes Menü anzubieten?"
}
]
},
{
"funktion": "Professionell beschweren",
"farbe": "rot",
"items": [
{
"s": "<m>Ich möchte Ihnen gern eine Rückmeldung geben.</m>",
"erkl": "Diplomatischer Einstieg.",
"bsp": "Ich möchte Ihnen gern eine Rückmeldung zu unserem Abend geben."
},
{
"s": "<m>Wir waren insgesamt enttäuscht, weil</m> …",
"erkl": "Enttäuschung begründen.",
"bsp": "Wir waren insgesamt enttäuscht, weil wir über eine Stunde gewartet haben."
},
{
"s": "<m>Ich erwarte, dass</m> …",
"erkl": "Klare Forderung.",
"bsp": "Ich erwarte, dass das auf der Rechnung berücksichtigt wird."
}
]
},
{
"funktion": "Als Gastgeber reagieren",
"farbe": "gold",
"items": [
{
"s": "<m>Das hätte nicht passieren dürfen.</m>",
"erkl": "Fehler anerkennen.",
"bsp": "Das hätte nicht passieren dürfen – ich entschuldige mich."
},
{
"s": "<m>Was können wir tun, damit</m> …?",
"erkl": "Lösung anbieten.",
"bsp": "Was können wir tun, damit Sie zufrieden sind?"
},
{
"s": "<m>Selbstverständlich geht</m> … <m>aufs Haus.</m>",
"erkl": "Entschädigung.",
"bsp": "Selbstverständlich gehen die Getränke aufs Haus."
}
]
},
{
"funktion": "Bewerten und empfehlen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Was mich besonders überzeugt hat, war</m> …",
"erkl": "Positives hervorheben.",
"bsp": "Was mich besonders überzeugt hat, war die kreative Küche."
},
{
"s": "<m>Einziger Kritikpunkt:</m> …",
"erkl": "Fair kritisieren.",
"bsp": "Einziger Kritikpunkt: Es war ziemlich laut."
},
{
"s": "<m>Alles in allem</m> …",
"erkl": "Fazit ziehen.",
"bsp": "Alles in allem ein gelungener Abend."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Das",
"nomen"
],
[
"hätte",
"verb"
],
[
"nicht",
""
],
[
"passieren",
""
],
[
"dürfen.",
"verb"
]
],
"regel": "Konjunktiv II der Vergangenheit mit Modalverb."
},
{
"satz": [
[
"Ich erwarte,",
"pron"
],
[
"dass",
"pron"
],
[
"das",
"nomen"
],
[
"berücksichtigt",
""
],
[
"wird.",
"verb"
]
],
"regel": "Passiv im Nebensatz: wird am Ende."
}
],
"saetze": [
{
"teile": [
[
"Wir würden gern wissen,",
"pron"
],
[
"ob",
"pron"
],
[
"Sie",
"nomen"
],
[
"einen Raum",
""
],
[
"haben.",
"verb"
]
],
"hilfe": "ob: Verb am Ende"
},
{
"teile": [
[
"Wir waren enttäuscht,",
"pron"
],
[
"weil",
"pron"
],
[
"wir",
"nomen"
],
[
"lange",
""
],
[
"gewartet haben.",
"verb"
]
],
"hilfe": "Perfekt im Nebensatz"
},
{
"teile": [
[
"Wäre",
"verb"
],
[
"es",
"nomen"
],
[
"denkbar,",
""
],
[
"ein Menü",
""
],
[
"zusammenzustellen?",
"verb"
]
],
"hilfe": "zu-Infinitiv trennbar: zusammenzustellen"
},
{
"teile": [
[
"Was",
"pron"
],
[
"können",
"verb"
],
[
"wir",
"nomen"
],
[
"tun,",
""
],
[
"damit",
"pron"
],
[
"Sie",
"nomen"
],
[
"zufrieden",
""
],
[
"sind?",
"verb"
]
],
"hilfe": "damit: Verb am Ende"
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
"situation": "Nach einem misslungenen Abend spricht eine Kundin mit dem Restaurantleiter.",
"zeilen": [
{
"wer": "A",
"t": "Guten Abend. <m>Ich möchte Ihnen gern eine Rückmeldung geben.</m>"
},
{
"wer": "B",
"t": "Natürlich, bitte."
},
{
"wer": "A",
"t": "<m>Wir waren insgesamt enttäuscht, weil</m> wir trotz Reservierung 40 Minuten auf unseren Tisch gewartet haben."
},
{
"wer": "B",
"t": "<m>Das hätte nicht passieren dürfen.</m> Wir haben heute leider zwei Krankmeldungen."
},
{
"wer": "A",
"t": "Das verstehe ich, aber <m>ich erwarte, dass</m> man uns wenigstens informiert."
},
{
"wer": "B",
"t": "Da haben Sie völlig recht. <m>Was können wir tun, damit</m> Sie den Abend trotzdem positiv in Erinnerung behalten?"
},
{
"wer": "A",
"t": "Ein Hinweis beim nächsten Mal würde schon helfen."
},
{
"wer": "B",
"t": "<m>Selbstverständlich geht</m> der Nachtisch <m>aufs Haus.</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Welche Konditionen ___ Sie für Gruppen?",
"loes": "bieten"
},
{
"wer": "B",
"t": "Ab 20 Personen gibt es ein ___ Menü.",
"loes": "festes"
},
{
"wer": "A",
"t": "Wäre es ___, ein veganes Menü anzubieten?",
"loes": "denkbar"
},
{
"wer": "A",
"t": "Wir waren enttäuscht, weil wir lange gewartet ___.",
"loes": "haben"
},
{
"wer": "B",
"t": "Das hätte nicht passieren ___.",
"loes": "dürfen"
},
{
"wer": "B",
"t": "Selbstverständlich geht das aufs ___.",
"loes": "Haus"
}
]
},
"wassagen": [
{
"situation": "Du willst eine Beschwerde diplomatisch beginnen.",
"o": [
"„Das war der schlechteste Abend meines Lebens!“",
"„Ich möchte Ihnen gern eine Rückmeldung zu unserem Abend geben.“",
"„Ich zahle nicht.“"
],
"r": 1,
"warum": "Diplomatisch einsteigen – dann ist die Gegenseite offen."
},
{
"situation": "Als Restaurantleiter: Ein Gast ist zu Recht verärgert.",
"o": [
"„Das passiert halt.“",
"„Das hätte nicht passieren dürfen. Was können wir tun, damit Sie zufrieden sind?“",
"„Dann gehen Sie doch woanders hin.“"
],
"r": 1,
"warum": "Fehler anerkennen + Lösung anbieten."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die Firmenweihnachtsfeier",
"bild": "bilder/wort-ki/reservierung.webp",
"a": "Du organisierst die Feier für 35 Kollegen: Budget 40 € pro Person, viele Vegetarier, eine Glutenallergie.",
"b": "Du leitest das Restaurant und verhandelst Konditionen.",
"ziel": "Ein Angebot, das alle Wünsche und das Budget erfüllt.",
"hilfe": [
"Welche Konditionen bieten Sie …?",
"Wäre es denkbar, …?",
"Ich könnte Ihnen … anbieten."
],
"c": "Du bist der Chef von A und hast eigene Wünsche (Rede, Musik).",
"wendung": "Das Restaurant verlangt eine Anzahlung von 50 Prozent."
},
{
"titel": "Der verpatzte Jahrestag",
"bild": "bilder/dialog/essen-reklamieren.jpg",
"a": "Dein Jahrestag: falscher Tisch, kaltes Essen, unfreundliche Bedienung. Du beschwerst dich professionell.",
"b": "Du bist der Restaurantleiter und rettest die Situation.",
"ziel": "Eine ehrliche Entschuldigung und eine faire Entschädigung.",
"hilfe": [
"Wir waren enttäuscht, weil …",
"Das hätte nicht passieren dürfen.",
"Was können wir tun, damit …?"
],
"c": "Du bist die Kellnerin, die überfordert war.",
"wendung": "A hat schon eine schlechte Online-Bewertung geschrieben."
},
{
"titel": "Restaurantkritik",
"bild": "bilder/wort-ki/restaurant.webp",
"a": "Du bist Gastrokritikerin und interviewst die Besitzerin.",
"b": "Du besitzt ein kleines Restaurant und erklärst Personalnot und Preise.",
"ziel": "Ein faires Bild des Restaurants.",
"hilfe": [
"Was mich überzeugt hat, war …",
"Einziger Kritikpunkt: …",
"Alles in allem …"
],
"c": "Du bist Stammgast und erzählst deine Sicht.",
"wendung": "Die Besitzerin erzählt, dass sie überlegt zu schließen."
}
],
"fragen": [
{
"q": "Sollten Restaurants Gäste ohne Reservierung abweisen dürfen, wenn noch Platz ist?",
"bsp": "<m>Ich halte das für nachvollziehbar</m>, wenn der Tisch später reserviert ist – sonst nicht.",
"folge": [
"Was ärgert dich an Restaurants?",
"Wie sollten sie mit No-Shows umgehen?"
],
"antw": [
"Ich halte das für …",
"Unter der Bedingung, dass …",
"Andererseits …"
]
},
{
"q": "Sind Online-Bewertungen fair gegenüber Restaurants?",
"bsp": "Nicht immer. <m>Wir waren</m> einmal <m>enttäuscht</m>, haben aber trotzdem fair bewertet – viele schreiben nur aus Wut.",
"folge": [
"Schreibst du selbst Bewertungen?",
"Liest du sie vorher?"
],
"antw": [
"Nicht immer, weil …",
"Viele schreiben …",
"Fair wäre …"
]
},
{
"q": "Wie sollte ein Restaurant auf eine Beschwerde reagieren?",
"bsp": "<m>Das hätte nicht passieren dürfen</m> – das sollte man zuerst sagen. Dann eine echte Lösung anbieten.",
"folge": [
"Was ist eine gute Lösung?",
"Was ist eine schlechte Reaktion?"
],
"antw": [
"Zuerst sollte man …",
"Eine gute Lösung wäre …",
"Auf keinen Fall …"
]
}
],
"challenge": [
{
"frage": "Sprich 90 Sekunden als Restaurantkritiker über ein Restaurant deiner Wahl.",
"hilfe": [
"Was mich überzeugt hat …",
"Einziger Kritikpunkt …",
"Alles in allem …"
]
},
{
"frage": "Diskutiere 90 Sekunden: Warum haben so viele Restaurants Personalprobleme?",
"hilfe": [
"Ein Grund ist …",
"Hinzu kommt …",
"Lösungen wären …"
]
}
],
"mission": {
"titel": "Deine Mission im Restaurant",
"aufgaben": [
"Gib nach dem Essen eine ehrliche Rückmeldung: „Ich möchte Ihnen gern eine Rückmeldung geben.“",
"Frag nach Konditionen für eine Gruppe oder Feier.",
"Schreib eine kurze, faire Bewertung auf Deutsch und bring sie mit."
],
"satz": "Erzähl uns nächstes Mal: Wie hat das Restaurant reagiert?"
}
}
},
"sp-friseur": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie oft gehst du zum Friseur?",
"bsp": "Ich gehe alle zwei Monate. Ich sage immer: <m>Nur die Spitzen schneiden, bitte.</m>",
"folge": [
"Wie viel kostet es bei dir?",
"Schneidest du selbst?"
],
"achtung": "alle + Zeit: <m>alle</m> zwei Monate.",
"bild": "bilder/dialog/friseur.jpg"
},
{
"f": "Du willst einen Termin beim Friseur. Was sagst du am Telefon?",
"bsp": "<m>Ich möchte einen Termin machen.</m> <m>Haben Sie morgen Zeit?</m>",
"folge": [
"Welche Uhrzeit passt dir?",
"Was machst du, wenn es keinen Termin gibt?"
],
"achtung": "<m>Geht es auch um</m> 10 Uhr? – Uhrzeit mit um.",
"bild": "bilder/wort/termin.jpg"
}
],
"dialog": [
{
"f": "Möchtest du einmal eine ganz neue Haarfarbe? Welche?",
"bsp": "Ja, vielleicht Rot! Beim Friseur sage ich: <m>So wie auf dem Foto.</m>",
"folge": [
"Was sagt deine Familie dazu?",
"Hast du schon mal etwas Verrücktes probiert?"
],
"achtung": "So <m>wie</m> auf dem Foto = gleich.",
"bild": "bilder/dialog/friseur.jpg"
}
],
"luecken": []
},
"titel": "Beim Friseur",
"emoji": "💇",
"intro": "Einen Termin machen, genau sagen, was man möchte, und auch mal sagen, dass es nicht gefällt.",
"titelBild": "bilder/dialog/friseur.jpg",
"titelZuruf": "Wie hätten Sie es gern?",
"einstieg": {
"bild": "bilder/dialog/friseur.jpg",
"frage": "Warst du in Deutschland schon beim Friseur?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzähl kurz: Warst du zufrieden? Was war schwer zu erklären?"
},
"wortfeld": [
{
"w": "der Friseur",
"bild": "bilder/dialog/friseur.jpg",
"bsp": "Ich gehe morgen zum Friseur."
},
{
"w": "der Termin",
"bild": "bilder/wort/termin.jpg",
"bsp": "Ich möchte einen Termin machen."
},
{
"w": "schneiden",
"bild": "bilder/wort/schneiden.jpg",
"bsp": "Bitte nur die Spitzen schneiden."
},
{
"w": "föhnen",
"bild": "bilder/wort-ki/foehnen.webp",
"bsp": "Soll ich die Haare föhnen?"
},
{
"w": "kurz / lang",
"bild": "bilder/lesen/friseur.webp",
"bsp": "Ich möchte die Haare kürzer."
},
{
"w": "waschen",
"bild": "bilder/dialog/friseur.jpg",
"bsp": "Waschen, schneiden, föhnen – das kostet 45 Euro."
},
{
"w": "die Farbe",
"bild": "bilder/lesen/friseur.webp",
"bsp": "Ich möchte eine neue Farbe."
},
{
"w": "der Spiegel",
"bild": "bilder/dialog/friseur.jpg",
"bsp": "Schauen Sie mal in den Spiegel!"
}
],
"redemittel": [
{
"funktion": "Einen Termin machen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich möchte einen Termin machen.</m>",
"erkl": "Am Telefon oder vor Ort.",
"bsp": "Guten Tag, ich möchte einen Termin machen."
},
{
"s": "<m>Haben Sie</m> morgen <m>Zeit?</m>",
"erkl": "Nach einem Tag fragen.",
"bsp": "Haben Sie am Samstag Zeit?"
},
{
"s": "<m>Geht es auch</m> um 10 Uhr?",
"erkl": "Andere Uhrzeit vorschlagen.",
"bsp": "Geht es auch am Nachmittag?"
}
]
},
{
"funktion": "Sagen, was man möchte",
"farbe": "gold",
"items": [
{
"s": "<m>Nur</m> die Spitzen <m>schneiden, bitte.</m>",
"erkl": "Nur ein bisschen kürzer.",
"bsp": "Nur die Spitzen schneiden, bitte."
},
{
"s": "<m>Ein bisschen kürzer, bitte.</m>",
"erkl": "Nicht zu viel.",
"bsp": "Hinten ein bisschen kürzer, bitte."
},
{
"s": "<m>So wie</m> auf dem Foto.",
"erkl": "Ein Foto zeigen hilft!",
"bsp": "Ich möchte die Haare so wie auf diesem Foto."
}
]
},
{
"funktion": "Während des Schneidens",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ist das so gut?</m>",
"erkl": "Der Friseur fragt.",
"bsp": "Ist die Länge so gut?"
},
{
"s": "<m>Ja, perfekt!</m> / <m>Noch ein bisschen kürzer.</m>",
"erkl": "Antworten.",
"bsp": "Noch ein bisschen kürzer, bitte."
},
{
"s": "<m>Das Wasser ist zu heiß.</m>",
"erkl": "Etwas ist unangenehm.",
"bsp": "Entschuldigung, das Wasser ist zu heiß."
}
]
},
{
"funktion": "Bezahlen und gehen",
"farbe": "rot",
"items": [
{
"s": "<m>Was kostet das?</m>",
"erkl": "Nach dem Preis fragen.",
"bsp": "Was kostet Waschen und Schneiden?"
},
{
"s": "<m>Es gefällt mir sehr gut!</m>",
"erkl": "Zufrieden sein.",
"bsp": "Danke, es gefällt mir sehr gut!"
},
{
"s": "<m>Bis zum nächsten Mal!</m>",
"erkl": "Freundlich gehen.",
"bsp": "Danke und bis zum nächsten Mal!"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"einen Termin",
""
],
[
"machen.",
"verb"
]
],
"regel": "möchte + Infinitiv am Ende."
},
{
"satz": [
[
"Haben",
"verb"
],
[
"Sie",
"nomen"
],
[
"morgen",
""
],
[
"Zeit?",
""
]
],
"regel": "Ja/Nein-Frage: Verb zuerst."
}
],
"saetze": [
{
"teile": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"die Haare",
""
],
[
"kürzer.",
""
]
],
"hilfe": "möchte + Wunsch"
},
{
"teile": [
[
"Geht",
"verb"
],
[
"es",
"nomen"
],
[
"auch",
""
],
[
"um 10 Uhr?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Es",
"nomen"
],
[
"gefällt",
"verb"
],
[
"mir",
""
],
[
"sehr gut.",
""
]
],
"hilfe": "gefallen + mir"
},
{
"teile": [
[
"Können",
"verb"
],
[
"Sie",
"nomen"
],
[
"die Spitzen",
""
],
[
"schneiden?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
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
"situation": "Sara geht zum Friseur.",
"zeilen": [
{
"wer": "B",
"t": "Hallo! Was darf es sein?"
},
{
"wer": "A",
"t": "Ich habe einen Termin um 11 Uhr. Waschen und schneiden, bitte."
},
{
"wer": "B",
"t": "Wie kurz möchten Sie es?"
},
{
"wer": "A",
"t": "<m>Nur die Spitzen schneiden, bitte.</m> Ungefähr zwei Zentimeter."
},
{
"wer": "B",
"t": "… So, <m>ist das so gut?</m>"
},
{
"wer": "A",
"t": "<m>Noch ein bisschen kürzer</m>, bitte. – Ja, perfekt!"
},
{
"wer": "B",
"t": "Das macht 38 Euro."
},
{
"wer": "A",
"t": "<m>Es gefällt mir sehr gut!</m> Danke und <m>bis zum nächsten Mal!</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte einen ___ machen.",
"loes": "Termin"
},
{
"wer": "B",
"t": "Haben Sie am Freitag ___?",
"loes": "Zeit"
},
{
"wer": "A",
"t": "Nur die ___ schneiden, bitte.",
"loes": "Spitzen"
},
{
"wer": "B",
"t": "Ist das so ___?",
"loes": "gut"
},
{
"wer": "A",
"t": "Ein bisschen ___, bitte.",
"loes": "kürzer"
},
{
"wer": "A",
"t": "Es ___ mir sehr gut!",
"loes": "gefällt"
}
],
"woerter": [
"Termin",
"Zeit",
"Spitzen",
"gut",
"kürzer",
"gefällt"
]
},
"wassagen": [
{
"situation": "Du willst die Haare nur ein bisschen kürzer.",
"o": [
"„Alles weg!“",
"„Nur die Spitzen schneiden, bitte.“",
"„Haare kurz kurz.“"
],
"r": 1,
"warum": "Nur die Spitzen = nur ein bisschen."
},
{
"situation": "Du willst eine Frisur wie auf deinem Handyfoto.",
"o": [
"„So wie auf dem Foto, bitte.“",
"„Mach das!“",
"„Foto Haare.“"
],
"r": 0,
"warum": "Ein Foto zeigen ist immer eine gute Idee."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Termin am Telefon",
"bild": "bilder/wort/termin.jpg",
"a": "Du rufst beim Friseur an und willst einen Termin für Samstag.",
"b": "Du arbeitest beim Friseur. Am Samstag ist nur noch um 8 Uhr frei.",
"ziel": "Beide haben einen Termin.",
"hilfe": [
"Ich möchte einen Termin machen.",
"Haben Sie am … Zeit?",
"Geht es auch um …?",
"Auf welchen Namen?"
],
"beispiel": [
{
"wer": "A",
"t": "Guten Tag, ich möchte einen Termin machen."
},
{
"wer": "B",
"t": "Gern. Wann möchten Sie kommen?"
},
{
"wer": "A",
"t": "Haben Sie am Samstag Zeit?"
},
{
"wer": "B",
"t": "Ja, um 8 Uhr."
}
],
"c": "Du bist die Freundin von A und willst auch einen Termin.",
"wendung": "Der Friseur hat am Samstag doch geschlossen."
},
{
"titel": "Eine neue Frisur",
"bild": "bilder/dialog/friseur.jpg",
"a": "Du willst eine neue Frisur und zeigst ein Foto.",
"b": "Du bist Friseurin. Du berätst und fragst genau nach.",
"ziel": "A ist am Ende zufrieden.",
"hilfe": [
"So wie auf dem Foto, bitte.",
"Wie kurz möchten Sie es?",
"Ist das so gut?",
"Es gefällt mir!"
],
"c": "Du bist eine Kundin und gibst Tipps.",
"wendung": "Die Haare von A sind zu kurz für die Frisur auf dem Foto."
},
{
"titel": "Es gefällt mir nicht",
"bild": "bilder/lesen/friseur.webp",
"a": "Deine Haare sind zu kurz geworden. Sag es freundlich.",
"b": "Du bist Friseur und entschuldigst dich. Biete etwas an.",
"ziel": "Eine Lösung, mit der A zufrieden ist.",
"hilfe": [
"Das ist leider zu kurz.",
"Das tut mir leid.",
"Ich kann …",
"Einverstanden."
],
"c": "Du bist der Chef vom Salon.",
"wendung": "A hat heute Abend eine Hochzeit."
}
],
"fragen": [
{
"q": "Wie oft gehst du zum Friseur – und was kostet das?",
"bsp": "Ich gehe <m>alle zwei Monate</m> zum Friseur. Es kostet ungefähr 30 Euro.",
"folge": [
"Ist das teuer?",
"Schneidest du manchmal selbst?"
],
"antw": [
"Ich gehe alle … zum Friseur.",
"Es kostet …",
"Ich schneide (nie) selbst."
]
},
{
"q": "Welche Frisur hattest du als Kind?",
"bsp": "Als Kind hatte ich <m>lange Haare</m> mit einem Zopf. Jetzt habe ich kurze Haare.",
"folge": [
"Hast du ein Foto?",
"Welche Frisur willst du nie wieder?"
],
"antw": [
"Als Kind hatte ich …",
"Jetzt habe ich …",
"Nie wieder …"
]
},
{
"q": "Was sagst du beim Friseur, damit er versteht, was du willst?",
"bsp": "Ich zeige ein <m>Foto</m> und sage: „Nur die Spitzen, bitte.“",
"folge": [
"Was passiert, wenn du nichts sagst?",
"Warst du schon mal unzufrieden?"
],
"antw": [
"Ich zeige …",
"Ich sage: …",
"Einmal …"
]
}
],
"challenge": [
{
"frage": "Beschreib 90 Sekunden deine Traumfrisur.",
"hilfe": [
"lang / kurz",
"die Farbe",
"Ich möchte …",
"Das passt zu mir, weil …"
]
},
{
"frage": "Erzähl von einem lustigen oder schlimmen Besuch beim Friseur.",
"hilfe": [
"Einmal …",
"Der Friseur hat …",
"Danach …"
]
}
],
"mission": {
"titel": "Deine Mission beim Friseur",
"aufgaben": [
"Mach einen Termin am Telefon: „Ich möchte einen Termin machen. Haben Sie morgen Zeit?“",
"Sag genau, was du willst: „Ein bisschen kürzer, bitte.“",
"Frag am Ende: „Was kostet das?“"
],
"satz": "Erzähl uns nächstes Mal: Bist du zufrieden mit deiner Frisur?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie wichtig ist dir deine Frisur?",
"bsp": "Sehr wichtig. <m>Ich hätte gern</m> mehr Volumen, aber meine Haare sind sehr dünn.",
"folge": [
"Wie lange brauchst du morgens?",
"Was würdest du gern ändern?"
],
"achtung": "Konjunktiv II für Wünsche: Ich <m>hätte gern</m> …",
"bild": "bilder/dialog/friseur.jpg"
},
{
"f": "Du musst deinen Friseurtermin verschieben. Was sagst du?",
"bsp": "<m>Ich müsste meinen Termin leider verschieben.</m> <m>Hätten Sie nächste Woche noch etwas frei?</m>",
"folge": [
"Warum verschiebst du?",
"Sagst du rechtzeitig ab?"
],
"achtung": "<m>müsste</m>, <m>hätten</m> = höflich.",
"bild": "bilder/dialog/friseur.jpg"
}
],
"dialog": [
{
"f": "Was machst du, wenn dir die neue Frisur nicht gefällt?",
"bsp": "Ich gehe zurück und sage: <m>Könnten Sie an der Seite noch etwas wegnehmen?</m>",
"folge": [
"Traust du dich, das zu sagen?",
"Was hat Herr Brandt falsch gemacht?"
],
"achtung": "<m>Könnten Sie</m> … + Infinitiv am Ende?",
"bild": "bilder/dialog/friseur.jpg"
}
],
"luecken": []
},
"titel": "Beim Friseur",
"emoji": "💇",
"intro": "Einen Termin machen, genau sagen, was man möchte, und auch mal sagen, dass es nicht gefällt.",
"titelBild": "bilder/dialog/friseur.jpg",
"titelZuruf": "Wie hätten Sie es gern?",
"einstieg": {
"bild": "bilder/dialog/friseur.jpg",
"frage": "Warst du in Deutschland schon beim Friseur?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzähl kurz: Warst du zufrieden? Was war schwer zu erklären?"
},
"wortfeld": [
{
"w": "der Stufenschnitt",
"bild": "bilder/lesen/friseur.webp",
"bsp": "Ein Stufenschnitt gibt den Haaren mehr Volumen."
},
{
"w": "die Strähnchen",
"bild": "bilder/dialog/friseur.jpg",
"bsp": "Ich hätte gern ein paar helle Strähnchen."
},
{
"w": "der Pony",
"bild": "bilder/lesen/friseur.webp",
"bsp": "Soll der Pony gerade oder seitlich sein?"
},
{
"w": "nachschneiden",
"bild": "bilder/wort/schneiden.jpg",
"bsp": "Könnten Sie hinten noch etwas nachschneiden?"
},
{
"w": "die Beratung",
"bild": "bilder/dialog/friseur.jpg",
"bsp": "Die Beratung beim Friseur ist kostenlos."
},
{
"w": "föhnen",
"bild": "bilder/wort-ki/foehnen.webp",
"bsp": "Wenn Sie die Haare selbst föhnen, wird es günstiger."
},
{
"w": "absagen",
"bild": "bilder/wort/termin.jpg",
"bsp": "Bitte sagen Sie den Termin 24 Stunden vorher ab."
},
{
"w": "der Preis",
"bild": "bilder/wort/kasse.jpg",
"bsp": "Der Preis hängt von der Haarlänge ab."
}
],
"redemittel": [
{
"funktion": "Termin ändern",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich müsste meinen Termin leider verschieben.</m>",
"erkl": "Höflich verschieben.",
"bsp": "Ich müsste meinen Termin am Freitag leider verschieben."
},
{
"s": "<m>Hätten Sie</m> nächste Woche <m>noch etwas frei?</m>",
"erkl": "Nach freien Terminen fragen.",
"bsp": "Hätten Sie Donnerstagabend noch etwas frei?"
},
{
"s": "<m>Ich muss leider absagen.</m>",
"erkl": "Termin absagen.",
"bsp": "Ich muss den Termin leider absagen – ich bin krank."
}
]
},
{
"funktion": "Wünsche genau beschreiben",
"farbe": "gold",
"items": [
{
"s": "<m>Ich hätte gern etwas</m> mehr Volumen.",
"erkl": "Ziel beschreiben.",
"bsp": "Ich hätte gern etwas Pflegeleichtes."
},
{
"s": "<m>Was würden Sie mir bei meinem Haartyp empfehlen?</m>",
"erkl": "Um Rat bitten.",
"bsp": "Was würden Sie mir bei lockigen Haaren empfehlen?"
},
{
"s": "<m>Bitte nicht kürzer als</m> schulterlang.",
"erkl": "Grenze setzen.",
"bsp": "Bitte nicht kürzer als bis zum Kinn."
}
]
},
{
"funktion": "Rückmeldung geben",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Könnten Sie</m> an der Seite <m>noch etwas wegnehmen?</m>",
"erkl": "Korrektur wünschen.",
"bsp": "Könnten Sie am Pony noch etwas wegnehmen?"
},
{
"s": "<m>Das ist genau, was ich wollte.</m>",
"erkl": "Sehr zufrieden.",
"bsp": "Super, das ist genau, was ich wollte."
},
{
"s": "<m>Ehrlich gesagt hatte ich mir das anders vorgestellt.</m>",
"erkl": "Höfliche Kritik.",
"bsp": "Ehrlich gesagt hatte ich mir die Farbe anders vorgestellt."
}
]
},
{
"funktion": "Preis klären",
"farbe": "rot",
"items": [
{
"s": "<m>Was würde das ungefähr kosten?</m>",
"erkl": "Vorher fragen.",
"bsp": "Was würden Strähnchen ungefähr kosten?"
},
{
"s": "<m>Ist das Föhnen im Preis inbegriffen?</m>",
"erkl": "Was ist dabei?",
"bsp": "Ist die Haarwäsche im Preis inbegriffen?"
},
{
"s": "<m>Kann ich auch mit Karte zahlen?</m>",
"erkl": "Zahlungsart.",
"bsp": "Kann ich auch mit Karte zahlen?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"müsste",
"verb"
],
[
"meinen Termin",
""
],
[
"leider",
""
],
[
"verschieben.",
"verb"
]
],
"regel": "Konjunktiv II macht es höflicher."
},
{
"satz": [
[
"Könnten",
"verb"
],
[
"Sie",
"nomen"
],
[
"an der Seite",
""
],
[
"noch etwas",
""
],
[
"wegnehmen?",
"verb"
]
],
"regel": "trennbares Verb im Infinitiv: wegnehmen."
}
],
"saetze": [
{
"teile": [
[
"Hätten",
"verb"
],
[
"Sie",
"nomen"
],
[
"nächste Woche",
""
],
[
"noch etwas",
""
],
[
"frei?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Was",
"pron"
],
[
"würden",
"verb"
],
[
"Sie",
"nomen"
],
[
"mir",
""
],
[
"empfehlen?",
"verb"
]
],
"hilfe": "würden … empfehlen"
},
{
"teile": [
[
"Ist",
"verb"
],
[
"das Föhnen",
"nomen"
],
[
"im Preis",
""
],
[
"inbegriffen?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"hatte",
"verb"
],
[
"mir",
""
],
[
"das",
""
],
[
"anders",
""
],
[
"vorgestellt.",
"verb"
]
],
"hilfe": "Plusquamperfekt"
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
"situation": "Herr Brandt will nach Jahren eine neue Frisur.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag! <m>Was würden Sie mir bei meinem Haartyp empfehlen?</m> Ich will mal etwas Neues."
},
{
"wer": "B",
"t": "Sie haben schöne dicke Haare. Ein moderner Kurzhaarschnitt würde gut passen."
},
{
"wer": "A",
"t": "Gern, aber <m>bitte nicht kürzer als</m> drei Zentimeter oben."
},
{
"wer": "B",
"t": "Kein Problem. Föhnen Sie selbst oder soll ich?"
},
{
"wer": "A",
"t": "<m>Ist das Föhnen im Preis inbegriffen?</m>"
},
{
"wer": "B",
"t": "Ja. … So, wie gefällt es Ihnen?"
},
{
"wer": "A",
"t": "<m>Könnten Sie</m> an der Seite <m>noch etwas wegnehmen?</m> … Perfekt, <m>das ist genau, was ich wollte.</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich müsste meinen Termin leider ___.",
"loes": "verschieben"
},
{
"wer": "B",
"t": "Kein Problem. Wann ___ es Ihnen?",
"loes": "passt"
},
{
"wer": "A",
"t": "Hätten Sie Donnerstag noch etwas ___?",
"loes": "frei"
},
{
"wer": "A",
"t": "Bitte nicht kürzer ___ schulterlang.",
"loes": "als"
},
{
"wer": "B",
"t": "Ist das so in ___?",
"loes": "Ordnung"
},
{
"wer": "A",
"t": "Könnten Sie am Pony noch etwas ___?",
"loes": "wegnehmen"
}
],
"woerter": [
"verschieben",
"passt",
"frei",
"als",
"Ordnung",
"wegnehmen"
]
},
"wassagen": [
{
"situation": "Du kannst morgen nicht kommen.",
"o": [
"„Ich komme nicht.“",
"„Ich müsste meinen Termin leider verschieben. Hätten Sie Freitag noch etwas frei?“",
"„Termin weg.“"
],
"r": 1,
"warum": "Höflich verschieben + Alternative fragen."
},
{
"situation": "Die Farbe gefällt dir nicht. Was sagst du?",
"o": [
"„Hässlich!“",
"„Ehrlich gesagt hatte ich mir die Farbe anders vorgestellt.“",
"„Ich zahle nicht.“"
],
"r": 1,
"warum": "Ehrlich, aber höflich."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Neuer Look vor dem Vorstellungsgespräch",
"bild": "bilder/dialog/friseur.jpg",
"a": "Du hast nächste Woche ein Vorstellungsgespräch und willst professionell aussehen.",
"b": "Du bist Friseurin und berätst ehrlich.",
"ziel": "Eine Frisur, die zu A und zum Job passt.",
"hilfe": [
"Was würden Sie mir empfehlen?",
"Bitte nicht kürzer als …",
"Das steht Ihnen bestimmt gut."
],
"c": "Du bist eine Freundin, die mitgekommen ist und eine Meinung hat.",
"wendung": "B schlägt eine auffällige Farbe vor – A ist unsicher."
},
{
"titel": "Der Preis ist höher",
"bild": "bilder/wort/kasse.jpg",
"a": "Du zahlst – der Preis ist 20 Euro höher als gedacht.",
"b": "Du erklärst den Preis (Langhaar-Zuschlag, Pflege).",
"ziel": "Eine faire Lösung.",
"hilfe": [
"Was würde das ungefähr kosten?",
"Das hat mir niemand gesagt.",
"Das steht in der Preisliste."
],
"c": "Du bist die Chefin und kommst dazu.",
"wendung": "A hat vorher am Telefon einen anderen Preis gehört."
},
{
"titel": "Termin verschieben",
"bild": "bilder/wort/termin.jpg",
"a": "Du musst deinen Termin heute kurzfristig verschieben.",
"b": "Du arbeitest im Salon. Kurzfristige Absagen kosten eigentlich Geld.",
"ziel": "Eine Lösung für alle.",
"hilfe": [
"Ich müsste meinen Termin verschieben.",
"Hätten Sie … noch etwas frei?",
"Bei kurzfristigen Absagen …"
],
"c": "Du bist ein anderer Kunde, der einen freien Termin sucht.",
"wendung": "C kann genau zur Zeit von A kommen."
}
],
"fragen": [
{
"q": "Würdest du einmal etwas ganz Neues ausprobieren – Farbe oder kurze Haare?",
"bsp": "Ja, ich würde gern <m>blond</m> probieren. Aber ich habe Angst, dass es nicht passt.",
"folge": [
"Was hält dich zurück?",
"Wer würde dich beraten?"
],
"antw": [
"Ich würde gern …",
"Aber ich habe Angst, dass …",
"Vielleicht …"
]
},
{
"q": "Ist ein Friseur in Deutschland teurer als in deinem Land?",
"bsp": "Ja, viel teurer. In meinem Land zahle ich <m>nur 10 Euro</m>, hier über 40.",
"folge": [
"Lohnt sich der Preis?",
"Gehst du im Urlaub zum Friseur?"
],
"antw": [
"Hier zahle ich …, bei uns …",
"Der Preis lohnt sich (nicht), weil …",
"Im Urlaub …"
]
},
{
"q": "Wie sagst du dem Friseur höflich, dass dir etwas nicht gefällt?",
"bsp": "Ich sage: „<m>Könnten Sie an der Seite noch etwas wegnehmen?</m>“ – nicht: „Das ist schlecht.“",
"folge": [
"Fällt dir das leicht?",
"Was machst du, wenn es schon zu kurz ist?"
],
"antw": [
"Könnten Sie …?",
"Mir wäre lieber, wenn …",
"Ich würde nicht sagen …"
]
}
],
"challenge": [
{
"frage": "Beschreibe 90 Sekunden genau, wie du deine Haare gern hättest.",
"hilfe": [
"Ich hätte gern …",
"Bitte nicht …",
"Ein bisschen …"
]
},
{
"frage": "Erzähl 90 Sekunden, wie sich Mode und Frisuren in deinem Leben verändert haben.",
"hilfe": [
"Früher …",
"Heute …",
"Ich finde …"
]
}
],
"mission": {
"titel": "Deine Mission beim Friseur",
"aufgaben": [
"Lass dich beraten: „Was würden Sie mir bei meinem Haartyp empfehlen?“",
"Verschieb einen Termin höflich am Telefon.",
"Gib eine genaue Grenze an: „Bitte nicht kürzer als …“"
],
"satz": "Erzähl uns nächstes Mal: Was hat dir der Friseur empfohlen?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Beschreib deine Traumfrisur.",
"bsp": "<m>Mir schwebt etwas vor, das</m> modern, aber pflegeleicht ist. <m>Entscheidend ist für mich, dass</m> ich morgens schnell fertig bin.",
"folge": [
"Würdest du dafür viel bezahlen?",
"Wer berät dich?"
],
"achtung": "<m>Mir schwebt … vor</m> = ich stelle mir vor.",
"bild": "bilder/dialog/friseur.jpg"
},
{
"f": "Die Farbe ist ganz anders als besprochen. Was sagst du?",
"bsp": "<m>Ich muss gestehen, dass ich nicht ganz zufrieden bin.</m> <m>Das entspricht leider nicht dem, was wir besprochen hatten.</m>",
"folge": [
"Was verlangst du?",
"Wie bleibst du höflich?"
],
"achtung": "erst Gefühl, dann Fakt – ruhig bleiben.",
"bild": "bilder/dialog/friseur.jpg"
}
],
"dialog": [
{
"f": "Nachbesserung oder Geld zurück – was würdest du verlangen?",
"bsp": "<m>Wie könnten wir das korrigieren?</m> Ich würde zuerst eine Nachbesserung probieren, weil ich die Friseurin mag.",
"folge": [
"Wann willst du das Geld zurück?",
"Gehst du danach noch hin?"
],
"achtung": "Lösung als Frage: <m>Wie könnten wir …?</m>",
"bild": "bilder/dialog/friseur.jpg"
}
],
"luecken": []
},
"titel": "Beim Friseur",
"emoji": "💇",
"intro": "Einen Termin machen, genau sagen, was man möchte, und auch mal sagen, dass es nicht gefällt.",
"titelBild": "bilder/dialog/friseur.jpg",
"titelZuruf": "Wie hätten Sie es gern?",
"einstieg": {
"bild": "bilder/dialog/friseur.jpg",
"frage": "Warst du in Deutschland schon beim Friseur?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzähl kurz: Warst du zufrieden? Was war schwer zu erklären?"
},
"wortfeld": [
{
"w": "die Typberatung",
"bild": "bilder/dialog/friseur.jpg",
"bsp": "Bei der Typberatung wird analysiert, welche Farben einem stehen."
},
{
"w": "pflegeleicht",
"bild": "bilder/lesen/friseur.webp",
"bsp": "Ich brauche eine pflegeleichte Frisur, die morgens schnell geht."
},
{
"w": "die Haarstruktur",
"bild": "bilder/lesen/friseur.webp",
"bsp": "Je nach Haarstruktur halten Farben unterschiedlich lange."
},
{
"w": "das Ausfallhonorar",
"bild": "bilder/wort/termin.jpg",
"bsp": "Für nicht abgesagte Termine wird ein Ausfallhonorar berechnet."
},
{
"w": "die Nachbesserung",
"bild": "bilder/wort/schneiden.jpg",
"bsp": "Die Nachbesserung innerhalb einer Woche ist kostenlos."
},
{
"w": "das Selbstbewusstsein",
"bild": "bilder/dialog/friseur.jpg",
"bsp": "Eine neue Frisur kann das Selbstbewusstsein stärken."
},
{
"w": "der Fachkräftemangel",
"bild": "bilder/wort-ki/foehnen.webp",
"bsp": "Auch im Friseurhandwerk herrscht Fachkräftemangel."
},
{
"w": "die Preisgestaltung",
"bild": "bilder/wort/kasse.jpg",
"bsp": "Die Preisgestaltung richtet sich nach Aufwand, nicht nach Geschlecht."
}
],
"redemittel": [
{
"funktion": "Präzise Wünsche formulieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Mir schwebt etwas vor, das</m> …",
"erkl": "Eine Idee beschreiben.",
"bsp": "Mir schwebt etwas vor, das modern, aber nicht zu auffällig ist."
},
{
"s": "<m>Entscheidend ist für mich, dass</m> …",
"erkl": "Prioritäten setzen.",
"bsp": "Entscheidend ist für mich, dass ich morgens nicht lange brauche."
},
{
"s": "<m>Ich bin offen für Vorschläge, solange</m> …",
"erkl": "Bedingung nennen.",
"bsp": "Ich bin offen für Vorschläge, solange die Länge bleibt."
}
]
},
{
"funktion": "Unzufriedenheit diplomatisch äußern",
"farbe": "rot",
"items": [
{
"s": "<m>Ich muss gestehen, dass</m> ich nicht ganz zufrieden bin.",
"erkl": "Weicher Einstieg.",
"bsp": "Ich muss gestehen, dass ich mit der Farbe nicht ganz zufrieden bin."
},
{
"s": "<m>Das entspricht leider nicht dem, was wir besprochen hatten.</m>",
"erkl": "Abweichung benennen.",
"bsp": "Das entspricht leider nicht dem, was wir vorher besprochen hatten."
},
{
"s": "<m>Wie könnten wir das korrigieren?</m>",
"erkl": "Lösungsorientiert bleiben.",
"bsp": "Wie könnten wir das bis morgen korrigieren?"
}
]
},
{
"funktion": "Als Fachkraft beraten",
"farbe": "gold",
"items": [
{
"s": "<m>Bei Ihrer Haarstruktur würde ich eher</m> …",
"erkl": "Fachlich begründen.",
"bsp": "Bei Ihrer Haarstruktur würde ich eher zu einem Stufenschnitt raten."
},
{
"s": "<m>Ich gebe zu bedenken, dass</m> …",
"erkl": "Auf Risiken hinweisen.",
"bsp": "Ich gebe zu bedenken, dass Blondieren die Haare stark strapaziert."
},
{
"s": "<m>Selbstverständlich bessern wir das kostenlos nach.</m>",
"erkl": "Kulant reagieren.",
"bsp": "Selbstverständlich bessern wir das kostenlos nach."
}
]
},
{
"funktion": "Small Talk auf hohem Niveau",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wie hat sich Ihr Beruf in den letzten Jahren verändert?</m>",
"erkl": "Interesse zeigen.",
"bsp": "Wie hat sich Ihr Beruf durch Social Media verändert?"
},
{
"s": "<m>Ich habe den Eindruck, dass</m> …",
"erkl": "Beobachtung teilen.",
"bsp": "Ich habe den Eindruck, dass natürliche Farben wieder im Trend sind."
},
{
"s": "<m>Da kann ich Ihnen nur zustimmen.</m>",
"erkl": "Zustimmung.",
"bsp": "Da kann ich Ihnen nur zustimmen."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Mir schwebt etwas vor,",
"pron"
],
[
"das",
"pron"
],
[
"modern",
""
],
[
"und pflegeleicht",
""
],
[
"ist.",
"verb"
]
],
"regel": "Relativsatz: Verb am Ende."
},
{
"satz": [
[
"Das",
"nomen"
],
[
"entspricht",
"verb"
],
[
"nicht",
""
],
[
"dem,",
""
],
[
"was",
"pron"
],
[
"wir",
"nomen"
],
[
"besprochen",
""
],
[
"hatten.",
"verb"
]
],
"regel": "Relativsatz mit was + Plusquamperfekt."
}
],
"saetze": [
{
"teile": [
[
"Entscheidend ist,",
"pron"
],
[
"dass",
"pron"
],
[
"ich",
"nomen"
],
[
"morgens",
""
],
[
"wenig Zeit",
""
],
[
"brauche.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich gebe zu bedenken,",
"pron"
],
[
"dass",
"pron"
],
[
"Blondieren",
"nomen"
],
[
"die Haare",
""
],
[
"strapaziert.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Wie",
"pron"
],
[
"könnten",
"verb"
],
[
"wir",
"nomen"
],
[
"das",
""
],
[
"korrigieren?",
"verb"
]
],
"hilfe": "Konjunktiv II + Infinitiv"
},
{
"teile": [
[
"Ich bin offen,",
"pron"
],
[
"solange",
"pron"
],
[
"die Länge",
"nomen"
],
[
"bleibt.",
"verb"
]
],
"hilfe": "solange: Verb am Ende"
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
"situation": "Eine Kundin ist mit ihrer Farbe unzufrieden und kommt zurück.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. <m>Ich muss gestehen, dass</m> ich mit dem Ergebnis nicht ganz zufrieden bin."
},
{
"wer": "B",
"t": "Oh, das tut mir leid. Was genau stört Sie?"
},
{
"wer": "A",
"t": "<m>Das entspricht leider nicht dem, was wir besprochen hatten.</m> Ich wollte ein warmes Braun, das hier ist fast rot."
},
{
"wer": "B",
"t": "Ich verstehe. <m>Bei Ihrer Haarstruktur</m> nimmt die Farbe leider schneller rote Pigmente an."
},
{
"wer": "A",
"t": "Das hätte man mir vorher sagen müssen. <m>Wie könnten wir das korrigieren?</m>"
},
{
"wer": "B",
"t": "<m>Selbstverständlich bessern wir das kostenlos nach.</m> <m>Ich gebe</m> allerdings <m>zu bedenken, dass</m> die Haare eine Pause brauchen."
},
{
"wer": "A",
"t": "Gut, <m>entscheidend ist für mich, dass</m> es bis Samstag passt."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Mir schwebt etwas vor, das pflegeleicht ___.",
"loes": "ist"
},
{
"wer": "B",
"t": "Bei Ihrer Haarstruktur würde ich ___ einen Stufenschnitt empfehlen.",
"loes": "eher"
},
{
"wer": "A",
"t": "Das entspricht leider nicht dem, was wir besprochen ___.",
"loes": "hatten"
},
{
"wer": "B",
"t": "Ich gebe zu ___, dass die Haare strapaziert werden.",
"loes": "bedenken"
},
{
"wer": "A",
"t": "Wie könnten wir das ___?",
"loes": "korrigieren"
},
{
"wer": "B",
"t": "Selbstverständlich bessern wir das kostenlos ___.",
"loes": "nach"
}
]
},
"wassagen": [
{
"situation": "Du bist mit dem Ergebnis unzufrieden – diplomatisch bleiben.",
"o": [
"„Das ist eine Katastrophe!“",
"„Ich muss gestehen, dass das nicht dem entspricht, was wir besprochen hatten.“",
"„Ich komme nie wieder.“"
],
"r": 1,
"warum": "Diplomatisch, aber klar."
},
{
"situation": "Als Friseur: Der Wunsch der Kundin schadet den Haaren.",
"o": [
"„Das mache ich nicht.“",
"„Ich gebe zu bedenken, dass das Ihre Haare stark strapazieren würde – darf ich eine Alternative vorschlagen?“",
"„Okay, wie Sie wollen.“"
],
"r": 1,
"warum": "Fachlich warnen + Alternative anbieten."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die missglückte Farbe",
"bild": "bilder/dialog/friseur.jpg",
"a": "Deine Farbe ist misslungen. Du hast Samstag eine Hochzeit. Bleib bestimmt, aber höflich.",
"b": "Du bist die Friseurin. Du verteidigst deine Arbeit sachlich und bietest eine Lösung.",
"ziel": "Eine Lösung bis Samstag, die alle akzeptieren.",
"hilfe": [
"Ich muss gestehen, dass …",
"Ich gebe zu bedenken, dass …",
"Wie könnten wir …?"
],
"c": "Du leitest den Salon und vermittelst.",
"wendung": "Eine Korrektur kostet eigentlich 80 Euro extra."
},
{
"titel": "Das Ausfallhonorar",
"bild": "bilder/wort/termin.jpg",
"a": "Du hast einen Termin vergessen und sollst 40 Euro Ausfallhonorar zahlen. Du findest das unfair.",
"b": "Du betreibst einen kleinen Salon und erklärst, warum das nötig ist.",
"ziel": "Eine faire Einigung.",
"hilfe": [
"Das entspricht nicht …",
"Entscheidend ist für mich, dass …",
"Wären Sie bereit, …?"
],
"c": "Du bist eine Stammkundin und erzählst, wie es andere Salons machen.",
"wendung": "A war im Krankenhaus – hat aber keinen Nachweis."
},
{
"titel": "Interview: Friseurhandwerk heute",
"bild": "bilder/wort-ki/foehnen.webp",
"a": "Du bist Journalistin und fragst nach Fachkräftemangel, Preisen und Social Media.",
"b": "Du bist Friseurmeister mit eigenem Salon.",
"ziel": "Ein ehrliches Bild des Berufs.",
"hilfe": [
"Wie hat sich Ihr Beruf verändert?",
"Ich habe den Eindruck, dass …",
"Da kann ich nur zustimmen."
],
"c": "Du bist Auszubildende im Salon.",
"wendung": "Die Auszubildende sagt, sie will den Beruf vielleicht aufgeben."
}
],
"fragen": [
{
"q": "Wie wichtig ist das Aussehen im Beruf – auch die Frisur?",
"bsp": "Leider sehr wichtig. <m>Entscheidend ist für mich, dass</m> man gepflegt aussieht – aber Farbe oder Stil sollten egal sein.",
"folge": [
"Gibt es Berufe mit strengen Regeln?",
"Ist das fair?"
],
"antw": [
"Entscheidend ist für mich, dass …",
"Leider …",
"Fair wäre, wenn …"
]
},
{
"q": "Sollten Friseure unzufriedenen Kunden das Geld zurückgeben müssen?",
"bsp": "<m>Das kommt darauf an</m>: Wenn klar besprochen war, was man will, ja. Sonst sollte man eine Nachbesserung anbieten.",
"folge": [
"Was ist dir schon passiert?",
"Wie reagierst du?"
],
"antw": [
"Das kommt darauf an, ob …",
"Eine Nachbesserung wäre …",
"Ich würde …"
]
},
{
"q": "Warum geben Menschen so viel Geld für ihr Aussehen aus?",
"bsp": "<m>Ich vermute, dass</m> es um Selbstbewusstsein geht – und um Social Media.",
"folge": [
"Wofür gibst du Geld aus?",
"Ist das übertrieben?"
],
"antw": [
"Ich vermute, dass …",
"Das hängt auch mit … zusammen.",
"Ich persönlich …"
]
}
],
"challenge": [
{
"frage": "Halte 90 Sekunden ein Plädoyer: Handwerksberufe verdienen mehr Anerkennung.",
"hilfe": [
"Zunächst …",
"Hinzu kommt …",
"Deshalb …"
]
},
{
"frage": "Beschreibe 90 Sekunden, wie sich Schönheitsideale in deinem Land verändert haben.",
"hilfe": [
"Früher …",
"Heutzutage …",
"Ich finde bemerkenswert, dass …"
]
}
],
"mission": {
"titel": "Deine Mission beim Friseur",
"aufgaben": [
"Beschreib deinen Wunsch genau, ohne Foto: „Mir schwebt etwas vor, das …“",
"Frag nach Pflege: „Worauf muss ich bei meiner Haarstruktur achten?“",
"Gib am Ende ehrliches, freundliches Feedback."
],
"satz": "Erzähl uns nächstes Mal: Hat es geklappt, nur mit Worten?"
}
}
},
"sp-reklamation": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was hast du schon einmal zurückgebracht?",
"bsp": "Ich habe eine Jacke zurückgebracht. <m>Das passt nicht.</m> <m>Ich möchte das umtauschen.</m>",
"folge": [
"Hat es gut geklappt?",
"Bewahrst du Kassenbons auf?"
],
"achtung": "<m>umtauschen</m> – trennbar: Ich <m>tausche</m> das <m>um</m>.",
"bild": "bilder/dialog/umtausch.jpg"
},
{
"f": "Dein neuer Wasserkocher ist kaputt. Was sagst du im Geschäft?",
"bsp": "<m>Ich habe das hier gekauft – gestern.</m> <m>Das funktioniert nicht.</m> <m>Hier ist der Kassenbon.</m>",
"folge": [
"Was willst du: neu oder Geld zurück?",
"Was sagt der Verkäufer?"
],
"achtung": "kurze, klare Sätze reichen.",
"bild": "bilder/dialog/umtausch.jpg"
}
],
"dialog": [
{
"f": "Was machst du, wenn du keinen Kassenbon mehr hast?",
"bsp": "<m>Ich habe den Bon leider nicht mehr.</m> Aber <m>ich habe mit Karte bezahlt</m>.",
"folge": [
"Wie kann man das noch beweisen?",
"Wirfst du Bons weg?"
],
"achtung": "<m>leider</m> = höflich, wenn etwas fehlt.",
"bild": "bilder/dialog/reklamation-laden.jpg"
}
],
"luecken": []
},
"titel": "Reklamation im Geschäft",
"emoji": "🧾",
"intro": "Etwas ist kaputt, passt nicht oder gefällt nicht? So tauschst du um und bekommst dein Recht – freundlich und klar.",
"titelBild": "bilder/dialog/reklamation-laden.jpg",
"titelZuruf": "Das ist leider kaputt …",
"einstieg": {
"bild": "bilder/dialog/umtausch.jpg",
"frage": "Hast du schon einmal etwas umgetauscht oder zurückgebracht?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzählt kurz: Was war das Problem? Hat es geklappt?"
},
"wortfeld": [
{
"w": "kaputt",
"bild": "bilder/wort-ki/defekt.webp",
"bsp": "Der Toaster ist kaputt."
},
{
"w": "umtauschen",
"bild": "bilder/wort-ki/umtauschen.webp",
"bsp": "Ich möchte die Hose umtauschen."
},
{
"w": "der Kassenbon",
"bild": "bilder/wort-ki/kassenbon.webp",
"bsp": "Haben Sie den Kassenbon?"
},
{
"w": "die Quittung",
"bild": "bilder/wort/quittung.jpg",
"bsp": "Hier ist die Quittung."
},
{
"w": "die Garantie",
"bild": "bilder/wort-ki/garantie.webp",
"bsp": "Das Gerät hat zwei Jahre Garantie."
},
{
"w": "das Geld zurück",
"bild": "bilder/wort/kasse.jpg",
"bsp": "Kann ich das Geld zurück haben?"
},
{
"w": "die Größe",
"bild": "bilder/dialog/umtausch.jpg",
"bsp": "Die Größe passt nicht."
},
{
"w": "die Reklamation",
"bild": "bilder/wort-ki/reklamation.webp",
"bsp": "Ich habe eine Reklamation."
}
],
"redemittel": [
{
"funktion": "Das Problem sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich habe das hier gekauft</m> – gestern.",
"erkl": "Zuerst sagen, was man gekauft hat.",
"bsp": "Ich habe diese Jacke letzte Woche gekauft."
},
{
"s": "<m>Das ist kaputt.</m> / <m>Das funktioniert nicht.</m>",
"erkl": "Das Problem.",
"bsp": "Der Wasserkocher funktioniert nicht."
},
{
"s": "<m>Das passt nicht.</m>",
"erkl": "Bei Kleidung.",
"bsp": "Die Schuhe passen nicht – sie sind zu klein."
}
]
},
{
"funktion": "Sagen, was man möchte",
"farbe": "gold",
"items": [
{
"s": "<m>Ich möchte das umtauschen.</m>",
"erkl": "Gegen ein anderes Produkt.",
"bsp": "Ich möchte die Hose in Größe 40 umtauschen."
},
{
"s": "<m>Kann ich das Geld zurück haben?</m>",
"erkl": "Geld statt Ware.",
"bsp": "Kann ich bitte das Geld zurück haben?"
},
{
"s": "<m>Haben Sie das</m> in einer anderen Größe?",
"erkl": "Nach Alternative fragen.",
"bsp": "Haben Sie das in Blau?"
}
]
},
{
"funktion": "Den Bon zeigen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Hier ist der Kassenbon.</m>",
"erkl": "Den Beleg zeigen.",
"bsp": "Hier ist der Kassenbon."
},
{
"s": "<m>Ich habe den Bon leider nicht mehr.</m>",
"erkl": "Kein Bon.",
"bsp": "Ich habe den Bon leider nicht mehr, aber hier ist der Kontoauszug."
},
{
"s": "<m>Ich habe mit Karte bezahlt.</m>",
"erkl": "Hilft beim Nachweis.",
"bsp": "Ich habe mit Karte bezahlt – das sehen Sie auf dem Kontoauszug."
}
]
},
{
"funktion": "Freundlich bleiben",
"farbe": "rot",
"items": [
{
"s": "<m>Entschuldigung, können Sie mir helfen?</m>",
"erkl": "Höflicher Anfang.",
"bsp": "Entschuldigung, können Sie mir bitte helfen?"
},
{
"s": "<m>Das ist sehr nett, danke.</m>",
"erkl": "Danke sagen.",
"bsp": "Das ist sehr nett, vielen Dank."
},
{
"s": "<m>Kann ich mit dem Chef sprechen?</m>",
"erkl": "Wenn es nicht klappt.",
"bsp": "Kann ich bitte mit dem Filialleiter sprechen?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"die Hose",
""
],
[
"umtauschen.",
"verb"
]
],
"regel": "möchte + Infinitiv am Ende."
},
{
"satz": [
[
"Ich",
"nomen"
],
[
"habe",
"verb"
],
[
"das",
""
],
[
"gestern",
""
],
[
"gekauft.",
"verb"
]
],
"regel": "Perfekt: habe … gekauft."
}
],
"saetze": [
{
"teile": [
[
"Der Toaster",
"nomen"
],
[
"funktioniert",
"verb"
],
[
"nicht.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Kann",
"verb"
],
[
"ich",
"nomen"
],
[
"das Geld",
""
],
[
"zurück",
""
],
[
"haben?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Haben",
"verb"
],
[
"Sie",
"nomen"
],
[
"das",
""
],
[
"in Größe 40?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"habe",
"verb"
],
[
"die Jacke",
""
],
[
"letzte Woche",
""
],
[
"gekauft.",
"verb"
]
],
"hilfe": "habe … gekauft"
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
"situation": "Ahmed bringt einen Wasserkocher zurück.",
"zeilen": [
{
"wer": "A",
"t": "<m>Entschuldigung, können Sie mir helfen?</m> <m>Ich habe</m> diesen Wasserkocher letzte Woche <m>gekauft.</m>"
},
{
"wer": "B",
"t": "Ja, was ist damit?"
},
{
"wer": "A",
"t": "Er <m>funktioniert nicht.</m> Er wird nicht heiß."
},
{
"wer": "B",
"t": "Haben Sie den Kassenbon?"
},
{
"wer": "A",
"t": "Ja, <m>hier ist der Kassenbon.</m>"
},
{
"wer": "B",
"t": "Möchten Sie einen neuen oder das Geld zurück?"
},
{
"wer": "A",
"t": "<m>Ich möchte</m> lieber einen neuen. <m>Das ist sehr nett, danke.</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich habe diese Schuhe gestern ___.",
"loes": "gekauft"
},
{
"wer": "A",
"t": "Sie ___ leider nicht.",
"loes": "passen"
},
{
"wer": "B",
"t": "Haben Sie den ___?",
"loes": "Kassenbon"
},
{
"wer": "A",
"t": "Ja, hier. Haben Sie die Schuhe eine ___ größer?",
"loes": "Nummer"
},
{
"wer": "B",
"t": "Leider nicht. Möchten Sie das ___ zurück?",
"loes": "Geld"
},
{
"wer": "A",
"t": "Ja, ___.",
"loes": "gern"
}
],
"woerter": [
"gekauft",
"passen",
"Kassenbon",
"Nummer",
"Geld",
"gern"
]
},
"wassagen": [
{
"situation": "Dein neues Handyladekabel funktioniert nicht.",
"o": [
"„Kabel schlecht!“",
"„Ich habe das Kabel gestern gekauft. Es funktioniert nicht.“",
"„Ich will neu.“"
],
"r": 1,
"warum": "Erst sagen, was man gekauft hat, dann das Problem."
},
{
"situation": "Die Hose ist zu klein.",
"o": [
"„Haben Sie die Hose eine Nummer größer?“",
"„Hose klein!“",
"„Größer machen!“"
],
"r": 0,
"warum": "Nach einer anderen Größe fragen."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Die Hose passt nicht",
"bild": "bilder/dialog/umtausch.jpg",
"a": "Du hast eine Hose gekauft. Sie ist zu klein. Du willst eine größere.",
"b": "Du arbeitest im Geschäft. Die größere Hose gibt es nur in Schwarz.",
"ziel": "A geht zufrieden nach Hause.",
"hilfe": [
"Ich habe … gekauft.",
"Sie passt nicht.",
"Haben Sie die Hose eine Nummer größer?",
"Möchten Sie das Geld zurück?",
"Ich möchte umtauschen."
],
"beispiel": [
{
"wer": "A",
"t": "Guten Tag, ich habe diese Hose gekauft. Sie passt nicht."
},
{
"wer": "B",
"t": "Haben Sie den Kassenbon?"
},
{
"wer": "A",
"t": "Ja, hier. Haben Sie die Hose eine Nummer größer?"
},
{
"wer": "B",
"t": "Ja, aber nur in Schwarz."
}
],
"c": "Du bist die Freundin von A und berätst.",
"wendung": "A hat den Kassenbon nicht dabei."
},
{
"titel": "Der kaputte Föhn",
"bild": "bilder/wort-ki/defekt.webp",
"a": "Dein Föhn ist nach einem Monat kaputt.",
"b": "Du arbeitest im Elektrogeschäft. Prüfe die Garantie.",
"ziel": "A bekommt einen neuen Föhn oder Geld.",
"hilfe": [
"Das funktioniert nicht.",
"Das Gerät hat Garantie.",
"Ich möchte einen neuen.",
"Kann ich das Geld zurück haben?"
],
"c": "Du bist eine andere Kundin mit dem gleichen Problem.",
"wendung": "Der Föhn ist gerade nicht auf Lager."
},
{
"titel": "Ein Geschenk umtauschen",
"bild": "bilder/wort-ki/umtausch.webp",
"a": "Du hast ein Geschenk bekommen, das dir nicht gefällt. Du willst etwas anderes.",
"b": "Du arbeitest im Laden. Ohne Bon gibt es nur einen Gutschein.",
"ziel": "Eine Lösung ohne Streit.",
"hilfe": [
"Ich habe das geschenkt bekommen.",
"Ich habe keinen Bon.",
"Sie bekommen einen Gutschein.",
"Das ist nett, danke."
],
"c": "Du hast A das Geschenk geschenkt und bist zufällig auch da.",
"wendung": "C hat noch den Bon im Portemonnaie!"
}
],
"fragen": [
{
"q": "Was hast du schon einmal zurückgebracht – und warum?",
"bsp": "Ich habe eine <m>Hose</m> zurückgebracht, weil sie zu klein war.",
"folge": [
"Hast du das Geld zurückbekommen?",
"Hattest du den Kassenbon?"
],
"antw": [
"Ich habe … zurückgebracht.",
"Sie / Er / Es war zu …",
"Ich habe … bekommen."
]
},
{
"q": "Bewahrst du Kassenbons auf? Wo?",
"bsp": "Ja, ich lege alle Kassenbons in eine <m>Box</m> in der Küche.",
"folge": [
"Wie lange bewahrst du sie auf?",
"Hast du schon einen gebraucht?"
],
"antw": [
"Ich lege sie in …",
"Ich werfe sie weg.",
"Ich mache ein Foto."
]
},
{
"q": "Kaufst du Kleidung lieber im Laden oder online?",
"bsp": "Ich kaufe lieber <m>im Laden</m>, weil ich die Sachen anprobieren kann.",
"folge": [
"Schickst du oft etwas zurück?",
"Was kaufst du online?"
],
"antw": [
"Ich kaufe lieber …, weil …",
"Online kaufe ich …",
"Ich schicke oft / selten …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von einem Einkauf, der schiefgegangen ist.",
"hilfe": [
"Ich habe … gekauft.",
"Dann …",
"Ich bin zurück ins Geschäft gegangen.",
"Am Ende …"
]
},
{
"frage": "Erklär einer neuen Person: Was macht man, wenn etwas kaputt ist?",
"hilfe": [
"Kassenbon",
"Garantie",
"umtauschen",
"Geld zurück"
]
}
],
"mission": {
"titel": "Deine Mission im Geschäft",
"aufgaben": [
"Frag nach einer anderen Größe: „Haben Sie das in Größe M?“",
"Frag, ob man umtauschen kann: „Kann ich das umtauschen?“",
"Frag, wie lange: „Wie lange kann ich das zurückbringen?“"
],
"satz": "Erzähl uns nächstes Mal: Was hat man dir gesagt?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Welches Gerät ist bei dir schon schnell kaputtgegangen?",
"bsp": "Mein Mixer. <m>Schon nach zwei Wochen ist</m> der Motor <m>kaputtgegangen</m>.",
"folge": [
"Was hast du gemacht?",
"Kaufst du jetzt teurere Geräte?"
],
"achtung": "Perfekt mit <m>ist</m>: ist kaputtgegangen.",
"bild": "bilder/dialog/umtausch.jpg"
},
{
"f": "Der Verkäufer bietet dir nur einen Gutschein an. Was sagst du?",
"bsp": "<m>Ich hätte lieber mein Geld zurück als einen Gutschein.</m> <m>Das fällt doch unter die Gewährleistung, oder?</m>",
"folge": [
"Was ist ein guter Kompromiss?",
"Kennst du deine Rechte?"
],
"achtung": "lieber … <m>als</m> …",
"bild": "bilder/wort-ki/umtausch.webp"
}
],
"dialog": [
{
"f": "Auch das neue Gerät ist kaputt. Was würdest du jetzt machen?",
"bsp": "<m>Wäre es möglich</m>, das Gerät gegen ein anderes Modell zu tauschen? Sonst möchte ich mein Geld zurück.",
"folge": [
"Würdest du dort noch einmal kaufen?",
"Schreibst du eine Bewertung?"
],
"achtung": "<m>Wäre es möglich</m>, … zu …?",
"bild": "bilder/dialog/reklamation-laden.jpg"
}
],
"luecken": []
},
"titel": "Reklamation im Geschäft",
"emoji": "🧾",
"intro": "Etwas ist kaputt, passt nicht oder gefällt nicht? So tauschst du um und bekommst dein Recht – freundlich und klar.",
"titelBild": "bilder/dialog/reklamation-laden.jpg",
"titelZuruf": "Das ist leider kaputt …",
"einstieg": {
"bild": "bilder/dialog/umtausch.jpg",
"frage": "Hast du schon einmal etwas umgetauscht oder zurückgebracht?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzählt kurz: Was war das Problem? Hat es geklappt?"
},
"wortfeld": [
{
"w": "die Gewährleistung",
"bild": "bilder/wort-ki/garantie.webp",
"bsp": "Beim Kauf gibt es zwei Jahre Gewährleistung."
},
{
"w": "der Mangel",
"bild": "bilder/wort-ki/defekt.webp",
"bsp": "Das Gerät hat einen Mangel."
},
{
"w": "die Rückgabe",
"bild": "bilder/tabu/rueckgaberecht.jpg",
"bsp": "Die Rückgabe ist innerhalb von 14 Tagen möglich."
},
{
"w": "der Gutschein",
"bild": "bilder/wort-ki/umtausch.webp",
"bsp": "Statt Geld bekommen Sie einen Gutschein."
},
{
"w": "die Reparatur",
"bild": "bilder/wort-ki/reparatur.webp",
"bsp": "Wir schicken das Gerät zur Reparatur."
},
{
"w": "der Beleg",
"bild": "bilder/wort/quittung.jpg",
"bsp": "Ohne Beleg ist eine Rückgabe schwierig."
},
{
"w": "reklamieren",
"bild": "bilder/wort-ki/reklamieren.webp",
"bsp": "Ich möchte diesen Mixer reklamieren."
},
{
"w": "kulant",
"bild": "bilder/dialog/reklamation-laden.jpg",
"bsp": "Der Laden war sehr kulant und hat das Geld erstattet."
}
],
"redemittel": [
{
"funktion": "Reklamieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich möchte</m> diesen Mixer <m>reklamieren.</m>",
"erkl": "Klarer Einstieg.",
"bsp": "Ich möchte diesen Staubsauger reklamieren."
},
{
"s": "<m>Schon nach</m> zwei Wochen <m>ist</m> … <m>kaputtgegangen.</m>",
"erkl": "Genau beschreiben.",
"bsp": "Schon nach einer Woche ist der Reißverschluss kaputtgegangen."
},
{
"s": "<m>Das Gerät hat offensichtlich einen Mangel.</m>",
"erkl": "Mangel benennen.",
"bsp": "Die Jacke hat offensichtlich einen Mangel – die Naht ist offen."
}
]
},
{
"funktion": "Rechte kennen",
"farbe": "gold",
"items": [
{
"s": "<m>Das fällt doch unter die Gewährleistung, oder?</m>",
"erkl": "Auf Rechte hinweisen.",
"bsp": "Das ist erst drei Monate alt – das fällt doch unter die Gewährleistung, oder?"
},
{
"s": "<m>Ich hätte lieber</m> mein Geld <m>zurück als</m> einen Gutschein.",
"erkl": "Wunsch begründen.",
"bsp": "Ich hätte lieber mein Geld zurück als einen Gutschein."
},
{
"s": "<m>Wie lange dauert die Reparatur?</m>",
"erkl": "Nach Dauer fragen.",
"bsp": "Wie lange dauert die Reparatur ungefähr?"
}
]
},
{
"funktion": "Lösungen besprechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wäre es möglich, das Gerät direkt umzutauschen?</m>",
"erkl": "Schnelle Lösung.",
"bsp": "Wäre es möglich, den Kopfhörer direkt umzutauschen?"
},
{
"s": "<m>Was schlagen Sie vor?</m>",
"erkl": "Lösung erfragen.",
"bsp": "Gut, was schlagen Sie vor?"
},
{
"s": "<m>Damit bin ich einverstanden.</m>",
"erkl": "Lösung akzeptieren.",
"bsp": "Ein neues Gerät – damit bin ich einverstanden."
}
]
},
{
"funktion": "Wenn es schwierig wird",
"farbe": "rot",
"items": [
{
"s": "<m>Das kann ich so nicht akzeptieren.</m>",
"erkl": "Höflich, aber klar.",
"bsp": "Das kann ich so nicht akzeptieren – das Gerät ist neu."
},
{
"s": "<m>Könnte ich bitte mit Ihrer Vorgesetzten sprechen?</m>",
"erkl": "Eskalieren.",
"bsp": "Könnte ich bitte mit Ihrem Vorgesetzten sprechen?"
},
{
"s": "<m>Ich würde gern eine schriftliche Bestätigung bekommen.</m>",
"erkl": "Absichern.",
"bsp": "Ich würde gern eine schriftliche Bestätigung der Reklamation bekommen."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Schon nach zwei Wochen",
"pron"
],
[
"ist",
"verb"
],
[
"der Mixer",
"nomen"
],
[
"kaputtgegangen.",
"verb"
]
],
"regel": "Perfekt mit sein: ist … kaputtgegangen."
},
{
"satz": [
[
"Wäre",
"verb"
],
[
"es",
"nomen"
],
[
"möglich,",
""
],
[
"das Gerät",
""
],
[
"umzutauschen?",
"verb"
]
],
"regel": "zu-Infinitiv bei trennbaren Verben: umzutauschen."
}
],
"saetze": [
{
"teile": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"diesen Mixer",
""
],
[
"reklamieren.",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Das",
"nomen"
],
[
"fällt",
"verb"
],
[
"unter die Gewährleistung.",
""
]
],
"hilfe": "fallen unter"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"hätte",
"verb"
],
[
"lieber",
""
],
[
"mein Geld zurück.",
""
]
],
"hilfe": "hätte lieber"
},
{
"teile": [
[
"Wie lange",
"pron"
],
[
"dauert",
"verb"
],
[
"die Reparatur?",
"nomen"
]
],
"hilfe": "Fragewort + Verb"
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
"situation": "Frau Lehmann reklamiert einen Staubsauger.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. <m>Ich möchte</m> diesen Staubsauger <m>reklamieren.</m> <m>Schon nach</m> drei Wochen <m>ist</m> der Motor <m>kaputtgegangen.</m>"
},
{
"wer": "B",
"t": "Das tut mir leid. Wir können ihn zur Reparatur schicken."
},
{
"wer": "A",
"t": "<m>Wie lange dauert die Reparatur?</m>"
},
{
"wer": "B",
"t": "Ungefähr vier Wochen."
},
{
"wer": "A",
"t": "Das ist zu lang. <m>Wäre es möglich, das Gerät direkt umzutauschen?</m>"
},
{
"wer": "B",
"t": "Eigentlich nicht … aber ich frage meine Chefin."
},
{
"wer": "B",
"t": "Gut, Sie bekommen ein neues Gerät."
},
{
"wer": "A",
"t": "<m>Damit bin ich einverstanden.</m> Vielen Dank!"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte diesen Mixer ___.",
"loes": "reklamieren"
},
{
"wer": "A",
"t": "Schon nach einer Woche ist er ___.",
"loes": "kaputtgegangen"
},
{
"wer": "B",
"t": "Wir können ihn zur ___ schicken.",
"loes": "Reparatur"
},
{
"wer": "A",
"t": "Das fällt doch unter die ___, oder?",
"loes": "Gewährleistung"
},
{
"wer": "A",
"t": "Ich hätte lieber mein Geld zurück ___ einen Gutschein.",
"loes": "als"
},
{
"wer": "B",
"t": "In Ordnung, damit sind wir ___.",
"loes": "einverstanden"
}
],
"woerter": [
"reklamieren",
"kaputtgegangen",
"Reparatur",
"Gewährleistung",
"als",
"einverstanden"
]
},
"wassagen": [
{
"situation": "Der Verkäufer bietet nur einen Gutschein an. Du willst Geld.",
"o": [
"„Nein!“",
"„Ich hätte lieber mein Geld zurück als einen Gutschein.“",
"„Gutschein ist doof.“"
],
"r": 1,
"warum": "Klar sagen, was man möchte – mit Begründung."
},
{
"situation": "Die Reparatur dauert zu lange.",
"o": [
"„Wäre es möglich, das Gerät direkt umzutauschen?“",
"„Dann will ich es nicht.“",
"„Schnell!“"
],
"r": 0,
"warum": "Höflich eine Alternative vorschlagen."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Nur ein Gutschein?",
"bild": "bilder/wort-ki/umtausch.webp",
"a": "Dein neuer Kopfhörer rauscht. Du willst dein Geld zurück.",
"b": "Du arbeitest im Laden. Die Regel: nur Gutschein oder Reparatur.",
"ziel": "Eine Lösung, die A akzeptiert.",
"hilfe": [
"Ich möchte … reklamieren.",
"Das fällt unter die Gewährleistung.",
"Ich hätte lieber …",
"Was schlagen Sie vor?"
],
"c": "Du bist die Filialleiterin und kannst Ausnahmen machen.",
"wendung": "Der Kopfhörer war im Angebot – reduzierte Ware ist vom Umtausch ausgeschlossen."
},
{
"titel": "Online gekauft, im Laden zurück",
"bild": "bilder/dialog/b2-umtausch-ohne-bon.jpg",
"a": "Du hast eine Jacke online bestellt und willst sie im Laden zurückgeben.",
"b": "Du arbeitest im Laden und erklärst die Regeln.",
"ziel": "A weiß, wie die Rückgabe funktioniert.",
"hilfe": [
"Wäre es möglich, …?",
"Online-Bestellungen müssen …",
"Wie lange dauert es?"
],
"c": "Du bist ein Kunde in der Schlange mit Tipps.",
"wendung": "Die Rücksendefrist endet heute."
},
{
"titel": "Die Reparatur dauert zu lange",
"bild": "bilder/wort-ki/reparatur.webp",
"a": "Dein Handy ist seit sechs Wochen in der Reparatur. Du brauchst es für die Arbeit.",
"b": "Du bist im Kundenservice. Der Hersteller antwortet nicht.",
"ziel": "Eine Übergangslösung.",
"hilfe": [
"Das kann ich so nicht akzeptieren.",
"Könnten Sie …?",
"Ich würde gern eine schriftliche Bestätigung bekommen."
],
"c": "Du bist der Chef von A und brauchst A erreichbar.",
"wendung": "Der Laden hat ein Leihgerät – aber nur für 50 Euro Pfand."
}
],
"fragen": [
{
"q": "Welches Gerät ist bei dir zu schnell kaputtgegangen?",
"bsp": "Mein <m>Handy</m> ist nach einem Jahr kaputtgegangen. Der Akku hat nicht mehr funktioniert.",
"folge": [
"Hast du es reklamiert?",
"Kaufst du jetzt andere Marken?"
],
"antw": [
"Mein … ist nach … kaputtgegangen.",
"Ich habe es (nicht) reklamiert.",
"Jetzt kaufe ich …"
]
},
{
"q": "Gutschein oder Geld zurück – was ist dir lieber? Warum?",
"bsp": "Ich will lieber <m>mein Geld zurück</m>, weil ich nicht weiß, ob ich dort wieder einkaufe.",
"folge": [
"Wann ist ein Gutschein okay?",
"Akzeptierst du immer, was der Verkäufer sagt?"
],
"antw": [
"Ich will lieber …, weil …",
"Ein Gutschein ist okay, wenn …",
"Ich bestehe auf …"
]
},
{
"q": "Reparieren oder neu kaufen – was machst du meistens?",
"bsp": "Meistens kaufe ich <m>neu</m>, weil Reparaturen so teuer sind. Das finde ich eigentlich schade.",
"folge": [
"Gibt es Repair-Cafés bei dir?",
"Was hast du schon repariert?"
],
"antw": [
"Meistens …, weil …",
"Eigentlich finde ich …",
"Einmal habe ich …"
]
}
],
"challenge": [
{
"frage": "Gib 90 Sekunden Tipps: Wie reklamiert man erfolgreich?",
"hilfe": [
"Zuerst …",
"Wichtig ist …",
"Wenn es nicht klappt …"
]
},
{
"frage": "Erzähl 90 Sekunden, wie man in deinem Land reklamiert.",
"hilfe": [
"In meinem Land …",
"Anders als in Deutschland …",
"Man muss …"
]
}
],
"mission": {
"titel": "Deine Mission im Geschäft",
"aufgaben": [
"Frag nach der Garantie: „Wie lange habe ich darauf Garantie?“",
"Frag nach Reparatur statt Umtausch: „Wie lange dauert die Reparatur?“",
"Lies die Rückgabe-Regeln eines Online-Shops und erklär sie uns."
],
"satz": "Erzähl uns nächstes Mal: Was hast du herausgefunden?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie gehst du vor, wenn ein Händler eine Reklamation ablehnt?",
"bsp": "<m>Ich setze Ihnen eine Frist bis</m> Freitag. <m>Andernfalls sehe ich mich gezwungen</m>, die Verbraucherzentrale einzuschalten.",
"folge": [
"Hast du so etwas schon erlebt?",
"Ab wann wird es dir zu stressig?"
],
"achtung": "Frist + Konsequenz – sachlich, nicht drohend.",
"bild": "bilder/dialog/umtausch.jpg"
},
{
"f": "Der Händler sagt, du hast das Gerät selbst beschädigt. Was antwortest du?",
"bsp": "<m>Da der Mangel bereits bei Übergabe bestand</m>, sehe ich das anders. <m>Es ist für mich nicht ersichtlich, weshalb</m> ich zahlen soll.",
"folge": [
"Wie beweist du das?",
"Bleibst du ruhig?"
],
"achtung": "<m>Da</m> … Verb am Ende, dann Hauptsatz.",
"bild": "bilder/wort-ki/defekt.webp"
}
],
"dialog": [
{
"f": "Neues Gerät nur gegen Aufpreis – würdest du das akzeptieren?",
"bsp": "Nein. <m>Ich mache hiermit von meinem Recht auf</m> Ersatz <m>Gebrauch</m> – ohne Aufpreis.",
"folge": [
"Wann würdest du nachgeben?",
"Lohnt sich der Streit?"
],
"achtung": "formell: <m>von meinem Recht auf … Gebrauch machen</m>.",
"bild": "bilder/dialog/reklamation-laden.jpg"
}
],
"luecken": []
},
"titel": "Reklamation im Geschäft",
"emoji": "🧾",
"intro": "Etwas ist kaputt, passt nicht oder gefällt nicht? So tauschst du um und bekommst dein Recht – freundlich und klar.",
"titelBild": "bilder/dialog/reklamation-laden.jpg",
"titelZuruf": "Das ist leider kaputt …",
"einstieg": {
"bild": "bilder/dialog/umtausch.jpg",
"frage": "Hast du schon einmal etwas umgetauscht oder zurückgebracht?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzählt kurz: Was war das Problem? Hat es geklappt?"
},
"wortfeld": [
{
"w": "die Gewährleistungsfrist",
"bild": "bilder/wort-ki/garantie.webp",
"bsp": "Die gesetzliche Gewährleistungsfrist beträgt zwei Jahre."
},
{
"w": "die Beweislast",
"bild": "bilder/wort/quittung.jpg",
"bsp": "In den ersten zwölf Monaten liegt die Beweislast beim Händler."
},
{
"w": "die Kulanz",
"bild": "bilder/dialog/reklamation-laden.jpg",
"bsp": "Aus Kulanz hat der Händler den Preis erstattet."
},
{
"w": "die Nachbesserung",
"bild": "bilder/wort-ki/reparatur.webp",
"bsp": "Der Händler hat zunächst das Recht auf Nachbesserung."
},
{
"w": "die Verbraucherzentrale",
"bild": "bilder/wort-ki/reklamation.webp",
"bsp": "Die Verbraucherzentrale berät bei Streit mit Händlern."
},
{
"w": "die Fristsetzung",
"bild": "bilder/wort/termin.jpg",
"bsp": "Ich setze Ihnen eine Frist von 14 Tagen."
},
{
"w": "der Rücktritt vom Kaufvertrag",
"bild": "bilder/wort/kasse.jpg",
"bsp": "Nach zwei gescheiterten Reparaturen trete ich vom Kaufvertrag zurück."
},
{
"w": "geplante Obsoleszenz",
"bild": "bilder/wort-ki/defekt.webp",
"bsp": "Viele vermuten geplante Obsoleszenz bei Elektrogeräten."
}
],
"redemittel": [
{
"funktion": "Bestimmt auftreten",
"farbe": "rot",
"items": [
{
"s": "<m>Ich mache hiermit von meinem Recht auf</m> … <m>Gebrauch.</m>",
"erkl": "Formell Rechte nutzen.",
"bsp": "Ich mache hiermit von meinem Recht auf Gewährleistung Gebrauch."
},
{
"s": "<m>Ich setze Ihnen eine Frist bis</m> …",
"erkl": "Frist setzen.",
"bsp": "Ich setze Ihnen eine Frist bis zum 15. dieses Monats."
},
{
"s": "<m>Andernfalls sehe ich mich gezwungen,</m> …",
"erkl": "Konsequenz ankündigen.",
"bsp": "Andernfalls sehe ich mich gezwungen, die Verbraucherzentrale einzuschalten."
}
]
},
{
"funktion": "Argumentieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Da der Mangel bereits bei Übergabe bestand,</m> …",
"erkl": "Begründen mit da.",
"bsp": "Da der Mangel bereits bei Übergabe bestand, liegt die Verantwortung bei Ihnen."
},
{
"s": "<m>Es ist für mich nicht ersichtlich, weshalb</m> …",
"erkl": "Kritik an der Begründung.",
"bsp": "Es ist für mich nicht ersichtlich, weshalb Sie die Reparatur ablehnen."
},
{
"s": "<m>Zumal</m> …",
"erkl": "Zusätzliches Argument.",
"bsp": "Zumal das Gerät erst vier Monate alt ist."
}
]
},
{
"funktion": "Als Händler reagieren",
"farbe": "gold",
"items": [
{
"s": "<m>Ich verstehe Ihr Anliegen, möchte aber zu bedenken geben, dass</m> …",
"erkl": "Gegenposition höflich.",
"bsp": "Ich verstehe Ihr Anliegen, möchte aber zu bedenken geben, dass hier ein Sturzschaden vorliegt."
},
{
"s": "<m>Aus Kulanz könnten wir Ihnen anbieten,</m> …",
"erkl": "Entgegenkommen.",
"bsp": "Aus Kulanz könnten wir Ihnen anbieten, die Hälfte zu übernehmen."
},
{
"s": "<m>Ich muss das zunächst mit dem Hersteller klären.</m>",
"erkl": "Zeit gewinnen.",
"bsp": "Ich muss das zunächst mit dem Hersteller klären und melde mich bis Freitag."
}
]
},
{
"funktion": "Einigen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Unter diesen Umständen wäre ich bereit,</m> …",
"erkl": "Kompromiss signalisieren.",
"bsp": "Unter diesen Umständen wäre ich bereit, einen Gutschein zu akzeptieren."
},
{
"s": "<m>Könnten Sie mir das schriftlich bestätigen?</m>",
"erkl": "Absichern.",
"bsp": "Könnten Sie mir die Vereinbarung schriftlich bestätigen?"
},
{
"s": "<m>Dann verbleiben wir so.</m>",
"erkl": "Abschluss.",
"bsp": "Gut, dann verbleiben wir so."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Da",
"pron"
],
[
"der Mangel",
"nomen"
],
[
"bereits bei Übergabe",
""
],
[
"bestand,",
"verb"
],
[
"liegt",
"verb"
],
[
"die Verantwortung",
"nomen"
],
[
"bei Ihnen.",
""
]
],
"regel": "Nebensatz zuerst → Hauptsatz beginnt mit dem Verb."
},
{
"satz": [
[
"Andernfalls",
"pron"
],
[
"sehe",
"verb"
],
[
"ich",
"nomen"
],
[
"mich",
""
],
[
"gezwungen,",
""
],
[
"einen Anwalt",
""
],
[
"einzuschalten.",
"verb"
]
],
"regel": "zu-Infinitiv trennbar: einzuschalten."
}
],
"saetze": [
{
"teile": [
[
"Es ist nicht ersichtlich,",
"pron"
],
[
"weshalb",
"pron"
],
[
"Sie",
"nomen"
],
[
"die Reparatur",
""
],
[
"ablehnen.",
"verb"
]
],
"hilfe": "weshalb: Verb am Ende"
},
{
"teile": [
[
"Aus Kulanz",
"pron"
],
[
"könnten",
"verb"
],
[
"wir",
"nomen"
],
[
"die Hälfte",
""
],
[
"übernehmen.",
"verb"
]
],
"hilfe": "Modalverb Platz 2"
},
{
"teile": [
[
"Unter diesen Umständen",
"pron"
],
[
"wäre",
"verb"
],
[
"ich",
"nomen"
],
[
"bereit,",
""
],
[
"nachzugeben.",
"verb"
]
],
"hilfe": "zu-Infinitiv: nachzugeben"
},
{
"teile": [
[
"Ich setze Ihnen eine Frist,",
"pron"
],
[
"innerhalb derer",
"pron"
],
[
"Sie",
"nomen"
],
[
"reagieren",
""
],
[
"müssen.",
"verb"
]
],
"hilfe": "Relativsatz: Verb am Ende"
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
"situation": "Ein Kunde reklamiert einen Laptop zum zweiten Mal.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. Mein Laptop ist zum zweiten Mal mit demselben Fehler zurück. <m>Ich mache hiermit von meinem Recht auf</m> Rücktritt <m>Gebrauch.</m>"
},
{
"wer": "B",
"t": "<m>Ich verstehe Ihr Anliegen, möchte aber zu bedenken geben, dass</m> der Hersteller zuerst prüfen muss."
},
{
"wer": "A",
"t": "<m>Es ist für mich nicht ersichtlich, weshalb</m> eine dritte Prüfung nötig ist – <m>zumal</m> der Fehler dokumentiert ist."
},
{
"wer": "B",
"t": "<m>Aus Kulanz könnten wir Ihnen anbieten,</m> ein gleichwertiges neues Gerät zu geben."
},
{
"wer": "A",
"t": "<m>Unter diesen Umständen wäre ich bereit,</m> das zu akzeptieren. <m>Könnten Sie mir das schriftlich bestätigen?</m>"
},
{
"wer": "B",
"t": "Selbstverständlich. <m>Dann verbleiben wir so.</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich mache hiermit von meinem Recht auf Gewährleistung ___.",
"loes": "Gebrauch"
},
{
"wer": "B",
"t": "Ich muss das zunächst mit dem Hersteller ___.",
"loes": "klären"
},
{
"wer": "A",
"t": "Ich setze Ihnen eine ___ bis Freitag.",
"loes": "Frist"
},
{
"wer": "A",
"t": "Andernfalls sehe ich mich ___, die Verbraucherzentrale einzuschalten.",
"loes": "gezwungen"
},
{
"wer": "B",
"t": "Aus ___ könnten wir Ihnen einen Gutschein anbieten.",
"loes": "Kulanz"
},
{
"wer": "A",
"t": "Dann ___ wir so.",
"loes": "verbleiben"
}
]
},
"wassagen": [
{
"situation": "Der Händler reagiert seit Wochen nicht. Was schreibst du?",
"o": [
"„Ihr seid unmöglich!“",
"„Ich setze Ihnen eine Frist bis zum 20. Andernfalls sehe ich mich gezwungen, die Verbraucherzentrale einzuschalten.“",
"„Bitte, bitte antworten Sie.“"
],
"r": 1,
"warum": "Frist + Konsequenz – sachlich und wirksam."
},
{
"situation": "Als Händler: Du willst entgegenkommen, ohne Schuld zuzugeben.",
"o": [
"„Okay, wir waren schuld.“",
"„Aus Kulanz könnten wir Ihnen anbieten, die Reparaturkosten zu übernehmen.“",
"„Pech gehabt.“"
],
"r": 1,
"warum": "Kulanz = freiwilliges Entgegenkommen."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Rücktritt vom Kauf",
"bild": "bilder/wort-ki/defekt.webp",
"a": "Deine Waschmaschine ist nach zwei Reparaturen wieder kaputt. Du willst dein Geld zurück.",
"b": "Du bist Filialleiter. Du willst lieber eine dritte Reparatur.",
"ziel": "Eine Einigung oder ein klarer nächster Schritt.",
"hilfe": [
"Ich mache von meinem Recht … Gebrauch.",
"Ich verstehe Ihr Anliegen, aber …",
"Ich setze Ihnen eine Frist …"
],
"c": "Du bist von der Verbraucherzentrale und berätst A am Telefon.",
"wendung": "Der Händler behauptet, die Maschine wurde falsch benutzt."
},
{
"titel": "Kulanz oder nicht?",
"bild": "bilder/dialog/reklamation-laden.jpg",
"a": "Dein Handy-Display ist gerissen – du sagst, es ist von allein passiert.",
"b": "Du arbeitest beim Händler und vermutest einen Sturz.",
"ziel": "Eine faire Lösung.",
"hilfe": [
"Zumal …",
"Ich möchte zu bedenken geben, dass …",
"Unter diesen Umständen wäre ich bereit, …"
],
"c": "Du bist Gutachterin und bewertest den Schaden neutral.",
"wendung": "Die Gutachterin findet Wasserspuren im Gerät."
},
{
"titel": "Podcast: Geplante Obsoleszenz",
"bild": "bilder/wort-ki/reparatur.webp",
"a": "Du moderierst einen Verbraucher-Podcast.",
"b": "Du vertrittst einen Elektronik-Hersteller.",
"ziel": "Ein differenziertes Gespräch mit Lösungsideen.",
"hilfe": [
"Es ist nicht ersichtlich, weshalb …",
"Ich möchte zu bedenken geben, dass …",
"Halten wir fest: …"
],
"c": "Du betreibst ein Repair-Café.",
"wendung": "Ein Hörer ruft an: Sein Drucker zeigt nach 10.000 Seiten absichtlich einen Fehler."
}
],
"fragen": [
{
"q": "Sollten Hersteller gesetzlich verpflichtet sein, Geräte länger reparierbar zu machen?",
"bsp": "Unbedingt. <m>Es ist für mich nicht ersichtlich, weshalb</m> ein Akku nicht austauschbar sein sollte.",
"folge": [
"Was würde das kosten?",
"Wer profitiert davon?"
],
"antw": [
"Es ist für mich nicht ersichtlich, weshalb …",
"Das hätte zur Folge, dass …",
"Zumal …"
]
},
{
"q": "Ist es fair, Kleidung online zu bestellen und das meiste zurückzuschicken?",
"bsp": "<m>Ich verstehe das Anliegen</m> der Kunden, <m>möchte aber zu bedenken geben, dass</m> Rücksendungen der Umwelt schaden.",
"folge": [
"Machst du das selbst?",
"Sollten Rücksendungen etwas kosten?"
],
"antw": [
"Ich möchte zu bedenken geben, dass …",
"Andernfalls …",
"Fair wäre …"
]
},
{
"q": "Wann setzt du dich gegen ein Unternehmen durch – und wann lässt du es?",
"bsp": "Ab <m>50 Euro</m> setze ich eine Frist. Bei Kleinigkeiten lohnt sich der Ärger für mich nicht.",
"folge": [
"Hattest du schon Erfolg?",
"Was hat dir geholfen?"
],
"antw": [
"Ab … setze ich eine Frist.",
"Bei Kleinigkeiten …",
"Geholfen hat mir …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden den Unterschied zwischen Garantie und Gewährleistung.",
"hilfe": [
"Die Gewährleistung …",
"Die Garantie hingegen …",
"Wichtig ist …"
]
},
{
"frage": "Halte 90 Sekunden ein Plädoyer gegen die Wegwerfgesellschaft.",
"hilfe": [
"Zunächst …",
"Hinzu kommt …",
"Deshalb fordere ich …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Schreib eine formelle Reklamations-Mail mit Frist (gern erfunden) und bring sie mit.",
"Finde heraus: Was ist der Unterschied zwischen Garantie und Gewährleistung?",
"Erklär einem Freund auf Deutsch, welche Rechte er beim Online-Kauf hat."
],
"satz": "Erzähl uns nächstes Mal: Was hast du über deine Rechte gelernt?"
}
}
},
"sp-bank": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Bei welcher Bank bist du – und bist du zufrieden?",
"bsp": "Ich bin bei einer Online-Bank. <m>Das Konto kostet</m> nichts im Monat.",
"folge": [
"Gehst du manchmal in die Filiale?",
"Zahlst du oft bar?"
],
"achtung": "<m>Was kostet</m> das Konto <m>im Monat</m>?",
"bild": "bilder/wort-ki/bank.webp"
},
{
"f": "Du hast deine Bankkarte verloren. Was sagst du bei der Bank?",
"bsp": "<m>Ich habe meine Karte verloren.</m> <m>Können Sie die Karte sperren?</m>",
"folge": [
"Was machst du dann?",
"Wie lange dauert eine neue Karte?"
],
"achtung": "<m>verloren</m> – Perfekt mit haben.",
"bild": "bilder/dialog/konto-eroeffnen.jpg"
}
],
"dialog": [
{
"f": "Was braucht man in Deutschland, um ein Konto zu eröffnen?",
"bsp": "Man braucht einen Ausweis und eine Adresse. <m>Was brauche ich dafür?</m> – das fragt man am besten zuerst.",
"folge": [
"War es für dich leicht?",
"Was war schwierig?"
],
"achtung": "<m>dafür</m> = für das Konto.",
"bild": "bilder/dialog/konto-eroeffnen.jpg"
}
],
"luecken": []
},
"titel": "Bei der Bank",
"emoji": "🏦",
"intro": "Ein Konto eröffnen, eine Überweisung machen, die Karte sperren – Bankdeutsch Schritt für Schritt.",
"titelBild": "bilder/dialog/konto-eroeffnen.jpg",
"titelZuruf": "Ein Konto, bitte!",
"einstieg": {
"bild": "bilder/wort-ki/bank.webp",
"frage": "Hast du in Deutschland ein Bankkonto eröffnet?",
"o": [
"Ja, in der Filiale",
"Ja, online",
"Noch nicht"
],
"aufloesung": "Erzählt kurz: War es leicht? Was war kompliziert?"
},
"wortfeld": [
{
"w": "die Bank",
"bild": "bilder/wort-ki/bank.webp",
"bsp": "Die Bank ist bis 16 Uhr offen."
},
{
"w": "das Girokonto",
"bild": "bilder/wort-ki/girokonto.webp",
"bsp": "Ich möchte ein Girokonto eröffnen."
},
{
"w": "die Bankkarte",
"bild": "bilder/wort-ki/girokarte.webp",
"bsp": "Mit der Bankkarte kann man überall bezahlen."
},
{
"w": "der Geldautomat",
"bild": "bilder/wort-ki/geldautomat.webp",
"bsp": "Der Geldautomat ist im Eingang."
},
{
"w": "die Überweisung",
"bild": "bilder/wort-ki/ueberweisung.webp",
"bsp": "Ich mache eine Überweisung für die Miete."
},
{
"w": "der Kontoauszug",
"bild": "bilder/wort-ki/kontoauszug.webp",
"bsp": "Auf dem Kontoauszug sehe ich alle Zahlungen."
},
{
"w": "der Ausweis",
"bild": "bilder/wort-ki/ausweis.webp",
"bsp": "Für ein Konto brauchen Sie Ihren Ausweis."
},
{
"w": "der Kontostand",
"bild": "bilder/wort-ki/kontostand.webp",
"bsp": "Ich möchte meinen Kontostand sehen."
}
],
"redemittel": [
{
"funktion": "Ein Konto eröffnen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich möchte ein Konto eröffnen.</m>",
"erkl": "Der wichtigste Satz.",
"bsp": "Guten Tag, ich möchte ein Girokonto eröffnen."
},
{
"s": "<m>Was brauche ich dafür?</m>",
"erkl": "Nach Dokumenten fragen.",
"bsp": "Was brauche ich für ein Konto?"
},
{
"s": "<m>Was kostet das Konto</m> im Monat?",
"erkl": "Nach Kosten fragen.",
"bsp": "Was kostet das Konto im Monat?"
}
]
},
{
"funktion": "Geld und Karte",
"farbe": "gold",
"items": [
{
"s": "<m>Ich möchte Geld abheben.</m>",
"erkl": "Bargeld holen.",
"bsp": "Ich möchte 100 Euro abheben."
},
{
"s": "<m>Ich möchte Geld überweisen.</m>",
"erkl": "Geld an jemanden schicken.",
"bsp": "Ich möchte die Miete überweisen."
},
{
"s": "<m>Meine Karte funktioniert nicht.</m>",
"erkl": "Problem mit der Karte.",
"bsp": "Meine Karte funktioniert am Automaten nicht."
}
]
},
{
"funktion": "Ein Notfall",
"farbe": "rot",
"items": [
{
"s": "<m>Ich habe meine Karte verloren.</m>",
"erkl": "Sofort melden!",
"bsp": "Ich habe meine Bankkarte verloren."
},
{
"s": "<m>Können Sie die Karte sperren?</m>",
"erkl": "Damit niemand sie benutzt.",
"bsp": "Bitte sperren Sie sofort meine Karte."
},
{
"s": "<m>Ich habe meine PIN vergessen.</m>",
"erkl": "Die Geheimzahl.",
"bsp": "Ich habe meine PIN vergessen. Was kann ich tun?"
}
]
},
{
"funktion": "Nachfragen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wie lange dauert das?</m>",
"erkl": "Nach der Zeit fragen.",
"bsp": "Wie lange dauert es, bis die Karte kommt?"
},
{
"s": "<m>Was bedeutet</m> „IBAN“?",
"erkl": "Ein Wort verstehen.",
"bsp": "Was bedeutet „Dispo“?"
},
{
"s": "<m>Können Sie mir helfen?</m> Das ist kompliziert.",
"erkl": "Um Hilfe bitten.",
"bsp": "Können Sie mir beim Formular helfen?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"ein Konto",
""
],
[
"eröffnen.",
"verb"
]
],
"regel": "möchte + Infinitiv am Ende."
},
{
"satz": [
[
"Was",
"pron"
],
[
"brauche",
"verb"
],
[
"ich",
"nomen"
],
[
"dafür?",
""
]
],
"regel": "W-Frage: Verb auf Platz 2."
}
],
"saetze": [
{
"teile": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"100 Euro",
""
],
[
"abheben.",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"habe",
"verb"
],
[
"meine Karte",
""
],
[
"verloren.",
"verb"
]
],
"hilfe": "Perfekt"
},
{
"teile": [
[
"Können",
"verb"
],
[
"Sie",
"nomen"
],
[
"die Karte",
""
],
[
"sperren?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Was",
"pron"
],
[
"kostet",
"verb"
],
[
"das Konto",
"nomen"
],
[
"im Monat?",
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
"situation": "Jana möchte ein Konto eröffnen.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag! <m>Ich möchte ein Konto eröffnen.</m>"
},
{
"wer": "B",
"t": "Gern. Haben Sie Ihren Ausweis und Ihre Meldebescheinigung dabei?"
},
{
"wer": "A",
"t": "Ja, hier. <m>Was kostet das Konto</m> im Monat?"
},
{
"wer": "B",
"t": "Das Konto kostet 4 Euro im Monat. Die Karte ist dabei."
},
{
"wer": "A",
"t": "<m>Wie lange dauert das</m>, bis die Karte kommt?"
},
{
"wer": "B",
"t": "Ungefähr eine Woche. Die PIN kommt extra mit der Post."
},
{
"wer": "A",
"t": "Super, vielen Dank!"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte ein Konto ___.",
"loes": "eröffnen"
},
{
"wer": "B",
"t": "Haben Sie Ihren ___ dabei?",
"loes": "Ausweis"
},
{
"wer": "A",
"t": "Was ___ das Konto im Monat?",
"loes": "kostet"
},
{
"wer": "A",
"t": "Ich habe meine Karte ___!",
"loes": "verloren"
},
{
"wer": "B",
"t": "Ich ___ die Karte sofort.",
"loes": "sperre"
},
{
"wer": "A",
"t": "Wie lange ___ das?",
"loes": "dauert"
}
],
"woerter": [
"eröffnen",
"Ausweis",
"kostet",
"verloren",
"sperre",
"dauert"
]
},
"wassagen": [
{
"situation": "Deine Karte ist weg.",
"o": [
"„Karte weg, egal.“",
"„Ich habe meine Karte verloren. Können Sie sie bitte sperren?“",
"„Neue Karte!“"
],
"r": 1,
"warum": "Sofort sperren lassen – das ist wichtig."
},
{
"situation": "Du verstehst das Wort „IBAN“ nicht.",
"o": [
"„Was bedeutet IBAN?“",
"„IBAN ist doof.“",
"„Ich weiß.“"
],
"r": 0,
"warum": "Nachfragen ist immer gut."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Das erste Konto",
"bild": "bilder/dialog/konto-eroeffnen.jpg",
"a": "Du bist neu in Deutschland und möchtest ein Konto eröffnen.",
"b": "Du arbeitest in der Bank. Frag nach Ausweis und Adresse. Erkläre die Kosten.",
"ziel": "A hat ein Konto.",
"hilfe": [
"Ich möchte ein Konto eröffnen.",
"Was brauche ich dafür?",
"Was kostet das Konto?",
"Haben Sie Ihren Ausweis?",
"Wie lange dauert das?"
],
"beispiel": [
{
"wer": "A",
"t": "Guten Tag, ich möchte ein Konto eröffnen."
},
{
"wer": "B",
"t": "Gern. Haben Sie Ihren Ausweis dabei?"
},
{
"wer": "A",
"t": "Ja, hier. Was kostet das Konto?"
},
{
"wer": "B",
"t": "3 Euro im Monat."
}
],
"c": "Du bist die Freundin von A und hilfst beim Übersetzen.",
"wendung": "A hat noch keine Meldebescheinigung."
},
{
"titel": "Karte verloren!",
"bild": "bilder/wort-ki/girokarte.webp",
"a": "Du hast deine Bankkarte verloren. Du rufst die Bank an.",
"b": "Du arbeitest bei der Bank. Frag nach Name und Geburtsdatum.",
"ziel": "Die Karte ist gesperrt – oder gefunden.",
"hilfe": [
"Ich habe meine Karte verloren.",
"Wie ist Ihr Name?",
"Ich sperre die Karte.",
"Ich habe Ihre Karte gefunden!"
],
"c": "Du hast die Karte gefunden und rufst A an.",
"wendung": "C ruft an: Die Karte liegt im Café!"
},
{
"titel": "Der Geldautomat",
"bild": "bilder/wort-ki/geldautomat.webp",
"a": "Der Automat hat deine Karte behalten.",
"b": "Du arbeitest in der Bank und hilfst.",
"ziel": "A bekommt die Karte zurück.",
"hilfe": [
"Der Automat hat meine Karte.",
"Können Sie mir helfen?",
"Haben Sie Ihren Ausweis?",
"Moment, ich öffne den Automaten."
],
"c": "Du stehst hinter A und willst auch Geld.",
"wendung": "Es ist Samstag – die Bank ist geschlossen."
}
],
"fragen": [
{
"q": "Zahlst du lieber mit Karte oder bar? Warum?",
"bsp": "Ich zahle lieber <m>mit Karte</m>, weil es schneller geht.",
"folge": [
"Wo kann man in Deutschland nicht mit Karte zahlen?",
"Wie ist das in deinem Land?"
],
"antw": [
"Ich zahle lieber …, weil …",
"Beim Bäcker …",
"In meinem Land …"
]
},
{
"q": "Was hast du gebraucht, um in Deutschland ein Konto zu eröffnen?",
"bsp": "Ich habe meinen <m>Ausweis</m> und meine <m>Meldebescheinigung</m> gebraucht.",
"folge": [
"War das schwierig?",
"Wie lange hat es gedauert?"
],
"antw": [
"Ich habe … gebraucht.",
"Es war (nicht) schwierig.",
"Es hat … gedauert."
]
},
{
"q": "Was machst du sofort, wenn du deine Bankkarte verlierst?",
"bsp": "Ich rufe <m>sofort die Bank an</m> und lasse die Karte sperren.",
"folge": [
"Kennst du die Sperr-Nummer?",
"Ist dir das schon passiert?"
],
"antw": [
"Ich rufe sofort …",
"Ich lasse die Karte sperren.",
"Einmal …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden, wie du dein erstes Konto in Deutschland eröffnet hast.",
"hilfe": [
"Ich war in …",
"Ich brauchte …",
"Schwierig war …",
"Am Ende …"
]
},
{
"frage": "Erklär einer neuen Person: Was macht man, wenn die Karte weg ist?",
"hilfe": [
"sofort",
"anrufen",
"sperren",
"neue Karte"
]
}
],
"mission": {
"titel": "Deine Mission bei der Bank",
"aufgaben": [
"Finde die Sperr-Nummer für deine Karte und speichere sie im Handy.",
"Frag bei deiner Bank: „Was kostet das Konto im Monat?“",
"Heb Geld am Automaten ab und lies alle Schritte auf Deutsch."
],
"satz": "Erzähl uns nächstes Mal: Welche Wörter waren neu?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wofür hast du einen Dauerauftrag – oder wofür würdest du einen einrichten?",
"bsp": "Für die Miete. <m>Ich würde gern einen Dauerauftrag einrichten</m> – dann vergesse ich nichts.",
"folge": [
"Was zahlst du noch automatisch?",
"Kontrollierst du dein Konto oft?"
],
"achtung": "einrichten – trennbar: ich <m>richte</m> … <m>ein</m>.",
"bild": "bilder/wort-ki/bank.webp"
},
{
"f": "Du siehst eine Abbuchung, die du nicht kennst. Was sagst du der Bank?",
"bsp": "<m>Mir ist eine Abbuchung aufgefallen, die ich nicht kenne.</m> Wie kann ich das Geld zurückholen?",
"folge": [
"Was machst du als Erstes?",
"Ist dir das schon passiert?"
],
"achtung": "Relativsatz: …, <m>die</m> ich nicht <m>kenne</m>.",
"bild": "bilder/dialog/konto-eroeffnen.jpg"
}
],
"dialog": [
{
"f": "Du bekommst eine SMS: „Ihre Karte ist gesperrt, klicken Sie hier“. Was machst du?",
"bsp": "Ich klicke nicht! Ich rufe meine Bank an und frage: <m>Ist das wirklich von Ihnen?</m>",
"folge": [
"Woran erkennst du Betrug?",
"Kennst du jemanden, dem das passiert ist?"
],
"achtung": "niemals PIN oder Passwort weitergeben – auch auf Deutsch klar Nein sagen.",
"bild": "bilder/dialog/konto-eroeffnen.jpg"
}
],
"luecken": []
},
"titel": "Bei der Bank",
"emoji": "🏦",
"intro": "Ein Konto eröffnen, eine Überweisung machen, die Karte sperren – Bankdeutsch Schritt für Schritt.",
"titelBild": "bilder/dialog/konto-eroeffnen.jpg",
"titelZuruf": "Ein Konto, bitte!",
"einstieg": {
"bild": "bilder/wort-ki/bank.webp",
"frage": "Hast du in Deutschland ein Bankkonto eröffnet?",
"o": [
"Ja, in der Filiale",
"Ja, online",
"Noch nicht"
],
"aufloesung": "Erzählt kurz: War es leicht? Was war kompliziert?"
},
"wortfeld": [
{
"w": "die IBAN",
"bild": "bilder/wort-ki/ueberweisung.webp",
"bsp": "Für die Überweisung brauche ich die IBAN."
},
{
"w": "der Dauerauftrag",
"bild": "bilder/wort-ki/kontoauszug.webp",
"bsp": "Die Miete zahle ich per Dauerauftrag."
},
{
"w": "die Lastschrift",
"bild": "bilder/wort-ki/kontostand.webp",
"bsp": "Der Handyvertrag wird per Lastschrift bezahlt."
},
{
"w": "der Dispokredit",
"bild": "bilder/wort-ki/girokonto.webp",
"bsp": "Der Dispokredit ist sehr teuer."
},
{
"w": "die Kontoführungsgebühr",
"bild": "bilder/wort-ki/bank.webp",
"bsp": "Die Kontoführungsgebühr beträgt 5 Euro im Monat."
},
{
"w": "das Online-Banking",
"bild": "bilder/wort-ki/girokarte.webp",
"bsp": "Mit Online-Banking kann ich alles am Handy machen."
},
{
"w": "die Schufa",
"bild": "bilder/dialog/konto-eroeffnen.jpg",
"bsp": "Für die Wohnung brauchte ich eine Schufa-Auskunft."
},
{
"w": "sperren",
"bild": "bilder/wort-ki/geldautomat.webp",
"bsp": "Ich musste meine Karte sperren lassen."
}
],
"redemittel": [
{
"funktion": "Konto und Kosten",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Welche Kontomodelle bieten Sie an?</m>",
"erkl": "Vergleichen.",
"bsp": "Welche Kontomodelle bieten Sie für Studierende an?"
},
{
"s": "<m>Fallen dafür Gebühren an?</m>",
"erkl": "Versteckte Kosten erfragen.",
"bsp": "Fallen für Abhebungen im Ausland Gebühren an?"
},
{
"s": "<m>Gibt es ein kostenloses Konto?</m>",
"erkl": "Nach Alternativen fragen.",
"bsp": "Gibt es ein kostenloses Konto für Auszubildende?"
}
]
},
{
"funktion": "Zahlungen einrichten",
"farbe": "gold",
"items": [
{
"s": "<m>Ich würde gern einen Dauerauftrag einrichten.</m>",
"erkl": "Regelmäßige Zahlung.",
"bsp": "Ich würde gern einen Dauerauftrag für die Miete einrichten."
},
{
"s": "<m>Wie kann ich eine Lastschrift zurückgeben?</m>",
"erkl": "Falsche Abbuchung.",
"bsp": "Wie kann ich eine falsche Lastschrift zurückgeben?"
},
{
"s": "<m>Bis wann ist das Geld auf dem Konto?</m>",
"erkl": "Nach Dauer fragen.",
"bsp": "Bis wann ist die Überweisung auf dem anderen Konto?"
}
]
},
{
"funktion": "Probleme melden",
"farbe": "rot",
"items": [
{
"s": "<m>Mir ist eine Abbuchung aufgefallen, die ich nicht kenne.</m>",
"erkl": "Verdächtige Zahlung.",
"bsp": "Mir ist eine Abbuchung über 89 Euro aufgefallen, die ich nicht kenne."
},
{
"s": "<m>Ich vermute, dass</m> jemand meine Daten benutzt.",
"erkl": "Betrug melden.",
"bsp": "Ich vermute, dass jemand meine Kartendaten benutzt hat."
},
{
"s": "<m>Was muss ich jetzt tun?</m>",
"erkl": "Nach Schritten fragen.",
"bsp": "Was muss ich jetzt als Erstes tun?"
}
]
},
{
"funktion": "Verständnis sichern",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Könnten Sie mir erklären, was</m> ein Dispo <m>ist?</m>",
"erkl": "Begriff erklären lassen.",
"bsp": "Könnten Sie mir erklären, was eine Schufa-Auskunft ist?"
},
{
"s": "<m>Habe ich das richtig verstanden:</m> …?",
"erkl": "Zusammenfassen.",
"bsp": "Habe ich das richtig verstanden: Das Konto ist bis 25 kostenlos?"
},
{
"s": "<m>Kann ich das in Ruhe zu Hause lesen?</m>",
"erkl": "Nicht sofort unterschreiben.",
"bsp": "Kann ich den Vertrag in Ruhe zu Hause lesen?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"würde",
"verb"
],
[
"gern",
""
],
[
"einen Dauerauftrag",
""
],
[
"einrichten.",
"verb"
]
],
"regel": "würde gern + Infinitiv am Ende."
},
{
"satz": [
[
"Mir ist eine Abbuchung aufgefallen,",
"pron"
],
[
"die",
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
"kenne.",
"verb"
]
],
"regel": "Relativsatz: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Fallen",
"verb"
],
[
"dafür",
""
],
[
"Gebühren",
"nomen"
],
[
"an?",
"verb"
]
],
"hilfe": "trennbar: fallen … an"
},
{
"teile": [
[
"Könnten Sie mir erklären,",
"pron"
],
[
"was",
"pron"
],
[
"ein Dispo",
"nomen"
],
[
"ist?",
"verb"
]
],
"hilfe": "indirekte Frage: Verb am Ende"
},
{
"teile": [
[
"Ich vermute,",
"pron"
],
[
"dass",
"pron"
],
[
"jemand",
"nomen"
],
[
"meine Daten",
""
],
[
"benutzt hat.",
"verb"
]
],
"hilfe": "Perfekt im Nebensatz"
},
{
"teile": [
[
"Bis wann",
"pron"
],
[
"ist",
"verb"
],
[
"das Geld",
"nomen"
],
[
"auf dem Konto?",
""
]
],
"hilfe": "Fragewort + Verb"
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
"situation": "Herr Popescu entdeckt eine fremde Abbuchung.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. <m>Mir ist eine Abbuchung aufgefallen, die ich nicht kenne</m> – 149 Euro von einem Onlineshop."
},
{
"wer": "B",
"t": "Haben Sie dort vielleicht etwas bestellt?"
},
{
"wer": "A",
"t": "Nein. <m>Ich vermute, dass</m> jemand meine Kartendaten benutzt hat. <m>Was muss ich jetzt tun?</m>"
},
{
"wer": "B",
"t": "Wir sperren die Karte sofort. Dann widersprechen wir der Zahlung."
},
{
"wer": "A",
"t": "<m>Habe ich das richtig verstanden:</m> Ich bekomme das Geld zurück?"
},
{
"wer": "B",
"t": "In den meisten Fällen ja. Bitte erstatten Sie auch Anzeige bei der Polizei."
},
{
"wer": "A",
"t": "Gut. Und <m>bis wann</m> habe ich eine neue Karte?"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich würde gern einen ___ einrichten.",
"loes": "Dauerauftrag"
},
{
"wer": "B",
"t": "Gern. Ich brauche die ___ des Vermieters.",
"loes": "IBAN"
},
{
"wer": "A",
"t": "Fallen dafür ___ an?",
"loes": "Gebühren"
},
{
"wer": "A",
"t": "Mir ist eine Abbuchung aufgefallen, die ich nicht ___.",
"loes": "kenne"
},
{
"wer": "B",
"t": "Wir ___ die Karte sofort.",
"loes": "sperren"
},
{
"wer": "A",
"t": "Habe ich das richtig ___?",
"loes": "verstanden"
}
],
"woerter": [
"Dauerauftrag",
"IBAN",
"Gebühren",
"kenne",
"sperren",
"verstanden"
]
},
"wassagen": [
{
"situation": "Auf dem Kontoauszug ist eine Zahlung, die du nicht kennst.",
"o": [
"„Egal.“",
"„Mir ist eine Abbuchung aufgefallen, die ich nicht kenne. Was muss ich tun?“",
"„Ihr habt mein Geld!“"
],
"r": 1,
"warum": "Sachlich melden und nach Schritten fragen."
},
{
"situation": "Man gibt dir einen Vertrag. Du verstehst nicht alles.",
"o": [
"„Kann ich das in Ruhe zu Hause lesen?“",
"„Ich unterschreibe einfach.“",
"„Nein.“"
],
"r": 0,
"warum": "Nie etwas unterschreiben, das man nicht versteht."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Welches Konto passt?",
"bild": "bilder/dialog/konto-eroeffnen.jpg",
"a": "Du bist Student oder Azubi und suchst ein günstiges Konto.",
"b": "Du berätst in der Bank und willst auch eine Kreditkarte verkaufen.",
"ziel": "A entscheidet sich begründet.",
"hilfe": [
"Welche Kontomodelle bieten Sie an?",
"Fallen dafür Gebühren an?",
"Kann ich das in Ruhe lesen?"
],
"c": "Du bist ein Freund von A und hast ein kostenloses Online-Konto.",
"wendung": "Das kostenlose Konto gibt es nur mit Gehaltseingang."
},
{
"titel": "Fremde Abbuchung",
"bild": "bilder/wort-ki/kontoauszug.webp",
"a": "Auf deinem Konto sind drei fremde Abbuchungen.",
"b": "Du bist bei der Bank und erklärst die Schritte.",
"ziel": "A weiß genau, was zu tun ist.",
"hilfe": [
"Mir ist aufgefallen, dass …",
"Ich vermute, dass …",
"Was muss ich jetzt tun?"
],
"c": "Du bist Polizist und nimmst die Anzeige auf.",
"wendung": "Eine der Abbuchungen war doch von A – ein vergessenes Abo."
},
{
"titel": "Der Dauerauftrag",
"bild": "bilder/wort-ki/ueberweisung.webp",
"a": "Du willst die Miete automatisch zahlen und verstehst Lastschrift und Dauerauftrag nicht.",
"b": "Du erklärst den Unterschied.",
"ziel": "Die Miete läuft automatisch.",
"hilfe": [
"Könnten Sie mir erklären, …?",
"Ich würde gern … einrichten.",
"Bis wann ist das Geld da?"
],
"c": "Du bist der Vermieter und möchtest die Miete pünktlich.",
"wendung": "Die Miete steigt nächsten Monat um 30 Euro."
}
],
"fragen": [
{
"q": "Online-Bank oder Filiale – was ist dir lieber und warum?",
"bsp": "Mir ist die <m>Online-Bank</m> lieber, weil sie kostenlos ist. Aber bei Problemen fehlt mir eine Person.",
"folge": [
"Wann brauchst du eine Beratung?",
"Vertraust du Banking-Apps?"
],
"antw": [
"Mir ist … lieber, weil …",
"Bei Problemen …",
"Ich vertraue …"
]
},
{
"q": "Wofür zahlst du jeden Monat automatisch?",
"bsp": "Ich zahle per <m>Dauerauftrag</m> die Miete und per Lastschrift Handy und Strom.",
"folge": [
"Kontrollierst du dein Konto regelmäßig?",
"Hattest du schon eine falsche Abbuchung?"
],
"antw": [
"Per Dauerauftrag zahle ich …",
"Per Lastschrift …",
"Ich kontrolliere …"
]
},
{
"q": "Wie erkennst du eine Betrugs-SMS oder -Mail?",
"bsp": "Wenn ich <m>auf einen Link klicken</m> und meine PIN eingeben soll, ist es Betrug. Eine Bank fragt das nie.",
"folge": [
"Hast du so etwas bekommen?",
"Was machst du dann?"
],
"antw": [
"Wenn …, ist es Betrug.",
"Eine Bank würde nie …",
"Ich lösche …"
]
}
],
"challenge": [
{
"frage": "Erklär 90 Sekunden den Unterschied zwischen Dauerauftrag und Lastschrift.",
"hilfe": [
"Beim Dauerauftrag …",
"Bei der Lastschrift dagegen …",
"Ich benutze …"
]
},
{
"frage": "Gib 90 Sekunden Tipps, wie man in Deutschland Geld spart.",
"hilfe": [
"Man sollte …",
"Außerdem …",
"Ein guter Trick ist …"
]
}
],
"mission": {
"titel": "Deine Mission bei der Bank",
"aufgaben": [
"Richte (oder schau dir an) einen Dauerauftrag in deiner Banking-App an – auf Deutsch.",
"Frag: „Fallen für Überweisungen ins Ausland Gebühren an?“",
"Erklär einem Freund, woran man Phishing erkennt."
],
"satz": "Erzähl uns nächstes Mal: Was hast du Neues gelernt?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie legst du dein Geld an – oder würdest du es anlegen?",
"bsp": "Ich spare lieber vorsichtig. <m>Wie hoch ist das Risiko, dass</m> ich Geld verliere? Das frage ich immer zuerst.",
"folge": [
"Vertraust du Bankberatern?",
"Wo informierst du dich?"
],
"achtung": "<m>dass</m>-Satz: Verb am Ende.",
"bild": "bilder/wort-ki/bank.webp"
},
{
"f": "Ein Berater will, dass du heute unterschreibst. Was sagst du?",
"bsp": "<m>Ich möchte mich zunächst unabhängig informieren.</m> <m>Ich habe nicht vor, heute etwas zu unterschreiben.</m>",
"folge": [
"Wie reagiert der Berater?",
"Fällt dir Nein-Sagen leicht?"
],
"achtung": "vorhaben + <m>zu</m> + Infinitiv.",
"bild": "bilder/dialog/konto-eroeffnen.jpg"
}
],
"dialog": [
{
"f": "Am nächsten Tag ruft der Berater wieder an. Wie bleibst du freundlich, aber klar?",
"bsp": "Danke für Ihren Anruf. <m>Das entspricht nicht meinem Anlageziel.</m> Ich melde mich, wenn ich Interesse habe.",
"folge": [
"Wann wird es aufdringlich?",
"Würdest du die Bank wechseln?"
],
"achtung": "Danke + klare Absage + Abschluss.",
"bild": "bilder/dialog/konto-eroeffnen.jpg"
}
],
"luecken": []
},
"titel": "Bei der Bank",
"emoji": "🏦",
"intro": "Ein Konto eröffnen, eine Überweisung machen, die Karte sperren – Bankdeutsch Schritt für Schritt.",
"titelBild": "bilder/dialog/konto-eroeffnen.jpg",
"titelZuruf": "Ein Konto, bitte!",
"einstieg": {
"bild": "bilder/wort-ki/bank.webp",
"frage": "Hast du in Deutschland ein Bankkonto eröffnet?",
"o": [
"Ja, in der Filiale",
"Ja, online",
"Noch nicht"
],
"aufloesung": "Erzählt kurz: War es leicht? Was war kompliziert?"
},
"wortfeld": [
{
"w": "die Kreditwürdigkeit",
"bild": "bilder/dialog/konto-eroeffnen.jpg",
"bsp": "Die Bank prüft die Kreditwürdigkeit genau."
},
{
"w": "der Zinssatz",
"bild": "bilder/wort-ki/kontostand.webp",
"bsp": "Der Zinssatz ist variabel."
},
{
"w": "die Tilgung",
"bild": "bilder/wort-ki/ueberweisung.webp",
"bsp": "Eine höhere Tilgung verkürzt die Laufzeit."
},
{
"w": "das Phishing",
"bild": "bilder/wort-ki/girokarte.webp",
"bsp": "Phishing-Mails sehen oft täuschend echt aus."
},
{
"w": "die Anlageberatung",
"bild": "bilder/wort-ki/bank.webp",
"bsp": "In der Anlageberatung muss über Risiken aufgeklärt werden."
},
{
"w": "die Provision",
"bild": "bilder/wort-ki/kontoauszug.webp",
"bsp": "Der Berater bekommt eine Provision für den Abschluss."
},
{
"w": "das Basiskonto",
"bild": "bilder/wort-ki/girokonto.webp",
"bsp": "Jeder hat in der EU Anspruch auf ein Basiskonto."
},
{
"w": "die Laufzeit",
"bild": "bilder/wort/termin.jpg",
"bsp": "Die Laufzeit des Kredits beträgt zehn Jahre."
}
],
"redemittel": [
{
"funktion": "Kritisch nachfragen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Welche Kosten kommen insgesamt auf mich zu?</m>",
"erkl": "Gesamtkosten erfragen.",
"bsp": "Welche Kosten kommen über die gesamte Laufzeit auf mich zu?"
},
{
"s": "<m>Erhalten Sie für diesen Abschluss eine Provision?</m>",
"erkl": "Interessenkonflikt prüfen.",
"bsp": "Darf ich fragen, ob Sie für diesen Abschluss eine Provision erhalten?"
},
{
"s": "<m>Wie hoch ist das Risiko, dass</m> …?",
"erkl": "Risiko einschätzen.",
"bsp": "Wie hoch ist das Risiko, dass ich Geld verliere?"
}
]
},
{
"funktion": "Ablehnen und abgrenzen",
"farbe": "rot",
"items": [
{
"s": "<m>Ich möchte mich zunächst unabhängig informieren.</m>",
"erkl": "Zeit gewinnen.",
"bsp": "Danke, aber ich möchte mich zunächst unabhängig informieren."
},
{
"s": "<m>Das entspricht nicht meinem Anlageziel.</m>",
"erkl": "Begründet ablehnen.",
"bsp": "Eine Aktienanlage entspricht nicht meinem Anlageziel."
},
{
"s": "<m>Ich habe nicht vor, heute etwas zu unterschreiben.</m>",
"erkl": "Klare Grenze.",
"bsp": "Ich habe nicht vor, heute etwas zu unterschreiben."
}
]
},
{
"funktion": "Verhandeln",
"farbe": "gold",
"items": [
{
"s": "<m>Bei einer anderen Bank wurde mir</m> … <m>angeboten.</m>",
"erkl": "Vergleich nutzen.",
"bsp": "Bei einer anderen Bank wurde mir ein niedrigerer Zinssatz angeboten."
},
{
"s": "<m>Gibt es hier Verhandlungsspielraum?</m>",
"erkl": "Spielraum testen.",
"bsp": "Gibt es beim Zinssatz noch Verhandlungsspielraum?"
},
{
"s": "<m>Unter der Bedingung, dass</m> …, <m>wäre ich einverstanden.</m>",
"erkl": "Bedingter Abschluss.",
"bsp": "Unter der Bedingung, dass Sondertilgungen möglich sind, wäre ich einverstanden."
}
]
},
{
"funktion": "Als Berater reagieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich kann Ihre Bedenken gut nachvollziehen.</m>",
"erkl": "Empathie.",
"bsp": "Ich kann Ihre Bedenken gut nachvollziehen."
},
{
"s": "<m>Lassen Sie mich die Risiken transparent darstellen.</m>",
"erkl": "Offenheit zeigen.",
"bsp": "Lassen Sie mich die Risiken transparent darstellen."
},
{
"s": "<m>Nehmen Sie sich gern die Zeit, die Sie brauchen.</m>",
"erkl": "Druck rausnehmen.",
"bsp": "Nehmen Sie sich gern die Zeit, die Sie brauchen."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Bei einer anderen Bank",
"pron"
],
[
"wurde",
"verb"
],
[
"mir",
""
],
[
"ein besserer Zins",
"nomen"
],
[
"angeboten.",
"verb"
]
],
"regel": "Passiv Präteritum: wurde … angeboten."
},
{
"satz": [
[
"Unter der Bedingung,",
"pron"
],
[
"dass",
"pron"
],
[
"ich",
"nomen"
],
[
"früher",
""
],
[
"zahlen",
""
],
[
"darf,",
"verb"
],
[
"wäre",
"verb"
],
[
"ich",
"nomen"
],
[
"einverstanden.",
""
]
],
"regel": "Nebensatz zuerst → dann das Verb."
}
],
"saetze": [
{
"teile": [
[
"Welche Kosten",
"pron"
],
[
"kommen",
"verb"
],
[
"insgesamt",
""
],
[
"auf mich",
""
],
[
"zu?",
"verb"
]
],
"hilfe": "trennbar: kommen … zu"
},
{
"teile": [
[
"Ich habe nicht vor,",
"pron"
],
[
"heute",
""
],
[
"etwas",
""
],
[
"zu unterschreiben.",
"verb"
]
],
"hilfe": "zu-Infinitiv am Ende"
},
{
"teile": [
[
"Wie hoch",
"pron"
],
[
"ist",
"verb"
],
[
"das Risiko,",
""
],
[
"dass",
"pron"
],
[
"ich",
"nomen"
],
[
"Geld",
""
],
[
"verliere?",
"verb"
]
],
"hilfe": "zwei Verben: Platz 2 + Ende"
},
{
"teile": [
[
"Lassen",
"verb"
],
[
"Sie",
"nomen"
],
[
"mich",
""
],
[
"die Risiken",
""
],
[
"darstellen.",
"verb"
]
],
"hilfe": "lassen + Infinitiv"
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
"situation": "Eine Kundin bekommt in der Bank ein Anlageprodukt angeboten.",
"zeilen": [
{
"wer": "B",
"t": "Bei Ihrem Kontostand würde ich Ihnen unseren neuen Fonds empfehlen – sehr gute Rendite."
},
{
"wer": "A",
"t": "<m>Erhalten Sie für diesen Abschluss eine Provision?</m>"
},
{
"wer": "B",
"t": "Ja, das muss ich offenlegen. <m>Lassen Sie mich die Risiken transparent darstellen.</m>"
},
{
"wer": "A",
"t": "Gern. <m>Welche Kosten kommen insgesamt auf mich zu?</m>"
},
{
"wer": "B",
"t": "Ein Ausgabeaufschlag von fünf Prozent und jährlich 1,5 Prozent Verwaltung."
},
{
"wer": "A",
"t": "Das ist viel. <m>Das entspricht nicht meinem Anlageziel</m> – ich will flexibel bleiben. <m>Ich möchte mich zunächst unabhängig informieren.</m>"
},
{
"wer": "B",
"t": "<m>Nehmen Sie sich gern die Zeit, die Sie brauchen.</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Welche Kosten kommen insgesamt auf mich ___?",
"loes": "zu"
},
{
"wer": "A",
"t": "Erhalten Sie für diesen Abschluss eine ___?",
"loes": "Provision"
},
{
"wer": "B",
"t": "Lassen Sie mich die Risiken transparent ___.",
"loes": "darstellen"
},
{
"wer": "A",
"t": "Bei einer anderen Bank wurde mir ein niedrigerer Zins ___.",
"loes": "angeboten"
},
{
"wer": "A",
"t": "Gibt es hier ___?",
"loes": "Verhandlungsspielraum"
},
{
"wer": "A",
"t": "Ich habe nicht vor, heute etwas zu ___.",
"loes": "unterschreiben"
}
]
},
"wassagen": [
{
"situation": "Der Berater drängt dich, sofort zu unterschreiben.",
"o": [
"„Okay, dann schnell.“",
"„Ich habe nicht vor, heute etwas zu unterschreiben. Ich möchte mich zunächst unabhängig informieren.“",
"„Sie sind ein Betrüger.“"
],
"r": 1,
"warum": "Klar abgrenzen, ohne unhöflich zu werden."
},
{
"situation": "Du hast ein besseres Angebot von einer anderen Bank.",
"o": [
"„Bei einer anderen Bank wurde mir ein niedrigerer Zinssatz angeboten. Gibt es hier Verhandlungsspielraum?“",
"„Ihr seid zu teuer.“",
"„Ich gehe.“"
],
"r": 0,
"warum": "Vergleich nutzen, um zu verhandeln."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Das Kreditgespräch",
"bild": "bilder/dialog/konto-eroeffnen.jpg",
"a": "Du willst einen Kredit für ein Auto (20.000 €) und verhandelst.",
"b": "Du bist Kreditberaterin und prüfst die Kreditwürdigkeit.",
"ziel": "Ein Kredit mit fairen Bedingungen – oder ein begründetes Nein.",
"hilfe": [
"Welche Kosten kommen insgesamt …?",
"Gibt es Verhandlungsspielraum?",
"Unter der Bedingung, dass …"
],
"c": "Du bist der Partner von A und hast Bedenken wegen der Laufzeit.",
"wendung": "A hat einen negativen Schufa-Eintrag von früher."
},
{
"titel": "Die Phishing-Falle",
"bild": "bilder/wort-ki/girokarte.webp",
"a": "Du hast auf eine Phishing-Mail geklickt und deine Daten eingegeben. Du bist in Panik.",
"b": "Du bist Sicherheitsberater der Bank und bleibst ruhig und klar.",
"ziel": "Ein klarer Notfallplan.",
"hilfe": [
"Ich kann Ihre Bedenken nachvollziehen.",
"Wie hoch ist das Risiko, dass …?",
"Lassen Sie mich …"
],
"c": "Du bist die Tochter von A und hilfst, sich zu erinnern.",
"wendung": "Es wurde bereits Geld ins Ausland überwiesen."
},
{
"titel": "Diskussion: Bargeld abschaffen?",
"bild": "bilder/wort-ki/geldautomat.webp",
"a": "Du bist Bankvorstand und willst Filialen und Geldautomaten reduzieren.",
"b": "Du vertrittst einen Seniorenverband und bist dagegen.",
"ziel": "Ein Kompromiss für die Region.",
"hilfe": [
"Ich vertrete die Ansicht, dass …",
"Das entspricht nicht …",
"Halten wir fest: …"
],
"c": "Du moderierst eine Bürgerversammlung.",
"wendung": "Der letzte Geldautomat im Dorf soll nächsten Monat schließen."
}
],
"fragen": [
{
"q": "Sollte man in der Schule lernen, wie man mit Geld umgeht?",
"bsp": "Unbedingt. <m>Ich halte es für dringend notwendig</m>, dass junge Leute Kredite und Zinsen verstehen.",
"folge": [
"Was hast du darüber gelernt?",
"Wer sollte das unterrichten?"
],
"antw": [
"Ich halte es für notwendig, dass …",
"Viele wissen nicht, …",
"Sinnvoll wäre …"
]
},
{
"q": "Sparen, investieren oder ausgeben – was ist für dich der richtige Mix?",
"bsp": "Ich spare einen Teil, <m>investiere vorsichtig</m> und gönne mir trotzdem etwas. Ein Notgroschen ist mir wichtig.",
"folge": [
"Wie hast du das gelernt?",
"Was würdest du nie tun?"
],
"antw": [
"Mir ist wichtig, dass …",
"Ich würde nie …",
"Einen Teil …"
]
},
{
"q": "Ist Bargeld bald überflüssig? Was spricht dafür, was dagegen?",
"bsp": "<m>Einerseits</m> ist Karte praktisch, <m>andererseits</m> schützt Bargeld die Privatsphäre.",
"folge": [
"Zahlst du noch bar?",
"Wie ist es in deinem Land?"
],
"antw": [
"Einerseits …, andererseits …",
"Dagegen spricht, dass …",
"Ich persönlich …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden, wie man sich vor Phishing schützt.",
"hilfe": [
"Zunächst sollte man …",
"Besonders wichtig ist …",
"Im Ernstfall …"
]
},
{
"frage": "Überzeuge 90 Sekunden: Sollte jeder Mensch privat fürs Alter vorsorgen?",
"hilfe": [
"Ich vertrete die Ansicht …",
"Dem kann man entgegenhalten …",
"Entscheidend ist …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Vergleich zwei Konto-Angebote und erklär uns die versteckten Kosten.",
"Frag in einer Beratung: „Erhalten Sie für diesen Abschluss eine Provision?“",
"Lies einen Wirtschaftsartikel und bring ein neues Fachwort mit."
],
"satz": "Erzähl uns nächstes Mal: Was hat dich überrascht?"
}
}
},
"sp-post": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was schickst du mit der Post – und wohin?",
"bsp": "<m>Ich möchte</m> ein Paket <m>nach</m> Spanien <m>schicken</m>. Meine Schwester wohnt dort.",
"folge": [
"Wie viel kostet das?",
"Schreibst du noch Briefe?"
],
"achtung": "<m>nach</m> + Land: nach Spanien, nach Polen.",
"bild": "bilder/wort-ki/post.webp"
},
{
"f": "Du willst ein Paket abholen, aber es ist für deinen Nachbarn. Was sagst du?",
"bsp": "<m>Ich hole das für meinen Nachbarn ab.</m> <m>Hier ist die Karte und mein Ausweis.</m>",
"folge": [
"Braucht man eine Vollmacht?",
"Holst du oft Pakete für andere?"
],
"achtung": "abholen – trennbar: ich <m>hole</m> … <m>ab</m>.",
"bild": "bilder/wort-ki/paket.webp"
}
],
"dialog": [
{
"f": "Was dauert bei der Post am längsten?",
"bsp": "Die Schlange! Ich frage dann: <m>Wie lange dauert das</m> nach Griechenland?",
"folge": [
"Wann gehst du am liebsten zur Post?",
"Benutzt du Packstationen?"
],
"achtung": "Wie lange <m>dauert</m> das? – Verb auf Platz 2.",
"bild": "bilder/dialog/post.jpg"
}
],
"luecken": []
},
"titel": "Auf der Post",
"emoji": "📮",
"intro": "Ein Paket schicken, einen Brief per Einschreiben senden, ein verlorenes Paket suchen – so klappt es auf der Post.",
"titelBild": "bilder/dialog/post.jpg",
"titelZuruf": "Ein Paket, bitte!",
"einstieg": {
"bild": "bilder/wort-ki/post.webp",
"frage": "Wie oft gehst du zur Post?",
"o": [
"Oft – ich schicke viele Pakete",
"Manchmal",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Was hast du zuletzt geschickt oder abgeholt?"
},
"wortfeld": [
{
"w": "die Post",
"bild": "bilder/wort-ki/post.webp",
"bsp": "Die Post ist neben dem Bahnhof."
},
{
"w": "das Paket",
"bild": "bilder/wort-ki/paket.webp",
"bsp": "Ich möchte ein Paket nach Polen schicken."
},
{
"w": "der Brief",
"bild": "bilder/wort-ki/elternbrief.webp",
"bsp": "Ich schicke einen Brief an meine Oma."
},
{
"w": "die Briefmarke",
"bild": "bilder/wort-ki/briefmarke.webp",
"bsp": "Eine Briefmarke kostet 95 Cent."
},
{
"w": "abholen",
"bild": "bilder/wort-ki/abholen.webp",
"bsp": "Ich muss ein Paket abholen."
},
{
"w": "die Benachrichtigungskarte",
"bild": "bilder/wort-ki/benachrichtigungskarte.webp",
"bsp": "Im Briefkasten war eine Benachrichtigungskarte."
},
{
"w": "die Postleitzahl",
"bild": "bilder/wort-ki/postleitzahl.webp",
"bsp": "Wie ist die Postleitzahl?"
},
{
"w": "die Sendungsnummer",
"bild": "bilder/wort-ki/sendungsnummer.webp",
"bsp": "Mit der Sendungsnummer kann man das Paket suchen."
}
],
"redemittel": [
{
"funktion": "Etwas schicken",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich möchte</m> dieses Paket <m>nach</m> Spanien <m>schicken.</m>",
"erkl": "Land mit nach.",
"bsp": "Ich möchte diesen Brief nach Italien schicken."
},
{
"s": "<m>Wie viel kostet das?</m>",
"erkl": "Nach dem Preis fragen.",
"bsp": "Wie viel kostet ein Paket nach Polen?"
},
{
"s": "<m>Wie lange dauert das?</m>",
"erkl": "Nach der Zeit fragen.",
"bsp": "Wie lange dauert ein Brief in die Türkei?"
}
]
},
{
"funktion": "Briefmarken kaufen",
"farbe": "gold",
"items": [
{
"s": "<m>Ich hätte gern</m> fünf Briefmarken.",
"erkl": "Briefmarken kaufen.",
"bsp": "Ich hätte gern zehn Briefmarken für Briefe."
},
{
"s": "<m>Für einen Brief nach</m> Deutschland.",
"erkl": "Wohin?",
"bsp": "Für einen Brief nach Österreich, bitte."
},
{
"s": "<m>Ist das schwer genug für ein Paket?</m>",
"erkl": "Paket oder Päckchen?",
"bsp": "Ist das ein Paket oder ein Päckchen?"
}
]
},
{
"funktion": "Ein Paket abholen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich möchte ein Paket abholen.</m>",
"erkl": "An der Filiale.",
"bsp": "Guten Tag, ich möchte ein Paket abholen."
},
{
"s": "<m>Hier ist die Karte</m> und mein Ausweis.",
"erkl": "Was man zeigen muss.",
"bsp": "Hier ist die Benachrichtigungskarte und mein Ausweis."
},
{
"s": "<m>Ich hole das für</m> meinen Mann <m>ab.</m>",
"erkl": "Für eine andere Person.",
"bsp": "Ich hole das Paket für meine Nachbarin ab."
}
]
},
{
"funktion": "Ein Problem",
"farbe": "rot",
"items": [
{
"s": "<m>Mein Paket ist nicht angekommen.</m>",
"erkl": "Paket fehlt.",
"bsp": "Mein Paket ist seit zwei Wochen nicht angekommen."
},
{
"s": "<m>Hier ist die Sendungsnummer.</m>",
"erkl": "Zum Suchen.",
"bsp": "Hier ist die Sendungsnummer."
},
{
"s": "<m>Können Sie nachschauen?</m>",
"erkl": "Um Hilfe bitten.",
"bsp": "Können Sie bitte nachschauen, wo das Paket ist?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"das Paket",
""
],
[
"nach Spanien",
""
],
[
"schicken.",
"verb"
]
],
"regel": "möchte + Infinitiv am Ende."
},
{
"satz": [
[
"Ich",
"nomen"
],
[
"hole",
"verb"
],
[
"das Paket",
""
],
[
"für meinen Mann",
""
],
[
"ab.",
"verb"
]
],
"regel": "abholen: „ab“ geht ans Ende."
}
],
"saetze": [
{
"teile": [
[
"Wie viel",
"pron"
],
[
"kostet",
"verb"
],
[
"ein Paket",
"nomen"
],
[
"nach Polen?",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"ein Paket",
""
],
[
"abholen.",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Mein Paket",
"nomen"
],
[
"ist",
"verb"
],
[
"nicht",
""
],
[
"angekommen.",
"verb"
]
],
"hilfe": "Perfekt mit sein"
},
{
"teile": [
[
"Können",
"verb"
],
[
"Sie",
"nomen"
],
[
"bitte",
""
],
[
"nachschauen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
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
"situation": "Nikos schickt ein Paket nach Griechenland.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag! <m>Ich möchte</m> dieses Paket <m>nach</m> Griechenland <m>schicken.</m>"
},
{
"wer": "B",
"t": "Gern. Legen Sie es bitte auf die Waage … 4 Kilo."
},
{
"wer": "A",
"t": "<m>Wie viel kostet das?</m>"
},
{
"wer": "B",
"t": "Das kostet 18,99 Euro."
},
{
"wer": "A",
"t": "Und <m>wie lange dauert das?</m>"
},
{
"wer": "B",
"t": "Ungefähr fünf bis sieben Tage. Hier ist Ihre Sendungsnummer."
},
{
"wer": "A",
"t": "Super. <m>Ich hätte</m> auch <m>gern</m> fünf Briefmarken."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte das Paket nach Polen ___.",
"loes": "schicken"
},
{
"wer": "B",
"t": "Bitte legen Sie es auf die ___.",
"loes": "Waage"
},
{
"wer": "A",
"t": "Wie viel ___ das?",
"loes": "kostet"
},
{
"wer": "A",
"t": "Ich möchte ein Paket ___.",
"loes": "abholen"
},
{
"wer": "B",
"t": "Haben Sie Ihren ___ dabei?",
"loes": "Ausweis"
},
{
"wer": "A",
"t": "Hier ist die ___.",
"loes": "Sendungsnummer"
}
],
"woerter": [
"schicken",
"Waage",
"kostet",
"abholen",
"Ausweis",
"Sendungsnummer"
]
},
"wassagen": [
{
"situation": "Im Briefkasten liegt eine Karte. Du gehst zur Post.",
"o": [
"„Ich möchte ein Paket abholen. Hier ist die Karte.“",
"„Paket her!“",
"„Ich habe Karte.“"
],
"r": 0,
"warum": "Abholen + Karte und Ausweis zeigen."
},
{
"situation": "Dein Paket ist nicht angekommen.",
"o": [
"„Wo ist mein Ding?“",
"„Mein Paket ist nicht angekommen. Hier ist die Sendungsnummer.“",
"„Post schlecht.“"
],
"r": 1,
"warum": "Das Problem sagen und die Nummer zeigen."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Ein Paket in die Heimat",
"bild": "bilder/wort-ki/paket.webp",
"a": "Du schickst ein Paket mit Geschenken in dein Heimatland.",
"b": "Du arbeitest bei der Post. Wiege das Paket und nenne Preis und Dauer.",
"ziel": "Das Paket ist unterwegs.",
"hilfe": [
"Ich möchte dieses Paket nach … schicken.",
"Wie viel kostet das?",
"Wie lange dauert das?",
"Hier ist Ihre Sendungsnummer."
],
"beispiel": [
{
"wer": "A",
"t": "Ich möchte dieses Paket nach Marokko schicken."
},
{
"wer": "B",
"t": "Gern. Das sind 6 Kilo."
},
{
"wer": "A",
"t": "Wie viel kostet das?"
},
{
"wer": "B",
"t": "32 Euro."
}
],
"c": "Du bist die Schwester von A und willst noch etwas ins Paket legen.",
"wendung": "Das Paket ist zu schwer – maximal 20 Kilo."
},
{
"titel": "Paket für die Nachbarin",
"bild": "bilder/wort-ki/abholen.webp",
"a": "Du holst ein Paket für deine Nachbarin ab.",
"b": "Du arbeitest bei der Post. Frag nach Vollmacht und Ausweis.",
"ziel": "A bekommt das Paket.",
"hilfe": [
"Ich hole das Paket für … ab.",
"Haben Sie eine Vollmacht?",
"Hier ist mein Ausweis.",
"Ich rufe sie an."
],
"c": "Du bist die Nachbarin und bist am Telefon.",
"wendung": "Die Nachbarin hat die Vollmacht nicht unterschrieben."
},
{
"titel": "Wo ist mein Paket?",
"bild": "bilder/wort-ki/sendungsnummer.webp",
"a": "Dein Paket ist seit zwei Wochen nicht da.",
"b": "Du arbeitest bei der Post und suchst mit der Sendungsnummer.",
"ziel": "A findet das Paket.",
"hilfe": [
"Mein Paket ist nicht angekommen.",
"Haben Sie die Sendungsnummer?",
"Das Paket liegt bei …",
"Können Sie nachschauen?"
],
"c": "Du bist ein Nachbar von A – vielleicht hast du das Paket?",
"wendung": "Das Paket wurde beim Nachbarn abgegeben!"
}
],
"fragen": [
{
"q": "Was schickst du mit der Post – und wohin?",
"bsp": "Ich schicke <m>Pakete</m> nach Polen, zu meiner Mutter.",
"folge": [
"Was schickst du ihr?",
"Wie viel kostet das?"
],
"antw": [
"Ich schicke … nach …",
"Es kostet …",
"Ich schicke selten …"
]
},
{
"q": "Wo holst du deine Pakete ab, wenn du nicht zu Hause bist?",
"bsp": "Ich hole sie bei der <m>Packstation</m> ab. Manchmal nimmt sie mein Nachbar.",
"folge": [
"Ist das praktisch?",
"Was ist schon schiefgegangen?"
],
"antw": [
"Ich hole sie bei … ab.",
"Manchmal …",
"Einmal war das Paket …"
]
},
{
"q": "Schreibst du noch Briefe oder Postkarten? An wen?",
"bsp": "Ja, ich schreibe <m>Postkarten</m> aus dem Urlaub an meine Oma.",
"folge": [
"Was schreibst du darauf?",
"Bekommst du auch Post?"
],
"antw": [
"Ich schreibe … an …",
"Ich schreibe nie …",
"Ich bekomme …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von einem Paket, das du geschickt oder bekommen hast.",
"hilfe": [
"Ich habe … geschickt.",
"Darin war …",
"Es hat … gedauert.",
"Die Person hat sich …"
]
},
{
"frage": "Erklär einer neuen Person: Was macht man mit einer Benachrichtigungskarte?",
"hilfe": [
"die Karte",
"zur Post",
"der Ausweis",
"abholen"
]
}
],
"mission": {
"titel": "Deine Mission bei der Post",
"aufgaben": [
"Kauf Briefmarken: „Ich hätte gern fünf Briefmarken für Briefe in Deutschland.“",
"Frag: „Wie lange dauert ein Paket nach …?“",
"Hol ein Paket ab und sag: „Hier ist die Karte und mein Ausweis.“"
],
"satz": "Erzähl uns nächstes Mal: Was hast du verschickt?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was hast du schon einmal per Einschreiben geschickt – und warum?",
"bsp": "Meine Kündigung. <m>Ich möchte die Kündigung per Einschreiben verschicken</m>, damit ich einen Nachweis habe.",
"folge": [
"Was schickst du noch so?",
"Wann ist ein Einschreiben wichtig?"
],
"achtung": "<m>damit</m> → Verb am Ende.",
"bild": "bilder/wort-ki/post.webp"
},
{
"f": "Laut Sendungsverfolgung ist dein Paket da – aber es ist nicht da. Was sagst du?",
"bsp": "<m>Laut Sendungsverfolgung wurde das Paket zugestellt</m>, aber ich habe es nicht bekommen.",
"folge": [
"Wo suchst du zuerst?",
"Wen fragst du?"
],
"achtung": "Passiv Präteritum: <m>wurde</m> zugestellt.",
"bild": "bilder/wort-ki/sendungsnummer.webp"
}
],
"dialog": [
{
"f": "Dein Laptop kommt nach zwei Wochen – aber kaputt. Was machst du?",
"bsp": "Ich mache Fotos und frage: <m>Wie kann ich den Schaden melden?</m>",
"folge": [
"Wer muss zahlen?",
"Verschickst du teure Sachen versichert?"
],
"achtung": "Fotos zuerst – dann melden.",
"bild": "bilder/dialog/post.jpg"
}
],
"luecken": []
},
"titel": "Auf der Post",
"emoji": "📮",
"intro": "Ein Paket schicken, einen Brief per Einschreiben senden, ein verlorenes Paket suchen – so klappt es auf der Post.",
"titelBild": "bilder/dialog/post.jpg",
"titelZuruf": "Ein Paket, bitte!",
"einstieg": {
"bild": "bilder/wort-ki/post.webp",
"frage": "Wie oft gehst du zur Post?",
"o": [
"Oft – ich schicke viele Pakete",
"Manchmal",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Was hast du zuletzt geschickt oder abgeholt?"
},
"wortfeld": [
{
"w": "das Einschreiben",
"bild": "bilder/wort-ki/einschreiben.webp",
"bsp": "Die Kündigung schicke ich per Einschreiben."
},
{
"w": "die Packstation",
"bild": "bilder/wort-ki/paket.webp",
"bsp": "Ich lasse mir Pakete an die Packstation schicken."
},
{
"w": "die Vollmacht",
"bild": "bilder/wort-ki/abholvollmacht.webp",
"bsp": "Ohne Vollmacht darf ich das Paket nicht abholen."
},
{
"w": "der Nachsendeauftrag",
"bild": "bilder/wort-ki/nachsendung.webp",
"bsp": "Nach dem Umzug habe ich einen Nachsendeauftrag gestellt."
},
{
"w": "die Zollerklärung",
"bild": "bilder/wort-ki/post.webp",
"bsp": "Für Pakete in die Schweiz braucht man eine Zollerklärung."
},
{
"w": "die Sendungsverfolgung",
"bild": "bilder/wort-ki/sendungsnummer.webp",
"bsp": "In der Sendungsverfolgung steht „zugestellt“."
},
{
"w": "der Nachforschungsantrag",
"bild": "bilder/dialog/post.jpg",
"bsp": "Ich stelle einen Nachforschungsantrag für das verlorene Paket."
},
{
"w": "versichert",
"bild": "bilder/wort-ki/briefmarke.webp",
"bsp": "Das Paket ist bis 500 Euro versichert."
}
],
"redemittel": [
{
"funktion": "Versand genau klären",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich möchte</m> die Kündigung <m>per Einschreiben verschicken.</m>",
"erkl": "Mit Nachweis senden.",
"bsp": "Ich möchte den Brief per Einschreiben mit Rückschein verschicken."
},
{
"s": "<m>Ist das Paket versichert?</m>",
"erkl": "Sicherheit erfragen.",
"bsp": "Bis zu welchem Wert ist das Paket versichert?"
},
{
"s": "<m>Brauche ich dafür eine Zollerklärung?</m>",
"erkl": "Für Länder außerhalb der EU.",
"bsp": "Brauche ich für Pakete in die Schweiz eine Zollerklärung?"
}
]
},
{
"funktion": "Umzug und Adressen",
"farbe": "gold",
"items": [
{
"s": "<m>Ich bin umgezogen und möchte einen Nachsendeauftrag stellen.</m>",
"erkl": "Post an neue Adresse.",
"bsp": "Ich bin umgezogen und möchte einen Nachsendeauftrag stellen."
},
{
"s": "<m>Ab wann gilt das?</m>",
"erkl": "Zeitpunkt klären.",
"bsp": "Ab wann gilt der Nachsendeauftrag?"
},
{
"s": "<m>Was kostet das für</m> sechs Monate?",
"erkl": "Kosten klären.",
"bsp": "Was kostet das für zwölf Monate?"
}
]
},
{
"funktion": "Ein Problem melden",
"farbe": "rot",
"items": [
{
"s": "<m>Laut Sendungsverfolgung wurde das Paket zugestellt, aber</m> …",
"erkl": "Widerspruch beschreiben.",
"bsp": "Laut Sendungsverfolgung wurde das Paket zugestellt, aber ich habe nichts bekommen."
},
{
"s": "<m>Ich möchte einen Nachforschungsantrag stellen.</m>",
"erkl": "Offiziell suchen lassen.",
"bsp": "Ich möchte einen Nachforschungsantrag stellen."
},
{
"s": "<m>Das Paket ist beschädigt angekommen.</m>",
"erkl": "Schaden melden.",
"bsp": "Das Paket ist beschädigt angekommen – die Vase ist kaputt."
}
]
},
{
"funktion": "Höflich nachhaken",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Könnten Sie mir sagen, wo</m> … <m>ist?</m>",
"erkl": "Indirekte Frage.",
"bsp": "Könnten Sie mir sagen, wo mein Paket gerade ist?"
},
{
"s": "<m>Was kann ich jetzt noch tun?</m>",
"erkl": "Nach Optionen fragen.",
"bsp": "Was kann ich jetzt noch tun?"
},
{
"s": "<m>Bekomme ich dafür eine Bestätigung?</m>",
"erkl": "Absichern.",
"bsp": "Bekomme ich für die Meldung eine Bestätigung?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Könnten Sie mir sagen,",
"pron"
],
[
"wo",
"pron"
],
[
"mein Paket",
"nomen"
],
[
"gerade",
""
],
[
"ist?",
"verb"
]
],
"regel": "indirekte Frage → Verb am Ende."
},
{
"satz": [
[
"Das Paket",
"nomen"
],
[
"wurde",
"verb"
],
[
"gestern",
""
],
[
"zugestellt.",
"verb"
]
],
"regel": "Passiv Präteritum: wurde … zugestellt."
}
],
"saetze": [
{
"teile": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"den Brief",
""
],
[
"per Einschreiben",
""
],
[
"verschicken.",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Ich bin umgezogen",
"pron"
],
[
"und",
""
],
[
"möchte",
"verb"
],
[
"einen Nachsendeauftrag",
""
],
[
"stellen.",
"verb"
]
],
"hilfe": "zweiter Hauptsatz: Verb + Infinitiv"
},
{
"teile": [
[
"Das Paket",
"nomen"
],
[
"ist",
"verb"
],
[
"beschädigt",
""
],
[
"angekommen.",
"verb"
]
],
"hilfe": "Perfekt mit sein"
},
{
"teile": [
[
"Bekomme",
"verb"
],
[
"ich",
"nomen"
],
[
"dafür",
""
],
[
"eine Bestätigung?",
""
]
],
"hilfe": "Verb zuerst"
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
"situation": "Frau Weber vermisst ein wichtiges Paket.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. <m>Laut Sendungsverfolgung wurde das Paket zugestellt, aber</m> ich habe nichts bekommen."
},
{
"wer": "B",
"t": "Haben Sie bei den Nachbarn gefragt?"
},
{
"wer": "A",
"t": "Ja, überall. Niemand hat es. Es war ein Laptop für 600 Euro."
},
{
"wer": "B",
"t": "<m>Ist das Paket versichert?</m> Dann können Sie einen Nachforschungsantrag stellen."
},
{
"wer": "A",
"t": "Ja, bis 750 Euro. <m>Ich möchte einen Nachforschungsantrag stellen.</m>"
},
{
"wer": "B",
"t": "Gern. Das dauert ungefähr zwei Wochen."
},
{
"wer": "A",
"t": "<m>Bekomme ich dafür eine Bestätigung?</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte die Kündigung per ___ verschicken.",
"loes": "Einschreiben"
},
{
"wer": "B",
"t": "Mit oder ohne ___?",
"loes": "Rückschein"
},
{
"wer": "A",
"t": "Ich bin umgezogen und möchte einen ___ stellen.",
"loes": "Nachsendeauftrag"
},
{
"wer": "A",
"t": "Laut Sendungsverfolgung wurde das Paket ___.",
"loes": "zugestellt"
},
{
"wer": "B",
"t": "Dann stellen wir einen ___.",
"loes": "Nachforschungsantrag"
},
{
"wer": "A",
"t": "Bekomme ich dafür eine ___?",
"loes": "Bestätigung"
}
],
"woerter": [
"Einschreiben",
"Rückschein",
"Nachsendeauftrag",
"zugestellt",
"Nachforschungsantrag",
"Bestätigung"
]
},
"wassagen": [
{
"situation": "Du kündigst deinen Handyvertrag und willst einen Nachweis.",
"o": [
"„Ich möchte die Kündigung per Einschreiben verschicken.“",
"„Normal, bitte.“",
"„Egal wie.“"
],
"r": 0,
"warum": "Einschreiben = Nachweis, dass der Brief angekommen ist."
},
{
"situation": "Online steht „zugestellt“, aber du hast nichts.",
"o": [
"„Laut Sendungsverfolgung wurde das Paket zugestellt, aber ich habe es nicht bekommen.“",
"„Lüge!“",
"„Paket weg.“"
],
"r": 0,
"warum": "Den Widerspruch sachlich beschreiben."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Das verschwundene Paket",
"bild": "bilder/wort-ki/sendungsnummer.webp",
"a": "Dein Paket (Laptop) wurde angeblich zugestellt – du hast es nicht.",
"b": "Du arbeitest bei der Post und erklärst die Möglichkeiten.",
"ziel": "Ein Plan, wie A das Paket oder das Geld bekommt.",
"hilfe": [
"Laut Sendungsverfolgung …",
"Ich möchte einen Nachforschungsantrag stellen.",
"Ist das Paket versichert?"
],
"c": "Du bist ein Nachbar, der ein Paket vor der Tür gesehen hat.",
"wendung": "C hat gesehen, wie jemand ein Paket mitgenommen hat."
},
{
"titel": "Der Umzug",
"bild": "bilder/wort-ki/nachsendung.webp",
"a": "Du ziehst nächsten Monat um und willst, dass deine Post ankommt.",
"b": "Du erklärst Nachsendeauftrag, Kosten und Dauer.",
"ziel": "Die Post von A kommt an der neuen Adresse an.",
"hilfe": [
"Ich bin umgezogen …",
"Ab wann gilt das?",
"Was kostet das?"
],
"c": "Du bist der neue Mitbewohner und fragst, was mit seiner Post passiert.",
"wendung": "Der Umzug wird um zwei Wochen verschoben."
},
{
"titel": "Paket in die Schweiz",
"bild": "bilder/wort-ki/post.webp",
"a": "Du schickst ein Geburtstagspaket in die Schweiz – mit Schokolade und einem Pullover.",
"b": "Du erklärst die Zollerklärung.",
"ziel": "Ein korrekt ausgefülltes Paket.",
"hilfe": [
"Brauche ich dafür eine Zollerklärung?",
"Was muss ich angeben?",
"Wie viel ist das wert?"
],
"c": "Du bist die Empfängerin in der Schweiz am Telefon – du musstest letztes Mal Zoll zahlen.",
"wendung": "Im Paket ist auch eine Flasche Wein."
}
],
"fragen": [
{
"q": "Was ist dir schon mit einem Paket passiert – verloren, kaputt, zu spät?",
"bsp": "Mein Paket war <m>zwei Wochen zu spät</m>. Laut Sendungsverfolgung war es in einem anderen Ort.",
"folge": [
"Was hast du gemacht?",
"Wer hat dir geholfen?"
],
"antw": [
"Mein Paket war …",
"Laut Sendungsverfolgung …",
"Am Ende …"
]
},
{
"q": "Wann schickst du etwas per Einschreiben?",
"bsp": "Wenn es <m>wichtig</m> ist, zum Beispiel eine Kündigung. Dann habe ich einen Nachweis.",
"folge": [
"Was war dein letztes Einschreiben?",
"Wann reicht eine E-Mail?"
],
"antw": [
"Wenn es wichtig ist, …",
"Zum Beispiel …",
"Eine E-Mail reicht, wenn …"
]
},
{
"q": "Bestellst du viel online? Was bedeutet das für die Umwelt?",
"bsp": "Ja, fast jede Woche. <m>Mir ist klar, dass</m> das viel Verpackung bedeutet.",
"folge": [
"Was könntest du ändern?",
"Was kaufst du nie online?"
],
"antw": [
"Mir ist klar, dass …",
"Ich könnte …",
"Ich kaufe nie online …"
]
}
],
"challenge": [
{
"frage": "Erklär 90 Sekunden, wie man ein Einschreiben verschickt – und warum.",
"hilfe": [
"Zuerst …",
"Wichtig ist …",
"Man braucht das, wenn …"
]
},
{
"frage": "Erzähl 90 Sekunden deine beste oder schlimmste Paket-Geschichte.",
"hilfe": [
"Einmal …",
"Dann …",
"Am Ende …"
]
}
],
"mission": {
"titel": "Deine Mission bei der Post",
"aufgaben": [
"Frag nach dem Preis für ein Einschreiben: „Was kostet ein Einschreiben mit Rückschein?“",
"Erkläre jemandem, wie ein Nachsendeauftrag funktioniert.",
"Verfolge ein Paket online und erklär uns die Status-Meldungen."
],
"satz": "Erzähl uns nächstes Mal: Welche Wörter waren neu?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Vertraust du der Post bei wichtigen Fristen?",
"bsp": "Nicht ganz. <m>Es ist zwingend erforderlich, dass</m> der Brief rechtzeitig ankommt – deshalb nehme ich ein Einschreiben.",
"folge": [
"Was machst du bei ganz wichtigen Dingen?",
"Hattest du schon Probleme?"
],
"achtung": "<m>dass</m>-Satz: Verb am Ende.",
"bild": "bilder/wort-ki/post.webp"
},
{
"f": "Dein Paket kommt beschädigt an. Was sagst du in der Filiale?",
"bsp": "<m>Ich möchte einen Schaden geltend machen.</m> <m>Die Verpackung war offensichtlich</m> beschädigt.",
"folge": [
"Wer haftet?",
"Was verlangst du?"
],
"achtung": "formell: <m>einen Schaden geltend machen</m>.",
"bild": "bilder/wort-ki/einschreiben.webp"
}
],
"dialog": [
{
"f": "Das Amt bestätigt den Eingang einen Tag zu spät. Wer ist schuld – und was tust du?",
"bsp": "<m>Es kann nicht sein, dass</m> ich dafür bestraft werde. Ich habe den Einlieferungsbeleg und lege Widerspruch ein.",
"folge": [
"Würdest du so weit gehen?",
"Was lernst du daraus?"
],
"achtung": "<m>Es kann nicht sein, dass</m> … = starke Kritik.",
"bild": "bilder/dialog/post.jpg"
}
],
"luecken": []
},
"titel": "Auf der Post",
"emoji": "📮",
"intro": "Ein Paket schicken, einen Brief per Einschreiben senden, ein verlorenes Paket suchen – so klappt es auf der Post.",
"titelBild": "bilder/dialog/post.jpg",
"titelZuruf": "Ein Paket, bitte!",
"einstieg": {
"bild": "bilder/wort-ki/post.webp",
"frage": "Wie oft gehst du zur Post?",
"o": [
"Oft – ich schicke viele Pakete",
"Manchmal",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Was hast du zuletzt geschickt oder abgeholt?"
},
"wortfeld": [
{
"w": "die Zustellung",
"bild": "bilder/wort-ki/paket.webp",
"bsp": "Die Zustellung erfolgt werktags bis 20 Uhr."
},
{
"w": "die Haftung",
"bild": "bilder/wort-ki/briefmarke.webp",
"bsp": "Die Haftung ist auf 500 Euro begrenzt."
},
{
"w": "der Zustellnachweis",
"bild": "bilder/wort-ki/einschreiben.webp",
"bsp": "Ohne Zustellnachweis lässt sich das kaum beweisen."
},
{
"w": "die Fristwahrung",
"bild": "bilder/wort/termin.jpg",
"bsp": "Zur Fristwahrung muss der Brief rechtzeitig ankommen."
},
{
"w": "die Logistikbranche",
"bild": "bilder/dialog/post.jpg",
"bsp": "Die Logistikbranche kämpft mit Personalmangel."
},
{
"w": "der Ablageort",
"bild": "bilder/wort-ki/abholung.webp",
"bsp": "Als Ablageort habe ich die Garage angegeben."
},
{
"w": "die Schadensmeldung",
"bild": "bilder/wort-ki/defekt.webp",
"bsp": "Die Schadensmeldung muss innerhalb von sieben Tagen erfolgen."
},
{
"w": "die Arbeitsbedingungen",
"bild": "bilder/wort-ki/paket.webp",
"bsp": "Die Arbeitsbedingungen von Paketboten stehen in der Kritik."
}
],
"redemittel": [
{
"funktion": "Fristen und Nachweise",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Es ist zwingend erforderlich, dass</m> … <m>rechtzeitig ankommt.</m>",
"erkl": "Dringlichkeit betonen.",
"bsp": "Es ist zwingend erforderlich, dass der Widerspruch bis Freitag ankommt."
},
{
"s": "<m>Welche Versandart bietet den sichersten Nachweis?</m>",
"erkl": "Option vergleichen.",
"bsp": "Welche Versandart bietet den sichersten Zustellnachweis?"
},
{
"s": "<m>Kann ich davon ausgehen, dass</m> …?",
"erkl": "Sicherheit erfragen.",
"bsp": "Kann ich davon ausgehen, dass der Brief morgen zugestellt wird?"
}
]
},
{
"funktion": "Schäden geltend machen",
"farbe": "rot",
"items": [
{
"s": "<m>Ich möchte einen Schaden geltend machen.</m>",
"erkl": "Formell beginnen.",
"bsp": "Ich möchte für dieses Paket einen Schaden geltend machen."
},
{
"s": "<m>Die Verpackung war offensichtlich</m> …",
"erkl": "Zustand beschreiben.",
"bsp": "Die Verpackung war offensichtlich durchnässt und eingedrückt."
},
{
"s": "<m>Wer haftet in diesem Fall?</m>",
"erkl": "Verantwortung klären.",
"bsp": "Wer haftet in diesem Fall – der Händler oder der Zusteller?"
}
]
},
{
"funktion": "Kritik am System",
"farbe": "gold",
"items": [
{
"s": "<m>Es kann nicht sein, dass</m> …",
"erkl": "Deutliche Kritik.",
"bsp": "Es kann nicht sein, dass man drei Mal umsonst zur Filiale fährt."
},
{
"s": "<m>Mir ist bewusst, dass</m> …, <m>dennoch</m> …",
"erkl": "Verständnis + Kritik.",
"bsp": "Mir ist bewusst, dass Sie unter Druck stehen, dennoch erwarte ich eine Lösung."
},
{
"s": "<m>Ich würde anregen, dass</m> …",
"erkl": "Verbesserung vorschlagen.",
"bsp": "Ich würde anregen, dass Zusteller länger warten, bevor sie eine Karte einwerfen."
}
]
},
{
"funktion": "Als Mitarbeiter reagieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bedaure die Unannehmlichkeiten.</m>",
"erkl": "Formell entschuldigen.",
"bsp": "Ich bedaure die Unannehmlichkeiten sehr."
},
{
"s": "<m>Ich leite Ihr Anliegen umgehend weiter.</m>",
"erkl": "Handeln zusagen.",
"bsp": "Ich leite Ihr Anliegen umgehend an die Zustellbasis weiter."
},
{
"s": "<m>Im Rahmen der Haftung</m> …",
"erkl": "Grenzen erklären.",
"bsp": "Im Rahmen der Haftung können wir bis zu 500 Euro erstatten."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Es ist erforderlich,",
"pron"
],
[
"dass",
"pron"
],
[
"der Brief",
"nomen"
],
[
"rechtzeitig",
""
],
[
"ankommt.",
"verb"
]
],
"regel": "dass + trennbares Verb: ankommt am Ende."
},
{
"satz": [
[
"Mir ist bewusst,",
"pron"
],
[
"dass",
"pron"
],
[
"Sie",
"nomen"
],
[
"unter Druck",
""
],
[
"stehen,",
"verb"
],
[
"dennoch",
"pron"
],
[
"erwarte",
"verb"
],
[
"ich",
"nomen"
],
[
"eine Lösung.",
""
]
],
"regel": "dennoch + Verb sofort."
}
],
"saetze": [
{
"teile": [
[
"Kann",
"verb"
],
[
"ich",
"nomen"
],
[
"davon ausgehen,",
""
],
[
"dass",
"pron"
],
[
"er",
"nomen"
],
[
"morgen",
""
],
[
"ankommt?",
"verb"
]
],
"hilfe": "zwei Verben"
},
{
"teile": [
[
"Ich möchte",
"pron"
],
[
"einen Schaden",
""
],
[
"geltend",
""
],
[
"machen.",
"verb"
]
],
"hilfe": "geltend machen"
},
{
"teile": [
[
"Es kann nicht sein,",
"pron"
],
[
"dass",
"pron"
],
[
"niemand",
"nomen"
],
[
"Bescheid",
""
],
[
"weiß.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich würde anregen,",
"pron"
],
[
"dass",
"pron"
],
[
"Zusteller",
"nomen"
],
[
"länger",
""
],
[
"warten.",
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
"situation": "Ein Kunde muss eine Frist einhalten und spricht in der Postfiliale.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. <m>Es ist zwingend erforderlich, dass</m> dieser Widerspruch bis Freitag beim Amt <m>ankommt.</m>"
},
{
"wer": "B",
"t": "Dann empfehle ich ein Einschreiben mit Rückschein."
},
{
"wer": "A",
"t": "<m>Kann ich davon ausgehen, dass</m> er bis Freitag zugestellt wird?"
},
{
"wer": "B",
"t": "Garantieren kann ich das leider nicht. Für eine garantierte Zustellung gibt es den Expressversand."
},
{
"wer": "A",
"t": "Ehrlich gesagt: <m>Es kann nicht sein, dass</m> man für Sicherheit so viel extra zahlen muss."
},
{
"wer": "B",
"t": "<m>Ich bedaure</m> das. Alternativ können Sie den Brief auch persönlich beim Amt abgeben und sich den Eingang bestätigen lassen."
},
{
"wer": "A",
"t": "Gute Idee – das ist am sichersten."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Welche Versandart bietet den sichersten ___?",
"loes": "Nachweis"
},
{
"wer": "B",
"t": "Ein Einschreiben mit ___.",
"loes": "Rückschein"
},
{
"wer": "A",
"t": "Ich möchte einen Schaden ___ machen.",
"loes": "geltend"
},
{
"wer": "A",
"t": "Wer ___ in diesem Fall?",
"loes": "haftet"
},
{
"wer": "B",
"t": "Ich bedaure die ___.",
"loes": "Unannehmlichkeiten"
},
{
"wer": "B",
"t": "Ich leite Ihr Anliegen ___ weiter.",
"loes": "umgehend"
}
]
},
"wassagen": [
{
"situation": "Du musst eine Frist einhalten – welche Frage ist am besten?",
"o": [
"„Kommt das an?“",
"„Welche Versandart bietet den sichersten Zustellnachweis?“",
"„Schnell, bitte!“"
],
"r": 1,
"warum": "Präzise fragen = präzise Antwort."
},
{
"situation": "Als Mitarbeiterin: Ein Kunde ist berechtigt verärgert.",
"o": [
"„Das ist nicht meine Schuld.“",
"„Ich bedaure die Unannehmlichkeiten und leite Ihr Anliegen umgehend weiter.“",
"„Da kann man nichts machen.“"
],
"r": 1,
"warum": "Bedauern + Handeln."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die Frist",
"bild": "bilder/wort-ki/einschreiben.webp",
"a": "Dein Widerspruch gegen einen Bescheid muss morgen ankommen. Du suchst die sicherste Lösung.",
"b": "Du arbeitest bei der Post und erklärst Optionen und Grenzen.",
"ziel": "Ein sicherer Weg, die Frist zu wahren.",
"hilfe": [
"Es ist zwingend erforderlich, dass …",
"Kann ich davon ausgehen, dass …?",
"Welche Versandart …?"
],
"c": "Du bist Anwältin und gibst A am Telefon Tipps.",
"wendung": "Die Post schließt in 10 Minuten."
},
{
"titel": "Der Schaden",
"bild": "bilder/wort-ki/defekt.webp",
"a": "Dein teurer Fernseher kam mit gebrochenem Bildschirm an.",
"b": "Du arbeitest im Kundenservice und erklärst die Haftung.",
"ziel": "Klar, wer zahlt.",
"hilfe": [
"Ich möchte einen Schaden geltend machen.",
"Wer haftet in diesem Fall?",
"Im Rahmen der Haftung …"
],
"c": "Du bist der Online-Händler und sagst, der Versand ist nicht dein Problem.",
"wendung": "Das Paket wurde ohne Unterschrift an der Tür abgelegt."
},
{
"titel": "Bürgerforum: Zustellung auf dem Land",
"bild": "bilder/dialog/post.jpg",
"a": "Du lebst auf dem Dorf: Die Postfiliale soll schließen.",
"b": "Du vertrittst das Logistikunternehmen.",
"ziel": "Konkrete Ideen für das Dorf.",
"hilfe": [
"Es kann nicht sein, dass …",
"Mir ist bewusst, dass …, dennoch …",
"Ich würde anregen, dass …"
],
"c": "Du bist Paketbotin und erzählst von deinem Arbeitsalltag.",
"wendung": "Ein Supermarkt im Ort bietet an, Pakete anzunehmen."
}
],
"fragen": [
{
"q": "Sollten Behörden mehr digital statt per Brief arbeiten?",
"bsp": "Ja. <m>Es kann nicht sein, dass</m> man 2026 noch Fristen per Post einhalten muss.",
"folge": [
"Was spricht für Briefe?",
"Wer wird dabei vergessen?"
],
"antw": [
"Es kann nicht sein, dass …",
"Dafür spricht, dass …",
"Man darf nicht vergessen, dass …"
]
},
{
"q": "Haben Paketboten gute Arbeitsbedingungen? Was müsste sich ändern?",
"bsp": "<m>Mir ist bewusst, dass</m> sie unter großem Zeitdruck stehen. Höhere Versandkosten wären fair.",
"folge": [
"Würdest du mehr zahlen?",
"Wer trägt die Verantwortung?"
],
"antw": [
"Mir ist bewusst, dass …",
"Es wäre fair, wenn …",
"Verantwortlich sind …"
]
},
{
"q": "Wer haftet, wenn ein Paket beschädigt ankommt – Absender, Post oder Käufer?",
"bsp": "<m>In der Regel</m> haftet der Versender gegenüber dem Kunden, er kann sich dann an die Post wenden.",
"folge": [
"Kennst du einen Fall?",
"Wie beweist man den Schaden?"
],
"antw": [
"In der Regel …",
"Der Kunde sollte …",
"Wichtig ist, dass …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden, wie man eine Frist sicher einhält.",
"hilfe": [
"Zunächst …",
"Besonders sicher ist …",
"Im Zweifel …"
]
},
{
"frage": "Halte 90 Sekunden eine Rede: Mehr Respekt für Paketboten!",
"hilfe": [
"Täglich …",
"Dabei …",
"Deshalb …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Finde heraus, welche Versandart den sichersten Nachweis bietet – und erklär sie uns.",
"Formuliere eine formelle Schadensmeldung (gern erfunden).",
"Frag in der Filiale: „Kann ich davon ausgehen, dass der Brief morgen ankommt?“"
],
"satz": "Erzähl uns nächstes Mal: Was hast du herausgefunden?"
}
}
},
"sp-bahn": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wohin bist du zuletzt mit dem Zug gefahren?",
"bsp": "Nach Hamburg. Ich habe gesagt: <m>Eine Fahrkarte nach Hamburg, bitte. Hin und zurück.</m>",
"folge": [
"Wie lange hat die Fahrt gedauert?",
"Fährst du lieber Zug oder Auto?"
],
"achtung": "Perfekt mit <m>sein</m>: Ich <m>bin</m> gefahren.",
"bild": "bilder/wort/bahnsteig.jpg"
},
{
"f": "Jemand sitzt auf deinem reservierten Platz. Was sagst du?",
"bsp": "Entschuldigung, <m>das ist mein Platz. Ich habe reserviert.</m>",
"folge": [
"Was machst du, wenn die Person nicht aufsteht?",
"Reservierst du immer?"
],
"achtung": "freundlich starten: <m>Entschuldigung</m>, …",
"bild": "bilder/wort-ki/fahrkarte.webp"
}
],
"dialog": [
{
"f": "Du weißt nicht, ob du umsteigen musst. Wen fragst du und wie?",
"bsp": "Ich frage den Schaffner: <m>Muss ich umsteigen?</m> <m>Von welchem Gleis fährt</m> der Zug?",
"folge": [
"Benutzt du die Bahn-App?",
"Hast du dich schon mal verfahren?"
],
"achtung": "umsteigen – Modalverb + Infinitiv am Ende.",
"bild": "bilder/dialog/bahnhof.jpg"
}
],
"luecken": []
},
"titel": "In der Bahn",
"emoji": "🚆",
"intro": "Ticket kaufen, umsteigen, Verspätung, Platz besetzt – so kommst du mit der Bahn ans Ziel.",
"titelBild": "bilder/dialog/bahnhof.jpg",
"titelZuruf": "Fährt der Zug pünktlich?",
"einstieg": {
"bild": "bilder/wort/bahnsteig.jpg",
"frage": "Fährst du oft mit der Bahn?",
"o": [
"Jeden Tag",
"Manchmal",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Was war deine beste oder schlimmste Zugfahrt?"
},
"wortfeld": [
{
"w": "der Bahnhof",
"bild": "bilder/wort/bahnhof.jpg",
"bsp": "Der Bahnhof ist im Zentrum."
},
{
"w": "die Fahrkarte",
"bild": "bilder/wort-ki/fahrkarte.webp",
"bsp": "Ich kaufe eine Fahrkarte am Automaten."
},
{
"w": "das Gleis",
"bild": "bilder/wort/gleis.jpg",
"bsp": "Der Zug fährt von Gleis 5."
},
{
"w": "der Bahnsteig",
"bild": "bilder/wort/bahnsteig.jpg",
"bsp": "Wir warten auf dem Bahnsteig."
},
{
"w": "die Verspätung",
"bild": "bilder/wort/verspaetung.jpg",
"bsp": "Der Zug hat 20 Minuten Verspätung."
},
{
"w": "umsteigen",
"bild": "bilder/wort/umsteigen.jpg",
"bsp": "In Köln müssen wir umsteigen."
},
{
"w": "der Anschluss",
"bild": "bilder/wort-ki/anschluss.webp",
"bsp": "Ich habe meinen Anschluss verpasst."
},
{
"w": "die U-Bahn",
"bild": "bilder/wort/u-bahn.jpg",
"bsp": "Ich fahre mit der U-Bahn zur Arbeit."
}
],
"redemittel": [
{
"funktion": "Eine Fahrkarte kaufen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Eine Fahrkarte nach</m> Berlin, <m>bitte.</m>",
"erkl": "Am Schalter.",
"bsp": "Eine Fahrkarte nach München, bitte."
},
{
"s": "<m>Hin und zurück</m> oder <m>einfach?</m>",
"erkl": "Die Frage am Schalter.",
"bsp": "Hin und zurück, bitte."
},
{
"s": "<m>Wann fährt der nächste Zug nach</m> …?",
"erkl": "Nach der Zeit fragen.",
"bsp": "Wann fährt der nächste Zug nach Hamburg?"
}
]
},
{
"funktion": "Den Weg finden",
"farbe": "gold",
"items": [
{
"s": "<m>Von welchem Gleis fährt</m> der Zug?",
"erkl": "Gleis fragen.",
"bsp": "Von welchem Gleis fährt der ICE nach Köln?"
},
{
"s": "<m>Muss ich umsteigen?</m>",
"erkl": "Nach Umsteigen fragen.",
"bsp": "Muss ich in Frankfurt umsteigen?"
},
{
"s": "<m>Ist das der Zug nach</m> …?",
"erkl": "Sicher sein.",
"bsp": "Entschuldigung, ist das der Zug nach Bremen?"
}
]
},
{
"funktion": "Im Zug",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ist hier noch frei?</m>",
"erkl": "Nach einem Platz fragen.",
"bsp": "Entschuldigung, ist hier noch frei?"
},
{
"s": "<m>Das ist mein Platz.</m> Ich habe reserviert.",
"erkl": "Wenn jemand auf deinem Platz sitzt.",
"bsp": "Entschuldigung, das ist mein Platz. Ich habe reserviert."
},
{
"s": "<m>Hier ist meine Fahrkarte.</m>",
"erkl": "Bei der Kontrolle.",
"bsp": "Hier ist meine Fahrkarte – auf dem Handy."
}
]
},
{
"funktion": "Verspätung",
"farbe": "rot",
"items": [
{
"s": "<m>Hat der Zug Verspätung?</m>",
"erkl": "Nachfragen.",
"bsp": "Hat der Zug nach Leipzig Verspätung?"
},
{
"s": "<m>Ich habe meinen Anschluss verpasst.</m>",
"erkl": "Problem melden.",
"bsp": "Ich habe meinen Anschluss in Hannover verpasst."
},
{
"s": "<m>Was soll ich jetzt machen?</m>",
"erkl": "Um Hilfe bitten.",
"bsp": "Was soll ich jetzt machen? Gibt es einen anderen Zug?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Wann",
"pron"
],
[
"fährt",
"verb"
],
[
"der nächste Zug",
"nomen"
],
[
"nach Berlin?",
""
]
],
"regel": "W-Frage: Verb auf Platz 2."
},
{
"satz": [
[
"Ich",
"nomen"
],
[
"muss",
"verb"
],
[
"in Köln",
""
],
[
"umsteigen.",
"verb"
]
],
"regel": "Modalverb Platz 2, Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Von welchem Gleis",
"pron"
],
[
"fährt",
"verb"
],
[
"der Zug?",
"nomen"
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Muss",
"verb"
],
[
"ich",
"nomen"
],
[
"umsteigen?",
"verb"
]
],
"hilfe": "Ja/Nein-Frage"
},
{
"teile": [
[
"Ist",
"verb"
],
[
"hier",
"nomen"
],
[
"noch",
""
],
[
"frei?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"habe",
"verb"
],
[
"meinen Anschluss",
""
],
[
"verpasst.",
"verb"
]
],
"hilfe": "Perfekt"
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
"situation": "Lina fährt mit dem Zug zu ihrer Freundin.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag! <m>Eine Fahrkarte nach</m> Hamburg, <m>bitte.</m>"
},
{
"wer": "B",
"t": "<m>Hin und zurück oder einfach?</m>"
},
{
"wer": "A",
"t": "Einfach. <m>Wann fährt der nächste Zug?</m>"
},
{
"wer": "B",
"t": "Um 10:15 Uhr von Gleis 7. Sie müssen in Hannover umsteigen."
},
{
"wer": "A",
"t": "… Entschuldigung, <m>ist hier noch frei?</m>"
},
{
"wer": "C",
"t": "Ja, bitte."
},
{
"wer": "A",
"t": "Oh nein – der Zug hat 30 Minuten Verspätung. <m>Ich habe meinen Anschluss verpasst!</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Eine Fahrkarte nach Köln, ___.",
"loes": "bitte"
},
{
"wer": "B",
"t": "Hin und zurück oder ___?",
"loes": "einfach"
},
{
"wer": "A",
"t": "Von welchem ___ fährt der Zug?",
"loes": "Gleis"
},
{
"wer": "B",
"t": "Von Gleis 3. Sie müssen in Bonn ___.",
"loes": "umsteigen"
},
{
"wer": "A",
"t": "Ist hier noch ___?",
"loes": "frei"
},
{
"wer": "A",
"t": "Der Zug hat 20 Minuten ___.",
"loes": "Verspätung"
}
],
"woerter": [
"bitte",
"einfach",
"Gleis",
"umsteigen",
"frei",
"Verspätung"
]
},
"wassagen": [
{
"situation": "Jemand sitzt auf deinem reservierten Platz.",
"o": [
"„Weg da!“",
"„Entschuldigung, das ist mein Platz. Ich habe reserviert.“",
"„Mein Stuhl!“"
],
"r": 1,
"warum": "Freundlich und klar."
},
{
"situation": "Du bist nicht sicher, ob das der richtige Zug ist.",
"o": [
"„Entschuldigung, ist das der Zug nach Dresden?“",
"„Dresden?“",
"„Wo Zug?“"
],
"r": 0,
"warum": "Einfach fragen – das machen alle."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Am Fahrkartenschalter",
"bild": "bilder/wort-ki/fahrkarte.webp",
"a": "Du kaufst eine Fahrkarte für dich und dein Kind nach München.",
"b": "Du arbeitest am Schalter. Frag: wann? hin und zurück? Bahncard?",
"ziel": "A hat die Fahrkarten und weiß Gleis und Zeit.",
"hilfe": [
"Eine Fahrkarte nach …, bitte.",
"Hin und zurück oder einfach?",
"Wann fährt der nächste Zug?",
"Von welchem Gleis?",
"Muss ich umsteigen?"
],
"beispiel": [
{
"wer": "A",
"t": "Zwei Fahrkarten nach München, bitte."
},
{
"wer": "B",
"t": "Hin und zurück?"
},
{
"wer": "A",
"t": "Nein, einfach. Wann fährt der nächste Zug?"
},
{
"wer": "B",
"t": "Um 14 Uhr, Gleis 2."
}
],
"c": "Du bist das Kind (8 Jahre) und hast Fragen.",
"wendung": "Der Zug ist ausgebucht – es gibt nur noch Stehplätze."
},
{
"titel": "Mein Platz!",
"bild": "bilder/dialog/b2-zug-platz-besetzt.jpg",
"a": "Du hast einen Platz reserviert. Jemand sitzt dort.",
"b": "Du sitzt auf dem Platz und hast nicht gewusst, dass er reserviert ist.",
"ziel": "Alle haben einen Platz.",
"hilfe": [
"Entschuldigung, das ist mein Platz.",
"Oh, das wusste ich nicht.",
"Hier ist meine Reservierung.",
"Dort ist noch frei."
],
"c": "Du bist der Schaffner und hilfst.",
"wendung": "Die Reservierung von A ist für den falschen Tag!"
},
{
"titel": "Anschluss verpasst",
"bild": "bilder/dialog/anschluss-verpasst.jpg",
"a": "Dein Zug war zu spät. Du hast den Anschluss verpasst.",
"b": "Du arbeitest bei der Information am Bahnhof.",
"ziel": "A weiß, wie es weitergeht.",
"hilfe": [
"Ich habe meinen Anschluss verpasst.",
"Was soll ich jetzt machen?",
"Der nächste Zug fährt um …",
"Ihre Fahrkarte gilt auch für …"
],
"c": "Du hast das gleiche Problem und fährst in die gleiche Richtung.",
"wendung": "Heute fährt kein Zug mehr – es gibt ein Hotel-Gutschein."
}
],
"fragen": [
{
"q": "Wohin fährst du gern mit dem Zug?",
"bsp": "Ich fahre gern nach <m>Hamburg</m>. Die Fahrt dauert drei Stunden.",
"folge": [
"Mit wem fährst du?",
"Was machst du im Zug?"
],
"antw": [
"Ich fahre gern nach …",
"Die Fahrt dauert …",
"Im Zug …"
]
},
{
"q": "Fährst du lieber Zug, Bus oder Auto? Warum?",
"bsp": "Ich fahre lieber <m>Zug</m>, weil ich lesen kann.",
"folge": [
"Was nervt dich am Zug?",
"Hast du ein Deutschlandticket?"
],
"antw": [
"Ich fahre lieber …, weil …",
"Mich nervt …",
"Ich habe (kein) …"
]
},
{
"q": "Was war deine längste Verspätung mit der Bahn?",
"bsp": "Einmal hatte mein Zug <m>zwei Stunden</m> Verspätung. Ich habe im Bahnhof gewartet.",
"folge": [
"Was hast du gemacht?",
"Bist du pünktlich angekommen?"
],
"antw": [
"Einmal hatte mein Zug …",
"Ich habe …",
"Am Ende …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von deiner letzten Zugfahrt.",
"hilfe": [
"Ich bin nach … gefahren.",
"Der Zug war …",
"Ich habe …",
"Lustig / schlimm war …"
]
},
{
"frage": "Erklär einer neuen Person: Wie kauft man in Deutschland eine Fahrkarte?",
"hilfe": [
"am Automaten",
"online",
"die App",
"die Bahncard"
]
}
],
"mission": {
"titel": "Deine Mission am Bahnhof",
"aufgaben": [
"Frag am Schalter oder Infopunkt: „Wann fährt der nächste Zug nach …?“",
"Frag: „Von welchem Gleis fährt der Zug?“",
"Hör eine Durchsage genau zu und erzähl uns, was gesagt wurde."
],
"satz": "Erzähl uns nächstes Mal: Was hast du verstanden?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was war deine schlimmste Verspätung mit der Bahn?",
"bsp": "<m>Wegen der Verspätung habe ich</m> meinen Anschlusszug <m>verpasst</m> – zwei Stunden Warten!",
"folge": [
"Was hast du dann gemacht?",
"Hast du Geld zurückbekommen?"
],
"achtung": "<m>wegen</m> + Genitiv: wegen der Verspätung.",
"bild": "bilder/wort/bahnsteig.jpg"
},
{
"f": "Jemand telefoniert sehr laut im Ruhebereich. Was sagst du?",
"bsp": "<m>Würde es Ihnen etwas ausmachen, leiser zu telefonieren?</m> Das ist der Ruhebereich.",
"folge": [
"Wie reagiert die Person?",
"Was nervt dich im Zug am meisten?"
],
"achtung": "<m>Würde es Ihnen etwas ausmachen</m>, … zu …? = sehr höflich.",
"bild": "bilder/dialog/c1-zug-faellt-aus.jpg"
}
],
"dialog": [
{
"f": "Auch der nächste ICE fällt aus. Was würdest du machen?",
"bsp": "<m>Gibt es eine Alternative, falls</m> auch der nächste Zug ausfällt? Sonst nehme ich einen Fernbus.",
"folge": [
"Würdest du ein Taxi nehmen?",
"Wer zahlt das?"
],
"achtung": "<m>falls</m> → Verb am Ende.",
"bild": "bilder/dialog/bahnhof.jpg"
}
],
"luecken": []
},
"titel": "In der Bahn",
"emoji": "🚆",
"intro": "Ticket kaufen, umsteigen, Verspätung, Platz besetzt – so kommst du mit der Bahn ans Ziel.",
"titelBild": "bilder/dialog/bahnhof.jpg",
"titelZuruf": "Fährt der Zug pünktlich?",
"einstieg": {
"bild": "bilder/wort/bahnsteig.jpg",
"frage": "Fährst du oft mit der Bahn?",
"o": [
"Jeden Tag",
"Manchmal",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Was war deine beste oder schlimmste Zugfahrt?"
},
"wortfeld": [
{
"w": "die Bahncard",
"bild": "bilder/wort-ki/fahrkarte.webp",
"bsp": "Mit der Bahncard 50 zahle ich nur die Hälfte."
},
{
"w": "die Zugbindung",
"bild": "bilder/wort-ki/zugbindung.webp",
"bsp": "Mit Zugbindung darf man nur diesen Zug nehmen."
},
{
"w": "der Zugausfall",
"bild": "bilder/dialog/c1-zug-faellt-aus.jpg",
"bsp": "Wegen eines Zugausfalls kam ich zwei Stunden zu spät."
},
{
"w": "die Fahrgastrechte",
"bild": "bilder/wort/verspaetung.jpg",
"bsp": "Bei Verspätung habe ich Fahrgastrechte."
},
{
"w": "die Entschädigung",
"bild": "bilder/wort-ki/anschluss.webp",
"bsp": "Ab 60 Minuten Verspätung gibt es eine Entschädigung."
},
{
"w": "der Schienenersatzverkehr",
"bild": "bilder/wort/bahnhof.jpg",
"bsp": "Wegen Bauarbeiten fährt ein Schienenersatzverkehr."
},
{
"w": "die Sitzplatzreservierung",
"bild": "bilder/dialog/b2-zug-platz-besetzt.jpg",
"bsp": "Eine Sitzplatzreservierung kostet extra."
},
{
"w": "das Deutschlandticket",
"bild": "bilder/wort/ticket.jpg",
"bsp": "Mit dem Deutschlandticket fahre ich im Nahverkehr."
}
],
"redemittel": [
{
"funktion": "Informationen bekommen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Gilt mein Ticket auch für</m> den ICE?",
"erkl": "Gültigkeit fragen.",
"bsp": "Gilt mein Deutschlandticket auch für den Bus?"
},
{
"s": "<m>Wie komme ich am schnellsten nach</m> …?",
"erkl": "Beste Verbindung.",
"bsp": "Wie komme ich am schnellsten zum Flughafen?"
},
{
"s": "<m>Gibt es eine Alternative, falls</m> …?",
"erkl": "Plan B.",
"bsp": "Gibt es eine Alternative, falls der Zug ausfällt?"
}
]
},
{
"funktion": "Verspätung und Ausfall",
"farbe": "rot",
"items": [
{
"s": "<m>Wegen der Verspätung habe ich</m> … <m>verpasst.</m>",
"erkl": "Folge beschreiben.",
"bsp": "Wegen der Verspätung habe ich meinen Anschluss verpasst."
},
{
"s": "<m>Wird meine Zugbindung aufgehoben?</m>",
"erkl": "Wichtig für Sparpreise.",
"bsp": "Wird meine Zugbindung aufgehoben, weil der Zug ausgefallen ist?"
},
{
"s": "<m>Wie kann ich eine Entschädigung beantragen?</m>",
"erkl": "Geld zurück.",
"bsp": "Wie kann ich für die Verspätung eine Entschädigung beantragen?"
}
]
},
{
"funktion": "Im Zug",
"farbe": "gold",
"items": [
{
"s": "<m>Würde es Ihnen etwas ausmachen,</m> leiser zu telefonieren?",
"erkl": "Höflich bitten.",
"bsp": "Würde es Ihnen etwas ausmachen, Ihre Tasche wegzunehmen?"
},
{
"s": "<m>Ich glaube, Sie sitzen auf meinem reservierten Platz.</m>",
"erkl": "Höflich auf Platz hinweisen.",
"bsp": "Entschuldigung, ich glaube, Sie sitzen auf meinem reservierten Platz."
},
{
"s": "<m>Könnten Sie mir mit dem Koffer helfen?</m>",
"erkl": "Um Hilfe bitten.",
"bsp": "Könnten Sie mir kurz mit dem Koffer helfen?"
}
]
},
{
"funktion": "Small Talk",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Fahren Sie auch bis</m> München?",
"erkl": "Gespräch beginnen.",
"bsp": "Fahren Sie auch bis Endstation?"
},
{
"s": "<m>Typisch Bahn, oder?</m>",
"erkl": "Locker über Verspätung.",
"bsp": "Schon wieder 20 Minuten – typisch Bahn, oder?"
},
{
"s": "<m>Gute Weiterreise!</m>",
"erkl": "Freundlich verabschieden.",
"bsp": "Ich muss hier raus – gute Weiterreise!"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Wegen der Verspätung",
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
"den Anschluss",
""
],
[
"verpasst.",
"verb"
]
],
"regel": "Satz beginnt mit wegen → Verb auf Platz 2."
},
{
"satz": [
[
"Würde",
"verb"
],
[
"es",
"nomen"
],
[
"Ihnen",
""
],
[
"etwas ausmachen,",
""
],
[
"leiser",
""
],
[
"zu telefonieren?",
"verb"
]
],
"regel": "zu-Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Gilt",
"verb"
],
[
"mein Ticket",
"nomen"
],
[
"auch",
""
],
[
"für den ICE?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Wie",
"pron"
],
[
"komme",
"verb"
],
[
"ich",
"nomen"
],
[
"am schnellsten",
""
],
[
"zum Flughafen?",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Wird",
"verb"
],
[
"meine Zugbindung",
"nomen"
],
[
"aufgehoben?",
"verb"
]
],
"hilfe": "Passiv: wird … aufgehoben"
},
{
"teile": [
[
"Könnten",
"verb"
],
[
"Sie",
"nomen"
],
[
"mir",
""
],
[
"mit dem Koffer",
""
],
[
"helfen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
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
"situation": "Herr Ahmadi hat ein Problem auf dem Weg zu einem wichtigen Termin.",
"zeilen": [
{
"wer": "A",
"t": "Entschuldigung, <m>wegen der Verspätung habe ich</m> meinen ICE <m>verpasst.</m> Ich habe einen Sparpreis."
},
{
"wer": "B",
"t": "Kein Problem. Die Zugbindung ist aufgehoben – Sie können den nächsten Zug nehmen."
},
{
"wer": "A",
"t": "Super. <m>Wie komme ich am schnellsten nach</m> Stuttgart?"
},
{
"wer": "B",
"t": "Der nächste ICE fährt in 25 Minuten von Gleis 12."
},
{
"wer": "A",
"t": "Ich komme dann über eine Stunde zu spät. <m>Wie kann ich eine Entschädigung beantragen?</m>"
},
{
"wer": "B",
"t": "Am einfachsten online oder in der App – ab 60 Minuten bekommen Sie 25 Prozent zurück."
},
{
"wer": "A",
"t": "Danke für die Hilfe!"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Gilt mein Ticket auch ___ den Regionalexpress?",
"loes": "für"
},
{
"wer": "A",
"t": "Wegen der Verspätung habe ich den Anschluss ___.",
"loes": "verpasst"
},
{
"wer": "B",
"t": "Ihre ___ ist aufgehoben.",
"loes": "Zugbindung"
},
{
"wer": "A",
"t": "Wie kann ich eine ___ beantragen?",
"loes": "Entschädigung"
},
{
"wer": "A",
"t": "Würde es Ihnen etwas ___, leiser zu sprechen?",
"loes": "ausmachen"
},
{
"wer": "B",
"t": "Wegen Bauarbeiten fährt heute ein ___.",
"loes": "Schienenersatzverkehr"
}
],
"woerter": [
"für",
"verpasst",
"Zugbindung",
"Entschädigung",
"ausmachen",
"Schienenersatzverkehr"
]
},
"wassagen": [
{
"situation": "Dein Nachbar im Zug telefoniert sehr laut.",
"o": [
"„Ruhe!“",
"„Würde es Ihnen etwas ausmachen, etwas leiser zu telefonieren?“",
"„Du nervst.“"
],
"r": 1,
"warum": "Würde es Ihnen etwas ausmachen … = sehr höflich."
},
{
"situation": "Dein Zug fällt aus – du hast ein Sparticket.",
"o": [
"„Wird meine Zugbindung aufgehoben?“",
"„Ich will Geld!“",
"„Was jetzt?“"
],
"r": 0,
"warum": "Bei Ausfall wird die Zugbindung aufgehoben."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Zugausfall vor dem Vorstellungsgespräch",
"bild": "bilder/dialog/c1-zug-faellt-aus.jpg",
"a": "Dein Zug fällt aus. In zwei Stunden hast du ein Vorstellungsgespräch in einer anderen Stadt.",
"b": "Du arbeitest in der Bahn-Information und suchst Alternativen.",
"ziel": "A kommt rechtzeitig oder verschiebt den Termin.",
"hilfe": [
"Gibt es eine Alternative, falls …?",
"Wird meine Zugbindung aufgehoben?",
"Ich verspäte mich leider, weil …"
],
"c": "Du bist die Firma von A am Telefon.",
"wendung": "Es gibt einen Bus – aber der braucht eine Stunde länger."
},
{
"titel": "Der laute Nachbar",
"bild": "bilder/dialog/b2-zug-platz-besetzt.jpg",
"a": "Du willst im Ruhebereich arbeiten. Dein Nachbar telefoniert laut.",
"b": "Du telefonierst wichtig und merkst nicht, dass du im Ruhebereich bist.",
"ziel": "Eine freundliche Lösung.",
"hilfe": [
"Würde es Ihnen etwas ausmachen, …?",
"Das ist der Ruhebereich.",
"Ich wusste nicht, dass …"
],
"c": "Du bist der Schaffner.",
"wendung": "B ist Arzt und hat einen Notfall am Telefon."
},
{
"titel": "Entschädigung beantragen",
"bild": "bilder/wort/verspaetung.jpg",
"a": "Du willst Geld für eine Verspätung von 90 Minuten zurück.",
"b": "Du arbeitest am Schalter und erklärst die Fahrgastrechte.",
"ziel": "A weiß, wie viel Geld es gibt und wie man es beantragt.",
"hilfe": [
"Wie kann ich eine Entschädigung beantragen?",
"Ab 60 Minuten …",
"Brauche ich dafür …?"
],
"c": "Du bist eine Freundin, die das schon oft gemacht hat.",
"wendung": "A hat das Ticket nur auf dem Handy – und der Akku ist leer."
}
],
"fragen": [
{
"q": "Ist das Deutschlandticket eine gute Idee? Warum (nicht)?",
"bsp": "Ja, ich finde es super, weil ich <m>viel Geld spare</m>. Aber die Züge sind oft voll.",
"folge": [
"Hast du es?",
"Was müsste besser werden?"
],
"antw": [
"Ich finde es …, weil …",
"Ein Nachteil ist …",
"Besser wäre …"
]
},
{
"q": "Was stört dich im Zug am meisten – und sagst du etwas?",
"bsp": "Mich stört, wenn jemand <m>laut telefoniert</m>. Manchmal sage ich höflich etwas.",
"folge": [
"Wie reagieren die Leute?",
"Gibt es das in deinem Land auch?"
],
"antw": [
"Mich stört, wenn …",
"Manchmal sage ich …",
"Meistens …"
]
},
{
"q": "Was machst du, wenn du wegen der Bahn einen Termin verpasst?",
"bsp": "Ich <m>rufe sofort an</m> und erkläre die Situation. Später beantrage ich eine Entschädigung.",
"folge": [
"Hast du schon Geld zurückbekommen?",
"Wie funktioniert das?"
],
"antw": [
"Ich rufe sofort …",
"Später …",
"Ich habe (noch nie) …"
]
}
],
"challenge": [
{
"frage": "Erklär 90 Sekunden, welche Rechte man bei Zugverspätungen hat.",
"hilfe": [
"Ab 60 Minuten …",
"Ab 120 Minuten …",
"Man beantragt …"
]
},
{
"frage": "Erzähl 90 Sekunden, wie du von zu Hause zum Lieblingsort in deiner Stadt kommst.",
"hilfe": [
"Zuerst …",
"Dann …",
"Dort …"
]
}
],
"mission": {
"titel": "Deine Mission mit der Bahn",
"aufgaben": [
"Plan eine Reise in der Bahn-App auf Deutsch und erklär uns die Verbindung.",
"Frag im Zug höflich: „Würde es Ihnen etwas ausmachen, …?“",
"Finde heraus, wie man bei Verspätung eine Entschädigung beantragt."
],
"satz": "Erzähl uns nächstes Mal: Was hast du herausgefunden?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Sollte die Bahn bei Verspätungen mehr Entschädigung zahlen?",
"bsp": "Ja. <m>Man darf nicht außer Acht lassen, dass</m> viele Menschen deshalb zu spät zur Arbeit kommen.",
"folge": [
"Was würde sich ändern?",
"Was müsste die Bahn zuerst verbessern?"
],
"achtung": "<m>dass</m> → Verb ans Ende.",
"bild": "bilder/wort/bahnsteig.jpg"
},
{
"f": "Du beschwerst dich am Servicepoint. Wie beginnst du?",
"bsp": "<m>Ich möchte mich ausdrücklich über</m> die fehlenden Informationen <m>beschweren</m>. <m>Es ist inakzeptabel, dass</m> niemand Bescheid sagt.",
"folge": [
"Was erwartest du?",
"Wie bleibst du sachlich?"
],
"achtung": "sich beschweren <m>über</m> + Akkusativ.",
"bild": "bilder/dialog/c1-zug-faellt-aus.jpg"
}
],
"dialog": [
{
"f": "Wie würdest du die Beschwerde-E-Mail an die Bahn beginnen?",
"bsp": "Sehr geehrte Damen und Herren, <m>ich möchte mich ausdrücklich über</m> die Fahrt am 12. Mai <m>beschweren</m>. <m>Ich erwarte eine angemessene Entschädigung.</m>",
"folge": [
"Was gehört noch hinein?",
"Wie beendest du die E-Mail?"
],
"achtung": "formeller Brief: Anrede, Anliegen, Forderung, Gruß.",
"bild": "bilder/dialog/bahnhof.jpg"
}
],
"luecken": []
},
"titel": "In der Bahn",
"emoji": "🚆",
"intro": "Ticket kaufen, umsteigen, Verspätung, Platz besetzt – so kommst du mit der Bahn ans Ziel.",
"titelBild": "bilder/dialog/bahnhof.jpg",
"titelZuruf": "Fährt der Zug pünktlich?",
"einstieg": {
"bild": "bilder/wort/bahnsteig.jpg",
"frage": "Fährst du oft mit der Bahn?",
"o": [
"Jeden Tag",
"Manchmal",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Was war deine beste oder schlimmste Zugfahrt?"
},
"wortfeld": [
{
"w": "die Infrastruktur",
"bild": "bilder/wort/gleis.jpg",
"bsp": "Die marode Infrastruktur ist ein Hauptgrund für Verspätungen."
},
{
"w": "die Pünktlichkeitsquote",
"bild": "bilder/wort/verspaetung.jpg",
"bsp": "Die Pünktlichkeitsquote im Fernverkehr ist gesunken."
},
{
"w": "die Verkehrswende",
"bild": "bilder/wort/bahnhof.jpg",
"bsp": "Ohne eine zuverlässige Bahn gelingt keine Verkehrswende."
},
{
"w": "die Fahrgastrechte",
"bild": "bilder/wort-ki/anschluss.webp",
"bsp": "Die EU hat die Fahrgastrechte neu geregelt."
},
{
"w": "der Streik",
"bild": "bilder/dialog/c1-zug-faellt-aus.jpg",
"bsp": "Wegen des Streiks fielen viele Züge aus."
},
{
"w": "die Sanierung",
"bild": "bilder/wort/bahnsteig.jpg",
"bsp": "Die Generalsanierung dauert mehrere Monate."
},
{
"w": "die Barrierefreiheit",
"bild": "bilder/wort/u-bahn.jpg",
"bsp": "Viele Bahnhöfe sind noch nicht barrierefrei."
},
{
"w": "der Pendlerverkehr",
"bild": "bilder/wort/umsteigen.jpg",
"bsp": "Der Pendlerverkehr ist morgens besonders dicht."
}
],
"redemittel": [
{
"funktion": "Sich beschweren",
"farbe": "rot",
"items": [
{
"s": "<m>Ich möchte mich ausdrücklich über</m> … <m>beschweren.</m>",
"erkl": "Formelle Beschwerde.",
"bsp": "Ich möchte mich ausdrücklich über die fehlenden Informationen beschweren."
},
{
"s": "<m>Es ist inakzeptabel, dass</m> …",
"erkl": "Starke Kritik.",
"bsp": "Es ist inakzeptabel, dass niemand über den Ausfall informiert hat."
},
{
"s": "<m>Ich erwarte eine angemessene Entschädigung.</m>",
"erkl": "Forderung.",
"bsp": "Für die entstandenen Kosten erwarte ich eine angemessene Entschädigung."
}
]
},
{
"funktion": "Abwägen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Man darf nicht außer Acht lassen, dass</m> …",
"erkl": "Gegenargument einbeziehen.",
"bsp": "Man darf nicht außer Acht lassen, dass die Infrastruktur jahrzehntelang vernachlässigt wurde."
},
{
"s": "<m>Das liegt nicht zuletzt daran, dass</m> …",
"erkl": "Ursache nennen.",
"bsp": "Das liegt nicht zuletzt daran, dass zu wenig investiert wurde."
},
{
"s": "<m>Unterm Strich</m> …",
"erkl": "Fazit.",
"bsp": "Unterm Strich ist die Bahn trotz allem umweltfreundlicher."
}
]
},
{
"funktion": "Als Bahnmitarbeiter deeskalieren",
"farbe": "gold",
"items": [
{
"s": "<m>Ich verstehe Ihren Unmut vollkommen.</m>",
"erkl": "Empathie.",
"bsp": "Ich verstehe Ihren Unmut vollkommen."
},
{
"s": "<m>Ich kann Ihnen folgende Alternative anbieten:</m> …",
"erkl": "Lösung.",
"bsp": "Ich kann Ihnen folgende Alternative anbieten: den Bus um 18 Uhr."
},
{
"s": "<m>Die Kosten für</m> das Taxi <m>können Sie erstattet bekommen.</m>",
"erkl": "Rechte erklären.",
"bsp": "Die Kosten für das Hotel können Sie erstattet bekommen."
}
]
},
{
"funktion": "Diskutieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich halte es für entscheidend, dass</m> …",
"erkl": "Position.",
"bsp": "Ich halte es für entscheidend, dass mehr Geld in das Schienennetz fließt."
},
{
"s": "<m>Dem würde ich insofern widersprechen, als</m> …",
"erkl": "Differenzierter Widerspruch.",
"bsp": "Dem würde ich insofern widersprechen, als die Preise viele Menschen abschrecken."
},
{
"s": "<m>Lassen Sie mich das an einem Beispiel verdeutlichen.</m>",
"erkl": "Beispiel einleiten.",
"bsp": "Lassen Sie mich das an einem Beispiel verdeutlichen."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Das liegt daran,",
"pron"
],
[
"dass",
"pron"
],
[
"zu wenig",
"nomen"
],
[
"investiert",
""
],
[
"wurde.",
"verb"
]
],
"regel": "Passiv im Nebensatz: wurde am Ende."
},
{
"satz": [
[
"Dem würde ich widersprechen,",
"pron"
],
[
"insofern als",
"pron"
],
[
"die Preise",
"nomen"
],
[
"abschrecken.",
"verb"
]
],
"regel": "insofern als: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Es ist inakzeptabel,",
"pron"
],
[
"dass",
"pron"
],
[
"niemand",
"nomen"
],
[
"informiert",
""
],
[
"wurde.",
"verb"
]
],
"hilfe": "Passiv im Nebensatz"
},
{
"teile": [
[
"Man darf nicht außer Acht lassen,",
"pron"
],
[
"dass",
"pron"
],
[
"die Bahn",
"nomen"
],
[
"umweltfreundlich",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Die Kosten",
"nomen"
],
[
"können",
"verb"
],
[
"erstattet",
""
],
[
"werden.",
"verb"
]
],
"hilfe": "Passiv mit Modalverb"
},
{
"teile": [
[
"Ich halte es für entscheidend,",
"pron"
],
[
"dass",
"pron"
],
[
"mehr Geld",
"nomen"
],
[
"fließt.",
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
"situation": "Eine Pendlerin beschwert sich am Servicepoint nach einem chaotischen Abend.",
"zeilen": [
{
"wer": "A",
"t": "<m>Ich möchte mich ausdrücklich über</m> die Informationspolitik heute <m>beschweren.</m>"
},
{
"wer": "B",
"t": "<m>Ich verstehe Ihren Unmut vollkommen.</m> Was ist passiert?"
},
{
"wer": "A",
"t": "Der Zug stand eine Stunde auf freier Strecke. <m>Es ist inakzeptabel, dass</m> es keine einzige Durchsage gab."
},
{
"wer": "B",
"t": "Das hätte nicht passieren dürfen. <m>Ich kann Ihnen folgende Alternative anbieten:</m> Ein Taxi nach Hause."
},
{
"wer": "A",
"t": "Danke. Und für die verpasste Veranstaltung <m>erwarte ich eine angemessene Entschädigung.</m>"
},
{
"wer": "B",
"t": "<m>Die Kosten für</m> das Taxi <m>können Sie erstattet bekommen</m>, die Veranstaltung leider nicht."
},
{
"wer": "A",
"t": "<m>Unterm Strich</m> ist das unbefriedigend, aber ich danke Ihnen für Ihre Hilfe."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte mich ausdrücklich über die Verspätung ___.",
"loes": "beschweren"
},
{
"wer": "A",
"t": "Es ist ___, dass niemand informiert wurde.",
"loes": "inakzeptabel"
},
{
"wer": "B",
"t": "Ich verstehe Ihren ___ vollkommen.",
"loes": "Unmut"
},
{
"wer": "B",
"t": "Die Kosten können Sie ___ bekommen.",
"loes": "erstattet"
},
{
"wer": "A",
"t": "Das liegt nicht ___ daran, dass zu wenig investiert wurde.",
"loes": "zuletzt"
},
{
"wer": "A",
"t": "Unterm ___ ist die Bahn trotzdem umweltfreundlicher.",
"loes": "Strich"
}
]
},
"wassagen": [
{
"situation": "Du willst dich formell beschweren.",
"o": [
"„Die Bahn ist der Horror!“",
"„Ich möchte mich ausdrücklich über die fehlenden Durchsagen beschweren.“",
"„Nie wieder!“"
],
"r": 1,
"warum": "Formell, klar, konkret."
},
{
"situation": "In einer Diskussion willst du teilweise widersprechen.",
"o": [
"„Quatsch.“",
"„Dem würde ich insofern widersprechen, als die Preise viele abschrecken.“",
"„Nein, nein.“"
],
"r": 1,
"warum": "Differenziert widersprechen."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die gestrandete Reisende",
"bild": "bilder/dialog/c1-zug-faellt-aus.jpg",
"a": "Du sitzt nachts in einem kleinen Bahnhof fest. Der letzte Zug ist ausgefallen.",
"b": "Du arbeitest im Service-Telefon der Bahn und erklärst Hotel-, Taxi- und Entschädigungsregeln.",
"ziel": "Eine Lösung für die Nacht und klare Infos zur Erstattung.",
"hilfe": [
"Ich erwarte …",
"Ich kann Ihnen folgende Alternative anbieten:",
"Die Kosten können Sie erstattet bekommen."
],
"c": "Du bist eine andere Reisende und schlägst vor, ein Taxi zu teilen.",
"wendung": "Das einzige Hotel im Ort ist ausgebucht."
},
{
"titel": "Talkshow: Ist die Bahn noch zu retten?",
"bild": "bilder/wort/gleis.jpg",
"a": "Du bist Verkehrspolitikerin und verteidigst die Investitionen.",
"b": "Du vertrittst einen Fahrgastverband und kritisierst scharf.",
"ziel": "Ein differenziertes Gespräch mit konkreten Forderungen.",
"hilfe": [
"Man darf nicht außer Acht lassen, dass …",
"Dem würde ich insofern widersprechen, als …",
"Unterm Strich …"
],
"c": "Du moderierst die Talkshow.",
"wendung": "Ein Zuschauer ruft an: Er hat wegen der Bahn seinen Job verloren."
},
{
"titel": "Barrierefreiheit",
"bild": "bilder/wort/u-bahn.jpg",
"a": "Du sitzt im Rollstuhl. Der Aufzug am Bahnhof ist seit Wochen kaputt.",
"b": "Du bist Bahnhofsmanager und erklärst die Lage.",
"ziel": "Eine konkrete Zusage.",
"hilfe": [
"Es ist inakzeptabel, dass …",
"Ich verstehe Ihren Unmut.",
"Ich halte es für entscheidend, dass …"
],
"c": "Du bist Journalist und begleitest A.",
"wendung": "Das Ersatzteil kommt erst in drei Monaten."
}
],
"fragen": [
{
"q": "Sollte Bahnfahren kostenlos sein, damit weniger Leute Auto fahren?",
"bsp": "<m>Man darf nicht außer Acht lassen, dass</m> die Bahn erst zuverlässiger werden muss – sonst steigt keiner um.",
"folge": [
"Wer soll das bezahlen?",
"Was würde sich ändern?"
],
"antw": [
"Man darf nicht außer Acht lassen, dass …",
"Unterm Strich …",
"Voraussetzung wäre …"
]
},
{
"q": "Warum ist die Bahn in Deutschland so oft verspätet?",
"bsp": "<m>Das liegt nicht zuletzt daran, dass</m> jahrelang zu wenig in die Schienen investiert wurde.",
"folge": [
"Wie ist es in deinem Land?",
"Was müsste passieren?"
],
"antw": [
"Das liegt nicht zuletzt daran, dass …",
"Hinzu kommt …",
"In meinem Land …"
]
},
{
"q": "Wie würdest du dich bei der Bahn beschweren – mündlich oder schriftlich? Warum?",
"bsp": "Schriftlich, weil ich dann <m>einen Nachweis habe</m> und sachlicher formulieren kann.",
"folge": [
"Was gehört in eine gute Beschwerde?",
"Bringt das etwas?"
],
"antw": [
"Schriftlich, weil …",
"In eine Beschwerde gehört …",
"Ob das etwas bringt, …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden, warum die Bahn in Deutschland oft unpünktlich ist.",
"hilfe": [
"Das liegt nicht zuletzt daran, …",
"Hinzu kommt …",
"Unterm Strich …"
]
},
{
"frage": "Halte 90 Sekunden ein Plädoyer für oder gegen ein Verbot von Kurzstreckenflügen.",
"hilfe": [
"Ich halte es für entscheidend …",
"Dem kann man entgegenhalten …",
"Deshalb …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Lies eine Nachricht über die Bahn und fass sie in drei Sätzen zusammen.",
"Formuliere eine Beschwerde-Mail an die Bahn (gern erfunden).",
"Frag am Servicepoint nach deinen Fahrgastrechten."
],
"satz": "Erzähl uns nächstes Mal: Was hast du gelernt?"
}
}
},
"sp-flughafen": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wohin möchtest du als Nächstes fliegen?",
"bsp": "Ich möchte nach Portugal fliegen. Beim Check-in sage ich: <m>Kann ich einen Fensterplatz haben?</m>",
"folge": [
"Sitzt du lieber am Fenster oder am Gang?",
"Fliegst du gern?"
],
"achtung": "Ich möchte … <m>fliegen</m> – Infinitiv am Ende.",
"bild": "bilder/wort/flughafen.jpg"
},
{
"f": "Dein Koffer ist vielleicht zu schwer. Was fragst du?",
"bsp": "<m>Ist der Koffer zu schwer?</m> <m>Darf ich das</m> ins Handgepäck <m>mitnehmen</m>?",
"folge": [
"Was kostet Übergepäck?",
"Packst du viel ein?"
],
"achtung": "Ja/Nein-Frage: Verb zuerst.",
"bild": "bilder/wort/bordkarte.jpg"
}
],
"dialog": [
{
"f": "Dein Flug hat Verspätung. Was fragst du?",
"bsp": "<m>Mein Flug hat Verspätung.</m> <m>Wann ist das Boarding?</m> Bekomme ich einen Gutschein für Essen?",
"folge": [
"Was machst du beim Warten?",
"Wie lange hast du schon gewartet?"
],
"achtung": "<m>Wann</m> ist …? – Fragewort + Verb.",
"bild": "bilder/wort/flughafen.jpg"
}
],
"luecken": []
},
"titel": "Am Flughafen",
"emoji": "✈️",
"intro": "Einchecken, Gepäck aufgeben, Sicherheitskontrolle, Flug verspätet – sicher durch den Flughafen auf Deutsch.",
"titelBild": "bilder/wort/flughafen.jpg",
"titelZuruf": "Gute Reise!",
"einstieg": {
"bild": "bilder/wort/flughafen.jpg",
"frage": "Fliegst du gern?",
"o": [
"Ja, sehr gern",
"Es geht",
"Nein, ich habe Angst"
],
"aufloesung": "Erzähl kurz: Wohin bist du zuletzt geflogen?"
},
"wortfeld": [
{
"w": "der Flughafen",
"bild": "bilder/wort/flughafen.jpg",
"bsp": "Der Flughafen ist 30 Minuten von der Stadt entfernt."
},
{
"w": "der Flug",
"bild": "bilder/wort/flug.jpg",
"bsp": "Mein Flug geht um 8 Uhr."
},
{
"w": "der Koffer",
"bild": "bilder/wort/koffer.jpg",
"bsp": "Mein Koffer ist sehr schwer."
},
{
"w": "das Gepäck",
"bild": "bilder/wort/gepaeck.jpg",
"bsp": "Wo kann ich mein Gepäck abgeben?"
},
{
"w": "der Reisepass",
"bild": "bilder/wort/reisepass.jpg",
"bsp": "Bitte zeigen Sie Ihren Reisepass."
},
{
"w": "die Bordkarte",
"bild": "bilder/wort/bordkarte.jpg",
"bsp": "Hier ist Ihre Bordkarte."
},
{
"w": "einchecken",
"bild": "bilder/dialog/c1-flug-annulliert-gutschein.jpg",
"bsp": "Ich möchte einchecken."
},
{
"w": "die Verspätung",
"bild": "bilder/wort/verspaetung.jpg",
"bsp": "Der Flug hat zwei Stunden Verspätung."
}
],
"redemittel": [
{
"funktion": "Einchecken",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich möchte einchecken.</m>",
"erkl": "Am Schalter.",
"bsp": "Guten Morgen, ich möchte einchecken."
},
{
"s": "<m>Hier ist mein Reisepass.</m>",
"erkl": "Dokument zeigen.",
"bsp": "Hier ist mein Reisepass und die Buchung."
},
{
"s": "<m>Kann ich einen Fensterplatz haben?</m>",
"erkl": "Sitzplatz wünschen.",
"bsp": "Kann ich einen Platz am Gang haben?"
}
]
},
{
"funktion": "Gepäck",
"farbe": "gold",
"items": [
{
"s": "<m>Ich habe einen Koffer</m> und eine Tasche.",
"erkl": "Gepäck sagen.",
"bsp": "Ich habe einen Koffer zum Aufgeben."
},
{
"s": "<m>Ist der Koffer zu schwer?</m>",
"erkl": "Gewicht fragen.",
"bsp": "Ist mein Koffer zu schwer?"
},
{
"s": "<m>Darf ich das mitnehmen?</m>",
"erkl": "Ins Handgepäck.",
"bsp": "Darf ich die Wasserflasche mitnehmen?"
}
]
},
{
"funktion": "Den Weg finden",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wo ist</m> Gate 12?",
"erkl": "Nach dem Weg fragen.",
"bsp": "Entschuldigung, wo ist Gate B 23?"
},
{
"s": "<m>Wann ist das Boarding?</m>",
"erkl": "Einsteigezeit.",
"bsp": "Wann ist das Boarding für den Flug nach Rom?"
},
{
"s": "<m>Wo kann ich</m> mein Gepäck <m>abholen?</m>",
"erkl": "Nach der Landung.",
"bsp": "Wo kann ich meinen Koffer abholen?"
}
]
},
{
"funktion": "Ein Problem",
"farbe": "rot",
"items": [
{
"s": "<m>Mein Flug hat Verspätung.</m>",
"erkl": "Verspätung.",
"bsp": "Mein Flug hat drei Stunden Verspätung."
},
{
"s": "<m>Mein Koffer ist nicht da.</m>",
"erkl": "Gepäck fehlt.",
"bsp": "Mein Koffer ist nicht angekommen."
},
{
"s": "<m>Was kann ich jetzt machen?</m>",
"erkl": "Um Hilfe bitten.",
"bsp": "Was kann ich jetzt machen?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"einchecken.",
"verb"
]
],
"regel": "möchte + Infinitiv."
},
{
"satz": [
[
"Wo",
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
"mein Gepäck",
""
],
[
"abholen?",
"verb"
]
],
"regel": "W-Frage + Modalverb + Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Kann",
"verb"
],
[
"ich",
"nomen"
],
[
"einen Fensterplatz",
""
],
[
"haben?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Wo",
"pron"
],
[
"ist",
"verb"
],
[
"Gate 12?",
"nomen"
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Mein Flug",
"nomen"
],
[
"hat",
"verb"
],
[
"zwei Stunden",
""
],
[
"Verspätung.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Darf",
"verb"
],
[
"ich",
"nomen"
],
[
"das",
""
],
[
"mitnehmen?",
"verb"
]
],
"hilfe": "trennbar im Infinitiv"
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
"situation": "Familie Nowak fliegt in den Urlaub.",
"zeilen": [
{
"wer": "A",
"t": "Guten Morgen! <m>Ich möchte einchecken.</m> <m>Hier ist mein Reisepass.</m>"
},
{
"wer": "B",
"t": "Danke. Wie viele Koffer haben Sie?"
},
{
"wer": "A",
"t": "<m>Ich habe</m> zwei <m>Koffer.</m> <m>Kann ich einen Fensterplatz haben?</m>"
},
{
"wer": "B",
"t": "Ja, Platz 14A. <m>Hier ist Ihre Bordkarte.</m> Boarding ist um 9:30 Uhr an Gate 22."
},
{
"wer": "A",
"t": "<m>Darf ich</m> die Wasserflasche <m>mitnehmen?</m>"
},
{
"wer": "B",
"t": "Nur leer. Hinter der Kontrolle können Sie sie füllen."
},
{
"wer": "A",
"t": "Danke! Und <m>wo ist</m> Gate 22?"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte ___.",
"loes": "einchecken"
},
{
"wer": "B",
"t": "Ihren ___, bitte.",
"loes": "Reisepass"
},
{
"wer": "A",
"t": "Kann ich einen ___ haben?",
"loes": "Fensterplatz"
},
{
"wer": "B",
"t": "Ihr Koffer ist zu ___ – 25 Kilo.",
"loes": "schwer"
},
{
"wer": "A",
"t": "Wann ist das ___?",
"loes": "Boarding"
},
{
"wer": "A",
"t": "Mein Koffer ist nicht ___.",
"loes": "angekommen"
}
],
"woerter": [
"einchecken",
"Reisepass",
"Fensterplatz",
"schwer",
"Boarding",
"angekommen"
]
},
"wassagen": [
{
"situation": "Am Gepäckband: Dein Koffer kommt nicht.",
"o": [
"„Mein Koffer ist nicht da. Was kann ich jetzt machen?“",
"„Koffer weg!“",
"„Ich gehe.“"
],
"r": 0,
"warum": "Problem sagen und um Hilfe bitten."
},
{
"situation": "Du suchst dein Gate.",
"o": [
"„Entschuldigung, wo ist Gate C 5?“",
"„Gate?“",
"„Ich will fliegen.“"
],
"r": 0,
"warum": "Entschuldigung + wo ist …?"
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Am Check-in-Schalter",
"bild": "bilder/wort/bordkarte.jpg",
"a": "Du checkst ein und möchtest einen Fensterplatz.",
"b": "Du arbeitest am Schalter. Der Koffer ist 3 Kilo zu schwer.",
"ziel": "A hat die Bordkarte und der Koffer ist abgegeben.",
"hilfe": [
"Ich möchte einchecken.",
"Hier ist mein Reisepass.",
"Kann ich einen Fensterplatz haben?",
"Der Koffer ist zu schwer.",
"Das kostet extra."
],
"beispiel": [
{
"wer": "A",
"t": "Guten Tag, ich möchte einchecken."
},
{
"wer": "B",
"t": "Ihren Pass, bitte. Haben Sie Gepäck?"
},
{
"wer": "A",
"t": "Ja, einen Koffer. Kann ich einen Fensterplatz haben?"
},
{
"wer": "B",
"t": "Ja, Platz 20A."
}
],
"c": "Du reist mit A und hast eine leichte Tasche.",
"wendung": "Alle Fensterplätze sind schon weg."
},
{
"titel": "Der Koffer ist weg",
"bild": "bilder/wort/gepaeck.jpg",
"a": "Dein Koffer ist nicht angekommen.",
"b": "Du arbeitest am Gepäckschalter. Frag nach Farbe, Größe und Adresse.",
"ziel": "Die Suche läuft und A weiß, was passiert.",
"hilfe": [
"Mein Koffer ist nicht da.",
"Wie sieht der Koffer aus?",
"Er ist groß und blau.",
"Wir bringen ihn zu Ihnen."
],
"c": "Du reist mit A und beschreibst den Koffer mit.",
"wendung": "Im Koffer sind wichtige Medikamente."
},
{
"titel": "Flug verspätet",
"bild": "bilder/wort/verspaetung.jpg",
"a": "Dein Flug hat 4 Stunden Verspätung. Du hast Hunger.",
"b": "Du arbeitest am Gate und informierst.",
"ziel": "A bekommt einen Essensgutschein.",
"hilfe": [
"Mein Flug hat Verspätung.",
"Wann fliegen wir?",
"Was kann ich jetzt machen?",
"Hier ist ein Gutschein."
],
"c": "Du bist ein anderer Fluggast und weißt mehr.",
"wendung": "Der Flug wird ganz gestrichen."
}
],
"fragen": [
{
"q": "Wohin bist du zuletzt geflogen?",
"bsp": "Ich bin nach <m>Istanbul</m> geflogen. Der Flug hat drei Stunden gedauert.",
"folge": [
"Mit wem?",
"Wie war der Flug?"
],
"antw": [
"Ich bin nach … geflogen.",
"Der Flug hat … gedauert.",
"Es war …"
]
},
{
"q": "Was packst du immer ins Handgepäck?",
"bsp": "Ich packe immer mein <m>Handy</m>, ein Buch und eine Wasserflasche ein.",
"folge": [
"Was darf man nicht mitnehmen?",
"Packst du viel?"
],
"antw": [
"Ich packe immer … ein.",
"Man darf nicht …",
"Ich packe viel / wenig."
]
},
{
"q": "Sitzt du im Flugzeug lieber am Fenster oder am Gang?",
"bsp": "Ich sitze lieber <m>am Fenster</m>, weil ich gern rausschaue.",
"folge": [
"Schläfst du im Flugzeug?",
"Hast du Flugangst?"
],
"antw": [
"Ich sitze lieber …, weil …",
"Im Flugzeug …",
"Ich habe (keine) Angst."
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von deiner letzten Reise mit dem Flugzeug.",
"hilfe": [
"Ich bin nach … geflogen.",
"Am Flughafen …",
"Der Flug …",
"Am Ziel …"
]
},
{
"frage": "Erklär einer neuen Person: Was macht man am Flughafen? Schritt für Schritt.",
"hilfe": [
"Zuerst …",
"Dann …",
"Danach …",
"Am Ende …"
]
}
],
"mission": {
"titel": "Deine Mission am Flughafen",
"aufgaben": [
"Check ein und frag: „Kann ich einen Fensterplatz haben?“",
"Frag nach dem Weg: „Wo ist Gate 12?“",
"Hör eine Durchsage genau zu und erzähl uns, was gesagt wurde."
],
"satz": "Erzähl uns nächstes Mal: Was hast du verstanden?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was nervt dich am Fliegen am meisten?",
"bsp": "Die Regeln fürs Handgepäck. Ich frage immer: <m>Wie viel Handgepäck darf ich mitnehmen?</m>",
"folge": [
"Was nimmst du immer mit?",
"Fliegst du lieber billig oder bequem?"
],
"achtung": "Modalverb + Infinitiv am Ende.",
"bild": "bilder/wort/flughafen.jpg"
},
{
"f": "Dein Flug wurde annulliert. Was sagst du am Schalter?",
"bsp": "<m>Mein Flug wurde annulliert. Wie geht es jetzt weiter?</m> <m>Habe ich Anspruch auf eine Entschädigung?</m>",
"folge": [
"Was willst du: Hotel oder neuen Flug?",
"Kennst du deine Rechte?"
],
"achtung": "Anspruch <m>auf</m> + Akkusativ.",
"bild": "bilder/dialog/c1-flug-annulliert-gutschein.jpg"
}
],
"dialog": [
{
"f": "Am nächsten Morgen ist auch der neue Flug verspätet. Was würdest du tun?",
"bsp": "<m>Ich habe meinen Anschlussflug verpasst, weil</m> der erste Flug ausgefallen ist. Ich würde nach einem Zug fragen.",
"folge": [
"Würdest du dich beschweren?",
"Wie bleibst du ruhig?"
],
"achtung": "weil → Verb ans Ende.",
"bild": "bilder/wort/flughafen.jpg"
}
],
"luecken": []
},
"titel": "Am Flughafen",
"emoji": "✈️",
"intro": "Einchecken, Gepäck aufgeben, Sicherheitskontrolle, Flug verspätet – sicher durch den Flughafen auf Deutsch.",
"titelBild": "bilder/wort/flughafen.jpg",
"titelZuruf": "Gute Reise!",
"einstieg": {
"bild": "bilder/wort/flughafen.jpg",
"frage": "Fliegst du gern?",
"o": [
"Ja, sehr gern",
"Es geht",
"Nein, ich habe Angst"
],
"aufloesung": "Erzähl kurz: Wohin bist du zuletzt geflogen?"
},
"wortfeld": [
{
"w": "die Sicherheitskontrolle",
"bild": "bilder/wort/flughafen.jpg",
"bsp": "An der Sicherheitskontrolle war eine lange Schlange."
},
{
"w": "das Handgepäck",
"bild": "bilder/wort/koffer.jpg",
"bsp": "Flüssigkeiten im Handgepäck dürfen maximal 100 ml haben."
},
{
"w": "das Übergepäck",
"bild": "bilder/wort/gepaeck.jpg",
"bsp": "Für Übergepäck muss man extra bezahlen."
},
{
"w": "der Anschlussflug",
"bild": "bilder/dialog/anschluss-verpasst.jpg",
"bsp": "Ich habe meinen Anschlussflug verpasst."
},
{
"w": "annulliert",
"bild": "bilder/dialog/c1-flug-annulliert-gutschein.jpg",
"bsp": "Mein Flug wurde annulliert."
},
{
"w": "die Umbuchung",
"bild": "bilder/wort/bordkarte.jpg",
"bsp": "Die Umbuchung ist kostenlos."
},
{
"w": "die Gepäckermittlung",
"bild": "bilder/wort/gepaeck.jpg",
"bsp": "Bei der Gepäckermittlung meldet man verlorene Koffer."
},
{
"w": "der Zoll",
"bild": "bilder/wort/reisepass.jpg",
"bsp": "Beim Zoll muss man manche Waren anmelden."
}
],
"redemittel": [
{
"funktion": "Vor dem Flug",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wie viel Handgepäck darf ich mitnehmen?</m>",
"erkl": "Regeln erfragen.",
"bsp": "Wie viel Handgepäck darf ich in der Economy mitnehmen?"
},
{
"s": "<m>Was kostet</m> ein zusätzlicher Koffer?",
"erkl": "Kosten klären.",
"bsp": "Was kostet ein zusätzlicher Koffer bis 23 Kilo?"
},
{
"s": "<m>Könnte ich noch einen Platz neben</m> meiner Tochter <m>bekommen?</m>",
"erkl": "Sitzwunsch.",
"bsp": "Könnte ich noch einen Platz neben meinem Mann bekommen?"
}
]
},
{
"funktion": "Bei Problemen",
"farbe": "rot",
"items": [
{
"s": "<m>Mein Flug wurde annulliert.</m> <m>Wie geht es jetzt weiter?</m>",
"erkl": "Ausfall.",
"bsp": "Mein Flug wurde annulliert. Wie geht es jetzt weiter?"
},
{
"s": "<m>Ich habe meinen Anschlussflug verpasst, weil</m> …",
"erkl": "Grund nennen.",
"bsp": "Ich habe meinen Anschlussflug verpasst, weil der erste Flug zu spät war."
},
{
"s": "<m>Habe ich Anspruch auf</m> eine Entschädigung?",
"erkl": "Rechte erfragen.",
"bsp": "Habe ich Anspruch auf ein Hotelzimmer?"
}
]
},
{
"funktion": "Gepäck melden",
"farbe": "gold",
"items": [
{
"s": "<m>Ich möchte einen verlorenen Koffer melden.</m>",
"erkl": "An der Gepäckermittlung.",
"bsp": "Ich möchte einen verlorenen Koffer melden."
},
{
"s": "<m>Er ist</m> mittelgroß, schwarz <m>und hat</m> einen roten Anhänger.",
"erkl": "Beschreiben.",
"bsp": "Er ist klein, grün und hat Rollen."
},
{
"s": "<m>Bis wann kann ich damit rechnen?</m>",
"erkl": "Zeitpunkt.",
"bsp": "Bis wann kann ich mit meinem Koffer rechnen?"
}
]
},
{
"funktion": "Höflich drängeln",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Mein Flug geht in 20 Minuten – dürfte ich vorgehen?</m>",
"erkl": "Dringlichkeit.",
"bsp": "Entschuldigung, mein Flug geht in 20 Minuten – dürfte ich vorgehen?"
},
{
"s": "<m>Wäre es möglich, dass</m> …?",
"erkl": "Höfliche Bitte.",
"bsp": "Wäre es möglich, dass Sie am Gate Bescheid geben?"
},
{
"s": "<m>Vielen Dank für Ihr Verständnis!</m>",
"erkl": "Danken.",
"bsp": "Vielen Dank für Ihr Verständnis!"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Mein Flug",
"nomen"
],
[
"wurde",
"verb"
],
[
"annulliert.",
"verb"
]
],
"regel": "Passiv Präteritum: wurde … annulliert."
},
{
"satz": [
[
"Ich habe den Anschluss verpasst,",
"pron"
],
[
"weil",
"pron"
],
[
"der Flug",
"nomen"
],
[
"zu spät",
""
],
[
"war.",
"verb"
]
],
"regel": "weil: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Wie viel Handgepäck",
"pron"
],
[
"darf",
"verb"
],
[
"ich",
"nomen"
],
[
"mitnehmen?",
"verb"
]
],
"hilfe": "Modalverb Platz 2"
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
"Anspruch",
""
],
[
"auf ein Hotel?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Bis wann",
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
"damit",
""
],
[
"rechnen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Dürfte",
"verb"
],
[
"ich",
"nomen"
],
[
"vorgehen?",
"verb"
]
],
"hilfe": "Konjunktiv II: dürfte"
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
"situation": "Frau Santos ist in Frankfurt gestrandet.",
"zeilen": [
{
"wer": "A",
"t": "Guten Abend. <m>Mein Flug wurde annulliert.</m> <m>Wie geht es jetzt weiter?</m>"
},
{
"wer": "B",
"t": "Das tut mir leid. Ich kann Sie auf den Flug morgen um 7 Uhr umbuchen."
},
{
"wer": "A",
"t": "Morgen? <m>Habe ich Anspruch auf</m> ein Hotelzimmer?"
},
{
"wer": "B",
"t": "Ja. Hier ist ein Gutschein für das Hotel und für das Abendessen."
},
{
"wer": "A",
"t": "Danke. Und mein Koffer?"
},
{
"wer": "B",
"t": "Der bleibt im System und fliegt morgen mit Ihnen."
},
{
"wer": "A",
"t": "Gut. <m>Vielen Dank für Ihr Verständnis</m> – ich weiß, Sie können nichts dafür."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Mein Flug wurde ___.",
"loes": "annulliert"
},
{
"wer": "B",
"t": "Ich kann Sie auf morgen ___.",
"loes": "umbuchen"
},
{
"wer": "A",
"t": "Habe ich ___ auf ein Hotel?",
"loes": "Anspruch"
},
{
"wer": "A",
"t": "Ich möchte einen verlorenen Koffer ___.",
"loes": "melden"
},
{
"wer": "B",
"t": "Wie sieht er ___?",
"loes": "aus"
},
{
"wer": "A",
"t": "Bis wann kann ich damit ___?",
"loes": "rechnen"
}
],
"woerter": [
"annulliert",
"umbuchen",
"Anspruch",
"melden",
"aus",
"rechnen"
]
},
"wassagen": [
{
"situation": "Die Schlange an der Kontrolle ist lang. Dein Flug geht gleich.",
"o": [
"„Mein Flug geht in 20 Minuten – dürfte ich vorgehen?“",
"„Platz da!“",
"„Schnell, schnell!“"
],
"r": 0,
"warum": "Höflich die Dringlichkeit erklären."
},
{
"situation": "Dein Flug fällt aus. Was fragst du?",
"o": [
"„Wie geht es jetzt weiter? Habe ich Anspruch auf ein Hotel?“",
"„Das ist schlecht.“",
"„Nie wieder fliegen!“"
],
"r": 0,
"warum": "Nach dem nächsten Schritt und deinen Rechten fragen."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Gestrandet!",
"bild": "bilder/dialog/c1-flug-annulliert-gutschein.jpg",
"a": "Dein Flug ist annulliert. Morgen hast du einen wichtigen Termin.",
"b": "Du arbeitest am Service-Schalter der Airline und buchst um.",
"ziel": "A hat einen neuen Flug und ein Hotel.",
"hilfe": [
"Mein Flug wurde annulliert.",
"Wie geht es jetzt weiter?",
"Habe ich Anspruch auf …?"
],
"c": "Du bist ein anderer Passagier und willst auch umbuchen – du bist sehr ungeduldig.",
"wendung": "Es gibt einen Zug, der früher ankommt als der neue Flug."
},
{
"titel": "Übergepäck",
"bild": "bilder/wort/gepaeck.jpg",
"a": "Dein Koffer ist 6 Kilo zu schwer. Du willst nicht 60 Euro zahlen.",
"b": "Du arbeitest am Check-in und bleibst bei den Regeln – aber freundlich.",
"ziel": "Eine günstige Lösung.",
"hilfe": [
"Was kostet …?",
"Wäre es möglich, dass …?",
"Ich packe um."
],
"c": "Du reist mit A und hast Platz in deinem Koffer.",
"wendung": "Auch der Koffer von C ist schon fast voll."
},
{
"titel": "Durch den Zoll",
"bild": "bilder/wort/reisepass.jpg",
"a": "Du kommst aus dem Urlaub mit viel Kaffee, Zigaretten und einem neuen Handy.",
"b": "Du arbeitest beim Zoll und fragst nach.",
"ziel": "A weiß, was erlaubt ist und was nicht.",
"hilfe": [
"Muss ich das anmelden?",
"Wie viel darf man …?",
"Haben Sie etwas zu verzollen?"
],
"c": "Du reist mit A und weißt die Regeln besser.",
"wendung": "Das Handy war ein Geschenk – mit Rechnung von 900 Euro."
}
],
"fragen": [
{
"q": "Was war dein schlimmstes Erlebnis am Flughafen?",
"bsp": "Mein <m>Koffer ist nicht angekommen</m>. Ich musste zwei Tage warten.",
"folge": [
"Was hast du gemacht?",
"Hast du Geld bekommen?"
],
"antw": [
"Mein … ist nicht angekommen.",
"Ich musste …",
"Am Ende …"
]
},
{
"q": "Billigflug oder bequemer Flug – was ist dir wichtiger?",
"bsp": "Mir ist der <m>Preis</m> wichtiger. Für drei Stunden brauche ich keinen Luxus.",
"folge": [
"Wann zahlst du mehr?",
"Was ärgert dich bei Billigfliegern?"
],
"antw": [
"Mir ist … wichtiger.",
"Mehr zahle ich, wenn …",
"Mich ärgert …"
]
},
{
"q": "Was machst du, wenn dein Flug annulliert wird?",
"bsp": "Ich gehe <m>sofort zum Schalter</m> und frage nach einem neuen Flug und einem Hotel.",
"folge": [
"Kennst du deine Rechte?",
"Bleibst du ruhig?"
],
"antw": [
"Ich gehe sofort …",
"Ich frage nach …",
"Ich habe Anspruch auf …"
]
}
],
"challenge": [
{
"frage": "Gib 90 Sekunden Tipps für den ersten Flug.",
"hilfe": [
"Zuerst sollte man …",
"Wichtig ist …",
"Am Flughafen …"
]
},
{
"frage": "Erzähl 90 Sekunden von deinem schönsten Urlaub.",
"hilfe": [
"Ich war in …",
"Besonders schön war …",
"Ich würde wieder …"
]
}
],
"mission": {
"titel": "Deine Mission rund ums Fliegen",
"aufgaben": [
"Finde die Handgepäck-Regeln deiner Airline und erklär sie uns.",
"Finde heraus: Wie viel Entschädigung gibt es bei 3 Stunden Verspätung?",
"Frag beim Check-in: „Könnte ich einen Platz neben … bekommen?“"
],
"satz": "Erzähl uns nächstes Mal: Was hast du herausgefunden?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Sollte Fliegen teurer werden – zum Beispiel wegen des Klimas?",
"bsp": "<m>Abgesehen davon</m>, dass es teuer wäre: Ich finde, Kurzstrecken sollte man mit dem Zug fahren.",
"folge": [
"Wann ist Fliegen okay?",
"Wie oft fliegst du?"
],
"achtung": "<m>Abgesehen davon, dass</m> … = außerdem.",
"bild": "bilder/wort/flughafen.jpg"
},
{
"f": "Die Airline bietet nur einen Gutschein an. Was sagst du?",
"bsp": "<m>Einen Gutschein lehne ich ab – ich bestehe auf</m> der Erstattung. <m>Gemäß der EU-Fluggastrechte steht mir</m> eine Entschädigung <m>zu</m>.",
"folge": [
"Wie reagiert die Airline?",
"Wann würdest du einen Gutschein nehmen?"
],
"achtung": "bestehen <m>auf</m> + Dativ.",
"bild": "bilder/dialog/c1-flug-annulliert-gutschein.jpg"
}
],
"dialog": [
{
"f": "Die Airline lehnt nach sechs Wochen ab. Was jetzt?",
"bsp": "<m>Von außergewöhnlichen Umständen kann keine Rede sein, da</m> das Wetter gut war. <m>Ich behalte mir vor</m>, ein Fluggastportal einzuschalten.",
"folge": [
"Lohnt sich der Aufwand?",
"Kennst du solche Portale?"
],
"achtung": "<m>da</m> → Verb am Ende.",
"bild": "bilder/wort/flughafen.jpg"
}
],
"luecken": []
},
"titel": "Am Flughafen",
"emoji": "✈️",
"intro": "Einchecken, Gepäck aufgeben, Sicherheitskontrolle, Flug verspätet – sicher durch den Flughafen auf Deutsch.",
"titelBild": "bilder/wort/flughafen.jpg",
"titelZuruf": "Gute Reise!",
"einstieg": {
"bild": "bilder/wort/flughafen.jpg",
"frage": "Fliegst du gern?",
"o": [
"Ja, sehr gern",
"Es geht",
"Nein, ich habe Angst"
],
"aufloesung": "Erzähl kurz: Wohin bist du zuletzt geflogen?"
},
"wortfeld": [
{
"w": "die Fluggastrechte",
"bild": "bilder/dialog/c1-flug-annulliert-gutschein.jpg",
"bsp": "Nach den EU-Fluggastrechten steht mir eine Entschädigung zu."
},
{
"w": "außergewöhnliche Umstände",
"bild": "bilder/wort/verspaetung.jpg",
"bsp": "Bei außergewöhnlichen Umständen wie Unwetter entfällt die Entschädigung."
},
{
"w": "die Ausgleichszahlung",
"bild": "bilder/wort/flug.jpg",
"bsp": "Die Ausgleichszahlung hängt von der Flugstrecke ab."
},
{
"w": "die Überbuchung",
"bild": "bilder/wort/bordkarte.jpg",
"bsp": "Wegen Überbuchung wurde mir der Einstieg verweigert."
},
{
"w": "der Klimaschutz",
"bild": "bilder/wort/flughafen.jpg",
"bsp": "Fliegen ist aus Sicht des Klimaschutzes problematisch."
},
{
"w": "die Kompensation",
"bild": "bilder/wort/flug.jpg",
"bsp": "Manche zahlen eine CO₂-Kompensation für ihren Flug."
},
{
"w": "der Gutschein",
"bild": "bilder/dialog/c1-flug-annulliert-gutschein.jpg",
"bsp": "Statt Geld bot die Airline nur einen Gutschein an."
},
{
"w": "die Beförderungsverweigerung",
"bild": "bilder/wort/reisepass.jpg",
"bsp": "Bei einer Beförderungsverweigerung haben Sie besondere Rechte."
}
],
"redemittel": [
{
"funktion": "Rechte durchsetzen",
"farbe": "rot",
"items": [
{
"s": "<m>Gemäß der EU-Fluggastrechte steht mir</m> … <m>zu.</m>",
"erkl": "Rechtsgrundlage nennen.",
"bsp": "Gemäß der EU-Fluggastrechte steht mir eine Ausgleichszahlung zu."
},
{
"s": "<m>Einen Gutschein lehne ich ab – ich bestehe auf</m> …",
"erkl": "Gutschein ablehnen.",
"bsp": "Einen Gutschein lehne ich ab – ich bestehe auf einer Erstattung."
},
{
"s": "<m>Bitte bestätigen Sie mir schriftlich, dass</m> …",
"erkl": "Nachweis sichern.",
"bsp": "Bitte bestätigen Sie mir schriftlich, dass der Flug annulliert wurde."
}
]
},
{
"funktion": "Begründen und widersprechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Von außergewöhnlichen Umständen kann keine Rede sein, da</m> …",
"erkl": "Argument der Airline widerlegen.",
"bsp": "Von außergewöhnlichen Umständen kann keine Rede sein, da andere Flüge planmäßig starteten."
},
{
"s": "<m>Abgesehen davon</m> …",
"erkl": "Zusätzlicher Punkt.",
"bsp": "Abgesehen davon wurden wir nicht über unsere Rechte informiert."
},
{
"s": "<m>Ich behalte mir vor,</m> …",
"erkl": "Weitere Schritte ankündigen.",
"bsp": "Ich behalte mir vor, ein Fluggastrechte-Portal einzuschalten."
}
]
},
{
"funktion": "Als Airline-Mitarbeiter",
"farbe": "gold",
"items": [
{
"s": "<m>Ich bedaure die Situation außerordentlich.</m>",
"erkl": "Formelles Bedauern.",
"bsp": "Ich bedaure die Situation außerordentlich."
},
{
"s": "<m>Bedauerlicherweise handelt es sich um</m> …",
"erkl": "Grund erklären.",
"bsp": "Bedauerlicherweise handelt es sich um einen wetterbedingten Ausfall."
},
{
"s": "<m>Ich kann Ihnen anbieten, Sie</m> … <m>umzubuchen.</m>",
"erkl": "Alternative.",
"bsp": "Ich kann Ihnen anbieten, Sie auf eine Partnerairline umzubuchen."
}
]
},
{
"funktion": "Debattieren: Fliegen und Klima",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Man muss differenzieren zwischen</m> … <m>und</m> …",
"erkl": "Unterscheiden.",
"bsp": "Man muss differenzieren zwischen Geschäftsreisen und Urlaubsflügen."
},
{
"s": "<m>Es wäre zu kurz gegriffen,</m> …",
"erkl": "Vereinfachung kritisieren.",
"bsp": "Es wäre zu kurz gegriffen, nur die Reisenden verantwortlich zu machen."
},
{
"s": "<m>Letztlich</m> …",
"erkl": "Fazit.",
"bsp": "Letztlich braucht es attraktive Alternativen zum Flugzeug."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Gemäß der Fluggastrechte",
"pron"
],
[
"steht",
"verb"
],
[
"mir",
""
],
[
"eine Zahlung",
"nomen"
],
[
"zu.",
"verb"
]
],
"regel": "zustehen: „zu“ am Ende."
},
{
"satz": [
[
"Davon kann keine Rede sein,",
"pron"
],
[
"da",
"pron"
],
[
"andere Flüge",
"nomen"
],
[
"planmäßig",
""
],
[
"starteten.",
"verb"
]
],
"regel": "da: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Bitte bestätigen Sie mir,",
"pron"
],
[
"dass",
"pron"
],
[
"der Flug",
"nomen"
],
[
"annulliert",
""
],
[
"wurde.",
"verb"
]
],
"hilfe": "Passiv im Nebensatz"
},
{
"teile": [
[
"Ich behalte mir vor,",
"pron"
],
[
"einen Anwalt",
""
],
[
"einzuschalten.",
"verb"
]
],
"hilfe": "zu-Infinitiv trennbar"
},
{
"teile": [
[
"Ich kann Ihnen anbieten,",
"pron"
],
[
"Sie",
""
],
[
"auf morgen",
""
],
[
"umzubuchen.",
"verb"
]
],
"hilfe": "zu-Infinitiv: umzubuchen"
},
{
"teile": [
[
"Es wäre zu kurz gegriffen,",
"pron"
],
[
"nur die Reisenden",
""
],
[
"verantwortlich",
""
],
[
"zu machen.",
"verb"
]
],
"hilfe": "zu-Infinitiv am Ende"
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
"situation": "Ein Passagier verlangt nach einer Annullierung sein Recht.",
"zeilen": [
{
"wer": "B",
"t": "<m>Ich bedaure die Situation außerordentlich.</m> <m>Bedauerlicherweise handelt es sich um</m> einen technischen Defekt."
},
{
"wer": "A",
"t": "<m>Gemäß der EU-Fluggastrechte steht mir</m> in diesem Fall eine Ausgleichszahlung <m>zu.</m>"
},
{
"wer": "B",
"t": "Ich kann Ihnen einen Gutschein über 300 Euro anbieten."
},
{
"wer": "A",
"t": "<m>Einen Gutschein lehne ich ab – ich bestehe auf</m> der gesetzlichen Zahlung. <m>Abgesehen davon</m> brauche ich eine Übernachtung."
},
{
"wer": "B",
"t": "Das Hotel organisiere ich Ihnen. Die Zahlung müssen Sie online beantragen."
},
{
"wer": "A",
"t": "<m>Bitte bestätigen Sie mir schriftlich, dass</m> der Flug wegen eines technischen Defekts annulliert wurde."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Gemäß der Fluggastrechte steht mir eine Zahlung ___.",
"loes": "zu"
},
{
"wer": "B",
"t": "Bedauerlicherweise ___ es sich um einen Streik.",
"loes": "handelt"
},
{
"wer": "A",
"t": "Einen Gutschein lehne ich ab – ich ___ auf einer Erstattung.",
"loes": "bestehe"
},
{
"wer": "A",
"t": "Ich ___ mir vor, weitere Schritte einzuleiten.",
"loes": "behalte"
},
{
"wer": "A",
"t": "Von außergewöhnlichen Umständen kann keine ___ sein.",
"loes": "Rede"
},
{
"wer": "B",
"t": "Ich kann Ihnen anbieten, Sie ___.",
"loes": "umzubuchen"
}
]
},
"wassagen": [
{
"situation": "Die Airline bietet nur einen Gutschein an. Du willst Geld.",
"o": [
"„Okay, danke.“",
"„Einen Gutschein lehne ich ab – ich bestehe auf einer Erstattung.“",
"„Gutscheine sind Betrug!“"
],
"r": 1,
"warum": "Klar, sachlich, bestimmt."
},
{
"situation": "In einer Diskussion willst du eine Vereinfachung kritisieren.",
"o": [
"„Das ist dumm.“",
"„Es wäre zu kurz gegriffen, nur die Reisenden verantwortlich zu machen.“",
"„Nein.“"
],
"r": 1,
"warum": "Differenziert kritisieren."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die Ausgleichszahlung",
"bild": "bilder/dialog/c1-flug-annulliert-gutschein.jpg",
"a": "Dein Flug kam 5 Stunden zu spät. Du forderst 400 Euro.",
"b": "Du vertrittst die Airline und berufst dich auf außergewöhnliche Umstände.",
"ziel": "Eine Einigung oder ein klarer nächster Schritt.",
"hilfe": [
"Gemäß der Fluggastrechte …",
"Von außergewöhnlichen Umständen kann keine Rede sein, da …",
"Ich behalte mir vor, …"
],
"c": "Du arbeitest bei einem Fluggastrechte-Portal und berätst A.",
"wendung": "Die Airline beweist ein Unwetter am Abflugort."
},
{
"titel": "Überbucht",
"bild": "bilder/wort/bordkarte.jpg",
"a": "Du darfst wegen Überbuchung nicht einsteigen. Du fliegst zur Hochzeit deiner Schwester.",
"b": "Du suchst am Gate Freiwillige, die später fliegen.",
"ziel": "Eine Lösung, bei der A rechtzeitig ankommt.",
"hilfe": [
"Ich bestehe auf …",
"Ich kann Ihnen anbieten, …",
"Abgesehen davon …"
],
"c": "Du bist ein Passagier, der für 600 Euro freiwillig verzichten würde.",
"wendung": "Es gibt noch einen freien Platz in der Business Class – für 800 Euro Aufpreis."
},
{
"titel": "Podium: Inlandsflüge verbieten?",
"bild": "bilder/wort/flughafen.jpg",
"a": "Du vertrittst eine Umweltorganisation und forderst ein Verbot.",
"b": "Du bist Bürgermeister einer Stadt mit Regionalflughafen.",
"ziel": "Ein Ergebnis mit Abstimmung.",
"hilfe": [
"Man muss differenzieren zwischen …",
"Es wäre zu kurz gegriffen, …",
"Letztlich …"
],
"c": "Du moderierst die Diskussion.",
"wendung": "Ein Gast aus einer Region ohne gute Bahnverbindung meldet sich."
}
],
"fragen": [
{
"q": "Sollten Kurzstreckenflüge in Deutschland verboten werden?",
"bsp": "<m>Abgesehen davon, dass</m> es dem Klima hilft: Mit dem Zug ist man von Stadtmitte zu Stadtmitte oft genauso schnell.",
"folge": [
"Was spricht dagegen?",
"Wie ist es in Frankreich?"
],
"antw": [
"Abgesehen davon, dass …",
"Dagegen spricht …",
"Ein Kompromiss wäre …"
]
},
{
"q": "Wie nachhaltig reist du – und wo machst du Ausnahmen?",
"bsp": "Innerhalb Europas fahre ich Zug, aber <m>zu meiner Familie fliege ich</m> – das ist meine Ausnahme.",
"folge": [
"Hast du ein schlechtes Gewissen?",
"Was sollte sich ändern?"
],
"antw": [
"Innerhalb … fahre ich …",
"Meine Ausnahme ist …",
"Es sollte …"
]
},
{
"q": "Wie setzt du dich gegen eine Airline durch, die nicht zahlen will?",
"bsp": "<m>Ich behalte mir vor</m>, ein Fluggastportal einzuschalten – und setze vorher eine klare Frist.",
"folge": [
"Lohnt sich das?",
"Kennst du jemanden, der es geschafft hat?"
],
"antw": [
"Ich behalte mir vor, …",
"Vorher …",
"Es lohnt sich, wenn …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden die wichtigsten Fluggastrechte.",
"hilfe": [
"Bei Verspätungen ab …",
"Bei Annullierung …",
"Ausgenommen sind …"
]
},
{
"frage": "Halte 90 Sekunden ein Plädoyer: Mehr Nachtzüge statt Kurzstreckenflüge.",
"hilfe": [
"Zunächst …",
"Hinzu kommt …",
"Letztlich …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Lies die EU-Fluggastrechte und erklär uns die wichtigsten drei Punkte.",
"Formuliere eine Forderung an eine Airline (gern erfunden) mit Frist.",
"Diskutiere mit jemandem auf Deutsch: Zug oder Flug für deine nächste Reise?"
],
"satz": "Erzähl uns nächstes Mal: Wie hast du entschieden?"
}
}
},
"sp-hotel": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was ist für dich in einem Hotel wichtig?",
"bsp": "Ein ruhiges Zimmer und WLAN. Ich frage immer: <m>Gibt es hier WLAN?</m>",
"folge": [
"Frühstückst du im Hotel?",
"Wie viel zahlst du pro Nacht?"
],
"achtung": "<m>Gibt es</m> + Akkusativ.",
"bild": "bilder/dialog/hotel-einchecken.jpg"
},
{
"f": "Die Dusche in deinem Zimmer funktioniert nicht. Was sagst du an der Rezeption?",
"bsp": "<m>In meinem Zimmer funktioniert die Dusche nicht.</m> <m>Kann ich ein anderes Zimmer haben?</m>",
"folge": [
"Was bietet die Rezeption an?",
"Ist dir so etwas schon passiert?"
],
"achtung": "<m>In meinem Zimmer</m> – Dativ.",
"bild": "bilder/dialog/hotel-einchecken.jpg"
}
],
"dialog": [
{
"f": "Du kommst ohne Reservierung im Hotel an. Was fragst du?",
"bsp": "<m>Ich möchte ein Zimmer für zwei Nächte.</m> <m>Was kostet das Zimmer pro Nacht?</m>",
"folge": [
"Buchst du lieber online?",
"Wo übernachtest du am liebsten?"
],
"achtung": "für + Akkusativ: <m>für</m> zwei Nächte.",
"bild": "bilder/dialog/hotel-einchecken.jpg"
}
],
"luecken": []
},
"titel": "Im Hotel",
"emoji": "🏨",
"intro": "Einchecken, nach dem Frühstück fragen, sich über das Zimmer beschweren – so klappt es im Hotel.",
"titelBild": "bilder/dialog/hotel-einchecken.jpg",
"titelZuruf": "Willkommen im Hotel!",
"einstieg": {
"bild": "bilder/dialog/hotel-einchecken.jpg",
"frage": "Was ist dir im Hotel am wichtigsten?",
"o": [
"Ein gutes Bett",
"Das Frühstück",
"Der Preis"
],
"aufloesung": "Erzähl kurz: Wie war dein bestes oder schlimmstes Hotel?"
},
"wortfeld": [
{
"w": "die Rezeption",
"bild": "bilder/wort-ki/rezeption.webp",
"bsp": "Die Rezeption ist 24 Stunden geöffnet."
},
{
"w": "die Reservierung",
"bild": "bilder/wort-ki/rezeption.webp",
"bsp": "Ich habe eine Reservierung auf den Namen Müller."
},
{
"w": "das Einzelzimmer",
"bild": "bilder/dialog/hotel-einchecken.jpg",
"bsp": "Ich möchte ein Einzelzimmer für zwei Nächte."
},
{
"w": "die Zimmerkarte",
"bild": "bilder/wort-ki/zimmerkarte.webp",
"bsp": "Hier ist Ihre Zimmerkarte."
},
{
"w": "das Frühstück",
"bild": "bilder/wort-ki/fruehstuecksbuffet.webp",
"bsp": "Das Frühstück ist von 7 bis 10 Uhr."
},
{
"w": "einchecken",
"bild": "bilder/dialog/hotel-einchecken.jpg",
"bsp": "Ab 15 Uhr kann man einchecken."
},
{
"w": "auschecken",
"bild": "bilder/wort-ki/rezeption.webp",
"bsp": "Bis 11 Uhr müssen Sie auschecken."
},
{
"w": "die Beschwerde",
"bild": "bilder/wort-ki/beschwerde.webp",
"bsp": "Ich habe eine Beschwerde: Die Heizung geht nicht."
}
],
"redemittel": [
{
"funktion": "Ankommen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich habe eine Reservierung auf den Namen</m> …",
"erkl": "Beim Einchecken.",
"bsp": "Guten Abend, ich habe eine Reservierung auf den Namen Kaya."
},
{
"s": "<m>Ich möchte ein Zimmer für</m> zwei Nächte.",
"erkl": "Ohne Reservierung.",
"bsp": "Ich möchte ein Doppelzimmer für eine Nacht."
},
{
"s": "<m>Was kostet das Zimmer pro Nacht?</m>",
"erkl": "Preis fragen.",
"bsp": "Was kostet das Zimmer mit Frühstück pro Nacht?"
}
]
},
{
"funktion": "Fragen",
"farbe": "gold",
"items": [
{
"s": "<m>Wann gibt es Frühstück?</m>",
"erkl": "Zeiten.",
"bsp": "Wann gibt es morgen Frühstück?"
},
{
"s": "<m>Gibt es hier WLAN?</m>",
"erkl": "Service fragen.",
"bsp": "Gibt es hier WLAN? Wie ist das Passwort?"
},
{
"s": "<m>Bis wann muss ich auschecken?</m>",
"erkl": "Abreise.",
"bsp": "Bis wann muss ich am Sonntag auschecken?"
}
]
},
{
"funktion": "Ein Problem",
"farbe": "rot",
"items": [
{
"s": "<m>In meinem Zimmer</m> funktioniert die Dusche <m>nicht.</m>",
"erkl": "Problem melden.",
"bsp": "In meinem Zimmer funktioniert das Licht nicht."
},
{
"s": "<m>Das Zimmer ist</m> zu laut.",
"erkl": "Beschreiben.",
"bsp": "Das Zimmer ist leider sehr kalt."
},
{
"s": "<m>Kann ich ein anderes Zimmer haben?</m>",
"erkl": "Lösung wünschen.",
"bsp": "Kann ich bitte ein anderes Zimmer haben?"
}
]
},
{
"funktion": "Bitten",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Können Sie mir ein Taxi rufen?</m>",
"erkl": "Service.",
"bsp": "Können Sie mir morgen um 6 ein Taxi rufen?"
},
{
"s": "<m>Kann ich</m> meinen Koffer <m>hier lassen?</m>",
"erkl": "Nach dem Auschecken.",
"bsp": "Kann ich meinen Koffer bis 16 Uhr hier lassen?"
},
{
"s": "<m>Ich brauche noch</m> ein Handtuch.",
"erkl": "Etwas fehlt.",
"bsp": "Ich brauche noch ein Kissen, bitte."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"habe",
"verb"
],
[
"eine Reservierung",
""
],
[
"auf den Namen Kaya.",
""
]
],
"regel": "Verb auf Platz 2."
},
{
"satz": [
[
"Kann",
"verb"
],
[
"ich",
"nomen"
],
[
"ein anderes Zimmer",
""
],
[
"haben?",
"verb"
]
],
"regel": "Modalverb zuerst, Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Wann",
"pron"
],
[
"gibt",
"verb"
],
[
"es",
"nomen"
],
[
"Frühstück?",
""
]
],
"hilfe": "W-Frage"
},
{
"teile": [
[
"Bis wann",
"pron"
],
[
"muss",
"verb"
],
[
"ich",
"nomen"
],
[
"auschecken?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"In meinem Zimmer",
"pron"
],
[
"funktioniert",
"verb"
],
[
"die Dusche",
"nomen"
],
[
"nicht.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Können",
"verb"
],
[
"Sie",
"nomen"
],
[
"mir",
""
],
[
"ein Taxi",
""
],
[
"rufen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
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
"situation": "Herr Kaya kommt abends im Hotel an.",
"zeilen": [
{
"wer": "A",
"t": "Guten Abend! <m>Ich habe eine Reservierung auf den Namen</m> Kaya."
},
{
"wer": "B",
"t": "Guten Abend, Herr Kaya. Ein Einzelzimmer für zwei Nächte, richtig?"
},
{
"wer": "A",
"t": "Ja, genau. <m>Wann gibt es Frühstück?</m>"
},
{
"wer": "B",
"t": "Von 7 bis 10 Uhr im ersten Stock. Hier ist Ihre Zimmerkarte – Zimmer 214."
},
{
"wer": "A",
"t": "Danke. <m>Gibt es hier WLAN?</m>"
},
{
"wer": "B",
"t": "Ja, das Passwort steht auf der Karte."
},
{
"wer": "A",
"t": "… Entschuldigung, <m>in meinem Zimmer funktioniert die Heizung nicht.</m> <m>Kann ich ein anderes Zimmer haben?</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich habe eine ___ auf den Namen Lopez.",
"loes": "Reservierung"
},
{
"wer": "B",
"t": "Hier ist Ihre ___.",
"loes": "Zimmerkarte"
},
{
"wer": "A",
"t": "Wann gibt es ___?",
"loes": "Frühstück"
},
{
"wer": "A",
"t": "Bis wann muss ich ___?",
"loes": "auschecken"
},
{
"wer": "A",
"t": "Die Dusche ___ nicht.",
"loes": "funktioniert"
},
{
"wer": "A",
"t": "Kann ich ein ___ Zimmer haben?",
"loes": "anderes"
}
],
"woerter": [
"Reservierung",
"Zimmerkarte",
"Frühstück",
"auschecken",
"funktioniert",
"anderes"
]
},
"wassagen": [
{
"situation": "Dein Zimmer ist neben dem Aufzug und sehr laut.",
"o": [
"„Das Zimmer ist leider sehr laut. Kann ich ein anderes Zimmer haben?“",
"„Laut! Laut!“",
"„Ich gehe nach Hause.“"
],
"r": 0,
"warum": "Problem + Bitte."
},
{
"situation": "Du reist um 11 Uhr ab, dein Zug fährt um 17 Uhr.",
"o": [
"„Kann ich meinen Koffer bis 16 Uhr hier lassen?“",
"„Koffer hier.“",
"„Ich bleibe im Zimmer.“"
],
"r": 0,
"warum": "Viele Hotels haben einen Gepäckraum."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Einchecken",
"bild": "bilder/dialog/hotel-einchecken.jpg",
"a": "Du kommst im Hotel an und hast reserviert.",
"b": "Du arbeitest an der Rezeption. Erklär Frühstück, WLAN und Zimmer.",
"ziel": "A hat die Zimmerkarte und alle Infos.",
"hilfe": [
"Ich habe eine Reservierung auf den Namen …",
"Wann gibt es Frühstück?",
"Gibt es hier …?",
"Hier ist Ihre Zimmerkarte."
],
"beispiel": [
{
"wer": "A",
"t": "Guten Tag, ich habe eine Reservierung auf den Namen Sahin."
},
{
"wer": "B",
"t": "Ja, ein Doppelzimmer. Hier ist Ihre Karte."
},
{
"wer": "A",
"t": "Danke. Wann gibt es Frühstück?"
},
{
"wer": "B",
"t": "Von 7 bis 10 Uhr."
}
],
"c": "Du reist mit A und hast viele Fragen (Parkplatz, Pool, Haustier).",
"wendung": "Die Reservierung ist nicht im System!"
},
{
"titel": "Probleme im Zimmer",
"bild": "bilder/wort-ki/beschwerde.webp",
"a": "In deinem Zimmer gibt es drei Probleme: kein warmes Wasser, kein Handtuch, laut.",
"b": "Du arbeitest an der Rezeption und findest Lösungen.",
"ziel": "Alle Probleme sind gelöst.",
"hilfe": [
"In meinem Zimmer funktioniert … nicht.",
"Ich brauche noch …",
"Kann ich ein anderes Zimmer haben?",
"Ich schicke den Hausmeister."
],
"c": "Du bist der Hausmeister und kommst zum Reparieren.",
"wendung": "Das Hotel ist voll – es gibt kein anderes Zimmer."
},
{
"titel": "Abreise",
"bild": "bilder/wort-ki/rezeption.webp",
"a": "Du checkst aus. Auf der Rechnung steht eine Minibar – du hast nichts genommen.",
"b": "Du arbeitest an der Rezeption und prüfst die Rechnung.",
"ziel": "Die Rechnung stimmt.",
"hilfe": [
"Ich möchte auschecken.",
"Das habe ich nicht genommen.",
"Ich prüfe das.",
"Kann ich mit Karte zahlen?"
],
"c": "Du reist mit A – du hast doch etwas aus der Minibar genommen!",
"wendung": "A braucht noch ein Taxi zum Bahnhof – in 10 Minuten."
}
],
"fragen": [
{
"q": "Wo übernachtest du im Urlaub am liebsten: Hotel, Ferienwohnung oder bei Freunden?",
"bsp": "Am liebsten in einer <m>Ferienwohnung</m>, weil ich selbst kochen kann.",
"folge": [
"Was kostet das ungefähr?",
"Wo warst du zuletzt?"
],
"antw": [
"Am liebsten in …, weil …",
"Es kostet …",
"Zuletzt war ich …"
]
},
{
"q": "Was brauchst du unbedingt im Hotelzimmer?",
"bsp": "Ich brauche unbedingt <m>WLAN</m> und ein ruhiges Zimmer.",
"folge": [
"Was ist dir egal?",
"Frühstückst du im Hotel?"
],
"antw": [
"Ich brauche unbedingt …",
"Egal ist mir …",
"Ich frühstücke (nicht) …"
]
},
{
"q": "Was war das schönste Hotel in deinem Leben?",
"bsp": "Das schönste Hotel war am <m>Meer</m>. Ich konnte vom Balkon das Wasser sehen.",
"folge": [
"Wo war das?",
"Würdest du wieder hinfahren?"
],
"antw": [
"Das schönste Hotel war …",
"Ich konnte …",
"Ich würde …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von deinem besten oder schlimmsten Hotel.",
"hilfe": [
"Ich war in …",
"Das Zimmer war …",
"Das Frühstück …",
"Am Ende …"
]
},
{
"frage": "Beschreib dein Traumhotel.",
"hilfe": [
"Es liegt …",
"Es hat …",
"Jeden Morgen …"
]
}
],
"mission": {
"titel": "Deine Mission im Hotel",
"aufgaben": [
"Ruf ein Hotel an (oder schreib) und frag: „Was kostet ein Zimmer für zwei Nächte?“",
"Frag an der Rezeption: „Wann gibt es Frühstück?“",
"Melde ein kleines Problem höflich: „In meinem Zimmer funktioniert … nicht.“"
],
"satz": "Erzähl uns nächstes Mal: Was hat man dir geantwortet?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was war dein schönstes Hotel – und warum?",
"bsp": "Ein kleines Hotel am Meer. <m>Das Frühstück war im Preis inbegriffen</m> und das Zimmer hatte einen Balkon.",
"folge": [
"Würdest du wieder hinfahren?",
"Was ist dir wichtiger: Lage oder Zimmer?"
],
"achtung": "<m>im Preis inbegriffen</m> = schon bezahlt.",
"bild": "bilder/dialog/hotel-einchecken.jpg"
},
{
"f": "Das Zimmer ist ganz anders als auf der Website. Was sagst du?",
"bsp": "<m>Leider muss ich mich über</m> das Zimmer <m>beschweren</m>. <m>Das entspricht nicht dem, was auf der Website steht.</m>",
"folge": [
"Was verlangst du?",
"Liest du vorher Bewertungen?"
],
"achtung": "sich beschweren <m>über</m> + Akkusativ.",
"bild": "bilder/wort-ki/rezeption.webp"
}
],
"dialog": [
{
"f": "Du möchtest länger im Zimmer bleiben. Wie fragst du?",
"bsp": "<m>Wäre ein Spätcheck-out möglich?</m> Mein Zug fährt erst um 16 Uhr.",
"folge": [
"Was kostet das?",
"Was machst du sonst mit deinem Gepäck?"
],
"achtung": "<m>Wäre</m> … <m>möglich</m>? = höflich.",
"bild": "bilder/dialog/hotel-einchecken.jpg"
}
],
"luecken": []
},
"titel": "Im Hotel",
"emoji": "🏨",
"intro": "Einchecken, nach dem Frühstück fragen, sich über das Zimmer beschweren – so klappt es im Hotel.",
"titelBild": "bilder/dialog/hotel-einchecken.jpg",
"titelZuruf": "Willkommen im Hotel!",
"einstieg": {
"bild": "bilder/dialog/hotel-einchecken.jpg",
"frage": "Was ist dir im Hotel am wichtigsten?",
"o": [
"Ein gutes Bett",
"Das Frühstück",
"Der Preis"
],
"aufloesung": "Erzähl kurz: Wie war dein bestes oder schlimmstes Hotel?"
},
"wortfeld": [
{
"w": "die Halbpension",
"bild": "bilder/wort-ki/fruehstuecksbuffet.webp",
"bsp": "Mit Halbpension sind Frühstück und Abendessen inklusive."
},
{
"w": "die Stornierung",
"bild": "bilder/wort-ki/zimmerkarte.webp",
"bsp": "Die Stornierung ist bis 24 Stunden vorher kostenlos."
},
{
"w": "die Kurtaxe",
"bild": "bilder/wort-ki/rezeption.webp",
"bsp": "Die Kurtaxe wird pro Person und Nacht berechnet."
},
{
"w": "das Upgrade",
"bild": "bilder/dialog/hotel-einchecken.jpg",
"bsp": "Wir haben ein kostenloses Upgrade bekommen."
},
{
"w": "der Spätcheck-out",
"bild": "bilder/wort-ki/zimmerkarte.webp",
"bsp": "Ist ein Spätcheck-out bis 14 Uhr möglich?"
},
{
"w": "die Bewertung",
"bild": "bilder/wort-ki/beschwerde.webp",
"bsp": "Ich schreibe eine Bewertung im Internet."
},
{
"w": "die Minibar",
"bild": "bilder/wort-ki/zimmerkarte.webp",
"bsp": "Die Getränke aus der Minibar kosten extra."
},
{
"w": "der Zimmerservice",
"bild": "bilder/dialog/reinigung-beschwerde.jpg",
"bsp": "Der Zimmerservice hat das Zimmer nicht gereinigt."
}
],
"redemittel": [
{
"funktion": "Vor der Buchung",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ist das Frühstück im Preis inbegriffen?</m>",
"erkl": "Leistung klären.",
"bsp": "Ist das Frühstück im Preis inbegriffen?"
},
{
"s": "<m>Bis wann kann ich kostenlos stornieren?</m>",
"erkl": "Flexibilität.",
"bsp": "Bis wann kann ich kostenlos stornieren?"
},
{
"s": "<m>Hätten Sie noch ein Zimmer</m> mit Balkon <m>frei?</m>",
"erkl": "Höfliche Anfrage.",
"bsp": "Hätten Sie noch ein ruhiges Zimmer frei?"
}
]
},
{
"funktion": "Höflich beschweren",
"farbe": "rot",
"items": [
{
"s": "<m>Leider muss ich mich über</m> … <m>beschweren.</m>",
"erkl": "Beschwerde einleiten.",
"bsp": "Leider muss ich mich über die Sauberkeit beschweren."
},
{
"s": "<m>Das entspricht nicht dem, was</m> auf der Website <m>steht.</m>",
"erkl": "Erwartung vs. Realität.",
"bsp": "Das entspricht nicht dem, was in der Buchung steht."
},
{
"s": "<m>Ich würde mir wünschen, dass</m> …",
"erkl": "Lösung vorschlagen.",
"bsp": "Ich würde mir wünschen, dass das Zimmer heute noch gereinigt wird."
}
]
},
{
"funktion": "Wünsche",
"farbe": "gold",
"items": [
{
"s": "<m>Wäre ein Spätcheck-out möglich?</m>",
"erkl": "Länger bleiben.",
"bsp": "Wäre ein Spätcheck-out bis 13 Uhr möglich?"
},
{
"s": "<m>Könnten Sie mir ein Restaurant empfehlen?</m>",
"erkl": "Tipp.",
"bsp": "Könnten Sie mir ein gutes Restaurant in der Nähe empfehlen?"
},
{
"s": "<m>Ich hätte gern einen Weckruf um</m> …",
"erkl": "Service.",
"bsp": "Ich hätte gern einen Weckruf um 6 Uhr."
}
]
},
{
"funktion": "Als Rezeption reagieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das tut mir wirklich leid.</m> <m>Ich kümmere mich sofort darum.</m>",
"erkl": "Entschuldigen.",
"bsp": "Das tut mir wirklich leid. Ich kümmere mich sofort darum."
},
{
"s": "<m>Als Entschuldigung</m> bieten wir Ihnen … <m>an.</m>",
"erkl": "Ausgleich.",
"bsp": "Als Entschuldigung bieten wir Ihnen ein kostenloses Abendessen an."
},
{
"s": "<m>Ist sonst alles zu Ihrer Zufriedenheit?</m>",
"erkl": "Nachfragen.",
"bsp": "Ist sonst alles zu Ihrer Zufriedenheit?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich würde mir wünschen,",
"pron"
],
[
"dass",
"pron"
],
[
"das Zimmer",
"nomen"
],
[
"gereinigt",
""
],
[
"wird.",
"verb"
]
],
"regel": "Passiv im dass-Satz: wird am Ende."
},
{
"satz": [
[
"Hätten",
"verb"
],
[
"Sie",
"nomen"
],
[
"noch",
""
],
[
"ein Zimmer",
""
],
[
"frei?",
""
]
],
"regel": "Konjunktiv II: höflich."
}
],
"saetze": [
{
"teile": [
[
"Ist",
"verb"
],
[
"das Frühstück",
"nomen"
],
[
"im Preis",
""
],
[
"inbegriffen?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Bis wann",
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
"kostenlos",
""
],
[
"stornieren?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Leider",
"pron"
],
[
"muss",
"verb"
],
[
"ich",
"nomen"
],
[
"mich",
""
],
[
"beschweren.",
"verb"
]
],
"hilfe": "Platz 2 nach Leider"
},
{
"teile": [
[
"Könnten",
"verb"
],
[
"Sie",
"nomen"
],
[
"mir",
""
],
[
"ein Restaurant",
""
],
[
"empfehlen?",
"verb"
]
],
"hilfe": "Konjunktiv II"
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
"situation": "Frau Lindqvist ist unzufrieden mit ihrem Zimmer.",
"zeilen": [
{
"wer": "A",
"t": "Guten Morgen. <m>Leider muss ich mich über</m> mein Zimmer <m>beschweren.</m>"
},
{
"wer": "B",
"t": "Oh, was ist denn passiert?"
},
{
"wer": "A",
"t": "Ich habe ein Zimmer mit Seeblick gebucht, aber ich sehe nur den Parkplatz. <m>Das entspricht nicht dem, was in der Buchung steht.</m>"
},
{
"wer": "B",
"t": "<m>Das tut mir wirklich leid.</m> Ich kann Ihnen ab heute Mittag ein Zimmer mit Seeblick geben."
},
{
"wer": "A",
"t": "Das wäre schön. Und <m>wäre ein Spätcheck-out möglich?</m> Mein Flug geht erst abends."
},
{
"wer": "B",
"t": "Natürlich. <m>Als Entschuldigung</m> bieten wir Ihnen den Spätcheck-out kostenlos <m>an.</m>"
},
{
"wer": "A",
"t": "Vielen Dank, das ist sehr nett!"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ist das Frühstück im Preis ___?",
"loes": "inbegriffen"
},
{
"wer": "A",
"t": "Bis wann kann ich kostenlos ___?",
"loes": "stornieren"
},
{
"wer": "A",
"t": "Leider muss ich mich über die Sauberkeit ___.",
"loes": "beschweren"
},
{
"wer": "B",
"t": "Ich kümmere mich sofort ___.",
"loes": "darum"
},
{
"wer": "A",
"t": "Wäre ein ___ bis 13 Uhr möglich?",
"loes": "Spätcheck-out"
},
{
"wer": "B",
"t": "Als ___ bieten wir Ihnen ein Getränk an.",
"loes": "Entschuldigung"
}
],
"woerter": [
"inbegriffen",
"stornieren",
"beschweren",
"darum",
"Spätcheck-out",
"Entschuldigung"
]
},
"wassagen": [
{
"situation": "Im Bad ist es schmutzig.",
"o": [
"„Igitt!“",
"„Leider muss ich mich über die Sauberkeit im Bad beschweren.“",
"„Ich putze selbst.“"
],
"r": 1,
"warum": "Leider muss ich mich über … beschweren."
},
{
"situation": "Du willst wissen, ob Frühstück dabei ist.",
"o": [
"„Ist das Frühstück im Preis inbegriffen?“",
"„Frühstück gratis?“",
"„Ich will essen.“"
],
"r": 0,
"warum": "im Preis inbegriffen = schon bezahlt."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Die Buchung stimmt nicht",
"bild": "bilder/wort-ki/rezeption.webp",
"a": "Du hast ein Doppelzimmer mit Halbpension gebucht. Im System steht nur Frühstück.",
"b": "Du arbeitest an der Rezeption und suchst eine Lösung.",
"ziel": "Eine faire Lösung für beide Seiten.",
"hilfe": [
"Das entspricht nicht dem, was …",
"Ich würde mir wünschen, dass …",
"Als Entschuldigung bieten wir Ihnen … an."
],
"c": "Du bist die Hotelmanagerin und kommst dazu.",
"wendung": "A hat die Buchungsbestätigung nur auf Papier – zu Hause."
},
{
"titel": "Das schmutzige Zimmer",
"bild": "bilder/dialog/reinigung-beschwerde.jpg",
"a": "Dein Zimmer wurde zwei Tage nicht gereinigt.",
"b": "Du bist an der Rezeption und kennst das Problem nicht.",
"ziel": "Die Ursache ist klar und das Zimmer wird gereinigt.",
"hilfe": [
"Leider muss ich mich über … beschweren.",
"Das tut mir wirklich leid.",
"Das Schild hing an der Tür."
],
"c": "Du bist vom Zimmerservice und erklärst: Am Zimmer hing ‚Bitte nicht stören‘.",
"wendung": "A will eine schlechte Bewertung schreiben."
},
{
"titel": "Spontan buchen",
"bild": "bilder/wort-ki/rezeption.webp",
"a": "Du stehst ohne Reservierung im Hotel. Es ist 23 Uhr.",
"b": "Du arbeitest an der Rezeption – es gibt nur noch die teure Suite.",
"ziel": "A hat ein Bett für die Nacht.",
"hilfe": [
"Hätten Sie noch ein Zimmer frei?",
"Was kostet …?",
"Gibt es eine günstigere Möglichkeit?"
],
"c": "Du bist ein anderer Gast und kennst ein günstiges Hotel in der Nähe.",
"wendung": "B bietet einen Sonderpreis an – nur heute."
}
],
"fragen": [
{
"q": "Liest du Hotelbewertungen, bevor du buchst? Worauf achtest du?",
"bsp": "Ja, ich achte auf <m>Sauberkeit</m> und Lage. Schlechte Bewertungen lese ich zuerst.",
"folge": [
"Schreibst du selbst Bewertungen?",
"Glaubst du allen Bewertungen?"
],
"antw": [
"Ich achte auf …",
"Zuerst lese ich …",
"Ich glaube (nicht) …"
]
},
{
"q": "Hattest du schon einmal ein Problem im Hotel? Was hast du gemacht?",
"bsp": "Das Zimmer war <m>sehr laut</m>. Ich habe an der Rezeption nach einem anderen Zimmer gefragt.",
"folge": [
"Hat das geklappt?",
"Wie waren die Mitarbeiter?"
],
"antw": [
"Das Zimmer war …",
"Ich habe … gefragt.",
"Am Ende …"
]
},
{
"q": "Hotel oder Airbnb – was ist besser für eine Stadt? Warum?",
"bsp": "<m>Für Touristen</m> ist Airbnb oft praktischer, aber für die Stadt ist es schlecht, weil Wohnungen fehlen.",
"folge": [
"Wie ist es in deiner Stadt?",
"Was nimmst du selbst?"
],
"antw": [
"Für Touristen …",
"Für die Stadt …",
"Ich nehme …"
]
}
],
"challenge": [
{
"frage": "Gib 90 Sekunden Tipps: Wie findet man ein gutes Hotel?",
"hilfe": [
"Zuerst sollte man …",
"Wichtig ist auch …",
"Auf keinen Fall …"
]
},
{
"frage": "Erzähl als Hotelgast 90 Sekunden, warum du mit deinem Aufenthalt unzufrieden bist.",
"hilfe": [
"Leider …",
"Außerdem …",
"Ich würde mir wünschen …"
]
}
],
"mission": {
"titel": "Deine Mission im Hotel",
"aufgaben": [
"Frag nach den Bedingungen: „Bis wann kann ich kostenlos stornieren?“",
"Bitte um etwas: „Wäre ein Spätcheck-out möglich?“",
"Schreib eine kurze Bewertung auf Deutsch über ein Hotel, in dem du warst."
],
"satz": "Erzähl uns nächstes Mal: Was hast du geschrieben?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Glaubst du Hotelbewertungen im Internet?",
"bsp": "Nur teilweise. <m>Einerseits</m> helfen sie, <m>andererseits</m> sind viele gekauft.",
"folge": [
"Schreibst du selbst Bewertungen?",
"Worauf achtest du?"
],
"achtung": "<m>Einerseits</m> …, <m>andererseits</m> … – Verb direkt danach.",
"bild": "bilder/dialog/hotel-einchecken.jpg"
},
{
"f": "Nach einem schlechten Aufenthalt willst du Geld zurück. Wie argumentierst du?",
"bsp": "<m>Angesichts dieser Mängel halte ich eine Preisminderung für angemessen.</m> <m>Ich gehe davon aus, dass</m> Sie mir entgegenkommen.",
"folge": [
"Wie viel Prozent findest du fair?",
"Was machst du, wenn das Hotel Nein sagt?"
],
"achtung": "<m>angesichts</m> + Genitiv.",
"bild": "bilder/wort-ki/zimmerkarte.webp"
}
],
"dialog": [
{
"f": "Das Hotel lehnt 30 Prozent ab. Wie verhandelst du weiter?",
"bsp": "<m>Ich bitte um Verständnis</m>, aber 10 Prozent sind zu wenig. Wie wäre es mit 20 Prozent und einem Gutschein?",
"folge": [
"Wo ist deine Grenze?",
"Verhandelst du gern?"
],
"achtung": "Kompromiss vorschlagen: <m>Wie wäre es mit</m> …?",
"bild": "bilder/dialog/hotel-einchecken.jpg"
}
],
"luecken": []
},
"titel": "Im Hotel",
"emoji": "🏨",
"intro": "Einchecken, nach dem Frühstück fragen, sich über das Zimmer beschweren – so klappt es im Hotel.",
"titelBild": "bilder/dialog/hotel-einchecken.jpg",
"titelZuruf": "Willkommen im Hotel!",
"einstieg": {
"bild": "bilder/dialog/hotel-einchecken.jpg",
"frage": "Was ist dir im Hotel am wichtigsten?",
"o": [
"Ein gutes Bett",
"Das Frühstück",
"Der Preis"
],
"aufloesung": "Erzähl kurz: Wie war dein bestes oder schlimmstes Hotel?"
},
"wortfeld": [
{
"w": "die Gastfreundschaft",
"bild": "bilder/dialog/hotel-einchecken.jpg",
"bsp": "Die Gastfreundschaft im Hotel war außergewöhnlich."
},
{
"w": "der Overtourism",
"bild": "bilder/wort-ki/rezeption.webp",
"bsp": "Viele Städte leiden unter Overtourism."
},
{
"w": "die Kurzzeitvermietung",
"bild": "bilder/dialog/wohnung.jpg",
"bsp": "Kurzzeitvermietungen verdrängen Mieter aus der Innenstadt."
},
{
"w": "die Kulanz",
"bild": "bilder/wort-ki/beschwerde.webp",
"bsp": "Aus Kulanz hat das Hotel die Nacht erstattet."
},
{
"w": "der Fachkräftemangel",
"bild": "bilder/dialog/reinigung-beschwerde.jpg",
"bsp": "Der Fachkräftemangel trifft die Hotellerie besonders hart."
},
{
"w": "die Preisminderung",
"bild": "bilder/wort-ki/beschwerde.webp",
"bsp": "Bei erheblichen Mängeln steht Ihnen eine Preisminderung zu."
},
{
"w": "die Nachhaltigkeit",
"bild": "bilder/wort-ki/fruehstuecksbuffet.webp",
"bsp": "Das Hotel wirbt mit Nachhaltigkeit – aber das Buffet wirft viel weg."
},
{
"w": "die Überbuchung",
"bild": "bilder/wort-ki/zimmerkarte.webp",
"bsp": "Wegen Überbuchung wurden wir in ein anderes Hotel gebracht."
}
],
"redemittel": [
{
"funktion": "Mängel geltend machen",
"farbe": "rot",
"items": [
{
"s": "<m>Ich möchte die Mängel ausdrücklich dokumentieren lassen.</m>",
"erkl": "Für spätere Ansprüche.",
"bsp": "Ich möchte die Mängel ausdrücklich dokumentieren lassen."
},
{
"s": "<m>Angesichts dieser Mängel halte ich eine Preisminderung für angemessen.</m>",
"erkl": "Forderung begründen.",
"bsp": "Angesichts dieser Mängel halte ich eine Preisminderung von 30 Prozent für angemessen."
},
{
"s": "<m>Ich gehe davon aus, dass</m> …",
"erkl": "Erwartung formulieren.",
"bsp": "Ich gehe davon aus, dass Sie eine Lösung finden."
}
]
},
{
"funktion": "Als Hotel diplomatisch",
"farbe": "gold",
"items": [
{
"s": "<m>Wir nehmen Ihre Kritik sehr ernst.</m>",
"erkl": "Ernst nehmen.",
"bsp": "Wir nehmen Ihre Kritik sehr ernst."
},
{
"s": "<m>Aus Kulanz würden wir Ihnen</m> … <m>anbieten.</m>",
"erkl": "Freiwilliger Ausgleich.",
"bsp": "Aus Kulanz würden wir Ihnen eine Nacht erstatten."
},
{
"s": "<m>Ich bitte um Verständnis, dass</m> …",
"erkl": "Grenzen erklären.",
"bsp": "Ich bitte um Verständnis, dass wir derzeit unterbesetzt sind."
}
]
},
{
"funktion": "Abwägen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Einerseits</m> …, <m>andererseits darf man nicht vergessen, dass</m> …",
"erkl": "Zwei Seiten.",
"bsp": "Einerseits bringt Tourismus Geld, andererseits darf man nicht vergessen, dass Mieten steigen."
},
{
"s": "<m>Das wirft die Frage auf, ob</m> …",
"erkl": "Problem öffnen.",
"bsp": "Das wirft die Frage auf, ob Städte Touristen begrenzen sollten."
},
{
"s": "<m>Es kommt maßgeblich darauf an,</m> …",
"erkl": "Bedingung.",
"bsp": "Es kommt maßgeblich darauf an, wie man reist."
}
]
},
{
"funktion": "Bewerten",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Was mich besonders beeindruckt hat, war</m> …",
"erkl": "Lob.",
"bsp": "Was mich besonders beeindruckt hat, war die Freundlichkeit des Personals."
},
{
"s": "<m>Einziger Wermutstropfen war</m> …",
"erkl": "Kleiner Kritikpunkt.",
"bsp": "Einziger Wermutstropfen war der Lärm von der Straße."
},
{
"s": "<m>Alles in allem</m> …",
"erkl": "Fazit.",
"bsp": "Alles in allem kann ich das Hotel uneingeschränkt empfehlen."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Angesichts dieser Mängel",
"pron"
],
[
"halte",
"verb"
],
[
"ich",
"nomen"
],
[
"eine Minderung",
""
],
[
"für angemessen.",
""
]
],
"regel": "Angesichts + Genitiv, Verb auf Platz 2."
},
{
"satz": [
[
"Das wirft die Frage auf,",
"pron"
],
[
"ob",
"pron"
],
[
"Städte",
"nomen"
],
[
"Touristen",
""
],
[
"begrenzen sollten.",
"verb"
]
],
"regel": "ob: Verben am Ende."
}
],
"saetze": [
{
"teile": [
[
"Ich bitte um Verständnis,",
"pron"
],
[
"dass",
"pron"
],
[
"wir",
"nomen"
],
[
"unterbesetzt",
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
"Aus Kulanz",
"pron"
],
[
"würden",
"verb"
],
[
"wir",
"nomen"
],
[
"Ihnen",
""
],
[
"eine Nacht",
""
],
[
"erstatten.",
"verb"
]
],
"hilfe": "würden + Infinitiv"
},
{
"teile": [
[
"Was mich beeindruckt hat,",
"pron"
],
[
"war",
"verb"
],
[
"die Freundlichkeit.",
"nomen"
]
],
"hilfe": "Nebensatz auf Platz 1"
},
{
"teile": [
[
"Es kommt darauf an,",
"pron"
],
[
"wie",
"pron"
],
[
"man",
"nomen"
],
[
"reist.",
"verb"
]
],
"hilfe": "W-Nebensatz"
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
"situation": "Ein Gast verhandelt nach einem missglückten Aufenthalt.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. Die Klimaanlage war drei Nächte defekt, und der Pool war geschlossen. <m>Ich möchte die Mängel ausdrücklich dokumentieren lassen.</m>"
},
{
"wer": "B",
"t": "<m>Wir nehmen Ihre Kritik sehr ernst.</m> <m>Ich bitte um Verständnis, dass</m> der Techniker erst morgen kommt."
},
{
"wer": "A",
"t": "Das verstehe ich. Trotzdem: <m>Angesichts dieser Mängel halte ich eine Preisminderung für angemessen.</m>"
},
{
"wer": "B",
"t": "<m>Aus Kulanz würden wir Ihnen</m> 20 Prozent auf den Gesamtpreis <m>anbieten.</m>"
},
{
"wer": "A",
"t": "Der Pool war ein Hauptgrund für die Buchung. <m>Ich gehe davon aus, dass</m> wir uns auf 30 Prozent einigen können."
},
{
"wer": "B",
"t": "Einverstanden – ich passe die Rechnung an."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte die Mängel ___ lassen.",
"loes": "dokumentieren"
},
{
"wer": "A",
"t": "___ dieser Mängel halte ich eine Minderung für angemessen.",
"loes": "Angesichts"
},
{
"wer": "B",
"t": "Wir nehmen Ihre Kritik sehr ___.",
"loes": "ernst"
},
{
"wer": "B",
"t": "Aus ___ würden wir Ihnen eine Nacht erstatten.",
"loes": "Kulanz"
},
{
"wer": "A",
"t": "Einziger ___ war der Lärm.",
"loes": "Wermutstropfen"
},
{
"wer": "A",
"t": "Das wirft die Frage ___, ob Städte Touristen begrenzen sollten.",
"loes": "auf"
}
]
},
"wassagen": [
{
"situation": "Du willst eine Bewertung mit einem kleinen Kritikpunkt schreiben.",
"o": [
"„Alles war schlecht.“",
"„Einziger Wermutstropfen war das Frühstück.“",
"„Frühstück: nein.“"
],
"r": 1,
"warum": "Wermutstropfen = kleiner negativer Punkt."
},
{
"situation": "Als Hotel willst du freiwillig etwas anbieten, ohne Schuld zuzugeben.",
"o": [
"„Aus Kulanz würden wir Ihnen eine Nacht erstatten.“",
"„Wir sind schuld.“",
"„Pech gehabt.“"
],
"r": 0,
"warum": "Kulanz = freiwillig, ohne Pflicht."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Überbucht in der Hochsaison",
"bild": "bilder/wort-ki/zimmerkarte.webp",
"a": "Du kommst mit Familie an. Das Hotel ist überbucht.",
"b": "Du bist der Hotelmanager und bietest ein anderes Hotel an.",
"ziel": "Eine akzeptable Lösung und ein Ausgleich.",
"hilfe": [
"Ich gehe davon aus, dass …",
"Aus Kulanz würden wir …",
"Ich bitte um Verständnis …"
],
"c": "Du bist der Partner von A und bist sehr müde und gereizt.",
"wendung": "Das Ersatzhotel ist 40 Minuten entfernt."
},
{
"titel": "Stadtrat: Ferienwohnungen begrenzen?",
"bild": "bilder/dialog/wohnung.jpg",
"a": "Du vertrittst die Mieter und forderst strenge Regeln für Kurzzeitvermietung.",
"b": "Du vermietest zwei Ferienwohnungen und lebst davon.",
"ziel": "Ein Kompromissvorschlag.",
"hilfe": [
"Einerseits …, andererseits …",
"Das wirft die Frage auf, ob …",
"Es kommt maßgeblich darauf an, …"
],
"c": "Du leitest die Sitzung.",
"wendung": "Ein Hotelverband unterstützt plötzlich A."
},
{
"titel": "Die ehrliche Bewertung",
"bild": "bilder/wort-ki/beschwerde.webp",
"a": "Du hattest einen gemischten Aufenthalt und sprichst über deine Bewertung.",
"b": "Du bist Hotelinhaberin und rufst A an, um über die Bewertung zu sprechen.",
"ziel": "Eine faire Bewertung.",
"hilfe": [
"Was mich besonders beeindruckt hat, war …",
"Einziger Wermutstropfen …",
"Alles in allem …"
],
"c": "Du bist eine Freundin von A und warst mit im Hotel.",
"wendung": "B bietet einen Gutschein an, wenn A die Bewertung ändert."
}
],
"fragen": [
{
"q": "Sollten Städte Airbnb stärker regulieren?",
"bsp": "<m>Einerseits</m> verdienen viele Menschen daran, <m>andererseits</m> fehlen dadurch bezahlbare Wohnungen.",
"folge": [
"Was wäre eine faire Regel?",
"Wie ist es in deiner Stadt?"
],
"antw": [
"Einerseits …, andererseits …",
"Eine faire Regel wäre …",
"Ich gehe davon aus, dass …"
]
},
{
"q": "Wie viel Geld würdest du bei einem schlechten Aufenthalt zurückverlangen?",
"bsp": "<m>Angesichts</m> eines kaputten Bades halte ich <m>20 Prozent</m> für angemessen – nicht mehr.",
"folge": [
"Wie verhandelst du?",
"Was akzeptierst du nicht?"
],
"antw": [
"Angesichts … halte ich … für angemessen.",
"Ich würde …",
"Nicht akzeptabel ist …"
]
},
{
"q": "Was macht guten Service aus – im Hotel und allgemein?",
"bsp": "<m>Entscheidend ist</m>, dass man ernst genommen wird und schnell eine Lösung bekommt.",
"folge": [
"Wo hast du guten Service erlebt?",
"In welchem Land ist Service am besten?"
],
"antw": [
"Entscheidend ist, dass …",
"Guten Service habe ich … erlebt.",
"Im Vergleich zu …"
]
}
],
"challenge": [
{
"frage": "Sprich 90 Sekunden eine ausführliche Hotelbewertung.",
"hilfe": [
"Was mich besonders beeindruckt hat, …",
"Einziger Wermutstropfen …",
"Alles in allem …"
]
},
{
"frage": "Erkläre 90 Sekunden, was Overtourism ist und was man dagegen tun kann.",
"hilfe": [
"Unter Overtourism versteht man …",
"Die Folgen …",
"Lösungen …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Formuliere eine Beschwerde mit Forderung an ein Hotel (gern erfunden).",
"Vergleich Hotel und Ferienwohnung für deine nächste Reise – mit Argumenten.",
"Lies eine schlechte Hotelbewertung und schreib eine diplomatische Antwort des Hotels."
],
"satz": "Erzähl uns nächstes Mal: Was hast du geschrieben?"
}
}
},
"sp-arzt": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was machst du, wenn du krank bist?",
"bsp": "Ich rufe beim Arzt an: <m>Ich möchte einen Termin machen.</m> <m>Haben Sie heute noch einen Termin frei?</m>",
"folge": [
"Gehst du schnell zum Arzt?",
"Was machst du zu Hause?"
],
"achtung": "<m>einen</m> Termin – Akkusativ.",
"bild": "bilder/wort-ki/wartezimmer.webp"
},
{
"f": "Dir tut der Rücken weh. Was sagst du beim Arzt?",
"bsp": "<m>Mir tut der Rücken weh.</m> <m>Seit drei Tagen.</m>",
"folge": [
"Was fragt die Ärztin?",
"Was hilft bei Rückenschmerzen?"
],
"achtung": "<m>Mir</m> tut … weh – Dativ.",
"bild": "bilder/dialog/telefon-praxis.jpg"
}
],
"dialog": [
{
"f": "Brauchst du eine Krankschreibung? Wie fragst du?",
"bsp": "<m>Brauche ich eine Krankschreibung?</m> Ich kann heute nicht arbeiten.",
"folge": [
"Für wie viele Tage?",
"Wem gibst du die Krankschreibung?"
],
"achtung": "Ja/Nein-Frage: Verb zuerst.",
"bild": "bilder/wort/praxis.jpg"
}
],
"luecken": []
},
"titel": "Beim Arzt",
"emoji": "🩺",
"intro": "Termin machen, Beschwerden beschreiben, Fragen stellen – so versteht dich die Ärztin und du sie.",
"titelBild": "bilder/wort/praxis.jpg",
"titelZuruf": "Was fehlt Ihnen?",
"einstieg": {
"bild": "bilder/wort-ki/wartezimmer.webp",
"frage": "Wie oft gehst du zum Arzt?",
"o": [
"Oft",
"Nur wenn es sein muss",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Was ist für dich beim Arzt in Deutschland schwierig?"
},
"wortfeld": [
{
"w": "die Praxis",
"bild": "bilder/wort/praxis.jpg",
"bsp": "Die Praxis ist im zweiten Stock."
},
{
"w": "der Termin",
"bild": "bilder/dialog/arzt-termin.jpg",
"bsp": "Ich brauche einen Termin beim Hausarzt."
},
{
"w": "die Versichertenkarte",
"bild": "bilder/wort-ki/versichertenkarte.webp",
"bsp": "Bitte geben Sie mir Ihre Versichertenkarte."
},
{
"w": "das Wartezimmer",
"bild": "bilder/wort-ki/wartezimmer.webp",
"bsp": "Bitte nehmen Sie im Wartezimmer Platz."
},
{
"w": "Schmerzen haben",
"bild": "bilder/wort/arzt.jpg",
"bsp": "Ich habe seit drei Tagen Rückenschmerzen."
},
{
"w": "das Fieber",
"bild": "bilder/wort/fieber.jpg",
"bsp": "Mein Sohn hat 39 Grad Fieber."
},
{
"w": "die Krankschreibung",
"bild": "bilder/wort-ki/krankschreibung.webp",
"bsp": "Ich brauche eine Krankschreibung für die Arbeit."
},
{
"w": "die Überweisung",
"bild": "bilder/wort-ki/ueberweisung.webp",
"bsp": "Sie bekommen eine Überweisung zum Facharzt."
}
],
"redemittel": [
{
"funktion": "Einen Termin machen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich möchte einen Termin machen.</m>",
"erkl": "Am Telefon.",
"bsp": "Guten Tag, ich möchte einen Termin machen."
},
{
"s": "<m>Haben Sie heute noch einen Termin frei?</m>",
"erkl": "Dringend.",
"bsp": "Haben Sie heute noch einen Termin frei? Es ist dringend."
},
{
"s": "<m>Passt Ihnen</m> Dienstag um 9 Uhr?",
"erkl": "Die Praxis fragt.",
"bsp": "Ja, Dienstag um 9 Uhr passt mir."
}
]
},
{
"funktion": "Beschwerden beschreiben",
"farbe": "rot",
"items": [
{
"s": "<m>Ich habe</m> Kopf<m>schmerzen.</m>",
"erkl": "Schmerzen.",
"bsp": "Ich habe Halsschmerzen und Husten."
},
{
"s": "<m>Mir tut</m> der Rücken <m>weh.</m>",
"erkl": "Wo es wehtut.",
"bsp": "Mir tut das Knie weh."
},
{
"s": "<m>Seit</m> drei Tagen.",
"erkl": "Wie lange.",
"bsp": "Ich habe das seit einer Woche."
}
]
},
{
"funktion": "Fragen stellen",
"farbe": "gold",
"items": [
{
"s": "<m>Ist es schlimm?</m>",
"erkl": "Sorge.",
"bsp": "Ist es etwas Schlimmes?"
},
{
"s": "<m>Wie oft soll ich</m> die Tabletten <m>nehmen?</m>",
"erkl": "Medikament.",
"bsp": "Wie oft soll ich die Tropfen nehmen?"
},
{
"s": "<m>Brauche ich eine Krankschreibung?</m>",
"erkl": "Arbeit.",
"bsp": "Ich arbeite morgen – brauche ich eine Krankschreibung?"
}
]
},
{
"funktion": "Nicht verstanden?",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Können Sie das bitte langsamer sagen?</m>",
"erkl": "Tempo.",
"bsp": "Entschuldigung, können Sie das bitte langsamer sagen?"
},
{
"s": "<m>Was bedeutet</m> „nüchtern“?",
"erkl": "Wort fragen.",
"bsp": "Was bedeutet „Blutabnahme“?"
},
{
"s": "<m>Können Sie mir das aufschreiben?</m>",
"erkl": "Zur Sicherheit.",
"bsp": "Können Sie mir das bitte aufschreiben?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Mir",
"nomen"
],
[
"tut",
"verb"
],
[
"der Rücken",
""
],
[
"weh.",
"verb"
]
],
"regel": "wehtun: weh am Ende, Person im Dativ."
},
{
"satz": [
[
"Seit drei Tagen",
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
"Fieber.",
""
]
],
"regel": "Zeit vorne → Verb auf Platz 2."
}
],
"saetze": [
{
"teile": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"einen Termin",
""
],
[
"machen.",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Haben",
"verb"
],
[
"Sie",
"nomen"
],
[
"heute",
""
],
[
"noch einen Termin",
""
],
[
"frei?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Wie oft",
"pron"
],
[
"soll",
"verb"
],
[
"ich",
"nomen"
],
[
"die Tabletten",
""
],
[
"nehmen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Seit gestern",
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
"Halsschmerzen.",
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
"situation": "Herr Popescu ist krank und geht zum Hausarzt.",
"zeilen": [
{
"wer": "A",
"t": "Guten Morgen. <m>Haben Sie heute noch einen Termin frei?</m>"
},
{
"wer": "B",
"t": "Ja, kommen Sie um 10 Uhr. Ihre Versichertenkarte, bitte."
},
{
"wer": "C",
"t": "Herr Popescu, was fehlt Ihnen?"
},
{
"wer": "A",
"t": "<m>Ich habe</m> Hals<m>schmerzen</m> und Fieber. <m>Seit</m> drei <m>Tagen.</m>"
},
{
"wer": "C",
"t": "Ich schaue mal … Das ist eine Erkältung. Sie bekommen Tabletten."
},
{
"wer": "A",
"t": "<m>Wie oft soll ich die Tabletten nehmen?</m> Und <m>brauche ich eine Krankschreibung?</m>"
},
{
"wer": "C",
"t": "Dreimal am Tag. Und ja – Sie bleiben bis Freitag zu Hause."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte einen ___ machen.",
"loes": "Termin"
},
{
"wer": "B",
"t": "Ihre ___, bitte.",
"loes": "Versichertenkarte"
},
{
"wer": "A",
"t": "Mir tut der Kopf ___.",
"loes": "weh"
},
{
"wer": "A",
"t": "___ zwei Tagen habe ich Fieber.",
"loes": "Seit"
},
{
"wer": "A",
"t": "Wie oft soll ich die Tabletten ___?",
"loes": "nehmen"
},
{
"wer": "A",
"t": "Können Sie das bitte ___ sagen?",
"loes": "langsamer"
}
],
"woerter": [
"Termin",
"Versichertenkarte",
"weh",
"Seit",
"nehmen",
"langsamer"
]
},
"wassagen": [
{
"situation": "Die Ärztin spricht sehr schnell und du verstehst nichts.",
"o": [
"„Können Sie das bitte langsamer sagen?“",
"„Ja, ja.“ (und nichts verstehen)",
"„Was?!“"
],
"r": 0,
"warum": "Nachfragen ist beim Arzt besonders wichtig!"
},
{
"situation": "Du hast seit gestern starke Bauchschmerzen.",
"o": [
"„Bauch.“",
"„Ich habe seit gestern starke Bauchschmerzen.“",
"„Ich bin krank, Bauch, gestern.“"
],
"r": 1,
"warum": "Was + seit wann."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Termin am Telefon",
"bild": "bilder/dialog/telefon-praxis.jpg",
"a": "Du rufst in der Praxis an. Du brauchst schnell einen Termin.",
"b": "Du arbeitest am Empfang. Der nächste freie Termin ist in drei Wochen.",
"ziel": "A hat einen Termin.",
"hilfe": [
"Ich möchte einen Termin machen.",
"Es ist dringend.",
"Passt Ihnen …?",
"Kommen Sie in die offene Sprechstunde."
],
"beispiel": [
{
"wer": "A",
"t": "Guten Tag, ich möchte einen Termin machen."
},
{
"wer": "B",
"t": "Was haben Sie denn?"
},
{
"wer": "A",
"t": "Ich habe Fieber und Husten."
},
{
"wer": "B",
"t": "Kommen Sie heute um 11 Uhr."
}
],
"c": "Du bist die Ärztin und sagst: Bei Fieber kann A heute in die offene Sprechstunde kommen.",
"wendung": "Die Praxis hat morgen geschlossen."
},
{
"titel": "Im Sprechzimmer",
"bild": "bilder/wort/arzt.jpg",
"a": "Du hast Beschwerden (du wählst: Rücken, Magen oder Kopf).",
"b": "Du bist die Ärztin. Frag: Was? Seit wann? Wie stark?",
"ziel": "A weiß, was er hat und was er tun muss.",
"hilfe": [
"Ich habe … Schmerzen.",
"Mir tut … weh.",
"Seit …",
"Wie oft soll ich …?"
],
"c": "Du begleitest A und hilfst beim Erklären.",
"wendung": "Die Ärztin will eine Blutabnahme – nüchtern, morgen früh."
},
{
"titel": "Zum Facharzt",
"bild": "bilder/dialog/ueberweisung-facharzt.jpg",
"a": "Du brauchst eine Überweisung zum Augenarzt.",
"b": "Du bist der Hausarzt und fragst nach dem Grund.",
"ziel": "A hat Überweisung und Termin.",
"hilfe": [
"Ich brauche eine Überweisung.",
"Ich sehe schlecht.",
"Gibt es einen früheren Termin?"
],
"c": "Du arbeitest beim Augenarzt am Telefon – der nächste Termin ist im März.",
"wendung": "Mit dem Wort ‚dringend‘ auf der Überweisung geht es schneller."
}
],
"fragen": [
{
"q": "Wie oft gehst du zum Arzt – und warum?",
"bsp": "Ich gehe <m>einmal im Jahr</m> zum Hausarzt, zum Check-up.",
"folge": [
"Hast du einen Hausarzt?",
"Gehst du schnell zum Arzt?"
],
"antw": [
"Ich gehe … zum Arzt.",
"Ich habe (keinen) Hausarzt.",
"Ich gehe nur, wenn …"
]
},
{
"q": "Was machst du, wenn du einen Termin brauchst?",
"bsp": "Ich <m>rufe an</m> oder buche online. Manchmal warte ich zwei Wochen.",
"folge": [
"Was ist schwierig am Telefon?",
"Wie ist es in deinem Land?"
],
"antw": [
"Ich rufe an und sage: …",
"Ich buche online.",
"In meinem Land …"
]
},
{
"q": "Was ist beim Arzt auf Deutsch für dich schwierig?",
"bsp": "Schwierig sind die <m>Wörter für Schmerzen</m>. Ich verstehe die Ärztin oft nicht.",
"folge": [
"Was machst du dann?",
"Nimmst du jemanden mit?"
],
"antw": [
"Schwierig ist / sind …",
"Dann sage ich: …",
"Ich nehme … mit."
]
}
],
"challenge": [
{
"frage": "Erklär 90 Sekunden: Wie bekommt man in Deutschland einen Arzttermin?",
"hilfe": [
"Zuerst …",
"Man braucht …",
"Wenn es dringend ist, …"
]
},
{
"frage": "Erzähl von deinem letzten Arztbesuch.",
"hilfe": [
"Ich hatte …",
"Die Ärztin hat …",
"Ich musste …"
]
}
],
"mission": {
"titel": "Deine Mission beim Arzt",
"aufgaben": [
"Mach einen Termin am Telefon: „Ich möchte einen Termin machen.“",
"Lerne fünf Wörter für Körperteile und Schmerzen auswendig.",
"Frag beim nächsten Arztbesuch: „Können Sie das bitte langsamer sagen?“"
],
"satz": "Erzähl uns nächstes Mal: Was hast du gesagt?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie erklärst du einem Arzt genau, wo und wie es wehtut?",
"bsp": "<m>Die Schmerzen sind stechend.</m> <m>Es wird schlimmer, wenn</m> ich lange sitze.",
"folge": [
"Wie stark ist es von 1 bis 10?",
"Seit wann hast du das?"
],
"achtung": "<m>wenn</m> → Verb am Ende.",
"bild": "bilder/wort-ki/wartezimmer.webp"
},
{
"f": "Du bekommst ein neues Medikament. Was fragst du die Ärztin?",
"bsp": "<m>Welche Nebenwirkungen kann das Medikament haben?</m> <m>Was passiert, wenn es nicht besser wird?</m>",
"folge": [
"Was fragst du noch?",
"Liest du Beipackzettel?"
],
"achtung": "W-Frage: Fragewort + Verb.",
"bild": "bilder/wort/arzt.jpg"
}
],
"dialog": [
{
"f": "Das Röntgenbild zeigt nichts – aber die Schmerzen bleiben. Was würdest du machen?",
"bsp": "Ich würde fragen: <m>Was passiert, wenn es nicht besser wird?</m> und vielleicht zu einem Facharzt gehen.",
"folge": [
"Vertraust du deiner Ärztin?",
"Würdest du Physiotherapie probieren?"
],
"achtung": "würde + Infinitiv am Ende.",
"bild": "bilder/wort/praxis.jpg"
}
],
"luecken": []
},
"titel": "Beim Arzt",
"emoji": "🩺",
"intro": "Termin machen, Beschwerden beschreiben, Fragen stellen – so versteht dich die Ärztin und du sie.",
"titelBild": "bilder/wort/praxis.jpg",
"titelZuruf": "Was fehlt Ihnen?",
"einstieg": {
"bild": "bilder/wort-ki/wartezimmer.webp",
"frage": "Wie oft gehst du zum Arzt?",
"o": [
"Oft",
"Nur wenn es sein muss",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Was ist für dich beim Arzt in Deutschland schwierig?"
},
"wortfeld": [
{
"w": "die Beschwerden",
"bild": "bilder/wort/arzt.jpg",
"bsp": "Seit wann haben Sie diese Beschwerden?"
},
{
"w": "die Untersuchung",
"bild": "bilder/wort/praxis.jpg",
"bsp": "Für die Untersuchung müssen Sie nüchtern sein."
},
{
"w": "die Blutabnahme",
"bild": "bilder/wort/praxis.jpg",
"bsp": "Die Blutabnahme ist morgen um 8 Uhr."
},
{
"w": "der Facharzt",
"bild": "bilder/dialog/ueberweisung-facharzt.jpg",
"bsp": "Für einen Facharzt brauchen Sie eine Überweisung."
},
{
"w": "die Nebenwirkung",
"bild": "bilder/wort/medikament.jpg",
"bsp": "Hat das Medikament Nebenwirkungen?"
},
{
"w": "chronisch",
"bild": "bilder/wort/arzt.jpg",
"bsp": "Die Rückenschmerzen sind inzwischen chronisch."
},
{
"w": "die Vorsorgeuntersuchung",
"bild": "bilder/dialog/arzt-termin.jpg",
"bsp": "Ab 35 gibt es alle drei Jahre eine Vorsorgeuntersuchung."
},
{
"w": "die Krankmeldung",
"bild": "bilder/wort-ki/krankschreibung.webp",
"bsp": "Die Krankmeldung geht elektronisch an den Arbeitgeber."
}
],
"redemittel": [
{
"funktion": "Genau beschreiben",
"farbe": "rot",
"items": [
{
"s": "<m>Die Schmerzen sind</m> stechend / dumpf / brennend.",
"erkl": "Art der Schmerzen.",
"bsp": "Die Schmerzen sind stechend und kommen plötzlich."
},
{
"s": "<m>Es wird schlimmer, wenn</m> …",
"erkl": "Auslöser.",
"bsp": "Es wird schlimmer, wenn ich mich bücke."
},
{
"s": "<m>Auf einer Skala von 1 bis 10 ist es eine</m> …",
"erkl": "Stärke.",
"bsp": "Auf einer Skala von 1 bis 10 ist es eine 7."
}
]
},
{
"funktion": "Nachfragen",
"farbe": "gold",
"items": [
{
"s": "<m>Welche Nebenwirkungen kann das Medikament haben?</m>",
"erkl": "Medikament.",
"bsp": "Welche Nebenwirkungen kann das Medikament haben?"
},
{
"s": "<m>Muss ich dafür nüchtern sein?</m>",
"erkl": "Vorbereitung.",
"bsp": "Muss ich für die Blutabnahme nüchtern sein?"
},
{
"s": "<m>Was passiert, wenn es nicht besser wird?</m>",
"erkl": "Plan B.",
"bsp": "Was passiert, wenn es in einer Woche nicht besser wird?"
}
]
},
{
"funktion": "Wichtiges sagen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich nehme regelmäßig</m> … <m>ein.</m>",
"erkl": "Medikamente nennen.",
"bsp": "Ich nehme regelmäßig ein Medikament gegen Bluthochdruck ein."
},
{
"s": "<m>Ich bin allergisch gegen</m> …",
"erkl": "Allergie.",
"bsp": "Ich bin allergisch gegen Penicillin."
},
{
"s": "<m>Das hatte ich schon einmal vor</m> …",
"erkl": "Vorgeschichte.",
"bsp": "Das hatte ich schon einmal vor zwei Jahren."
}
]
},
{
"funktion": "Als Ärztin erklären",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich würde Ihnen empfehlen,</m> …",
"erkl": "Rat geben.",
"bsp": "Ich würde Ihnen empfehlen, sich ein paar Tage zu schonen."
},
{
"s": "<m>Zur Sicherheit</m> machen wir …",
"erkl": "Untersuchung.",
"bsp": "Zur Sicherheit machen wir ein Röntgenbild."
},
{
"s": "<m>Kommen Sie bitte wieder, falls</m> …",
"erkl": "Kontrolle.",
"bsp": "Kommen Sie bitte wieder, falls das Fieber steigt."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Es wird schlimmer,",
"pron"
],
[
"wenn",
"pron"
],
[
"ich",
"nomen"
],
[
"mich",
""
],
[
"bücke.",
"verb"
]
],
"regel": "wenn: Verb am Ende."
},
{
"satz": [
[
"Ich würde Ihnen empfehlen,",
"pron"
],
[
"sich",
""
],
[
"ein paar Tage",
""
],
[
"zu schonen.",
"verb"
]
],
"regel": "zu-Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Muss",
"verb"
],
[
"ich",
"nomen"
],
[
"dafür",
""
],
[
"nüchtern",
""
],
[
"sein?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"nehme",
"verb"
],
[
"regelmäßig",
""
],
[
"Tabletten",
""
],
[
"ein.",
"verb"
]
],
"hilfe": "trennbar: ein am Ende"
},
{
"teile": [
[
"Was passiert,",
"pron"
],
[
"wenn",
"pron"
],
[
"es",
"nomen"
],
[
"nicht besser",
""
],
[
"wird?",
"verb"
]
],
"hilfe": "wenn: Verb am Ende"
},
{
"teile": [
[
"Kommen Sie wieder,",
"pron"
],
[
"falls",
"pron"
],
[
"das Fieber",
"nomen"
],
[
"steigt.",
"verb"
]
],
"hilfe": "falls: Verb am Ende"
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
"situation": "Frau Haddad hat seit Wochen Rückenschmerzen.",
"zeilen": [
{
"wer": "C",
"t": "Was führt Sie zu mir?"
},
{
"wer": "A",
"t": "Ich habe seit drei Wochen Rückenschmerzen. <m>Die Schmerzen sind</m> stechend, und <m>es wird schlimmer, wenn</m> ich lange sitze."
},
{
"wer": "C",
"t": "<m>Auf einer Skala von 1 bis 10</m> – wie stark?"
},
{
"wer": "A",
"t": "Eine 6. <m>Ich nehme regelmäßig</m> Ibuprofen <m>ein</m>, aber es hilft nicht lange."
},
{
"wer": "C",
"t": "<m>Ich würde Ihnen empfehlen,</m> Physiotherapie zu machen. <m>Zur Sicherheit</m> machen wir auch ein Röntgenbild."
},
{
"wer": "A",
"t": "<m>Was passiert, wenn es nicht besser wird?</m>"
},
{
"wer": "C",
"t": "Dann überweise ich Sie zum Orthopäden. <m>Kommen Sie bitte wieder, falls</m> die Schmerzen ins Bein ziehen."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Die Schmerzen sind ___ – wie ein Messer.",
"loes": "stechend"
},
{
"wer": "A",
"t": "Es wird schlimmer, ___ ich mich bücke.",
"loes": "wenn"
},
{
"wer": "A",
"t": "Muss ich für die Blutabnahme ___ sein?",
"loes": "nüchtern"
},
{
"wer": "A",
"t": "Ich bin ___ gegen Penicillin.",
"loes": "allergisch"
},
{
"wer": "C",
"t": "Ich würde Ihnen empfehlen, sich zu ___.",
"loes": "schonen"
},
{
"wer": "A",
"t": "Welche ___ hat das Medikament?",
"loes": "Nebenwirkungen"
}
],
"woerter": [
"stechend",
"wenn",
"nüchtern",
"allergisch",
"schonen",
"Nebenwirkungen"
]
},
"wassagen": [
{
"situation": "Die Ärztin will dir ein Antibiotikum geben. Du hast eine Allergie.",
"o": [
"„Ich bin allergisch gegen Penicillin.“",
"„Okay.“",
"„Ich nehme nichts.“"
],
"r": 0,
"warum": "Allergien immer sofort sagen!"
},
{
"situation": "Du sollst eine Woche Tabletten nehmen. Du willst wissen, was dann passiert.",
"o": [
"„Und dann?“",
"„Was passiert, wenn es nicht besser wird?“",
"„Ich komme nicht wieder.“"
],
"r": 1,
"warum": "Konkret nach dem nächsten Schritt fragen."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Genau beschreiben",
"bild": "bilder/wort/arzt.jpg",
"a": "Du hast seit zwei Wochen starke Kopfschmerzen, besonders morgens.",
"b": "Du bist die Ärztin und stellst genaue Fragen (Art, Stärke, Auslöser, Medikamente).",
"ziel": "Eine klare Diagnose-Idee und ein Plan.",
"hilfe": [
"Die Schmerzen sind …",
"Es wird schlimmer, wenn …",
"Auf einer Skala …",
"Ich würde Ihnen empfehlen …"
],
"c": "Du bist Partner von A und ergänzt Dinge, die A vergisst.",
"wendung": "A hat seit kurzem eine neue Brille."
},
{
"titel": "Die Medikamente",
"bild": "bilder/wort/medikament.jpg",
"a": "Du bekommst ein neues Medikament und hast viele Fragen.",
"b": "Du bist der Arzt und erklärst Einnahme und Nebenwirkungen.",
"ziel": "A weiß genau, wie er das Medikament nimmt.",
"hilfe": [
"Welche Nebenwirkungen …?",
"Darf ich dabei Alkohol trinken?",
"Ich nehme schon … ein."
],
"c": "Du bist die Apothekerin am Telefon – A ruft dich danach an.",
"wendung": "Das neue Medikament passt nicht zu einem, das A schon nimmt."
},
{
"titel": "Krankmeldung und Chef",
"bild": "bilder/wort-ki/krankschreibung.webp",
"a": "Du bist krank, aber dein Chef möchte, dass du kommst.",
"b": "Du bist die Ärztin und schreibst A für eine Woche krank.",
"ziel": "A bleibt zu Hause und der Chef weiß Bescheid.",
"hilfe": [
"Ich bin bis … krankgeschrieben.",
"Die Krankmeldung kommt elektronisch.",
"Ich würde Ihnen empfehlen …"
],
"c": "Du bist der Chef am Telefon.",
"wendung": "Der Chef fragt, was A genau hat. (Muss A das sagen?)"
}
],
"fragen": [
{
"q": "Was hast du in Deutschland beim Arzt anders erlebt als in deinem Land?",
"bsp": "In Deutschland muss man <m>lange auf einen Termin warten</m>. Bei uns geht man einfach hin.",
"folge": [
"Was ist hier besser?",
"Was ist schlechter?"
],
"antw": [
"In Deutschland …, bei uns …",
"Besser ist hier …",
"Schlechter …"
]
},
{
"q": "Was fragst du die Ärztin, wenn du ein neues Medikament bekommst?",
"bsp": "Ich frage: „<m>Welche Nebenwirkungen kann das haben?</m>“ und wie lange ich es nehmen soll.",
"folge": [
"Liest du den Beipackzettel?",
"Vertraust du deiner Ärztin?"
],
"antw": [
"Ich frage: …",
"Ich lese …",
"Ich vertraue …"
]
},
{
"q": "Gehst du schnell zum Arzt oder wartest du lieber ab?",
"bsp": "Ich <m>warte lieber ab</m>, außer ich habe Fieber. Dann gehe ich sofort.",
"folge": [
"Warum?",
"Was sagt deine Familie?"
],
"antw": [
"Ich warte lieber ab, außer …",
"Ich gehe sofort, wenn …",
"Meine Familie sagt …"
]
}
],
"challenge": [
{
"frage": "Beschreib 90 Sekunden genau eine (ausgedachte) Krankheit wie beim Arzt.",
"hilfe": [
"Seit …",
"Die Schmerzen sind …",
"Es wird schlimmer, wenn …",
"Ich nehme …"
]
},
{
"frage": "Gib 90 Sekunden Tipps für den ersten Arztbesuch in Deutschland.",
"hilfe": [
"Man sollte …",
"Wichtig ist …",
"Vergiss nicht …"
]
}
],
"mission": {
"titel": "Deine Mission beim Arzt",
"aufgaben": [
"Beschreib einen Schmerz genau: stechend, dumpf, brennend – und auf einer Skala von 1 bis 10.",
"Schreib dir drei Fragen für deinen nächsten Arzttermin auf Deutsch auf.",
"Frag in der Praxis: „Muss ich dafür nüchtern sein?“"
],
"satz": "Erzähl uns nächstes Mal: Welche Fragen hast du gestellt?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Würdest du vor einer Operation eine Zweitmeinung einholen?",
"bsp": "Ja. <m>Bevor ich mich entscheide, würde ich gern eine Zweitmeinung einholen.</m>",
"folge": [
"Warum?",
"Wie reagieren Ärzte darauf?"
],
"achtung": "<m>Bevor</m> … Verb am Ende, dann Verb zuerst.",
"bild": "bilder/wort-ki/wartezimmer.webp"
},
{
"f": "Die Ärztin empfiehlt eine teure Zusatzuntersuchung. Was fragst du?",
"bsp": "<m>Ist diese Untersuchung medizinisch notwendig oder</m> eher optional? <m>Was würden Sie an meiner Stelle tun?</m>",
"folge": [
"Zahlst du so etwas selbst?",
"Wann lohnt es sich?"
],
"achtung": "kritisch, aber respektvoll fragen.",
"bild": "bilder/wort/arzt.jpg"
}
],
"dialog": [
{
"f": "Die Zweitmeinung widerspricht der ersten Ärztin. Wie entscheidest du?",
"bsp": "<m>Ich möchte genau verstehen, welche Risiken</m> die Operation <m>mit sich bringt</m>, bevor ich entscheide.",
"folge": [
"Wem glaubst du mehr?",
"Wer hilft dir bei der Entscheidung?"
],
"achtung": "<m>welche</m> … Verb am Ende (indirekte Frage).",
"bild": "bilder/wort/praxis.jpg"
}
],
"luecken": []
},
"titel": "Beim Arzt",
"emoji": "🩺",
"intro": "Termin machen, Beschwerden beschreiben, Fragen stellen – so versteht dich die Ärztin und du sie.",
"titelBild": "bilder/wort/praxis.jpg",
"titelZuruf": "Was fehlt Ihnen?",
"einstieg": {
"bild": "bilder/wort-ki/wartezimmer.webp",
"frage": "Wie oft gehst du zum Arzt?",
"o": [
"Oft",
"Nur wenn es sein muss",
"Fast nie"
],
"aufloesung": "Erzähl kurz: Was ist für dich beim Arzt in Deutschland schwierig?"
},
"wortfeld": [
{
"w": "die Zweitmeinung",
"bild": "bilder/dialog/ueberweisung-facharzt.jpg",
"bsp": "Vor der Operation hole ich eine Zweitmeinung ein."
},
{
"w": "die Aufklärung",
"bild": "bilder/wort/arzt.jpg",
"bsp": "Die Aufklärung über Risiken ist gesetzlich vorgeschrieben."
},
{
"w": "die Kassenleistung",
"bild": "bilder/wort-ki/versichertenkarte.webp",
"bsp": "Diese Untersuchung ist keine Kassenleistung."
},
{
"w": "die IGeL-Leistung",
"bild": "bilder/wort-ki/versichertenkarte.webp",
"bsp": "IGeL-Leistungen muss man selbst bezahlen."
},
{
"w": "die Zwei-Klassen-Medizin",
"bild": "bilder/wort-ki/wartezimmer.webp",
"bsp": "Kritiker sprechen von einer Zwei-Klassen-Medizin."
},
{
"w": "der Ärztemangel",
"bild": "bilder/wort/praxis.jpg",
"bsp": "Auf dem Land herrscht Ärztemangel."
},
{
"w": "die Patientenverfügung",
"bild": "bilder/wort-ki/krankschreibung.webp",
"bsp": "In einer Patientenverfügung legt man fest, welche Behandlung man will."
},
{
"w": "die Telemedizin",
"bild": "bilder/dialog/telefon-praxis.jpg",
"bsp": "Telemedizin könnte lange Wartezeiten verkürzen."
}
],
"redemittel": [
{
"funktion": "Als Patient selbstbewusst",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich möchte genau verstehen, welche Risiken</m> … <m>mit sich bringt.</m>",
"erkl": "Aufklärung einfordern.",
"bsp": "Ich möchte genau verstehen, welche Risiken die Operation mit sich bringt."
},
{
"s": "<m>Gibt es Alternativen zu</m> …?",
"erkl": "Optionen.",
"bsp": "Gibt es Alternativen zu einer Operation?"
},
{
"s": "<m>Bevor ich mich entscheide, würde ich gern eine Zweitmeinung einholen.</m>",
"erkl": "Zeit nehmen.",
"bsp": "Bevor ich mich entscheide, würde ich gern eine Zweitmeinung einholen."
}
]
},
{
"funktion": "Kritisch nachfragen",
"farbe": "rot",
"items": [
{
"s": "<m>Ist diese Untersuchung medizinisch notwendig oder</m> …?",
"erkl": "IGeL hinterfragen.",
"bsp": "Ist diese Untersuchung medizinisch notwendig oder eher eine Vorsichtsmaßnahme?"
},
{
"s": "<m>Inwiefern ist das durch Studien belegt?</m>",
"erkl": "Evidenz.",
"bsp": "Inwiefern ist der Nutzen durch Studien belegt?"
},
{
"s": "<m>Was würden Sie an meiner Stelle tun?</m>",
"erkl": "Persönliche Einschätzung.",
"bsp": "Ganz ehrlich: Was würden Sie an meiner Stelle tun?"
}
]
},
{
"funktion": "Als Ärztin aufklären",
"farbe": "gold",
"items": [
{
"s": "<m>Ich möchte Sie umfassend darüber aufklären, dass</m> …",
"erkl": "Pflicht.",
"bsp": "Ich möchte Sie umfassend darüber aufklären, dass jede Narkose ein Risiko hat."
},
{
"s": "<m>Die Wahrscheinlichkeit liegt bei etwa</m> …",
"erkl": "Zahlen.",
"bsp": "Die Wahrscheinlichkeit einer Komplikation liegt bei etwa einem Prozent."
},
{
"s": "<m>Letztlich liegt die Entscheidung bei Ihnen.</m>",
"erkl": "Selbstbestimmung.",
"bsp": "Ich gebe Ihnen eine Empfehlung, aber letztlich liegt die Entscheidung bei Ihnen."
}
]
},
{
"funktion": "Diskutieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Es ist bedenklich, dass</m> …",
"erkl": "Kritik.",
"bsp": "Es ist bedenklich, dass Privatpatienten schneller Termine bekommen."
},
{
"s": "<m>Dem ist entgegenzuhalten, dass</m> …",
"erkl": "Gegenargument.",
"bsp": "Dem ist entgegenzuhalten, dass Privatversicherte das System mitfinanzieren."
},
{
"s": "<m>Langfristig wird man nicht umhinkommen,</m> …",
"erkl": "Prognose.",
"bsp": "Langfristig wird man nicht umhinkommen, das System zu reformieren."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Bevor ich mich entscheide,",
"pron"
],
[
"würde",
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
"eine Zweitmeinung",
""
],
[
"einholen.",
"verb"
]
],
"regel": "Nebensatz auf Platz 1 → Verb direkt danach."
},
{
"satz": [
[
"Ich möchte verstehen,",
"pron"
],
[
"welche Risiken",
"pron"
],
[
"die Operation",
"nomen"
],
[
"mit sich",
""
],
[
"bringt.",
"verb"
]
],
"regel": "W-Nebensatz: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Es ist bedenklich,",
"pron"
],
[
"dass",
"pron"
],
[
"Privatpatienten",
"nomen"
],
[
"schneller",
""
],
[
"Termine bekommen.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Inwiefern",
"pron"
],
[
"ist",
"verb"
],
[
"das",
"nomen"
],
[
"durch Studien",
""
],
[
"belegt?",
"verb"
]
],
"hilfe": "Zustandspassiv"
},
{
"teile": [
[
"Letztlich",
"pron"
],
[
"liegt",
"verb"
],
[
"die Entscheidung",
"nomen"
],
[
"bei Ihnen.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Man wird nicht umhinkommen,",
"pron"
],
[
"das System",
""
],
[
"zu reformieren.",
"verb"
]
],
"hilfe": "zu-Infinitiv"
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
"situation": "Ein Patient bespricht eine empfohlene Operation.",
"zeilen": [
{
"wer": "C",
"t": "Wir empfehlen eine Operation am Knie. <m>Ich möchte Sie umfassend darüber aufklären, dass</m> jeder Eingriff Risiken hat."
},
{
"wer": "A",
"t": "<m>Ich möchte genau verstehen, welche Risiken</m> die Operation <m>mit sich bringt.</m>"
},
{
"wer": "C",
"t": "Infektionen sind selten – <m>die Wahrscheinlichkeit liegt bei etwa</m> einem Prozent."
},
{
"wer": "A",
"t": "<m>Gibt es Alternativen zu</m> einer Operation?"
},
{
"wer": "C",
"t": "Physiotherapie für drei Monate wäre eine Option, allerdings mit unsicherem Ergebnis."
},
{
"wer": "A",
"t": "<m>Was würden Sie an meiner Stelle tun?</m> <m>Bevor ich mich entscheide, würde ich gern eine Zweitmeinung einholen.</m>"
},
{
"wer": "C",
"t": "Das ist absolut nachvollziehbar. <m>Letztlich liegt die Entscheidung bei Ihnen.</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Bevor ich mich entscheide, würde ich gern eine ___ einholen.",
"loes": "Zweitmeinung"
},
{
"wer": "C",
"t": "Die Wahrscheinlichkeit ___ bei etwa zwei Prozent.",
"loes": "liegt"
},
{
"wer": "A",
"t": "Gibt es ___ zu einer Operation?",
"loes": "Alternativen"
},
{
"wer": "A",
"t": "Inwiefern ist das durch Studien ___?",
"loes": "belegt"
},
{
"wer": "C",
"t": "Letztlich liegt die ___ bei Ihnen.",
"loes": "Entscheidung"
},
{
"wer": "A",
"t": "Dem ist ___, dass Privatversicherte mitfinanzieren.",
"loes": "entgegenzuhalten"
}
]
},
"wassagen": [
{
"situation": "Die Praxis bietet dir eine Ultraschall-Untersuchung für 40 Euro an.",
"o": [
"„Ja, klar.“",
"„Ist diese Untersuchung medizinisch notwendig oder eher eine Vorsichtsmaßnahme?“",
"„Abzocke!“"
],
"r": 1,
"warum": "Sachlich nachfragen."
},
{
"situation": "Du willst die Meinung der Ärztin ganz persönlich hören.",
"o": [
"„Was würden Sie an meiner Stelle tun?“",
"„Sagen Sie es einfach.“",
"„Ist mir egal.“"
],
"r": 0,
"warum": "Persönlich, aber respektvoll."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die schwere Entscheidung",
"bild": "bilder/wort/arzt.jpg",
"a": "Dir wird eine Rücken-OP empfohlen. Du bist unsicher.",
"b": "Du bist der Chirurg und klärst über Risiken auf.",
"ziel": "A trifft eine informierte Entscheidung (oder vertagt sie begründet).",
"hilfe": [
"Ich möchte genau verstehen, welche Risiken …",
"Die Wahrscheinlichkeit liegt bei …",
"Letztlich liegt die Entscheidung …"
],
"c": "Du bist der Hausarzt von A und rätst eher zu Physiotherapie.",
"wendung": "Die Krankenkasse zahlt die Physiotherapie nur für sechs Wochen."
},
{
"titel": "IGeL oder nicht?",
"bild": "bilder/wort-ki/versichertenkarte.webp",
"a": "Dir wird eine Zusatzuntersuchung für 80 Euro angeboten.",
"b": "Du arbeitest in der Praxis und erklärst die Vorteile.",
"ziel": "A entscheidet begründet.",
"hilfe": [
"Ist diese Untersuchung medizinisch notwendig …?",
"Inwiefern ist das durch Studien belegt?",
"Dem ist entgegenzuhalten …"
],
"c": "Du bist eine Verbraucherschützerin, die A danach berät.",
"wendung": "Die Untersuchung hat letztes Jahr bei einer Freundin etwas gefunden."
},
{
"titel": "Podium: Zwei-Klassen-Medizin?",
"bild": "bilder/wort-ki/wartezimmer.webp",
"a": "Du vertrittst eine Patienteninitiative und kritisierst ungleiche Wartezeiten.",
"b": "Du vertrittst die privaten Krankenversicherungen.",
"ziel": "Konkrete Reformvorschläge.",
"hilfe": [
"Es ist bedenklich, dass …",
"Dem ist entgegenzuhalten, dass …",
"Langfristig wird man nicht umhinkommen …"
],
"c": "Du moderierst.",
"wendung": "Eine Landärztin berichtet: Sie findet keine Nachfolgerin."
}
],
"fragen": [
{
"q": "Sollten Patienten für jeden Arztbesuch eine kleine Gebühr zahlen?",
"bsp": "<m>Ich sehe das kritisch</m>, weil dann Menschen mit wenig Geld zu spät zum Arzt gehen.",
"folge": [
"Was spricht dafür?",
"Wie ist es in deinem Land?"
],
"antw": [
"Ich sehe das kritisch, weil …",
"Dafür spricht …",
"In meinem Land …"
]
},
{
"q": "Wie findest du einen guten Arzt – Bewertungen, Empfehlungen oder Zufall?",
"bsp": "Vor allem durch <m>Empfehlungen von Freunden</m>. Online-Bewertungen vertraue ich weniger.",
"folge": [
"Hast du einmal gewechselt?",
"Was macht einen guten Arzt aus?"
],
"antw": [
"Vor allem durch …",
"Ein guter Arzt …",
"Ich habe gewechselt, weil …"
]
},
{
"q": "Wann würdest du eine Zweitmeinung einholen?",
"bsp": "Bei <m>einer Operation</m> immer. <m>Bevor ich mich entscheide</m>, will ich alle Risiken verstehen.",
"folge": [
"Ist das unhöflich gegenüber dem Arzt?",
"Wer zahlt die Zweitmeinung?"
],
"antw": [
"Bei … immer.",
"Bevor ich mich entscheide, …",
"Das ist (nicht) unhöflich, weil …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden das Krankenversicherungssystem in Deutschland (gesetzlich vs. privat).",
"hilfe": [
"Grundsätzlich …",
"Der wesentliche Unterschied …",
"Kritiker …"
]
},
{
"frage": "Halte 90 Sekunden ein Plädoyer: Mehr Ärzte aufs Land!",
"hilfe": [
"Es ist bedenklich, dass …",
"Deshalb …",
"Langfristig …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Lies einen Artikel über das deutsche Gesundheitssystem und fass ihn zusammen.",
"Bereite ein Arztgespräch vor: drei kritische Fragen zu einer Behandlung.",
"Erklär jemandem auf Deutsch den Unterschied zwischen gesetzlicher und privater Versicherung."
],
"satz": "Erzähl uns nächstes Mal: Was hast du gelernt?"
}
}
},
"sp-amt": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie oft warst du schon auf einem Amt in Deutschland?",
"bsp": "Schon oft! Ich sage immer: <m>Ich habe einen Termin um 10 Uhr.</m>",
"folge": [
"Was war leicht?",
"Was war schwer?"
],
"achtung": "Termin <m>um</m> + Uhrzeit.",
"bild": "bilder/wort-ki/wartenummer.webp"
},
{
"f": "Du verstehst ein Formular nicht. Was sagst du?",
"bsp": "<m>Was muss ich hier eintragen?</m> <m>Können Sie mir beim Formular helfen?</m>",
"folge": [
"Wer hilft dir sonst?",
"Was ist schwierig an Formularen?"
],
"achtung": "helfen <m>bei</m> + Dativ.",
"bild": "bilder/dialog/anmeldung-buergeramt.jpg"
}
],
"dialog": [
{
"f": "Du hast ein Dokument vergessen. Was sagst du?",
"bsp": "<m>Ich habe die Bescheinigung leider nicht dabei.</m> Kann ich sie morgen bringen?",
"folge": [
"Was sagt die Beamtin?",
"Ist dir das schon passiert?"
],
"achtung": "<m>leider</m> = es tut mir leid.",
"bild": "bilder/dialog/anmeldung-buergeramt.jpg"
}
],
"luecken": []
},
"titel": "Auf dem Bürgeramt",
"emoji": "🏛️",
"intro": "Anmelden, Formulare, Wartenummer, Unterlagen – so schaffst du den Behördentermin auf Deutsch.",
"titelBild": "bilder/dialog/anmeldung-buergeramt.jpg",
"titelZuruf": "Die Nächste, bitte!",
"einstieg": {
"bild": "bilder/wort-ki/wartenummer.webp",
"frage": "Wie fühlst du dich vor einem Termin beim Amt?",
"o": [
"Ganz ruhig",
"Ein bisschen nervös",
"Sehr gestresst"
],
"aufloesung": "Erzähl kurz: Was war dein schwierigster Termin bei einer Behörde?"
},
"wortfeld": [
{
"w": "das Amt",
"bild": "bilder/wort-ki/amt.webp",
"bsp": "Das Amt öffnet um 8 Uhr."
},
{
"w": "die Wartenummer",
"bild": "bilder/wort-ki/wartenummer.webp",
"bsp": "Ich ziehe eine Wartenummer."
},
{
"w": "das Formular",
"bild": "bilder/wort-ki/formular.webp",
"bsp": "Bitte füllen Sie dieses Formular aus."
},
{
"w": "der Ausweis",
"bild": "bilder/wort-ki/ausweis.webp",
"bsp": "Haben Sie Ihren Ausweis dabei?"
},
{
"w": "der Antrag",
"bild": "bilder/wort-ki/antrag.webp",
"bsp": "Ich möchte einen Antrag stellen."
},
{
"w": "die Unterschrift",
"bild": "bilder/wort-ki/unterschrift.webp",
"bsp": "Hier fehlt noch Ihre Unterschrift."
},
{
"w": "sich anmelden",
"bild": "bilder/dialog/anmeldung-buergeramt.jpg",
"bsp": "Nach dem Umzug muss man sich anmelden."
},
{
"w": "der Termin",
"bild": "bilder/thema/amt.jpg",
"bsp": "Ich habe einen Termin um 10:30 Uhr."
}
],
"redemittel": [
{
"funktion": "Ankommen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich habe einen Termin um</m> 10 Uhr.",
"erkl": "Termin nennen.",
"bsp": "Guten Tag, ich habe einen Termin um 9:15 Uhr."
},
{
"s": "<m>Ich möchte mich anmelden.</m>",
"erkl": "Anliegen.",
"bsp": "Ich bin umgezogen und möchte mich anmelden."
},
{
"s": "<m>Wo bekomme ich eine Wartenummer?</m>",
"erkl": "Ohne Termin.",
"bsp": "Entschuldigung, wo bekomme ich eine Wartenummer?"
}
]
},
{
"funktion": "Unterlagen",
"farbe": "gold",
"items": [
{
"s": "<m>Welche Unterlagen brauche ich?</m>",
"erkl": "Vorher fragen.",
"bsp": "Welche Unterlagen brauche ich für die Anmeldung?"
},
{
"s": "<m>Hier ist</m> mein Ausweis.",
"erkl": "Dokumente zeigen.",
"bsp": "Hier ist mein Ausweis und der Mietvertrag."
},
{
"s": "<m>Ich habe</m> die Bescheinigung <m>leider nicht dabei.</m>",
"erkl": "Etwas fehlt.",
"bsp": "Ich habe die Geburtsurkunde leider nicht dabei."
}
]
},
{
"funktion": "Formulare",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wo muss ich unterschreiben?</m>",
"erkl": "Unterschrift.",
"bsp": "Wo muss ich unterschreiben?"
},
{
"s": "<m>Was muss ich hier eintragen?</m>",
"erkl": "Feld nicht klar.",
"bsp": "Was muss ich hier bei ‚Familienstand‘ eintragen?"
},
{
"s": "<m>Können Sie mir beim Formular helfen?</m>",
"erkl": "Hilfe.",
"bsp": "Können Sie mir bitte beim Formular helfen?"
}
]
},
{
"funktion": "Nicht verstanden",
"farbe": "rot",
"items": [
{
"s": "<m>Können Sie das bitte wiederholen?</m>",
"erkl": "Wiederholen.",
"bsp": "Entschuldigung, können Sie das bitte wiederholen?"
},
{
"s": "<m>Was bedeutet</m> „Meldebescheinigung“?",
"erkl": "Wort fragen.",
"bsp": "Was bedeutet ‚Wohnungsgeberbestätigung‘?"
},
{
"s": "<m>Muss ich noch einmal kommen?</m>",
"erkl": "Nächster Schritt.",
"bsp": "Muss ich noch einmal kommen oder ist alles fertig?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"mich",
""
],
[
"anmelden.",
"verb"
]
],
"regel": "Reflexiv: mich vor dem Infinitiv."
},
{
"satz": [
[
"Welche Unterlagen",
"pron"
],
[
"brauche",
"verb"
],
[
"ich?",
"nomen"
]
],
"regel": "W-Frage: Verb auf Platz 2."
}
],
"saetze": [
{
"teile": [
[
"Wo",
"pron"
],
[
"muss",
"verb"
],
[
"ich",
"nomen"
],
[
"unterschreiben?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"habe",
"verb"
],
[
"einen Termin",
""
],
[
"um 10 Uhr.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Können",
"verb"
],
[
"Sie",
"nomen"
],
[
"mir",
""
],
[
"beim Formular",
""
],
[
"helfen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Muss",
"verb"
],
[
"ich",
"nomen"
],
[
"noch einmal",
""
],
[
"kommen?",
"verb"
]
],
"hilfe": "Ja/Nein-Frage"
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
"situation": "Frau Osei ist umgezogen und geht zum Bürgeramt.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. <m>Ich habe einen Termin um</m> 9:30 Uhr. <m>Ich möchte mich anmelden.</m>"
},
{
"wer": "B",
"t": "Gut. Haben Sie Ihren Ausweis und die Wohnungsgeberbestätigung?"
},
{
"wer": "A",
"t": "<m>Hier ist</m> mein Ausweis. <m>Was bedeutet</m> „Wohnungsgeberbestätigung“?"
},
{
"wer": "B",
"t": "Das ist ein Formular von Ihrem Vermieter. Er bestätigt, dass Sie dort wohnen."
},
{
"wer": "A",
"t": "Ach so, ja – hier. <m>Wo muss ich unterschreiben?</m>"
},
{
"wer": "B",
"t": "Hier unten. So, hier ist Ihre Meldebescheinigung."
},
{
"wer": "A",
"t": "<m>Muss ich noch einmal kommen?</m>"
},
{
"wer": "B",
"t": "Nein, alles fertig. Einen schönen Tag!"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich habe einen ___ um 11 Uhr.",
"loes": "Termin"
},
{
"wer": "A",
"t": "Ich möchte mich ___.",
"loes": "anmelden"
},
{
"wer": "A",
"t": "Welche ___ brauche ich?",
"loes": "Unterlagen"
},
{
"wer": "B",
"t": "Bitte füllen Sie dieses ___ aus.",
"loes": "Formular"
},
{
"wer": "A",
"t": "Wo muss ich ___?",
"loes": "unterschreiben"
},
{
"wer": "A",
"t": "Ich habe den Mietvertrag leider nicht ___.",
"loes": "dabei"
}
],
"woerter": [
"Termin",
"anmelden",
"Unterlagen",
"Formular",
"unterschreiben",
"dabei"
]
},
"wassagen": [
{
"situation": "Die Beamtin benutzt ein Wort, das du nicht kennst.",
"o": [
"„Was bedeutet ‚Meldebescheinigung‘?“",
"„Ja, gut.“ (nicht verstanden)",
"„Ich gehe.“"
],
"r": 0,
"warum": "Fragen ist normal – auch Deutsche fragen!"
},
{
"situation": "Du hast ein Dokument vergessen.",
"o": [
"„Ich habe die Geburtsurkunde leider nicht dabei. Kann ich sie nachreichen?“",
"„Kein Papier.“",
"„Das brauchen Sie nicht.“"
],
"r": 0,
"warum": "nachreichen = später bringen."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Die Anmeldung",
"bild": "bilder/dialog/anmeldung-buergeramt.jpg",
"a": "Du bist umgezogen und willst dich anmelden.",
"b": "Du arbeitest im Bürgeramt. Du brauchst Ausweis, Wohnungsgeberbestätigung, Formular.",
"ziel": "A und C sind angemeldet.",
"hilfe": [
"Ich möchte mich anmelden.",
"Welche Unterlagen brauche ich?",
"Hier ist …",
"Wo muss ich unterschreiben?"
],
"beispiel": [
{
"wer": "A",
"t": "Guten Tag, ich möchte mich anmelden."
},
{
"wer": "B",
"t": "Ihren Ausweis, bitte."
},
{
"wer": "A",
"t": "Hier ist mein Ausweis."
},
{
"wer": "B",
"t": "Danke. Bitte unterschreiben Sie hier."
}
],
"c": "Du bist der neue Mitbewohner von A und willst dich auch anmelden.",
"wendung": "C hat keinen Termin – nur A hat einen."
},
{
"titel": "Etwas fehlt",
"bild": "bilder/wort-ki/formular.webp",
"a": "Du willst einen Antrag stellen, aber dir fehlt ein Dokument.",
"b": "Du arbeitest im Amt. Ohne das Dokument geht es nicht.",
"ziel": "A weiß, wie es weitergeht.",
"hilfe": [
"Ich habe … leider nicht dabei.",
"Kann ich es nachreichen?",
"Muss ich noch einmal kommen?",
"Sie brauchen einen neuen Termin."
],
"c": "Du bist eine Freundin von A und hast das Dokument als Foto auf dem Handy.",
"wendung": "Der nächste freie Termin ist in sechs Wochen."
},
{
"titel": "Am Info-Schalter",
"bild": "bilder/wort-ki/wartenummer.webp",
"a": "Du bist zum ersten Mal im Amt und weißt nicht, wohin.",
"b": "Du arbeitest am Info-Schalter.",
"ziel": "A und C wissen, wohin sie gehen müssen.",
"hilfe": [
"Wo bekomme ich eine Wartenummer?",
"Ich möchte …",
"Gehen Sie zu Zimmer …"
],
"c": "Du bist auch neu und hast ein anderes Anliegen (Reisepass).",
"wendung": "Das System ist kaputt – heute gibt es keine Wartenummern."
}
],
"fragen": [
{
"q": "Welches Amt hast du in Deutschland schon besucht?",
"bsp": "Ich war beim <m>Bürgeramt</m>. Ich habe mich angemeldet.",
"folge": [
"War es schwierig?",
"Wie lange hast du gewartet?"
],
"antw": [
"Ich war beim …",
"Ich habe …",
"Ich habe … gewartet."
]
},
{
"q": "Was nimmst du zu einem Termin beim Amt mit?",
"bsp": "Ich nehme meinen <m>Ausweis</m>, meinen Mietvertrag und alle Formulare mit.",
"folge": [
"Hast du schon etwas vergessen?",
"Wer hilft dir mit Formularen?"
],
"antw": [
"Ich nehme … mit.",
"Einmal habe ich … vergessen.",
"Mir hilft …"
]
},
{
"q": "Wie fühlst du dich vor einem Termin beim Amt – und warum?",
"bsp": "Ich bin <m>nervös</m>, weil ich Angst habe, dass ich etwas nicht verstehe.",
"folge": [
"Was hilft dir?",
"War es dann wirklich schlimm?"
],
"antw": [
"Ich bin …, weil …",
"Mir hilft …",
"Am Ende war es …"
]
}
],
"challenge": [
{
"frage": "Erklär 90 Sekunden: Wie meldet man sich in Deutschland an?",
"hilfe": [
"Zuerst …",
"Man braucht …",
"Dann …",
"Am Ende bekommt man …"
]
},
{
"frage": "Erzähl von einem Behördenbesuch.",
"hilfe": [
"Ich war beim …",
"Ich musste …",
"Am Ende …"
]
}
],
"mission": {
"titel": "Deine Mission beim Amt",
"aufgaben": [
"Lies ein Formular deiner Stadt und markiere drei Wörter, die du nicht kennst – bring sie mit.",
"Frag am Infoschalter: „Welche Unterlagen brauche ich?“",
"Übe laut: „Ich habe einen Termin um … Uhr.“"
],
"satz": "Erzähl uns nächstes Mal: Welche Wörter waren schwer?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was nervt dich am meisten an der deutschen Bürokratie?",
"bsp": "Die Wartezeit. Ich frage immer: <m>Wie lange dauert die Bearbeitung?</m>",
"folge": [
"Was funktioniert gut?",
"Wie ist es in deinem Land?"
],
"achtung": "die Bearbeitung – Nomen mit -ung sind feminin.",
"bild": "bilder/wort-ki/wartenummer.webp"
},
{
"f": "Deine Frist läuft bald ab. Was sagst du im Amt?",
"bsp": "<m>Die Frist läuft bald ab – gibt es eine Möglichkeit, das zu beschleunigen?</m>",
"folge": [
"Was antwortet die Beamtin?",
"Was machst du, wenn es nicht klappt?"
],
"achtung": "<m>eine Möglichkeit</m>, … <m>zu</m> + Infinitiv.",
"bild": "bilder/dialog/aufenthaltstitel-verlaengern.jpg"
}
],
"dialog": [
{
"f": "Die Fiktionsbescheinigung wird nicht akzeptiert. Was würdest du tun?",
"bsp": "<m>Könnten Sie mir bitte erklären</m>, warum das Dokument nicht gilt? Ich rufe dann das Amt an.",
"folge": [
"Wen fragst du um Hilfe?",
"Wie bleibst du ruhig?"
],
"achtung": "<m>warum</m> → Verb am Ende.",
"bild": "bilder/dialog/anmeldung-buergeramt.jpg"
}
],
"luecken": []
},
"titel": "Auf dem Bürgeramt",
"emoji": "🏛️",
"intro": "Anmelden, Formulare, Wartenummer, Unterlagen – so schaffst du den Behördentermin auf Deutsch.",
"titelBild": "bilder/dialog/anmeldung-buergeramt.jpg",
"titelZuruf": "Die Nächste, bitte!",
"einstieg": {
"bild": "bilder/wort-ki/wartenummer.webp",
"frage": "Wie fühlst du dich vor einem Termin beim Amt?",
"o": [
"Ganz ruhig",
"Ein bisschen nervös",
"Sehr gestresst"
],
"aufloesung": "Erzähl kurz: Was war dein schwierigster Termin bei einer Behörde?"
},
"wortfeld": [
{
"w": "die Meldebescheinigung",
"bild": "bilder/dialog/anmeldung-buergeramt.jpg",
"bsp": "Die Meldebescheinigung braucht man für die Bank."
},
{
"w": "der Aufenthaltstitel",
"bild": "bilder/dialog/aufenthaltstitel-verlaengern.jpg",
"bsp": "Mein Aufenthaltstitel muss verlängert werden."
},
{
"w": "die Frist",
"bild": "bilder/wort-ki/antrag.webp",
"bsp": "Die Frist endet am 31. Januar."
},
{
"w": "die Gebühr",
"bild": "bilder/wort-ki/formular.webp",
"bsp": "Die Gebühr für den Reisepass beträgt 70 Euro."
},
{
"w": "beglaubigen",
"bild": "bilder/wort-ki/unterschrift.webp",
"bsp": "Die Kopie muss beglaubigt werden."
},
{
"w": "die Bearbeitungszeit",
"bild": "bilder/wort-ki/amt.webp",
"bsp": "Die Bearbeitungszeit beträgt etwa sechs Wochen."
},
{
"w": "zuständig",
"bild": "bilder/thema/amt.jpg",
"bsp": "Dafür ist das Ausländeramt zuständig."
},
{
"w": "der Bescheid",
"bild": "bilder/wort-ki/antrag.webp",
"bsp": "Den Bescheid bekommen Sie per Post."
}
],
"redemittel": [
{
"funktion": "Sich informieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wer ist dafür zuständig?</m>",
"erkl": "Richtige Stelle.",
"bsp": "Wer ist für die Verlängerung zuständig?"
},
{
"s": "<m>Wie lange dauert die Bearbeitung?</m>",
"erkl": "Dauer.",
"bsp": "Wie lange dauert die Bearbeitung ungefähr?"
},
{
"s": "<m>Welche Gebühren fallen an?</m>",
"erkl": "Kosten.",
"bsp": "Welche Gebühren fallen für den Antrag an?"
}
]
},
{
"funktion": "Probleme lösen",
"farbe": "rot",
"items": [
{
"s": "<m>Die Frist läuft bald ab – gibt es eine Möglichkeit, das zu beschleunigen?</m>",
"erkl": "Dringlichkeit.",
"bsp": "Mein Visum läuft in zwei Wochen ab – gibt es eine Möglichkeit, das zu beschleunigen?"
},
{
"s": "<m>Kann ich die Unterlagen nachreichen?</m>",
"erkl": "Später bringen.",
"bsp": "Kann ich die Gehaltsnachweise nachreichen?"
},
{
"s": "<m>Bekomme ich eine Bestätigung, dass</m> …?",
"erkl": "Nachweis.",
"bsp": "Bekomme ich eine Bestätigung, dass der Antrag gestellt ist?"
}
]
},
{
"funktion": "Höflich, aber bestimmt",
"farbe": "gold",
"items": [
{
"s": "<m>Ich verstehe, aber</m> …",
"erkl": "Widersprechen.",
"bsp": "Ich verstehe, aber auf der Website steht etwas anderes."
},
{
"s": "<m>Könnten Sie mir bitte erklären, warum</m> …?",
"erkl": "Begründung erfragen.",
"bsp": "Könnten Sie mir bitte erklären, warum der Antrag abgelehnt wurde?"
},
{
"s": "<m>Wäre es möglich, mit</m> Ihrer Vorgesetzten <m>zu sprechen?</m>",
"erkl": "Eskalieren.",
"bsp": "Wäre es möglich, mit Ihrem Vorgesetzten zu sprechen?"
}
]
},
{
"funktion": "Abschließen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Habe ich jetzt alles?</m>",
"erkl": "Prüfen.",
"bsp": "Habe ich jetzt alles, oder fehlt noch etwas?"
},
{
"s": "<m>Wie erfahre ich, wenn</m> … <m>fertig ist?</m>",
"erkl": "Benachrichtigung.",
"bsp": "Wie erfahre ich, wenn der Ausweis fertig ist?"
},
{
"s": "<m>Vielen Dank für Ihre Geduld.</m>",
"erkl": "Danken.",
"bsp": "Vielen Dank für Ihre Geduld und Hilfe."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Könnten Sie mir erklären,",
"pron"
],
[
"warum",
"pron"
],
[
"der Antrag",
"nomen"
],
[
"abgelehnt",
""
],
[
"wurde?",
"verb"
]
],
"regel": "Passiv im Nebensatz: wurde am Ende."
},
{
"satz": [
[
"Wie erfahre ich,",
"pron"
],
[
"wenn",
"pron"
],
[
"der Ausweis",
"nomen"
],
[
"fertig",
""
],
[
"ist?",
"verb"
]
],
"regel": "wenn: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Wer",
"pron"
],
[
"ist",
"verb"
],
[
"dafür",
""
],
[
"zuständig?",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Welche Gebühren",
"pron"
],
[
"fallen",
"verb"
],
[
"an?",
"verb"
]
],
"hilfe": "trennbar: an am Ende"
},
{
"teile": [
[
"Kann",
"verb"
],
[
"ich",
"nomen"
],
[
"die Unterlagen",
""
],
[
"nachreichen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Die Kopie",
"nomen"
],
[
"muss",
"verb"
],
[
"beglaubigt",
""
],
[
"werden.",
"verb"
]
],
"hilfe": "Passiv mit Modalverb"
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
"situation": "Herr Nguyen muss seinen Aufenthaltstitel verlängern.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. Mein Aufenthaltstitel läuft in drei Wochen ab. <m>Wer ist dafür zuständig?</m>"
},
{
"wer": "B",
"t": "Da sind Sie hier richtig. Haben Sie den Antrag und die Gehaltsnachweise?"
},
{
"wer": "A",
"t": "Den Antrag ja, die Gehaltsnachweise leider nur von zwei Monaten. <m>Kann ich die Unterlagen nachreichen?</m>"
},
{
"wer": "B",
"t": "Ja, innerhalb von zwei Wochen."
},
{
"wer": "A",
"t": "<m>Wie lange dauert die Bearbeitung?</m> Ich mache im März eine Reise."
},
{
"wer": "B",
"t": "Etwa sechs Wochen. Sie bekommen aber eine Fiktionsbescheinigung – damit ist Ihr Aufenthalt erlaubt."
},
{
"wer": "A",
"t": "Sehr gut. <m>Bekomme ich eine Bestätigung, dass</m> der Antrag gestellt ist?"
},
{
"wer": "B",
"t": "Ja, hier bitte."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Wer ist dafür ___?",
"loes": "zuständig"
},
{
"wer": "A",
"t": "Wie lange dauert die ___?",
"loes": "Bearbeitung"
},
{
"wer": "A",
"t": "Welche Gebühren fallen ___?",
"loes": "an"
},
{
"wer": "A",
"t": "Kann ich die Unterlagen ___?",
"loes": "nachreichen"
},
{
"wer": "B",
"t": "Die Kopie muss ___ werden.",
"loes": "beglaubigt"
},
{
"wer": "A",
"t": "Bekomme ich eine ___, dass der Antrag gestellt ist?",
"loes": "Bestätigung"
}
],
"woerter": [
"zuständig",
"Bearbeitung",
"an",
"nachreichen",
"beglaubigt",
"Bestätigung"
]
},
"wassagen": [
{
"situation": "Die Beamtin sagt, ein Dokument fehlt. Auf der Website stand es nicht.",
"o": [
"„Das ist falsch!“",
"„Ich verstehe, aber auf der Website stand das nicht. Kann ich es nachreichen?“",
"„Okay, tschüss.“"
],
"r": 1,
"warum": "Höflich widersprechen + Lösung vorschlagen."
},
{
"situation": "Du weißt nicht, ob du hier richtig bist.",
"o": [
"„Wer ist dafür zuständig?“",
"„Hier?“",
"„Ich warte einfach.“"
],
"r": 0,
"warum": "zuständig = verantwortlich für etwas."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Die Frist läuft ab",
"bild": "bilder/dialog/aufenthaltstitel-verlaengern.jpg",
"a": "Dein Dokument läuft in 10 Tagen ab. Du hast keinen Termin bekommen.",
"b": "Du arbeitest im Amt. Ohne Termin ist es schwierig.",
"ziel": "A hat einen Termin oder eine Bestätigung.",
"hilfe": [
"Die Frist läuft bald ab – gibt es eine Möglichkeit …?",
"Ich verstehe, aber …",
"Wäre es möglich, mit … zu sprechen?"
],
"c": "Du bist Teamleiterin im Amt und kommst dazu.",
"wendung": "A muss nächste Woche beruflich ins Ausland."
},
{
"titel": "Abgelehnt!",
"bild": "bilder/wort-ki/antrag.webp",
"a": "Dein Antrag auf Elterngeld wurde abgelehnt. Du verstehst nicht, warum.",
"b": "Du arbeitest in der Elterngeldstelle und erklärst den Bescheid.",
"ziel": "A versteht den Grund und weiß, was zu tun ist.",
"hilfe": [
"Könnten Sie mir bitte erklären, warum …?",
"Was kann ich jetzt tun?",
"Gibt es eine Frist für den Widerspruch?"
],
"c": "Du bist eine Beraterin, die A begleitet.",
"wendung": "Es war nur ein Fehler im Formular."
},
{
"titel": "Der neue Reisepass",
"bild": "bilder/wort-ki/ausweis.webp",
"a": "Du brauchst schnell einen neuen Pass für eine Reise.",
"b": "Du arbeitest im Bürgeramt und erklärst Express-Pass, Gebühren und Zeit.",
"ziel": "A weiß, was es kostet und wann es fertig ist.",
"hilfe": [
"Welche Gebühren fallen an?",
"Wie lange dauert …?",
"Wie erfahre ich, wenn …?"
],
"c": "Du bist das Kind von A (14 Jahre) und brauchst auch einen Pass.",
"wendung": "Das Foto von A ist nicht biometrisch."
}
],
"fragen": [
{
"q": "Was ist deine schlimmste oder lustigste Erfahrung mit einer Behörde?",
"bsp": "Ich musste <m>dreimal</m> kommen, weil immer ein Dokument gefehlt hat.",
"folge": [
"Was hast du daraus gelernt?",
"Wer hat dir geholfen?"
],
"antw": [
"Ich musste …, weil …",
"Gelernt habe ich …",
"Geholfen hat …"
]
},
{
"q": "Sollte man in Deutschland alles online beim Amt erledigen können?",
"bsp": "Ja, das wäre viel <m>schneller</m>. Aber ältere Menschen brauchen auch einen Schalter.",
"folge": [
"Was kann man schon online machen?",
"Was ist ein Risiko?"
],
"antw": [
"Ja / Nein, weil …",
"Aber …",
"Ein Risiko ist …"
]
},
{
"q": "Was sagst du, wenn die Bearbeitung zu lange dauert?",
"bsp": "Ich frage höflich: „<m>Gibt es eine Möglichkeit, das zu beschleunigen?</m>“",
"folge": [
"Hast du das schon gemacht?",
"Hilft Freundlichkeit?"
],
"antw": [
"Ich frage höflich: …",
"Ich habe …",
"Freundlichkeit hilft, weil …"
]
}
],
"challenge": [
{
"frage": "Gib 90 Sekunden Tipps für einen erfolgreichen Behördentermin.",
"hilfe": [
"Vorher sollte man …",
"Wichtig ist …",
"Falls etwas fehlt, …"
]
},
{
"frage": "Erzähl 90 Sekunden, welches Amt dir am meisten Arbeit gemacht hat.",
"hilfe": [
"Ich musste …",
"Das Problem war …",
"Am Ende …"
]
}
],
"mission": {
"titel": "Deine Mission beim Amt",
"aufgaben": [
"Finde auf der Website deiner Stadt heraus, wie man einen Termin bucht – und erklär es uns.",
"Frag: „Wie lange dauert die Bearbeitung?“",
"Lern drei Behörden-Wörter: Bescheid, Frist, Antrag – und bilde je einen Satz."
],
"satz": "Erzähl uns nächstes Mal: Was hast du herausgefunden?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Hast du schon einmal Widerspruch gegen eine Entscheidung eingelegt?",
"bsp": "Ja. <m>Ich möchte gegen den Bescheid Widerspruch einlegen</m>, weil wichtige Unterlagen nicht berücksichtigt wurden.",
"folge": [
"Hat es geklappt?",
"Wer hat dir geholfen?"
],
"achtung": "Widerspruch <m>gegen</m> + Akkusativ.",
"bild": "bilder/wort-ki/wartenummer.webp"
},
{
"f": "Dein Antrag wurde abgelehnt. Wie argumentierst du?",
"bsp": "<m>Meines Erachtens wurde nicht berücksichtigt, dass</m> ich ein festes Einkommen habe.",
"folge": [
"Welche Belege bringst du?",
"Bleibst du formell?"
],
"achtung": "Passiv: <m>wurde</m> berücksichtigt.",
"bild": "bilder/wort-ki/antrag.webp"
}
],
"dialog": [
{
"f": "Nach drei Monaten gibt es keine Antwort. Was machst du?",
"bsp": "<m>Ich wäre Ihnen sehr verbunden, wenn</m> Sie mir den Stand mitteilen könnten. Sonst frage ich eine Beratungsstelle.",
"folge": [
"Wie lange würdest du warten?",
"Schreibst du lieber oder rufst du an?"
],
"achtung": "<m>Ich wäre Ihnen sehr verbunden</m> = sehr höflich, formell.",
"bild": "bilder/dialog/anmeldung-buergeramt.jpg"
}
],
"luecken": []
},
"titel": "Auf dem Bürgeramt",
"emoji": "🏛️",
"intro": "Anmelden, Formulare, Wartenummer, Unterlagen – so schaffst du den Behördentermin auf Deutsch.",
"titelBild": "bilder/dialog/anmeldung-buergeramt.jpg",
"titelZuruf": "Die Nächste, bitte!",
"einstieg": {
"bild": "bilder/wort-ki/wartenummer.webp",
"frage": "Wie fühlst du dich vor einem Termin beim Amt?",
"o": [
"Ganz ruhig",
"Ein bisschen nervös",
"Sehr gestresst"
],
"aufloesung": "Erzähl kurz: Was war dein schwierigster Termin bei einer Behörde?"
},
"wortfeld": [
{
"w": "die Digitalisierung der Verwaltung",
"bild": "bilder/wort-ki/amt.webp",
"bsp": "Die Digitalisierung der Verwaltung kommt nur langsam voran."
},
{
"w": "der Widerspruch",
"bild": "bilder/wort-ki/antrag.webp",
"bsp": "Gegen den Bescheid können Sie innerhalb eines Monats Widerspruch einlegen."
},
{
"w": "der Ermessensspielraum",
"bild": "bilder/thema/amt.jpg",
"bsp": "Die Behörde hat hier einen gewissen Ermessensspielraum."
},
{
"w": "die Rechtsbehelfsbelehrung",
"bild": "bilder/wort-ki/formular.webp",
"bsp": "Die Rechtsbehelfsbelehrung steht am Ende des Bescheids."
},
{
"w": "die Einbürgerung",
"bild": "bilder/wort-ki/ausweis.webp",
"bsp": "Für die Einbürgerung braucht man das Sprachniveau B1."
},
{
"w": "die Sachbearbeiterin",
"bild": "bilder/dialog/anmeldung-buergeramt.jpg",
"bsp": "Meine Sachbearbeiterin ist zwei Wochen im Urlaub."
},
{
"w": "die Untätigkeitsklage",
"bild": "bilder/wort-ki/antrag.webp",
"bsp": "Nach drei Monaten ohne Antwort ist eine Untätigkeitsklage möglich."
},
{
"w": "die Bürgernähe",
"bild": "bilder/wort-ki/wartenummer.webp",
"bsp": "Bürgernähe bedeutet, dass Ämter für Menschen da sind."
}
],
"redemittel": [
{
"funktion": "Formell argumentieren",
"farbe": "rot",
"items": [
{
"s": "<m>Ich möchte gegen den Bescheid vom</m> … <m>Widerspruch einlegen.</m>",
"erkl": "Widerspruch.",
"bsp": "Ich möchte gegen den Bescheid vom 3. März Widerspruch einlegen."
},
{
"s": "<m>Meines Erachtens wurde nicht berücksichtigt, dass</m> …",
"erkl": "Fehler aufzeigen.",
"bsp": "Meines Erachtens wurde nicht berücksichtigt, dass ich seit Januar Vollzeit arbeite."
},
{
"s": "<m>Ich bitte um eine schriftliche Begründung.</m>",
"erkl": "Nachweis.",
"bsp": "Ich bitte um eine schriftliche Begründung der Entscheidung."
}
]
},
{
"funktion": "Ermessen nutzen",
"farbe": "gold",
"items": [
{
"s": "<m>Gäbe es im Rahmen Ihres Ermessens die Möglichkeit,</m> …?",
"erkl": "Spielraum ansprechen.",
"bsp": "Gäbe es im Rahmen Ihres Ermessens die Möglichkeit, die Frist zu verlängern?"
},
{
"s": "<m>In meinem Fall liegt eine besondere Härte vor, da</m> …",
"erkl": "Härtefall.",
"bsp": "In meinem Fall liegt eine besondere Härte vor, da meine Mutter pflegebedürftig ist."
},
{
"s": "<m>Ich wäre Ihnen sehr verbunden, wenn</m> …",
"erkl": "Sehr höflich.",
"bsp": "Ich wäre Ihnen sehr verbunden, wenn Sie den Vorgang prüfen könnten."
}
]
},
{
"funktion": "Als Behörde",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Nach aktueller Rechtslage</m> …",
"erkl": "Regel erklären.",
"bsp": "Nach aktueller Rechtslage ist das leider nicht möglich."
},
{
"s": "<m>Ich kann Ihr Anliegen nachvollziehen, allerdings</m> …",
"erkl": "Empathie + Grenze.",
"bsp": "Ich kann Ihr Anliegen nachvollziehen, allerdings fehlt der Einkommensnachweis."
},
{
"s": "<m>Ich leite Ihren Antrag an</m> … <m>weiter.</m>",
"erkl": "Weiterleiten.",
"bsp": "Ich leite Ihren Antrag an die zuständige Stelle weiter."
}
]
},
{
"funktion": "Diskutieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Es ist bezeichnend, dass</m> …",
"erkl": "Kritische Beobachtung.",
"bsp": "Es ist bezeichnend, dass man vieles immer noch per Fax schicken muss."
},
{
"s": "<m>Man sollte fairerweise einräumen, dass</m> …",
"erkl": "Fair sein.",
"bsp": "Man sollte fairerweise einräumen, dass die Ämter chronisch unterbesetzt sind."
},
{
"s": "<m>Unterm Strich bleibt festzuhalten, dass</m> …",
"erkl": "Fazit.",
"bsp": "Unterm Strich bleibt festzuhalten, dass Deutschland bei der Digitalisierung hinterherhinkt."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Meines Erachtens",
"pron"
],
[
"wurde",
"verb"
],
[
"nicht berücksichtigt,",
"verb"
],
[
"dass",
"pron"
],
[
"ich",
"nomen"
],
[
"Vollzeit",
""
],
[
"arbeite.",
"verb"
]
],
"regel": "Passiv + dass-Satz."
},
{
"satz": [
[
"Gäbe",
"verb"
],
[
"es",
"nomen"
],
[
"die Möglichkeit,",
"pron"
],
[
"die Frist",
""
],
[
"zu verlängern?",
"verb"
]
],
"regel": "Konjunktiv II + zu-Infinitiv."
}
],
"saetze": [
{
"teile": [
[
"Ich wäre Ihnen verbunden,",
"pron"
],
[
"wenn",
"pron"
],
[
"Sie",
"nomen"
],
[
"den Vorgang",
""
],
[
"prüfen könnten.",
"verb"
]
],
"hilfe": "wenn: Verben am Ende"
},
{
"teile": [
[
"In meinem Fall",
"pron"
],
[
"liegt",
"verb"
],
[
"eine besondere Härte",
"nomen"
],
[
"vor.",
"verb"
]
],
"hilfe": "vorliegen: vor am Ende"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"leite",
"verb"
],
[
"Ihren Antrag",
""
],
[
"an die Stelle",
""
],
[
"weiter.",
"verb"
]
],
"hilfe": "trennbar"
},
{
"teile": [
[
"Man sollte einräumen,",
"pron"
],
[
"dass",
"pron"
],
[
"die Ämter",
"nomen"
],
[
"unterbesetzt",
""
],
[
"sind.",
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
"situation": "Frau Petrova spricht mit ihrem Sachbearbeiter über einen abgelehnten Antrag.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. <m>Ich möchte gegen den Bescheid vom</m> 12. Februar <m>Widerspruch einlegen.</m>"
},
{
"wer": "B",
"t": "<m>Ich kann Ihr Anliegen nachvollziehen, allerdings</m> lag Ihr Einkommen unter der Grenze."
},
{
"wer": "A",
"t": "<m>Meines Erachtens wurde nicht berücksichtigt, dass</m> ich seit Januar eine Vollzeitstelle habe. Den Vertrag habe ich hier."
},
{
"wer": "B",
"t": "Das liegt mir tatsächlich nicht vor. <m>Nach aktueller Rechtslage</m> müssen wir das neu prüfen."
},
{
"wer": "A",
"t": "<m>Ich wäre Ihnen sehr verbunden, wenn</m> das zügig ginge – mein Visum läuft im April ab."
},
{
"wer": "B",
"t": "Ich vermerke das als dringend. Sie bekommen eine Eingangsbestätigung."
},
{
"wer": "A",
"t": "Danke. <m>Ich bitte</m> außerdem <m>um eine schriftliche Begründung</m>, falls es erneut abgelehnt wird."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte gegen den Bescheid ___ einlegen.",
"loes": "Widerspruch"
},
{
"wer": "A",
"t": "Meines ___ wurde nicht berücksichtigt, dass …",
"loes": "Erachtens"
},
{
"wer": "A",
"t": "In meinem Fall liegt eine besondere ___ vor.",
"loes": "Härte"
},
{
"wer": "B",
"t": "Nach aktueller ___ ist das nicht möglich.",
"loes": "Rechtslage"
},
{
"wer": "A",
"t": "Ich wäre Ihnen sehr ___, wenn …",
"loes": "verbunden"
},
{
"wer": "B",
"t": "Ich ___ Ihren Antrag an die zuständige Stelle weiter.",
"loes": "leite"
}
]
},
"wassagen": [
{
"situation": "Ein Bescheid ist aus deiner Sicht falsch.",
"o": [
"„Ihr Bescheid ist Quatsch.“",
"„Ich möchte gegen den Bescheid Widerspruch einlegen.“",
"„Egal.“"
],
"r": 1,
"warum": "Widerspruch ist dein Recht – Frist beachten!"
},
{
"situation": "Du willst um eine Ausnahme bitten.",
"o": [
"„Machen Sie eine Ausnahme!“",
"„Gäbe es im Rahmen Ihres Ermessens die Möglichkeit, die Frist zu verlängern?“",
"„Bitte, bitte.“"
],
"r": 1,
"warum": "Ermessen = Spielraum der Behörde."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Der Widerspruch",
"bild": "bilder/wort-ki/antrag.webp",
"a": "Dein Antrag auf Wohngeld wurde abgelehnt. Du hast neue Unterlagen.",
"b": "Du bist Sachbearbeiter und hältst dich streng an die Regeln.",
"ziel": "Der Antrag wird neu geprüft.",
"hilfe": [
"Ich möchte … Widerspruch einlegen.",
"Meines Erachtens wurde nicht berücksichtigt …",
"Nach aktueller Rechtslage …"
],
"c": "Du bist eine Sozialberaterin und unterstützt A.",
"wendung": "Die Widerspruchsfrist ist eigentlich gestern abgelaufen."
},
{
"titel": "Der Härtefall",
"bild": "bilder/dialog/aufenthaltstitel-verlaengern.jpg",
"a": "Du brauchst dringend eine Ausnahme (du entscheidest den Grund).",
"b": "Du bist Sachbearbeiterin mit etwas Ermessensspielraum.",
"ziel": "Eine begründete Entscheidung.",
"hilfe": [
"In meinem Fall liegt eine besondere Härte vor, da …",
"Gäbe es im Rahmen Ihres Ermessens …",
"Ich kann Ihr Anliegen nachvollziehen, allerdings …"
],
"c": "Du bist Arbeitgeber von A und bestätigst am Telefon.",
"wendung": "Der Vorgesetzte von B ist anderer Meinung."
},
{
"titel": "Bürgerforum: Digitale Verwaltung",
"bild": "bilder/wort-ki/amt.webp",
"a": "Du forderst: Alles in fünf Jahren online!",
"b": "Du leitest ein Bürgeramt und erklärst die Probleme (Datenschutz, Personal, Technik).",
"ziel": "Drei konkrete Vorschläge.",
"hilfe": [
"Es ist bezeichnend, dass …",
"Man sollte fairerweise einräumen …",
"Unterm Strich bleibt festzuhalten …"
],
"c": "Du vertrittst ältere Menschen ohne Internet.",
"wendung": "Ein Hackerangriff hat gerade ein Rathaus lahmgelegt."
}
],
"fragen": [
{
"q": "Ist die deutsche Bürokratie fair – oder schreckt sie Zuwanderer ab?",
"bsp": "<m>Meines Erachtens</m> ist sie fair, aber zu kompliziert. Viele geben auf, weil sie die Sprache nicht verstehen.",
"folge": [
"Was müsste sich ändern?",
"Wie ist es in deinem Land?"
],
"antw": [
"Meines Erachtens …",
"Viele …, weil …",
"Ändern müsste sich …"
]
},
{
"q": "Sollten Behörden Briefe in einfacher Sprache schreiben müssen?",
"bsp": "Unbedingt. <m>Ich wäre sehr verbunden, wenn</m> man Bescheide ohne Wörterbuch verstehen könnte.",
"folge": [
"Was ist das Problem mit Amtsdeutsch?",
"Gibt es Gegenargumente?"
],
"antw": [
"Unbedingt, weil …",
"Das Problem ist …",
"Dagegen spricht …"
]
},
{
"q": "Wann lohnt sich ein Widerspruch gegen einen Bescheid?",
"bsp": "<m>Wenn wichtige Unterlagen nicht berücksichtigt wurden</m>, lohnt er sich fast immer – die Frist ist entscheidend.",
"folge": [
"Hast du das schon gemacht?",
"Wer kann helfen?"
],
"antw": [
"Wenn …, lohnt es sich.",
"Entscheidend ist …",
"Helfen kann …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden, wie ein Widerspruch funktioniert.",
"hilfe": [
"Zunächst …",
"Wichtig ist die Frist …",
"Danach …"
]
},
{
"frage": "Halte 90 Sekunden eine Rede: So sieht das Bürgeramt der Zukunft aus.",
"hilfe": [
"Stellen Sie sich vor …",
"Damit das gelingt, …",
"Unterm Strich …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Nimm einen echten Brief einer Behörde (ohne persönliche Daten) und übersetze ihn in einfaches Deutsch.",
"Formuliere einen Widerspruch (gern erfunden) mit Begründung.",
"Finde eine Beratungsstelle in deiner Stadt und erklär uns, was sie macht."
],
"satz": "Erzähl uns nächstes Mal: Was hast du herausgefunden?"
}
}
},
"sp-wohnung": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie wohnst du gerade?",
"bsp": "Ich wohne in einer Zweizimmerwohnung. Bei der Besichtigung habe ich gefragt: <m>Wie hoch ist die Miete?</m>",
"folge": [
"Was gefällt dir an deiner Wohnung?",
"Was fehlt dir?"
],
"achtung": "<m>Wie</m> groß / hoch …? – Fragewort zuerst.",
"bild": "bilder/dialog/wohnung.jpg"
},
{
"f": "Du besichtigst eine Wohnung. Welche drei Fragen stellst du?",
"bsp": "<m>Sind die Nebenkosten inklusive?</m> <m>Gibt es einen Keller?</m> <m>Ab wann ist die Wohnung frei?</m>",
"folge": [
"Was ist dir am wichtigsten?",
"Was fragst du nicht?"
],
"achtung": "Ja/Nein-Fragen: Verb zuerst.",
"bild": "bilder/wort-ki/besichtigung.webp"
}
],
"dialog": [
{
"f": "Du hast einen Hund. Was fragst du den Vermieter?",
"bsp": "<m>Darf man Haustiere haben?</m> Mein Hund ist klein und ruhig.",
"folge": [
"Was sagt der Vermieter?",
"Hast du ein Haustier?"
],
"achtung": "<m>Darf man</m> … + Infinitiv?",
"bild": "bilder/wort-ki/besichtigung.webp"
}
],
"luecken": []
},
"titel": "Die Wohnungsbesichtigung",
"emoji": "🔑",
"intro": "Wohnung anschauen, nach Miete und Nebenkosten fragen, sich gut vorstellen – so bekommst du die Wohnung.",
"titelBild": "bilder/wort-ki/besichtigung.webp",
"titelZuruf": "Herzlich willkommen – schauen Sie sich um!",
"einstieg": {
"bild": "bilder/dialog/wohnung.jpg",
"frage": "Was ist dir bei einer Wohnung am wichtigsten?",
"o": [
"Die Lage",
"Der Preis",
"Viel Platz"
],
"aufloesung": "Erzähl kurz: Wie hast du deine jetzige Wohnung gefunden?"
},
"wortfeld": [
{
"w": "die Besichtigung",
"bild": "bilder/wort-ki/besichtigung.webp",
"bsp": "Die Besichtigung ist am Samstag um 11 Uhr."
},
{
"w": "die Miete",
"bild": "bilder/dialog/wohnung.jpg",
"bsp": "Die Miete ist 750 Euro im Monat."
},
{
"w": "die Nebenkosten",
"bild": "bilder/wort-ki/nebenkosten.webp",
"bsp": "Die Nebenkosten sind 150 Euro."
},
{
"w": "die Kaution",
"bild": "bilder/wort-ki/kaution.webp",
"bsp": "Die Kaution ist drei Monatsmieten."
},
{
"w": "der Vermieter",
"bild": "bilder/wort/vermieter.jpg",
"bsp": "Der Vermieter wohnt im Haus."
},
{
"w": "der Mietvertrag",
"bild": "bilder/wort-ki/mietvertrag.webp",
"bsp": "Wir unterschreiben morgen den Mietvertrag."
},
{
"w": "das Zimmer",
"bild": "bilder/dialog/wohnung.jpg",
"bsp": "Die Wohnung hat drei Zimmer."
},
{
"w": "der Balkon",
"bild": "bilder/wort/balkon.jpg",
"bsp": "Der Balkon ist nach Süden."
}
],
"redemittel": [
{
"funktion": "Fragen zur Wohnung",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wie groß ist die Wohnung?</m>",
"erkl": "Größe.",
"bsp": "Wie groß ist die Wohnung – wie viele Quadratmeter?"
},
{
"s": "<m>Wie hoch ist die Miete?</m>",
"erkl": "Preis.",
"bsp": "Wie hoch ist die Miete mit Nebenkosten?"
},
{
"s": "<m>Ab wann ist die Wohnung frei?</m>",
"erkl": "Einzug.",
"bsp": "Ab wann ist die Wohnung frei?"
}
]
},
{
"funktion": "Genauer fragen",
"farbe": "gold",
"items": [
{
"s": "<m>Sind die Nebenkosten inklusive?</m>",
"erkl": "Kosten.",
"bsp": "Sind Heizung und Wasser inklusive?"
},
{
"s": "<m>Gibt es</m> einen Keller?",
"erkl": "Extras.",
"bsp": "Gibt es einen Aufzug?"
},
{
"s": "<m>Darf man</m> Haustiere <m>haben?</m>",
"erkl": "Regeln.",
"bsp": "Darf man eine Katze haben?"
}
]
},
{
"funktion": "Sich vorstellen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich arbeite als</m> … <m>bei</m> …",
"erkl": "Beruf.",
"bsp": "Ich arbeite als Krankenpfleger im Klinikum."
},
{
"s": "<m>Ich suche eine Wohnung für</m> mich und meine Frau.",
"erkl": "Wer zieht ein.",
"bsp": "Ich suche eine Wohnung für mich allein."
},
{
"s": "<m>Ich bin</m> ruhig <m>und</m> zuverlässig.",
"erkl": "Gute Eigenschaften.",
"bsp": "Ich bin ordentlich und rauche nicht."
}
]
},
{
"funktion": "Interesse zeigen",
"farbe": "rot",
"items": [
{
"s": "<m>Die Wohnung gefällt mir sehr gut.</m>",
"erkl": "Positiv.",
"bsp": "Die Wohnung gefällt mir sehr gut, besonders die Küche."
},
{
"s": "<m>Ich hätte großes Interesse.</m>",
"erkl": "Interesse.",
"bsp": "Ich hätte großes Interesse an der Wohnung."
},
{
"s": "<m>Welche Unterlagen brauchen Sie?</m>",
"erkl": "Nächster Schritt.",
"bsp": "Welche Unterlagen brauchen Sie von mir?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Wie hoch",
"pron"
],
[
"ist",
"verb"
],
[
"die Miete?",
"nomen"
]
],
"regel": "W-Frage: Verb auf Platz 2."
},
{
"satz": [
[
"Darf",
"verb"
],
[
"man",
"nomen"
],
[
"Haustiere",
""
],
[
"haben?",
"verb"
]
],
"regel": "Modalverb zuerst, Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Ab wann",
"pron"
],
[
"ist",
"verb"
],
[
"die Wohnung",
"nomen"
],
[
"frei?",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Gibt",
"verb"
],
[
"es",
"nomen"
],
[
"einen Keller?",
""
]
],
"hilfe": "Ja/Nein-Frage"
},
{
"teile": [
[
"Die Wohnung",
"nomen"
],
[
"gefällt",
"verb"
],
[
"mir",
""
],
[
"sehr gut.",
""
]
],
"hilfe": "gefallen + Dativ"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"arbeite",
"verb"
],
[
"als Koch",
""
],
[
"im Hotel.",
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
"situation": "Familie Ali besichtigt eine Wohnung.",
"zeilen": [
{
"wer": "B",
"t": "Guten Tag! Kommen Sie rein. Das ist das Wohnzimmer."
},
{
"wer": "A",
"t": "Schön hell! <m>Wie groß ist die Wohnung?</m>"
},
{
"wer": "B",
"t": "75 Quadratmeter, drei Zimmer, Küche, Bad und ein Balkon."
},
{
"wer": "A",
"t": "<m>Wie hoch ist die Miete?</m> <m>Sind die Nebenkosten inklusive?</m>"
},
{
"wer": "B",
"t": "800 Euro kalt, plus 180 Euro Nebenkosten. Die Kaution ist drei Monatsmieten."
},
{
"wer": "A",
"t": "<m>Ab wann ist die Wohnung frei?</m>"
},
{
"wer": "B",
"t": "Ab dem 1. März."
},
{
"wer": "A",
"t": "<m>Die Wohnung gefällt mir sehr gut.</m> <m>Ich arbeite als</m> Elektriker <m>bei</m> den Stadtwerken. <m>Welche Unterlagen brauchen Sie?</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Wie groß ist die ___?",
"loes": "Wohnung"
},
{
"wer": "A",
"t": "Wie hoch ist die ___?",
"loes": "Miete"
},
{
"wer": "A",
"t": "Sind die ___ inklusive?",
"loes": "Nebenkosten"
},
{
"wer": "B",
"t": "Die ___ ist drei Monatsmieten.",
"loes": "Kaution"
},
{
"wer": "A",
"t": "Ab wann ist die Wohnung ___?",
"loes": "frei"
},
{
"wer": "A",
"t": "Darf man ___ haben?",
"loes": "Haustiere"
}
],
"woerter": [
"Wohnung",
"Miete",
"Nebenkosten",
"Kaution",
"frei",
"Haustiere"
]
},
"wassagen": [
{
"situation": "Die Miete ist 700 Euro. Du weißt nicht, ob das alles ist.",
"o": [
"„Ist das warm oder kalt? Sind die Nebenkosten inklusive?“",
"„Billig!“",
"„Okay.“"
],
"r": 0,
"warum": "kalt = ohne Nebenkosten, warm = mit."
},
{
"situation": "Die Wohnung gefällt dir. Was sagst du am Ende?",
"o": [
"„Tschüss.“",
"„Die Wohnung gefällt mir sehr gut. Ich hätte großes Interesse.“",
"„Ich nehme sie jetzt.“"
],
"r": 1,
"warum": "Interesse klar zeigen!"
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Die Besichtigung",
"bild": "bilder/wort-ki/besichtigung.webp",
"a": "Du suchst eine Wohnung und besichtigst sie.",
"b": "Du bist die Vermieterin. Zeig die Wohnung und frag nach Beruf und Haustieren.",
"ziel": "A und C wissen alles über die Wohnung.",
"hilfe": [
"Wie groß ist …?",
"Wie hoch ist die Miete?",
"Gibt es …?",
"Ab wann …?"
],
"beispiel": [
{
"wer": "A",
"t": "Guten Tag! Wie groß ist die Wohnung?"
},
{
"wer": "B",
"t": "60 Quadratmeter, zwei Zimmer."
},
{
"wer": "A",
"t": "Und wie hoch ist die Miete?"
},
{
"wer": "B",
"t": "650 Euro warm."
}
],
"c": "Du bist der Partner von A und achtest auf Probleme (Schimmel? Lärm?).",
"wendung": "Im Bad ist ein bisschen Schimmel."
},
{
"titel": "Sich gut vorstellen",
"bild": "bilder/wort/vermieter.jpg",
"a": "Viele Leute wollen die Wohnung. Du stellst dich vor.",
"b": "Du bist der Vermieter und suchst ruhige, zuverlässige Mieter.",
"ziel": "B entscheidet sich.",
"hilfe": [
"Ich arbeite als …",
"Ich bin …",
"Ich suche eine Wohnung für …",
"Ich hätte großes Interesse."
],
"c": "Du bist eine andere Interessentin und stellst dich auch vor.",
"wendung": "B fragt: Haben Sie eine Schufa-Auskunft?"
},
{
"titel": "Am Telefon",
"bild": "bilder/dialog/wohnung.jpg",
"a": "Du rufst wegen einer Anzeige an und willst einen Besichtigungstermin.",
"b": "Du bist die Maklerin. Es gibt nur noch einen Termin.",
"ziel": "Ein Termin ist vereinbart.",
"hilfe": [
"Ist die Wohnung noch frei?",
"Wann kann ich sie besichtigen?",
"Passt Ihnen …?"
],
"c": "Du bist eine Freundin von A und kannst nur am Abend mitkommen.",
"wendung": "Die Maklerin will eine Provision."
}
],
"fragen": [
{
"q": "Wie wohnst du? Beschreib deine Wohnung in drei Sätzen.",
"bsp": "Ich wohne in einer <m>Zweizimmerwohnung</m>. Sie ist klein, aber hell. Ich habe einen Balkon.",
"folge": [
"Was gefällt dir am besten?",
"Was fehlt dir?"
],
"antw": [
"Ich wohne in …",
"Sie ist …",
"Ich habe (keinen) …"
]
},
{
"q": "Wie lange hast du nach deiner Wohnung gesucht?",
"bsp": "Ich habe <m>drei Monate</m> gesucht. Ich habe 20 Wohnungen angeschaut.",
"folge": [
"Wie hast du sie gefunden?",
"Was war schwierig?"
],
"antw": [
"Ich habe … gesucht.",
"Ich habe … angeschaut.",
"Schwierig war …"
]
},
{
"q": "Was ist dir bei einer Wohnung am wichtigsten?",
"bsp": "Am wichtigsten ist mir die <m>Lage</m>. Ich möchte nah an der Arbeit wohnen.",
"folge": [
"Und die Miete?",
"Stadt oder Land?"
],
"antw": [
"Am wichtigsten ist mir …",
"Ich möchte …",
"Die Miete …"
]
}
],
"challenge": [
{
"frage": "Beschreib 90 Sekunden deine Wohnung.",
"hilfe": [
"Meine Wohnung hat …",
"Am liebsten bin ich …",
"Leider …"
]
},
{
"frage": "Stell dich 90 Sekunden einem Vermieter vor.",
"hilfe": [
"Ich heiße …",
"Ich arbeite als …",
"Ich bin …",
"Ich suche …"
]
}
],
"mission": {
"titel": "Deine Mission bei der Wohnungssuche",
"aufgaben": [
"Lies drei Wohnungsanzeigen und erklär uns die Abkürzungen (z. B. NK, KM, 2 ZKB).",
"Schreib eine kurze Nachricht an einen Vermieter: „Ich interessiere mich für die Wohnung …“",
"Übe die drei wichtigsten Fragen für eine Besichtigung laut."
],
"satz": "Erzähl uns nächstes Mal: Was bedeuten die Abkürzungen?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie hast du deine Wohnung gefunden?",
"bsp": "Über eine Freundin. <m>Ich habe ein sicheres Einkommen, da</m> ich fest angestellt bin – das hat geholfen.",
"folge": [
"Wie lange hast du gesucht?",
"Was war am schwierigsten?"
],
"achtung": "<m>da</m> → Verb am Ende.",
"bild": "bilder/dialog/wohnung.jpg"
},
{
"f": "Bei der Besichtigung ist das Fenster kaputt. Was sagst du?",
"bsp": "<m>Mir ist aufgefallen, dass</m> das Fenster nicht richtig schließt. <m>Wird das vor dem Einzug noch</m> repariert?",
"folge": [
"Was sagt der Vermieter?",
"Würdest du trotzdem einziehen?"
],
"achtung": "Passiv: <m>wird</m> repariert.",
"bild": "bilder/wort-ki/besichtigung.webp"
}
],
"dialog": [
{
"f": "Du bekommst eine Absage. Fragst du nach dem Grund? Wie?",
"bsp": "Ja. Darf ich fragen, warum Sie sich für jemand anderen entschieden haben?",
"folge": [
"Ist das unhöflich?",
"Was lernst du daraus?"
],
"achtung": "<m>warum</m> → Verb am Ende.",
"bild": "bilder/wort-ki/besichtigung.webp"
}
],
"luecken": []
},
"titel": "Die Wohnungsbesichtigung",
"emoji": "🔑",
"intro": "Wohnung anschauen, nach Miete und Nebenkosten fragen, sich gut vorstellen – so bekommst du die Wohnung.",
"titelBild": "bilder/wort-ki/besichtigung.webp",
"titelZuruf": "Herzlich willkommen – schauen Sie sich um!",
"einstieg": {
"bild": "bilder/dialog/wohnung.jpg",
"frage": "Was ist dir bei einer Wohnung am wichtigsten?",
"o": [
"Die Lage",
"Der Preis",
"Viel Platz"
],
"aufloesung": "Erzähl kurz: Wie hast du deine jetzige Wohnung gefunden?"
},
"wortfeld": [
{
"w": "die Warmmiete",
"bild": "bilder/wort-ki/nebenkosten.webp",
"bsp": "Die Warmmiete liegt bei 1.100 Euro."
},
{
"w": "die Schufa-Auskunft",
"bild": "bilder/wort-ki/mietvertrag.webp",
"bsp": "Der Vermieter möchte eine Schufa-Auskunft sehen."
},
{
"w": "die Mieterselbstauskunft",
"bild": "bilder/wort-ki/mietvertrag.webp",
"bsp": "Bitte füllen Sie die Mieterselbstauskunft aus."
},
{
"w": "der Nachmieter",
"bild": "bilder/wort-ki/besichtigung.webp",
"bsp": "Der Vormieter sucht einen Nachmieter."
},
{
"w": "die Ablöse",
"bild": "bilder/dialog/wohnung.jpg",
"bsp": "Für die Küche verlangt der Vormieter 2.000 Euro Ablöse."
},
{
"w": "die Kündigungsfrist",
"bild": "bilder/wort-ki/mietvertrag.webp",
"bsp": "Die Kündigungsfrist beträgt drei Monate."
},
{
"w": "renoviert",
"bild": "bilder/dialog/wohnung.jpg",
"bsp": "Die Wohnung wird renoviert übergeben."
},
{
"w": "die Lage",
"bild": "bilder/wort/balkon.jpg",
"bsp": "Die Lage ist zentral, aber ruhig."
}
],
"redemittel": [
{
"funktion": "Kritisch nachfragen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wie hoch waren die Nebenkosten im letzten Jahr?</m>",
"erkl": "Echte Kosten.",
"bsp": "Wie hoch war die Nebenkostenabrechnung im letzten Jahr?"
},
{
"s": "<m>Wann wurden</m> die Fenster <m>zuletzt erneuert?</m>",
"erkl": "Zustand.",
"bsp": "Wann wurde die Heizung zuletzt erneuert?"
},
{
"s": "<m>Ist die Ablöse verhandelbar?</m>",
"erkl": "Verhandeln.",
"bsp": "Ist die Ablöse für die Küche verhandelbar?"
}
]
},
{
"funktion": "Überzeugen",
"farbe": "gold",
"items": [
{
"s": "<m>Ich habe ein sicheres Einkommen, da</m> …",
"erkl": "Sicherheit.",
"bsp": "Ich habe ein sicheres Einkommen, da ich unbefristet angestellt bin."
},
{
"s": "<m>Gern kann ich Ihnen</m> … <m>zuschicken.</m>",
"erkl": "Unterlagen anbieten.",
"bsp": "Gern kann ich Ihnen meine Gehaltsnachweise zuschicken."
},
{
"s": "<m>Wir würden uns sehr freuen, wenn</m> …",
"erkl": "Wunsch.",
"bsp": "Wir würden uns sehr freuen, wenn Sie sich für uns entscheiden."
}
]
},
{
"funktion": "Bedenken äußern",
"farbe": "rot",
"items": [
{
"s": "<m>Mir ist aufgefallen, dass</m> …",
"erkl": "Problem ansprechen.",
"bsp": "Mir ist aufgefallen, dass im Bad Schimmel ist."
},
{
"s": "<m>Wird das vor dem Einzug noch</m> repariert?",
"erkl": "Lösung fragen.",
"bsp": "Wird das vor dem Einzug noch repariert?"
},
{
"s": "<m>Können wir das im Mietvertrag festhalten?</m>",
"erkl": "Absichern.",
"bsp": "Können wir das bitte im Mietvertrag festhalten?"
}
]
},
{
"funktion": "Danach",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Bis wann entscheiden Sie sich?</m>",
"erkl": "Zeitrahmen.",
"bsp": "Bis wann entscheiden Sie sich ungefähr?"
},
{
"s": "<m>Darf ich mich nächste Woche noch einmal melden?</m>",
"erkl": "Dranbleiben.",
"bsp": "Darf ich mich nächste Woche noch einmal melden?"
},
{
"s": "<m>Vielen Dank für die Besichtigung.</m>",
"erkl": "Danke.",
"bsp": "Vielen Dank für die Besichtigung und Ihre Zeit."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich habe ein sicheres Einkommen,",
"pron"
],
[
"da",
"pron"
],
[
"ich",
"nomen"
],
[
"unbefristet",
""
],
[
"angestellt bin.",
"verb"
]
],
"regel": "da: Verb am Ende."
},
{
"satz": [
[
"Wann",
"pron"
],
[
"wurde",
"verb"
],
[
"die Heizung",
"nomen"
],
[
"zuletzt",
""
],
[
"erneuert?",
"verb"
]
],
"regel": "Passiv Präteritum."
}
],
"saetze": [
{
"teile": [
[
"Mir ist aufgefallen,",
"pron"
],
[
"dass",
"pron"
],
[
"im Bad",
"nomen"
],
[
"Schimmel",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Wird",
"verb"
],
[
"das",
"nomen"
],
[
"vor dem Einzug",
""
],
[
"repariert?",
"verb"
]
],
"hilfe": "Passiv Präsens"
},
{
"teile": [
[
"Gern",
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
"Ihnen",
""
],
[
"die Unterlagen",
""
],
[
"zuschicken.",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Bis wann",
"pron"
],
[
"entscheiden",
"verb"
],
[
"Sie sich?",
"nomen"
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
"situation": "Ein junges Paar besichtigt eine beliebte Wohnung mit vielen Interessenten.",
"zeilen": [
{
"wer": "A",
"t": "Die Wohnung ist toll. <m>Wie hoch waren die Nebenkosten im letzten Jahr?</m>"
},
{
"wer": "B",
"t": "Etwa 200 Euro im Monat, es gab eine kleine Nachzahlung."
},
{
"wer": "A",
"t": "<m>Mir ist aufgefallen, dass</m> das Fenster im Schlafzimmer nicht richtig schließt. <m>Wird das vor dem Einzug noch repariert?</m>"
},
{
"wer": "B",
"t": "Ja, der Handwerker kommt nächste Woche."
},
{
"wer": "A",
"t": "Super. <m>Können wir das im Mietvertrag festhalten?</m> Und: <m>Ich habe ein sicheres Einkommen, da</m> ich unbefristet angestellt bin."
},
{
"wer": "B",
"t": "Das klingt gut. Schicken Sie mir bitte die Selbstauskunft und die Schufa."
},
{
"wer": "A",
"t": "<m>Gern kann ich Ihnen</m> alles heute noch <m>zuschicken.</m> <m>Bis wann entscheiden Sie sich?</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Wie hoch waren die ___ im letzten Jahr?",
"loes": "Nebenkosten"
},
{
"wer": "A",
"t": "Ist die ___ für die Küche verhandelbar?",
"loes": "Ablöse"
},
{
"wer": "A",
"t": "Mir ist ___, dass ein Fenster kaputt ist.",
"loes": "aufgefallen"
},
{
"wer": "A",
"t": "Können wir das im Mietvertrag ___?",
"loes": "festhalten"
},
{
"wer": "B",
"t": "Die ___ beträgt drei Monate.",
"loes": "Kündigungsfrist"
},
{
"wer": "A",
"t": "Gern kann ich Ihnen die Unterlagen ___.",
"loes": "zuschicken"
}
],
"woerter": [
"Nebenkosten",
"Ablöse",
"aufgefallen",
"festhalten",
"Kündigungsfrist",
"zuschicken"
]
},
"wassagen": [
{
"situation": "Der Vermieter verspricht, den Schimmel zu entfernen.",
"o": [
"„Okay, super.“",
"„Können wir das bitte im Mietvertrag festhalten?“",
"„Ich glaube Ihnen nicht.“"
],
"r": 1,
"warum": "Mündliche Versprechen lieber schriftlich festhalten."
},
{
"situation": "Du willst zeigen, dass du ein guter Mieter bist.",
"o": [
"„Ich habe ein sicheres Einkommen, da ich unbefristet angestellt bin.“",
"„Ich bin reich.“",
"„Ich bin nett.“"
],
"r": 0,
"warum": "Vermieter wollen Sicherheit."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "30 Leute, eine Wohnung",
"bild": "bilder/wort-ki/besichtigung.webp",
"a": "Du willst diese Wohnung unbedingt. Überzeuge den Vermieter.",
"b": "Du bist der Vermieter und hast 30 Interessenten.",
"ziel": "B entscheidet begründet.",
"hilfe": [
"Ich habe ein sicheres Einkommen, da …",
"Gern kann ich Ihnen … zuschicken.",
"Wir würden uns sehr freuen, wenn …"
],
"c": "Du bist eine andere Interessentin mit einem besseren Einkommen.",
"wendung": "B fragt A: Planen Sie Kinder? (Muss A darauf antworten?)"
},
{
"titel": "Die Küche vom Vormieter",
"bild": "bilder/dialog/wohnung.jpg",
"a": "Du willst die Wohnung, aber die Ablöse für die Küche (3.000 €) ist zu teuer.",
"b": "Du bist der Vormieter und willst viel Geld für die Küche.",
"ziel": "Ein fairer Preis.",
"hilfe": [
"Ist die Ablöse verhandelbar?",
"Die Küche ist schon … Jahre alt.",
"Ich biete Ihnen …"
],
"c": "Du bist die Vermieterin – die Küche ist dir egal.",
"wendung": "Die Spülmaschine ist kaputt."
},
{
"titel": "Mängel bei der Besichtigung",
"bild": "bilder/wort-ki/mietvertrag.webp",
"a": "Du findest bei der Besichtigung drei Mängel.",
"b": "Du bist die Vermieterin und spielst die Mängel herunter.",
"ziel": "Alle Mängel stehen im Vertrag.",
"hilfe": [
"Mir ist aufgefallen, dass …",
"Wird das vor dem Einzug …?",
"Können wir das festhalten?"
],
"c": "Du bist der Mietervereins-Berater von A.",
"wendung": "Die Vermieterin will dafür 50 Euro mehr Miete."
}
],
"fragen": [
{
"q": "Warum ist es in deutschen Städten so schwer, eine Wohnung zu finden?",
"bsp": "Weil es <m>zu wenige Wohnungen</m> gibt und viele Menschen in die Städte ziehen.",
"folge": [
"Wie ist es in deiner Stadt?",
"Was hast du erlebt?"
],
"antw": [
"Weil …",
"In meiner Stadt …",
"Ich habe erlebt, dass …"
]
},
{
"q": "Was würdest du bei einer Besichtigung sagen, um einen guten Eindruck zu machen?",
"bsp": "Ich würde sagen, dass ich <m>ein sicheres Einkommen</m> habe und ruhig bin. Und ich bringe alle Unterlagen mit.",
"folge": [
"Was sollte man nicht sagen?",
"Was ziehst du an?"
],
"antw": [
"Ich würde sagen, dass …",
"Ich bringe … mit.",
"Man sollte nicht …"
]
},
{
"q": "WG, allein oder mit Partner – wie wohnst du am liebsten?",
"bsp": "Am liebsten <m>allein</m>, weil ich Ruhe brauche. Aber eine WG ist günstiger.",
"folge": [
"Hast du schon in einer WG gewohnt?",
"Was ist ein Problem in WGs?"
],
"antw": [
"Am liebsten …, weil …",
"Aber …",
"In einer WG …"
]
}
],
"challenge": [
{
"frage": "Gib 90 Sekunden Tipps für die Wohnungssuche in Deutschland.",
"hilfe": [
"Man sollte …",
"Wichtig ist auch …",
"Auf keinen Fall …"
]
},
{
"frage": "Überzeuge 90 Sekunden einen Vermieter, dass du der beste Mieter bist.",
"hilfe": [
"Ich arbeite …",
"Ich habe ein sicheres Einkommen, da …",
"Außerdem …"
]
}
],
"mission": {
"titel": "Deine Mission bei der Wohnungssuche",
"aufgaben": [
"Bereite eine kurze Selbstvorstellung für einen Vermieter vor (5 Sätze) und bring sie mit.",
"Finde heraus, was „Kaution“ und „Ablöse“ bedeuten – und wie viel normal ist.",
"Frag jemanden, wie hoch seine Nebenkosten sind."
],
"satz": "Erzähl uns nächstes Mal: Was hast du herausgefunden?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Sind die Mieten in deiner Stadt fair?",
"bsp": "Nein. <m>Laut Mietspiegel liegt die ortsübliche Vergleichsmiete bei</m> 12 Euro – viele zahlen viel mehr.",
"folge": [
"Was sollte die Politik tun?",
"Würdest du umziehen?"
],
"achtung": "<m>laut</m> + Dativ / Nomen.",
"bild": "bilder/dialog/wohnung.jpg"
},
{
"f": "Dein Vermieter will die Miete stark erhöhen. Was schlägst du vor?",
"bsp": "<m>Ich schlage vor, dass wir uns auf</m> 5 Prozent <m>einigen</m>. <m>Im Gegenzug wäre ich bereit</m>, länger zu bleiben.",
"folge": [
"Wo ist deine Grenze?",
"Kennst du deine Rechte?"
],
"achtung": "sich einigen <m>auf</m> + Akkusativ.",
"bild": "bilder/dialog/c1-mieterhoehung-verhandeln.jpg"
}
],
"dialog": [
{
"f": "Die Vermieterin kündigt wegen Eigenbedarf. Was würdest du tun?",
"bsp": "<m>Ich behalte mir vor, mich an den Mieterverein zu wenden.</m> Zuerst prüfe ich, ob die Kündigung korrekt ist.",
"folge": [
"Wer könnte dir helfen?",
"Wie viel Zeit hättest du?"
],
"achtung": "<m>ob</m> → Verb am Ende.",
"bild": "bilder/wort-ki/besichtigung.webp"
}
],
"luecken": []
},
"titel": "Die Wohnungsbesichtigung",
"emoji": "🔑",
"intro": "Wohnung anschauen, nach Miete und Nebenkosten fragen, sich gut vorstellen – so bekommst du die Wohnung.",
"titelBild": "bilder/wort-ki/besichtigung.webp",
"titelZuruf": "Herzlich willkommen – schauen Sie sich um!",
"einstieg": {
"bild": "bilder/dialog/wohnung.jpg",
"frage": "Was ist dir bei einer Wohnung am wichtigsten?",
"o": [
"Die Lage",
"Der Preis",
"Viel Platz"
],
"aufloesung": "Erzähl kurz: Wie hast du deine jetzige Wohnung gefunden?"
},
"wortfeld": [
{
"w": "die Wohnungsnot",
"bild": "bilder/wort-ki/besichtigung.webp",
"bsp": "In Großstädten herrscht akute Wohnungsnot."
},
{
"w": "die Mietpreisbremse",
"bild": "bilder/wort-ki/mietvertrag.webp",
"bsp": "Die Mietpreisbremse begrenzt die Miete bei Neuvermietung."
},
{
"w": "die Gentrifizierung",
"bild": "bilder/dialog/wohnung.jpg",
"bsp": "Durch Gentrifizierung werden alteingesessene Bewohner verdrängt."
},
{
"w": "die Mieterhöhung",
"bild": "bilder/dialog/c1-mieterhoehung-verhandeln.jpg",
"bsp": "Die Mieterhöhung muss schriftlich begründet werden."
},
{
"w": "der Mietspiegel",
"bild": "bilder/wort-ki/nebenkosten.webp",
"bsp": "Laut Mietspiegel ist die Miete zu hoch."
},
{
"w": "die Modernisierung",
"bild": "bilder/dialog/wohnung.jpg",
"bsp": "Nach der Modernisierung stieg die Miete um 30 Prozent."
},
{
"w": "der soziale Wohnungsbau",
"bild": "bilder/wort/vermieter.jpg",
"bsp": "Der soziale Wohnungsbau wurde jahrelang vernachlässigt."
},
{
"w": "die Diskriminierung",
"bild": "bilder/wort-ki/besichtigung.webp",
"bsp": "Diskriminierung bei der Wohnungssuche ist verboten, kommt aber vor."
}
],
"redemittel": [
{
"funktion": "Rechte kennen",
"farbe": "rot",
"items": [
{
"s": "<m>Laut Mietspiegel liegt die ortsübliche Vergleichsmiete bei</m> …",
"erkl": "Mietspiegel.",
"bsp": "Laut Mietspiegel liegt die ortsübliche Vergleichsmiete bei 11 Euro pro Quadratmeter."
},
{
"s": "<m>Die Miete überschreitet die zulässige Grenze um</m> …",
"erkl": "Mietpreisbremse.",
"bsp": "Die Miete überschreitet die zulässige Grenze um mehr als zehn Prozent."
},
{
"s": "<m>Ich behalte mir vor, mich an den Mieterverein zu wenden.</m>",
"erkl": "Schritte ankündigen.",
"bsp": "Ich behalte mir vor, mich an den Mieterverein zu wenden."
}
]
},
{
"funktion": "Verhandeln",
"farbe": "gold",
"items": [
{
"s": "<m>Ich schlage vor, dass wir uns auf</m> … <m>einigen.</m>",
"erkl": "Kompromiss.",
"bsp": "Ich schlage vor, dass wir uns auf eine Erhöhung von fünf Prozent einigen."
},
{
"s": "<m>Im Gegenzug wäre ich bereit,</m> …",
"erkl": "Gegenleistung.",
"bsp": "Im Gegenzug wäre ich bereit, einen längeren Vertrag zu unterschreiben."
},
{
"s": "<m>Unter diesen Umständen</m> …",
"erkl": "Bedingung.",
"bsp": "Unter diesen Umständen kann ich der Erhöhung zustimmen."
}
]
},
{
"funktion": "Als Vermieter argumentieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Die gestiegenen Kosten zwingen mich,</m> …",
"erkl": "Begründung.",
"bsp": "Die gestiegenen Kosten zwingen mich, die Miete anzupassen."
},
{
"s": "<m>Die Modernisierung kommt Ihnen unmittelbar zugute, denn</m> …",
"erkl": "Nutzen betonen.",
"bsp": "Die Modernisierung kommt Ihnen unmittelbar zugute, denn Ihre Heizkosten sinken."
},
{
"s": "<m>Ich bin durchaus gesprächsbereit.</m>",
"erkl": "Offenheit.",
"bsp": "Ich bin durchaus gesprächsbereit, was den Zeitpunkt angeht."
}
]
},
{
"funktion": "Diskutieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das eigentliche Problem liegt darin, dass</m> …",
"erkl": "Kern benennen.",
"bsp": "Das eigentliche Problem liegt darin, dass zu wenig gebaut wird."
},
{
"s": "<m>Es greift zu kurz,</m> …",
"erkl": "Vereinfachung kritisieren.",
"bsp": "Es greift zu kurz, allein den Vermietern die Schuld zu geben."
},
{
"s": "<m>Solange</m> …, <m>wird sich nichts ändern.</m>",
"erkl": "Bedingung.",
"bsp": "Solange Bauland so teuer ist, wird sich nichts ändern."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Das Problem liegt darin,",
"pron"
],
[
"dass",
"pron"
],
[
"zu wenig",
"nomen"
],
[
"gebaut",
""
],
[
"wird.",
"verb"
]
],
"regel": "Passiv im dass-Satz."
},
{
"satz": [
[
"Solange",
"pron"
],
[
"Bauland",
"nomen"
],
[
"so teuer",
""
],
[
"ist,",
"verb"
],
[
"wird",
"verb"
],
[
"sich",
""
],
[
"nichts",
""
],
[
"ändern.",
"verb"
]
],
"regel": "Nebensatz vorne → Verb direkt danach."
}
],
"saetze": [
{
"teile": [
[
"Ich schlage vor,",
"pron"
],
[
"dass",
"pron"
],
[
"wir",
"nomen"
],
[
"uns auf fünf Prozent",
""
],
[
"einigen.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Im Gegenzug",
"pron"
],
[
"wäre",
"verb"
],
[
"ich",
"nomen"
],
[
"bereit,",
""
],
[
"länger",
""
],
[
"zu bleiben.",
"verb"
]
],
"hilfe": "Konjunktiv + zu-Infinitiv"
},
{
"teile": [
[
"Die Kosten",
"nomen"
],
[
"zwingen",
"verb"
],
[
"mich,",
""
],
[
"die Miete",
""
],
[
"anzupassen.",
"verb"
]
],
"hilfe": "zu-Infinitiv trennbar"
},
{
"teile": [
[
"Es greift zu kurz,",
"pron"
],
[
"nur den Vermietern",
""
],
[
"die Schuld",
""
],
[
"zu geben.",
"verb"
]
],
"hilfe": "zu-Infinitiv am Ende"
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
"situation": "Eine Mieterin verhandelt eine Mieterhöhung nach einer Modernisierung.",
"zeilen": [
{
"wer": "B",
"t": "<m>Die gestiegenen Kosten zwingen mich,</m> die Miete um 15 Prozent zu erhöhen."
},
{
"wer": "A",
"t": "Ich habe nachgesehen: <m>Laut Mietspiegel liegt die ortsübliche Vergleichsmiete bei</m> 10,50 Euro – Sie verlangen jetzt 13 Euro."
},
{
"wer": "B",
"t": "<m>Die Modernisierung kommt Ihnen unmittelbar zugute, denn</m> die neuen Fenster sparen Heizkosten."
},
{
"wer": "A",
"t": "Das sehe ich. Trotzdem: <m>Ich schlage vor, dass wir uns auf</m> 7 Prozent <m>einigen.</m> <m>Im Gegenzug wäre ich bereit,</m> auf einen Teil der Mietminderung während der Bauzeit zu verzichten."
},
{
"wer": "B",
"t": "Hm. <m>Ich bin durchaus gesprächsbereit.</m> Sagen wir 9 Prozent?"
},
{
"wer": "A",
"t": "<m>Unter diesen Umständen</m> – und wenn wir das schriftlich festhalten – stimme ich zu."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Laut ___ liegt die Vergleichsmiete bei 10 Euro.",
"loes": "Mietspiegel"
},
{
"wer": "A",
"t": "Ich schlage vor, dass wir uns auf 5 Prozent ___.",
"loes": "einigen"
},
{
"wer": "A",
"t": "Im ___ wäre ich bereit, länger zu bleiben.",
"loes": "Gegenzug"
},
{
"wer": "B",
"t": "Die gestiegenen Kosten ___ mich, die Miete anzupassen.",
"loes": "zwingen"
},
{
"wer": "A",
"t": "Das eigentliche Problem liegt ___, dass zu wenig gebaut wird.",
"loes": "darin"
},
{
"wer": "A",
"t": "Es greift zu ___, nur den Vermietern die Schuld zu geben.",
"loes": "kurz"
}
]
},
"wassagen": [
{
"situation": "Die neue Miete ist viel höher als der Mietspiegel.",
"o": [
"„Das ist Wucher!“",
"„Laut Mietspiegel liegt die ortsübliche Vergleichsmiete deutlich niedriger.“",
"„Okay, ich zahle.“"
],
"r": 1,
"warum": "Sachlich mit Fakten argumentieren."
},
{
"situation": "Du willst einen Kompromiss anbieten.",
"o": [
"„Im Gegenzug wäre ich bereit, einen längeren Vertrag zu unterschreiben.“",
"„Nein!“",
"„Machen Sie, was Sie wollen.“"
],
"r": 0,
"warum": "Geben und Nehmen."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die Mieterhöhung",
"bild": "bilder/dialog/c1-mieterhoehung-verhandeln.jpg",
"a": "Du sollst 20 % mehr Miete zahlen. Du wohnst seit 12 Jahren hier.",
"b": "Du bist die Vermieterin und hast hohe Kredite für die Modernisierung.",
"ziel": "Eine Einigung oder ein klarer nächster Schritt.",
"hilfe": [
"Laut Mietspiegel …",
"Ich schlage vor, dass …",
"Die gestiegenen Kosten zwingen mich …"
],
"c": "Du bist Berater beim Mieterverein.",
"wendung": "Die Vermieterin will die Wohnung eigentlich für ihre Tochter."
},
{
"titel": "Diskriminierung?",
"bild": "bilder/wort-ki/besichtigung.webp",
"a": "Du bekommst nach jeder Besichtigung eine Absage – du vermutest, wegen deines Namens.",
"b": "Du bist Hausverwalter und begründest die Absage.",
"ziel": "A weiß, welche Rechte er hat.",
"hilfe": [
"Mir ist aufgefallen, dass …",
"Ich behalte mir vor, …",
"Das eigentliche Problem liegt darin …"
],
"c": "Du arbeitest bei einer Antidiskriminierungsstelle.",
"wendung": "Eine Freundin mit deutschem Namen hat für dieselbe Wohnung eine Einladung bekommen."
},
{
"titel": "Stadtrat: Wohnungsnot",
"bild": "bilder/dialog/wohnung.jpg",
"a": "Du forderst Enteignung großer Wohnungskonzerne.",
"b": "Du vertrittst Bauunternehmen und forderst weniger Vorschriften.",
"ziel": "Drei Maßnahmen, auf die sich alle einigen können.",
"hilfe": [
"Es greift zu kurz, …",
"Solange …, wird sich nichts ändern.",
"Ich schlage vor, dass …"
],
"c": "Du moderierst die Sitzung.",
"wendung": "Neue Zahlen: In der Stadt stehen 5.000 Wohnungen leer."
}
],
"fragen": [
{
"q": "Sollte der Staat die Mieten stärker begrenzen?",
"bsp": "<m>Ich schlage vor, dass</m> man vor allem neue Wohnungen baut – nur eine Grenze löst das Problem nicht.",
"folge": [
"Was spricht für eine Mietpreisbremse?",
"Wer verliert dabei?"
],
"antw": [
"Ich schlage vor, dass …",
"Dafür spricht …",
"Verlierer wären …"
]
},
{
"q": "Kaufen oder mieten – was ist in Deutschland klüger?",
"bsp": "<m>Unter diesen Umständen</m> – hohe Zinsen, hohe Preise – ist Mieten für viele klüger.",
"folge": [
"Wie ist es in deinem Land?",
"Was planst du selbst?"
],
"antw": [
"Unter diesen Umständen …",
"In meinem Land …",
"Ich selbst …"
]
},
{
"q": "Wie verhandelst du mit einem Vermieter, der die Miete erhöhen will?",
"bsp": "Ich nenne <m>Fakten aus dem Mietspiegel</m> und biete einen Kompromiss an.",
"folge": [
"Was ist dein stärkstes Argument?",
"Wann holst du Hilfe?"
],
"antw": [
"Ich nenne …",
"Im Gegenzug …",
"Hilfe hole ich, wenn …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden die Ursachen der Wohnungsnot in deutschen Großstädten.",
"hilfe": [
"Das eigentliche Problem …",
"Hinzu kommt …",
"Solange …"
]
},
{
"frage": "Halte 90 Sekunden ein Plädoyer für mehr sozialen Wohnungsbau.",
"hilfe": [
"Ich halte es für entscheidend …",
"Es greift zu kurz …",
"Deshalb fordere ich …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Schau im Mietspiegel deiner Stadt nach, was eine Wohnung wie deine kosten darf.",
"Formuliere eine Antwort an einen Vermieter wegen einer Mieterhöhung (gern erfunden).",
"Erklär uns, was ein Mieterverein macht."
],
"satz": "Erzähl uns nächstes Mal: Was hast du herausgefunden?"
}
}
},
"sp-nachbar": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie gut kennst du deine Nachbarn?",
"bsp": "Ich kenne nur die Nachbarin unter mir. Ich sage immer Hallo im Treppenhaus.",
"folge": [
"Hilfst du deinen Nachbarn?",
"Was nervt dich manchmal?"
],
"achtung": "unter / neben + <m>mir</m> – Dativ.",
"bild": "bilder/wort-ki/laerm.webp"
},
{
"f": "Die Musik deines Nachbarn ist abends zu laut. Was sagst du?",
"bsp": "<m>Entschuldigung, haben Sie kurz Zeit?</m> <m>Die Musik ist abends sehr laut.</m> <m>Können Sie bitte leiser sein?</m>",
"folge": [
"Was antwortet der Nachbar?",
"Wann würdest du das sagen?"
],
"achtung": "freundlich starten, dann Bitte.",
"bild": "bilder/wort-ki/laerm.webp"
}
],
"dialog": [
{
"f": "Die Nachbarin ist nicht einverstanden. Was machst du dann?",
"bsp": "Ich bleibe freundlich: <m>In der Hausordnung steht, dass</m> ab 22 Uhr Ruhe ist.",
"folge": [
"Würdest du den Vermieter fragen?",
"Wie lange wartest du?"
],
"achtung": "<m>dass</m> → Verb am Ende.",
"bild": "bilder/dialog/nachbarn.jpg"
}
],
"luecken": []
},
"titel": "Ärger mit dem Nachbarn",
"emoji": "🏘️",
"intro": "Lärm, Müll, Treppenhaus – so sprichst du Probleme mit Nachbarn freundlich und klar an.",
"titelBild": "bilder/dialog/nachbarn.jpg",
"titelZuruf": "Entschuldigung, haben Sie kurz Zeit?",
"einstieg": {
"bild": "bilder/wort-ki/laerm.webp",
"frage": "Wie gut kennst du deine Nachbarn?",
"o": [
"Sehr gut",
"Nur vom Grüßen",
"Gar nicht"
],
"aufloesung": "Erzähl kurz: Hattest du schon mal Ärger mit Nachbarn?"
},
"wortfeld": [
{
"w": "die Nachbarin",
"bild": "bilder/wort-ki/nachbarin.webp",
"bsp": "Meine Nachbarin ist sehr nett."
},
{
"w": "der Lärm",
"bild": "bilder/wort-ki/laerm.webp",
"bsp": "Der Lärm von oben ist sehr laut."
},
{
"w": "die Hausordnung",
"bild": "bilder/wort-ki/hausordnung.webp",
"bsp": "In der Hausordnung steht: Ab 22 Uhr ist Ruhe."
},
{
"w": "das Treppenhaus",
"bild": "bilder/wort-ki/treppenhaus.webp",
"bsp": "Im Treppenhaus stehen viele Schuhe."
},
{
"w": "die Party",
"bild": "bilder/dialog/party.jpg",
"bsp": "Die Nachbarn machen am Samstag eine Party."
},
{
"w": "die Ruhezeit",
"bild": "bilder/wort-ki/hausordnung.webp",
"bsp": "Die Ruhezeit ist von 22 bis 6 Uhr."
},
{
"w": "sich beschweren",
"bild": "bilder/wort-ki/laerm.webp",
"bsp": "Ich möchte mich nicht beschweren, aber …"
},
{
"w": "der Müll",
"bild": "bilder/wort-ki/treppenhaus.webp",
"bsp": "Der Müll steht vor der Tür."
}
],
"redemittel": [
{
"funktion": "Freundlich anfangen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Entschuldigung, haben Sie kurz Zeit?</m>",
"erkl": "Gespräch beginnen.",
"bsp": "Hallo! Entschuldigung, haben Sie kurz Zeit?"
},
{
"s": "<m>Ich wohne</m> unter Ihnen, <m>im</m> zweiten Stock.",
"erkl": "Sich vorstellen.",
"bsp": "Ich wohne neben Ihnen, Wohnung 5."
},
{
"s": "<m>Ich möchte etwas ansprechen.</m>",
"erkl": "Thema einleiten.",
"bsp": "Ich möchte kurz etwas ansprechen."
}
]
},
{
"funktion": "Das Problem sagen",
"farbe": "rot",
"items": [
{
"s": "<m>Die Musik ist</m> abends <m>sehr laut.</m>",
"erkl": "Lärm.",
"bsp": "Die Musik ist nachts oft sehr laut."
},
{
"s": "<m>Ich kann nicht schlafen.</m>",
"erkl": "Folge.",
"bsp": "Ich muss früh arbeiten und kann nicht schlafen."
},
{
"s": "<m>In der Hausordnung steht, dass</m> …",
"erkl": "Regel nennen.",
"bsp": "In der Hausordnung steht, dass ab 22 Uhr Ruhe ist."
}
]
},
{
"funktion": "Bitten",
"farbe": "gold",
"items": [
{
"s": "<m>Können Sie bitte</m> leiser sein?",
"erkl": "Bitte.",
"bsp": "Können Sie bitte nach 22 Uhr leiser sein?"
},
{
"s": "<m>Wäre das möglich?</m>",
"erkl": "Höflich nachfragen.",
"bsp": "Wäre das möglich?"
},
{
"s": "<m>Das wäre sehr nett.</m>",
"erkl": "Danke vorher.",
"bsp": "Das wäre wirklich sehr nett."
}
]
},
{
"funktion": "Reagieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Oh, das tut mir leid.</m>",
"erkl": "Entschuldigen.",
"bsp": "Oh, das tut mir leid. Das wusste ich nicht."
},
{
"s": "<m>Das mache ich.</m>",
"erkl": "Zusagen.",
"bsp": "Kein Problem, das mache ich."
},
{
"s": "<m>Sagen Sie Bescheid, wenn</m> …",
"erkl": "Angebot.",
"bsp": "Sagen Sie Bescheid, wenn es wieder zu laut ist."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Können",
"verb"
],
[
"Sie",
"nomen"
],
[
"bitte",
""
],
[
"leiser",
""
],
[
"sein?",
"verb"
]
],
"regel": "Modalverb zuerst, Infinitiv am Ende."
},
{
"satz": [
[
"In der Hausordnung steht,",
"pron"
],
[
"dass",
"pron"
],
[
"ab 22 Uhr",
"nomen"
],
[
"Ruhe",
""
],
[
"ist.",
"verb"
]
],
"regel": "dass: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Haben",
"verb"
],
[
"Sie",
"nomen"
],
[
"kurz",
""
],
[
"Zeit?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"wohne",
"verb"
],
[
"unter Ihnen.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Abends",
"pron"
],
[
"ist",
"verb"
],
[
"die Musik",
"nomen"
],
[
"sehr laut.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"kann",
"verb"
],
[
"nicht",
""
],
[
"schlafen.",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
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
"situation": "Herr Ivanov kann wegen der Nachbarin nicht schlafen.",
"zeilen": [
{
"wer": "A",
"t": "Hallo! <m>Entschuldigung, haben Sie kurz Zeit?</m> <m>Ich wohne</m> unter Ihnen."
},
{
"wer": "B",
"t": "Ja, natürlich. Was gibt es?"
},
{
"wer": "A",
"t": "<m>Die Musik ist</m> abends oft <m>sehr laut.</m> Ich muss um 5 Uhr aufstehen und <m>ich kann nicht schlafen.</m>"
},
{
"wer": "B",
"t": "<m>Oh, das tut mir leid.</m> Das wusste ich nicht."
},
{
"wer": "A",
"t": "<m>Können Sie bitte</m> nach 22 Uhr leiser sein? <m>Das wäre sehr nett.</m>"
},
{
"wer": "B",
"t": "Klar, <m>das mache ich.</m> <m>Sagen Sie Bescheid, wenn</m> es noch einmal zu laut ist."
},
{
"wer": "A",
"t": "Danke, sehr freundlich!"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Entschuldigung, haben Sie kurz ___?",
"loes": "Zeit"
},
{
"wer": "A",
"t": "Ich ___ unter Ihnen.",
"loes": "wohne"
},
{
"wer": "A",
"t": "Die Musik ist sehr ___.",
"loes": "laut"
},
{
"wer": "A",
"t": "Können Sie bitte ___ sein?",
"loes": "leiser"
},
{
"wer": "B",
"t": "Oh, das tut mir ___.",
"loes": "leid"
},
{
"wer": "A",
"t": "In der ___ steht: Ab 22 Uhr ist Ruhe.",
"loes": "Hausordnung"
}
],
"woerter": [
"Zeit",
"wohne",
"laut",
"leiser",
"leid",
"Hausordnung"
]
},
"wassagen": [
{
"situation": "Die Nachbarn sind jede Nacht laut. Wie fängst du an?",
"o": [
"„Hey, ihr seid zu laut!“",
"„Entschuldigung, haben Sie kurz Zeit? Ich möchte etwas ansprechen.“",
"„Ich rufe die Polizei!“"
],
"r": 1,
"warum": "Freundlich anfangen hilft fast immer."
},
{
"situation": "Ein Nachbar sagt dir, dass dein Fahrrad im Weg steht.",
"o": [
"„Oh, das tut mir leid. Das mache ich weg.“",
"„Na und?“",
"„Ihr Fahrrad auch!“"
],
"r": 0,
"warum": "Entschuldigen und zusagen."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Zu laut!",
"bild": "bilder/wort-ki/laerm.webp",
"a": "Dein Nachbar macht jeden Abend laute Musik.",
"b": "Du hörst gern laut Musik und wusstest nicht, dass es stört.",
"ziel": "Ihr findet eine Lösung.",
"hilfe": [
"Haben Sie kurz Zeit?",
"Die Musik ist sehr laut.",
"Können Sie bitte …?",
"Oh, das tut mir leid."
],
"beispiel": [
{
"wer": "A",
"t": "Hallo, haben Sie kurz Zeit?"
},
{
"wer": "B",
"t": "Ja, was gibt es?"
},
{
"wer": "A",
"t": "Die Musik ist abends sehr laut."
},
{
"wer": "B",
"t": "Oh, das tut mir leid!"
}
],
"c": "Du bist eine andere Nachbarin und findest es auch zu laut.",
"wendung": "B arbeitet nachts und schläft tagsüber – A saugt jeden Morgen um 8 Uhr Staub."
},
{
"titel": "Die Party",
"bild": "bilder/dialog/party.jpg",
"a": "Du willst am Samstag eine Party machen. Du informierst die Nachbarn.",
"b": "Du bist ein älterer Nachbar und magst keine Partys.",
"ziel": "Alle sind informiert und einverstanden.",
"hilfe": [
"Ich mache am Samstag eine Party.",
"Es wird vielleicht laut.",
"Sie sind herzlich eingeladen!",
"Bis wann?"
],
"c": "Du bist eine junge Nachbarin und möchtest gern mitfeiern.",
"wendung": "B hat am Sonntag früh einen wichtigen Termin."
},
{
"titel": "Das Treppenhaus",
"bild": "bilder/wort-ki/treppenhaus.webp",
"a": "Im Treppenhaus stehen Schuhe, ein Kinderwagen und Müll von Nachbar B.",
"b": "Du hast kleine Kinder und wenig Platz in der Wohnung.",
"ziel": "Eine Lösung, mit der alle leben können.",
"hilfe": [
"Im Treppenhaus steht …",
"In der Hausordnung steht, dass …",
"Wäre das möglich?"
],
"c": "Du bist der Hausmeister und kennst die Hausordnung.",
"wendung": "Es gibt einen Fahrradkeller, den niemand kennt."
}
],
"fragen": [
{
"q": "Kennst du deine Nachbarn? Was weißt du über sie?",
"bsp": "Ich kenne <m>die Familie neben mir</m>. Sie haben zwei Kinder und einen Hund.",
"folge": [
"Sprichst du mit ihnen?",
"Hilfst du ihnen manchmal?"
],
"antw": [
"Ich kenne …",
"Sie haben …",
"Wir sprechen (nicht) …"
]
},
{
"q": "Was macht einen guten Nachbarn aus?",
"bsp": "Ein guter Nachbar ist <m>freundlich</m> und nimmt Pakete an.",
"folge": [
"Bist du ein guter Nachbar?",
"Was nervt dich?"
],
"antw": [
"Ein guter Nachbar ist …",
"Er / Sie …",
"Mich nervt …"
]
},
{
"q": "Ist es in deinem Haus laut oder ruhig?",
"bsp": "Es ist meistens <m>ruhig</m>. Nur am Wochenende macht jemand laute Musik.",
"folge": [
"Hast du etwas gesagt?",
"Wie ist es in deinem Land?"
],
"antw": [
"Es ist meistens …",
"Nur …",
"Ich habe (nichts) gesagt."
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von deinen Nachbarn.",
"hilfe": [
"Neben mir wohnt …",
"Über mir …",
"Einmal …"
]
},
{
"frage": "Erklär einer neuen Person die deutsche Hausordnung.",
"hilfe": [
"Ab 22 Uhr …",
"Den Müll …",
"Am Sonntag …"
]
}
],
"mission": {
"titel": "Deine Mission im Haus",
"aufgaben": [
"Grüß deine Nachbarn diese Woche auf Deutsch und stell dich einmal vor.",
"Lies die Hausordnung (falls es eine gibt) und bring eine Regel mit.",
"Biete jemandem Hilfe an: „Soll ich Ihr Paket annehmen?“"
],
"satz": "Erzähl uns nächstes Mal: Wie haben die Nachbarn reagiert?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was stört dich manchmal im Haus – Lärm, Müll, Treppenhaus?",
"bsp": "Der Müll. <m>Ich möchte keinen Streit, aber</m> die Mülltonnen sind immer zu voll.",
"folge": [
"Hast du etwas gesagt?",
"Wie ist es in deinem Land?"
],
"achtung": "<m>aber</m> – Verb auf Platz 2.",
"bild": "bilder/wort-ki/laerm.webp"
},
{
"f": "Wie schlägst du einem Nachbarn einen Kompromiss vor?",
"bsp": "<m>Wie wäre es, wenn</m> die Kinder bis 20 Uhr im Hof spielen? <m>Ich wäre auch bereit</m>, …",
"folge": [
"Was ist ein fairer Kompromiss?",
"Wer muss nachgeben?"
],
"achtung": "<m>Wie wäre es, wenn</m> … Verb am Ende?",
"bild": "bilder/dialog/wasserschaden-melden.jpg"
}
],
"dialog": [
{
"f": "Eine Woche später ist es wieder laut. Was machst du jetzt?",
"bsp": "Ich spreche noch einmal mit ihnen: <m>Könnten wir uns darauf einigen, dass</m> …? Wenn es nicht klappt, schreibe ich der Hausverwaltung.",
"folge": [
"Wie oft würdest du reden?",
"Ab wann wird es ein Streit?"
],
"achtung": "sich einigen <m>darauf, dass</m> …",
"bild": "bilder/dialog/nachbarn.jpg"
}
],
"luecken": []
},
"titel": "Ärger mit dem Nachbarn",
"emoji": "🏘️",
"intro": "Lärm, Müll, Treppenhaus – so sprichst du Probleme mit Nachbarn freundlich und klar an.",
"titelBild": "bilder/dialog/nachbarn.jpg",
"titelZuruf": "Entschuldigung, haben Sie kurz Zeit?",
"einstieg": {
"bild": "bilder/wort-ki/laerm.webp",
"frage": "Wie gut kennst du deine Nachbarn?",
"o": [
"Sehr gut",
"Nur vom Grüßen",
"Gar nicht"
],
"aufloesung": "Erzähl kurz: Hattest du schon mal Ärger mit Nachbarn?"
},
"wortfeld": [
{
"w": "die Rücksicht",
"bild": "bilder/dialog/nachbarn.jpg",
"bsp": "Etwas mehr Rücksicht wäre schön."
},
{
"w": "die Ruhestörung",
"bild": "bilder/wort-ki/laerm.webp",
"bsp": "Nach 22 Uhr ist laute Musik eine Ruhestörung."
},
{
"w": "der Hausverwalter",
"bild": "bilder/wort-ki/hausordnung.webp",
"bsp": "Ich habe den Hausverwalter informiert."
},
{
"w": "der Wasserschaden",
"bild": "bilder/wort-ki/rohrbruch.webp",
"bsp": "Durch den Wasserschaden ist meine Decke nass."
},
{
"w": "die Versicherung",
"bild": "bilder/wort-ki/formular.webp",
"bsp": "Die Haftpflichtversicherung zahlt den Schaden."
},
{
"w": "der Kompromiss",
"bild": "bilder/dialog/nachbarn.jpg",
"bsp": "Wir haben einen Kompromiss gefunden."
},
{
"w": "das Lärmprotokoll",
"bild": "bilder/wort-ki/laerm.webp",
"bsp": "Führen Sie ein Lärmprotokoll mit Datum und Uhrzeit."
},
{
"w": "die Mülltrennung",
"bild": "bilder/wort-ki/treppenhaus.webp",
"bsp": "Bei der Mülltrennung machen nicht alle mit."
}
],
"redemittel": [
{
"funktion": "Diplomatisch ansprechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich weiß nicht, ob es Ihnen bewusst ist, aber</m> …",
"erkl": "Sanft einleiten.",
"bsp": "Ich weiß nicht, ob es Ihnen bewusst ist, aber man hört die Musik bis zu mir."
},
{
"s": "<m>Ich möchte keinen Streit, aber</m> …",
"erkl": "Frieden zeigen.",
"bsp": "Ich möchte keinen Streit, aber so geht es nicht weiter."
},
{
"s": "<m>Es geht mir vor allem um</m> …",
"erkl": "Kern nennen.",
"bsp": "Es geht mir vor allem um die Ruhe nach 22 Uhr."
}
]
},
{
"funktion": "Lösungen vorschlagen",
"farbe": "gold",
"items": [
{
"s": "<m>Wie wäre es, wenn</m> …?",
"erkl": "Vorschlag.",
"bsp": "Wie wäre es, wenn Sie unter der Woche ab 22 Uhr Kopfhörer benutzen?"
},
{
"s": "<m>Könnten wir uns darauf einigen, dass</m> …?",
"erkl": "Einigung.",
"bsp": "Könnten wir uns darauf einigen, dass Partys vorher angekündigt werden?"
},
{
"s": "<m>Ich wäre auch bereit,</m> …",
"erkl": "Entgegenkommen.",
"bsp": "Ich wäre auch bereit, meinen Fernseher leiser zu stellen."
}
]
},
{
"funktion": "Auf Kritik reagieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Das war mir nicht bewusst.</m>",
"erkl": "Einsicht.",
"bsp": "Das war mir wirklich nicht bewusst."
},
{
"s": "<m>Ich verstehe Ihren Ärger, aber</m> …",
"erkl": "Verständnis + Sicht.",
"bsp": "Ich verstehe Ihren Ärger, aber ich habe kleine Kinder."
},
{
"s": "<m>Ich werde darauf achten.</m>",
"erkl": "Zusage.",
"bsp": "Ich werde in Zukunft darauf achten."
}
]
},
{
"funktion": "Wenn es nicht hilft",
"farbe": "rot",
"items": [
{
"s": "<m>Wenn sich nichts ändert, muss ich</m> … <m>informieren.</m>",
"erkl": "Konsequenz.",
"bsp": "Wenn sich nichts ändert, muss ich die Hausverwaltung informieren."
},
{
"s": "<m>Wir haben schon mehrmals darüber gesprochen.</m>",
"erkl": "Wiederholung.",
"bsp": "Wir haben schon mehrmals darüber gesprochen."
},
{
"s": "<m>Ich habe mir die Zeiten notiert.</m>",
"erkl": "Beweise.",
"bsp": "Ich habe mir die Zeiten genau notiert."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Wie wäre es,",
"pron"
],
[
"wenn",
"pron"
],
[
"Sie",
"nomen"
],
[
"ab 22 Uhr",
""
],
[
"Kopfhörer",
""
],
[
"benutzen?",
"verb"
]
],
"regel": "wenn: Verb am Ende."
},
{
"satz": [
[
"Wenn sich nichts ändert,",
"pron"
],
[
"muss",
"verb"
],
[
"ich",
"nomen"
],
[
"die Verwaltung",
""
],
[
"informieren.",
"verb"
]
],
"regel": "Nebensatz vorne → Verb direkt danach."
}
],
"saetze": [
{
"teile": [
[
"Könnten wir uns einigen,",
"pron"
],
[
"dass",
"pron"
],
[
"Partys",
"nomen"
],
[
"angekündigt",
""
],
[
"werden?",
"verb"
]
],
"hilfe": "Passiv im dass-Satz"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"wäre",
"verb"
],
[
"bereit,",
""
],
[
"leiser",
""
],
[
"zu sein.",
"verb"
]
],
"hilfe": "zu-Infinitiv"
},
{
"teile": [
[
"Das",
"nomen"
],
[
"war",
"verb"
],
[
"mir",
""
],
[
"nicht",
""
],
[
"bewusst.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"werde",
"verb"
],
[
"darauf",
""
],
[
"achten.",
"verb"
]
],
"hilfe": "Futur: werde + Infinitiv"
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
"situation": "Familie Weber und Herr Diallo haben unterschiedliche Bedürfnisse.",
"zeilen": [
{
"wer": "A",
"t": "Guten Abend, Frau Weber. <m>Ich möchte keinen Streit, aber</m> ich muss etwas ansprechen."
},
{
"wer": "B",
"t": "Oh, worum geht es?"
},
{
"wer": "A",
"t": "<m>Ich weiß nicht, ob es Ihnen bewusst ist, aber</m> die Kinder rennen jeden Abend bis 22 Uhr. Ich arbeite im Schichtdienst."
},
{
"wer": "B",
"t": "<m>Ich verstehe Ihren Ärger, aber</m> Kinder kann man nicht ganz leise halten."
},
{
"wer": "A",
"t": "Natürlich. <m>Es geht mir vor allem um</m> die Zeit nach 20 Uhr. <m>Wie wäre es, wenn</m> die Kinder abends in einem anderen Zimmer spielen?"
},
{
"wer": "B",
"t": "Das ist fair. <m>Ich werde darauf achten.</m> Und Sie sagen mir Bescheid, wenn Sie Nachtschicht haben?"
},
{
"wer": "A",
"t": "Gern. Danke für Ihr Verständnis!"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte keinen ___, aber …",
"loes": "Streit"
},
{
"wer": "A",
"t": "Es geht mir vor allem ___ die Ruhe.",
"loes": "um"
},
{
"wer": "A",
"t": "Wie wäre es, ___ Sie Kopfhörer benutzen?",
"loes": "wenn"
},
{
"wer": "B",
"t": "Das war mir nicht ___.",
"loes": "bewusst"
},
{
"wer": "B",
"t": "Ich werde darauf ___.",
"loes": "achten"
},
{
"wer": "A",
"t": "Wenn sich nichts ändert, muss ich die Hausverwaltung ___.",
"loes": "informieren"
}
],
"woerter": [
"Streit",
"um",
"wenn",
"bewusst",
"achten",
"informieren"
]
},
"wassagen": [
{
"situation": "Du hast schon dreimal mit dem Nachbarn gesprochen. Nichts ändert sich.",
"o": [
"„Ich zerkratze Ihr Auto.“",
"„Wir haben schon mehrmals darüber gesprochen. Wenn sich nichts ändert, muss ich die Hausverwaltung informieren.“",
"„Na gut.“"
],
"r": 1,
"warum": "Klar, ruhig, mit Konsequenz."
},
{
"situation": "Ein Nachbar kritisiert dich. Er hat recht.",
"o": [
"„Das war mir nicht bewusst. Ich werde darauf achten.“",
"„Sie sind auch nicht perfekt!“",
"„Mir egal.“"
],
"r": 0,
"warum": "Einsicht zeigen."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Wasserschaden!",
"bild": "bilder/dialog/wasserschaden-melden.jpg",
"a": "Bei dir ist die Waschmaschine ausgelaufen. Beim Nachbarn unten tropft es von der Decke.",
"b": "Du bist der Nachbar unten und sehr verärgert – deine Möbel sind nass.",
"ziel": "Klärung: Wer zahlt, was passiert jetzt?",
"hilfe": [
"Das tut mir furchtbar leid.",
"Meine Versicherung …",
"Wie wäre es, wenn …?"
],
"c": "Du bist die Hausverwalterin und kommst dazu.",
"wendung": "A hat keine Haftpflichtversicherung."
},
{
"titel": "Der Dauerstreit",
"bild": "bilder/wort-ki/laerm.webp",
"a": "Dein Nachbar spielt jeden Tag Schlagzeug (auch sonntags).",
"b": "Du bist Musiker und musst üben – das ist dein Beruf.",
"ziel": "Eine klare Vereinbarung (Zeiten, Lösungen).",
"hilfe": [
"Ich möchte keinen Streit, aber …",
"Könnten wir uns darauf einigen …?",
"Ich wäre auch bereit …"
],
"c": "Du bist eine Mediatorin.",
"wendung": "B bietet an, ein E-Schlagzeug zu kaufen – A soll die Hälfte zahlen."
},
{
"titel": "Die Hausversammlung",
"bild": "bilder/wort-ki/hausordnung.webp",
"a": "Du willst neue Regeln für Mülltrennung und Treppenhaus.",
"b": "Du findest die Regeln zu streng.",
"ziel": "Neue Regeln, die alle akzeptieren.",
"hilfe": [
"Es geht mir vor allem um …",
"Ich verstehe …, aber …",
"Könnten wir uns darauf einigen …?"
],
"c": "Du leitest die Versammlung als Hausverwalter.",
"wendung": "Die Stadt erhöht die Müllgebühren wegen falscher Trennung."
}
],
"fragen": [
{
"q": "Hattest du schon einmal Streit mit Nachbarn? Worum ging es?",
"bsp": "Ja, es ging um <m>Lärm</m>. Wir haben dann zusammen eine Lösung gefunden.",
"folge": [
"Wie habt ihr das gelöst?",
"Was würdest du heute anders machen?"
],
"antw": [
"Es ging um …",
"Wir haben …",
"Heute würde ich …"
]
},
{
"q": "Sprichst du ein Problem direkt an oder schreibst du lieber einen Zettel?",
"bsp": "Ich spreche es lieber <m>direkt</m> an, weil ein Zettel oft unfreundlich wirkt.",
"folge": [
"Was ist besser in Deutschland?",
"Wie ist es in deinem Land?"
],
"antw": [
"Ich spreche es lieber … an, weil …",
"Ein Zettel …",
"In meinem Land …"
]
},
{
"q": "Was ist in deutschen Häusern anders als in deinem Land?",
"bsp": "Hier gibt es viele <m>Regeln</m>, zum Beispiel die Ruhezeit. Bei uns ist man lockerer.",
"folge": [
"Welche Regel findest du gut?",
"Welche findest du übertrieben?"
],
"antw": [
"Hier gibt es …",
"Bei uns …",
"Gut / übertrieben finde ich …"
]
}
],
"challenge": [
{
"frage": "Gib 90 Sekunden Tipps: Wie löst man Streit mit Nachbarn?",
"hilfe": [
"Zuerst sollte man …",
"Wichtig ist …",
"Wenn das nicht hilft, …"
]
},
{
"frage": "Erzähl 90 Sekunden von einem Nachbarschaftskonflikt und wie er ausging.",
"hilfe": [
"Das Problem war …",
"Dann …",
"Am Ende …"
]
}
],
"mission": {
"titel": "Deine Mission im Haus",
"aufgaben": [
"Schreib einen freundlichen Aushang für alle Nachbarn (z. B. Einladung zum Kaffee) und bring ihn mit.",
"Finde heraus, wann in deinem Haus Ruhezeit ist.",
"Übe einen Satz, mit dem du ein Problem freundlich ansprichst."
],
"satz": "Erzähl uns nächstes Mal: Was hast du geschrieben?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was hilft am meisten, wenn ein Streit eskaliert?",
"bsp": "Zuhören. <m>Wenn ich Sie richtig verstehe, geht es Ihnen um</m> mehr Ruhe am Abend.",
"folge": [
"Hast du so einen Streit erlebt?",
"Wer sollte vermitteln?"
],
"achtung": "zusammenfassen statt angreifen.",
"bild": "bilder/wort-ki/laerm.webp"
},
{
"f": "Dein Nachbar wirft dir etwas Falsches vor. Wie reagierst du?",
"bsp": "<m>Diesen Vorwurf muss ich entschieden zurückweisen.</m> <m>Ich bitte Sie, sachlich zu bleiben.</m>",
"folge": [
"Wie bleibst du ruhig?",
"Was sagst du danach?"
],
"achtung": "klar, aber ohne Beleidigung.",
"bild": "bilder/wort-ki/nachbarin.webp"
}
],
"dialog": [
{
"f": "Der Nachbar will nicht reden. Was würdest du jetzt tun?",
"bsp": "<m>Lassen Sie uns versuchen, die Perspektive des anderen nachzuvollziehen</m> – ich würde eine Mediation vorschlagen.",
"folge": [
"Kennst du Mediation?",
"Wann würdest du aufgeben?"
],
"achtung": "<m>Lassen Sie uns</m> … = Vorschlag, formell.",
"bild": "bilder/dialog/nachbarn.jpg"
}
],
"luecken": []
},
"titel": "Ärger mit dem Nachbarn",
"emoji": "🏘️",
"intro": "Lärm, Müll, Treppenhaus – so sprichst du Probleme mit Nachbarn freundlich und klar an.",
"titelBild": "bilder/dialog/nachbarn.jpg",
"titelZuruf": "Entschuldigung, haben Sie kurz Zeit?",
"einstieg": {
"bild": "bilder/wort-ki/laerm.webp",
"frage": "Wie gut kennst du deine Nachbarn?",
"o": [
"Sehr gut",
"Nur vom Grüßen",
"Gar nicht"
],
"aufloesung": "Erzähl kurz: Hattest du schon mal Ärger mit Nachbarn?"
},
"wortfeld": [
{
"w": "die Mediation",
"bild": "bilder/dialog/nachbarn.jpg",
"bsp": "Eine Mediation kann einen Gerichtsprozess vermeiden."
},
{
"w": "die Eskalation",
"bild": "bilder/wort-ki/nachbarin.webp",
"bsp": "Der Streit droht zu eskalieren."
},
{
"w": "der Vorwurf",
"bild": "bilder/wort-ki/nachbarin.webp",
"bsp": "Diesen Vorwurf weise ich entschieden zurück."
},
{
"w": "die Mietminderung",
"bild": "bilder/wort-ki/laerm.webp",
"bsp": "Bei dauerhaftem Lärm kann eine Mietminderung berechtigt sein."
},
{
"w": "die Toleranzgrenze",
"bild": "bilder/wort-ki/laerm.webp",
"bsp": "Kinderlärm liegt rechtlich innerhalb der Toleranzgrenze."
},
{
"w": "die Anonymität",
"bild": "bilder/wort-ki/treppenhaus.webp",
"bsp": "In Großstädten herrscht oft Anonymität."
},
{
"w": "der Zusammenhalt",
"bild": "bilder/dialog/nachbarn.jpg",
"bsp": "Nachbarschaftlicher Zusammenhalt wird immer seltener."
},
{
"w": "die Abmahnung",
"bild": "bilder/wort-ki/hausordnung.webp",
"bsp": "Der Vermieter hat dem Mieter eine Abmahnung geschickt."
}
],
"redemittel": [
{
"funktion": "Vorwürfe zurückweisen",
"farbe": "rot",
"items": [
{
"s": "<m>Diesen Vorwurf muss ich entschieden zurückweisen.</m>",
"erkl": "Starkes Nein.",
"bsp": "Diesen Vorwurf muss ich entschieden zurückweisen."
},
{
"s": "<m>Das entspricht schlicht nicht den Tatsachen.</m>",
"erkl": "Fakten.",
"bsp": "Das entspricht schlicht nicht den Tatsachen – ich war die ganze Woche verreist."
},
{
"s": "<m>Ich bitte Sie, sachlich zu bleiben.</m>",
"erkl": "Deeskalieren.",
"bsp": "Ich bitte Sie, sachlich zu bleiben."
}
]
},
{
"funktion": "Vermitteln",
"farbe": "gold",
"items": [
{
"s": "<m>Lassen Sie uns versuchen, die Perspektive des anderen nachzuvollziehen.</m>",
"erkl": "Mediation.",
"bsp": "Lassen Sie uns versuchen, die Perspektive des anderen nachzuvollziehen."
},
{
"s": "<m>Was genau bräuchten Sie, damit</m> …?",
"erkl": "Bedürfnis klären.",
"bsp": "Was genau bräuchten Sie, damit die Situation für Sie erträglich wird?"
},
{
"s": "<m>Wenn ich Sie richtig verstehe, geht es Ihnen um</m> …",
"erkl": "Spiegeln.",
"bsp": "Wenn ich Sie richtig verstehe, geht es Ihnen vor allem um Respekt."
}
]
},
{
"funktion": "Grenzen setzen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich habe lange Verständnis gezeigt, aber</m> …",
"erkl": "Geduld am Ende.",
"bsp": "Ich habe lange Verständnis gezeigt, aber jetzt ist eine Grenze erreicht."
},
{
"s": "<m>Sollte sich die Situation nicht bessern, sehe ich mich gezwungen,</m> …",
"erkl": "Formelle Drohung.",
"bsp": "Sollte sich die Situation nicht bessern, sehe ich mich gezwungen, rechtliche Schritte einzuleiten."
},
{
"s": "<m>Mir liegt viel an einem guten Verhältnis, deshalb</m> …",
"erkl": "Beziehung betonen.",
"bsp": "Mir liegt viel an einem guten Verhältnis, deshalb spreche ich Sie direkt an."
}
]
},
{
"funktion": "Gesellschaftlich diskutieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Es zeichnet sich ab, dass</m> …",
"erkl": "Trend.",
"bsp": "Es zeichnet sich ab, dass Menschen ihre Nachbarn immer weniger kennen."
},
{
"s": "<m>Das lässt sich unter anderem darauf zurückführen, dass</m> …",
"erkl": "Ursache.",
"bsp": "Das lässt sich unter anderem darauf zurückführen, dass Menschen häufiger umziehen."
},
{
"s": "<m>Gerade in Krisenzeiten zeigt sich, wie</m> …",
"erkl": "Beispiel.",
"bsp": "Gerade in Krisenzeiten zeigt sich, wie wichtig Nachbarschaft ist."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Sollte",
"verb"
],
[
"sich die Situation",
"nomen"
],
[
"nicht bessern,",
""
],
[
"sehe",
"verb"
],
[
"ich mich gezwungen,",
""
],
[
"Schritte",
""
],
[
"einzuleiten.",
"verb"
]
],
"regel": "Konditional ohne wenn: Verb zuerst."
},
{
"satz": [
[
"Das lässt sich darauf zurückführen,",
"pron"
],
[
"dass",
"pron"
],
[
"Menschen",
"nomen"
],
[
"häufiger",
""
],
[
"umziehen.",
"verb"
]
],
"regel": "dass: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Was",
"pron"
],
[
"bräuchten",
"verb"
],
[
"Sie,",
"nomen"
],
[
"damit",
"pron"
],
[
"es erträglich",
""
],
[
"wird?",
"verb"
]
],
"hilfe": "damit: Verb am Ende"
},
{
"teile": [
[
"Ich bitte Sie,",
"pron"
],
[
"sachlich",
""
],
[
"zu bleiben.",
"verb"
]
],
"hilfe": "zu-Infinitiv"
},
{
"teile": [
[
"Es zeichnet sich ab,",
"pron"
],
[
"dass",
"pron"
],
[
"Nachbarschaft",
"nomen"
],
[
"wichtiger",
""
],
[
"wird.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Gerade in Krisenzeiten",
"pron"
],
[
"zeigt",
"verb"
],
[
"sich,",
"nomen"
],
[
"wie wichtig",
""
],
[
"Nachbarschaft",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "W-Nebensatz"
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
"situation": "Ein Streit eskaliert – eine Mediatorin vermittelt.",
"zeilen": [
{
"wer": "A",
"t": "Sie lassen jeden Abend Ihre Hunde bellen! <m>Ich habe lange Verständnis gezeigt, aber</m> jetzt reicht es."
},
{
"wer": "B",
"t": "<m>Diesen Vorwurf muss ich entschieden zurückweisen.</m> Meine Hunde sind abends gar nicht zu Hause."
},
{
"wer": "C",
"t": "<m>Ich bitte Sie</m> beide, <m>sachlich zu bleiben.</m> <m>Wenn ich Sie richtig verstehe, geht es Ihnen um</m> das Bellen ab 20 Uhr, Herr Kaplan?"
},
{
"wer": "A",
"t": "Genau. Es ist jeden Abend."
},
{
"wer": "C",
"t": "Und Frau Roth sagt, ihre Hunde sind abends in der Hundepension. Könnte es ein anderer Hund sein?"
},
{
"wer": "B",
"t": "Im Nachbarhaus gibt es einen Hund, der oft allein ist. <m>Mir liegt viel an einem guten Verhältnis, deshalb</m> helfe ich gern, das zu klären."
},
{
"wer": "A",
"t": "Oh … dann entschuldige ich mich. <m>Lassen Sie uns</m> gemeinsam mit dem Nachbarn sprechen."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "B",
"t": "Diesen Vorwurf muss ich entschieden ___.",
"loes": "zurückweisen"
},
{
"wer": "B",
"t": "Das entspricht nicht den ___.",
"loes": "Tatsachen"
},
{
"wer": "C",
"t": "Ich bitte Sie, ___ zu bleiben.",
"loes": "sachlich"
},
{
"wer": "A",
"t": "Sollte sich die Situation nicht bessern, sehe ich mich ___, …",
"loes": "gezwungen"
},
{
"wer": "C",
"t": "Wenn ich Sie richtig ___, geht es Ihnen um Respekt.",
"loes": "verstehe"
},
{
"wer": "A",
"t": "Mir liegt viel an einem guten ___.",
"loes": "Verhältnis"
}
]
},
"wassagen": [
{
"situation": "Dein Nachbar wirft dir etwas vor, das nicht stimmt.",
"o": [
"„Sie lügen!“",
"„Das entspricht schlicht nicht den Tatsachen. Ich war die ganze Woche verreist.“",
"„Pff.“"
],
"r": 1,
"warum": "Ruhig mit Fakten widersprechen."
},
{
"situation": "Als Mediatorin willst du das Bedürfnis klären.",
"o": [
"„Was genau bräuchten Sie, damit die Situation erträglich wird?“",
"„Hört auf zu streiten!“",
"„Wer hat angefangen?“"
],
"r": 0,
"warum": "Bedürfnisse statt Schuld."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die Mediation",
"bild": "bilder/wort-ki/nachbarin.webp",
"a": "Du fühlst dich seit Monaten von Nachbar B gestört (Lärm, Rauch vom Balkon).",
"b": "Du findest A übertrieben empfindlich und fühlst dich kontrolliert.",
"ziel": "Eine schriftliche Vereinbarung.",
"hilfe": [
"Diesen Vorwurf muss ich zurückweisen.",
"Was genau bräuchten Sie, damit …?",
"Mir liegt viel an …"
],
"c": "Du bist Mediatorin und hilfst beiden.",
"wendung": "A hat heimlich Fotos von B auf dem Balkon gemacht."
},
{
"titel": "Mietminderung?",
"bild": "bilder/wort-ki/laerm.webp",
"a": "Wegen einer Baustelle im Haus willst du 20 % Mietminderung.",
"b": "Du bist der Vermieter und hältst 5 % für angemessen.",
"ziel": "Eine Einigung.",
"hilfe": [
"Ich habe lange Verständnis gezeigt, aber …",
"Sollte sich …, sehe ich mich gezwungen …",
"Das entspricht nicht den Tatsachen."
],
"c": "Du bist eine Anwältin für Mietrecht.",
"wendung": "A hat ein Lärmprotokoll mit Messwerten."
},
{
"titel": "Talkrunde: Stirbt die Nachbarschaft?",
"bild": "bilder/dialog/nachbarn.jpg",
"a": "Du gründest Nachbarschafts-Apps und siehst eine Renaissance.",
"b": "Du bist Soziologin und siehst zunehmende Anonymität.",
"ziel": "Ein differenziertes Bild.",
"hilfe": [
"Es zeichnet sich ab, dass …",
"Das lässt sich darauf zurückführen …",
"Gerade in Krisenzeiten zeigt sich …"
],
"c": "Du moderierst.",
"wendung": "Ein Zuschauer erzählt: Seine Nachbarn haben ihm in der Pandemie das Leben gerettet."
}
],
"fragen": [
{
"q": "Sollten Nachbarschaftsstreits zuerst vor einem Schlichter landen statt vor Gericht?",
"bsp": "Ja. <m>Wenn ich Sie richtig verstehe</m>, geht es meistens um Kleinigkeiten – ein Gespräch ist effektiver.",
"folge": [
"Wann ist Gericht nötig?",
"Kennst du Mediation?"
],
"antw": [
"Ja / Nein, weil …",
"Meistens geht es um …",
"Gericht ist nötig, wenn …"
]
},
{
"q": "Warum kennen sich Nachbarn in Großstädten oft nicht mehr?",
"bsp": "<m>Das liegt daran, dass</m> viele nur kurz wohnen bleiben und wenig Zeit haben.",
"folge": [
"Ist das schlimm?",
"Was könnte helfen?"
],
"antw": [
"Das liegt daran, dass …",
"Helfen könnte …",
"Ich persönlich …"
]
},
{
"q": "Wie bleibst du sachlich, wenn dir jemand etwas Falsches vorwirft?",
"bsp": "Ich sage ruhig: „<m>Das entspricht nicht den Tatsachen</m>“, und frage, was genau passiert ist.",
"folge": [
"Fällt dir das leicht?",
"Was hilft dir?"
],
"antw": [
"Ich sage ruhig: …",
"Dann frage ich …",
"Mir hilft …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden, wie eine Mediation abläuft und warum sie hilft.",
"hilfe": [
"Zunächst …",
"Im Mittelpunkt stehen …",
"Letztlich …"
]
},
{
"frage": "Halte 90 Sekunden eine Rede bei der Eröffnung eines Nachbarschaftsfests.",
"hilfe": [
"Liebe Nachbarn …",
"Gerade heute …",
"Lasst uns …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Organisiere (oder plane) ein kleines Treffen im Haus und schreib die Einladung auf Deutsch.",
"Lies über Nachbarschafts-Apps (z. B. nebenan.de) und erklär uns, wie sie funktionieren.",
"Übe einen Satz, mit dem du in einem Streit vermittelst."
],
"satz": "Erzähl uns nächstes Mal: Was hast du ausprobiert?"
}
}
},
"sp-handwerker": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was war in deiner Wohnung zuletzt kaputt?",
"bsp": "<m>Bei mir ist</m> die Heizung <m>kaputt</m>. Es war sehr kalt!",
"folge": [
"Wer hat es repariert?",
"Wie lange hat es gedauert?"
],
"achtung": "<m>Bei mir</m> – Dativ.",
"bild": "bilder/dialog/heizung-kaputt.jpg"
},
{
"f": "Du rufst einen Handwerker an. Was sagst du?",
"bsp": "<m>Das Wasser läuft nicht ab.</m> <m>Wann können Sie kommen?</m> <m>Ich bin ab 16 Uhr zu Hause.</m>",
"folge": [
"Was fragt der Handwerker?",
"Was kostet das ungefähr?"
],
"achtung": "ablaufen – trennbar: läuft … <m>ab</m>.",
"bild": "bilder/dialog/heizung-kaputt.jpg"
}
],
"dialog": [
{
"f": "Jetzt ist die Waschmaschine kaputt. Was machst du?",
"bsp": "Ich rufe an und sage: <m>Seit gestern funktioniert</m> die Waschmaschine <m>nicht</m>.",
"folge": [
"Reparierst du selbst etwas?",
"Wer zahlt die Reparatur?"
],
"achtung": "<m>Seit</m> gestern – Verb auf Platz 2.",
"bild": "bilder/wort-ki/handwerker.webp"
}
],
"luecken": []
},
"titel": "Der Handwerker kommt",
"emoji": "🔧",
"intro": "Heizung kaputt, Wasserschaden, Termin mit dem Handwerker – so beschreibst du Probleme in der Wohnung.",
"titelBild": "bilder/wort-ki/handwerker.webp",
"titelZuruf": "Wo ist das Problem?",
"einstieg": {
"bild": "bilder/dialog/heizung-kaputt.jpg",
"frage": "Was machst du, wenn in der Wohnung etwas kaputt ist?",
"o": [
"Ich repariere es selbst",
"Ich rufe den Vermieter an",
"Ich warte erst mal"
],
"aufloesung": "Erzähl kurz: Was war bei dir zuletzt kaputt?"
},
"wortfeld": [
{
"w": "der Handwerker",
"bild": "bilder/wort-ki/handwerker.webp",
"bsp": "Der Handwerker kommt morgen um 8 Uhr."
},
{
"w": "die Heizung",
"bild": "bilder/wort-ki/heizung.webp",
"bsp": "Die Heizung ist kalt."
},
{
"w": "die Reparatur",
"bild": "bilder/wort-ki/reparatur.webp",
"bsp": "Die Reparatur dauert zwei Stunden."
},
{
"w": "tropfen",
"bild": "bilder/dialog/wasserschaden-melden.jpg",
"bsp": "Der Wasserhahn tropft die ganze Nacht."
},
{
"w": "kaputt",
"bild": "bilder/dialog/heizung-kaputt.jpg",
"bsp": "Die Waschmaschine ist kaputt."
},
{
"w": "der Rohrbruch",
"bild": "bilder/wort-ki/rohrbruch.webp",
"bsp": "Im Keller gibt es einen Rohrbruch."
},
{
"w": "der Elektriker",
"bild": "bilder/dialog/elektriker-bestellen.jpg",
"bsp": "Der Elektriker repariert die Steckdose."
},
{
"w": "die Rechnung",
"bild": "bilder/wort-ki/reparatur.webp",
"bsp": "Die Rechnung bezahlt der Vermieter."
}
],
"redemittel": [
{
"funktion": "Das Problem melden",
"farbe": "rot",
"items": [
{
"s": "<m>Bei mir ist</m> die Heizung <m>kaputt.</m>",
"erkl": "Was ist kaputt.",
"bsp": "Bei mir ist der Kühlschrank kaputt."
},
{
"s": "<m>Das Wasser läuft nicht ab.</m>",
"erkl": "Genauer.",
"bsp": "In der Dusche läuft das Wasser nicht ab."
},
{
"s": "<m>Seit</m> gestern <m>funktioniert</m> das Licht <m>nicht.</m>",
"erkl": "Seit wann.",
"bsp": "Seit Montag funktioniert die Klingel nicht."
}
]
},
{
"funktion": "Einen Termin machen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wann können Sie kommen?</m>",
"erkl": "Termin.",
"bsp": "Wann können Sie kommen? Es ist dringend."
},
{
"s": "<m>Ich bin ab</m> 16 Uhr <m>zu Hause.</m>",
"erkl": "Zeit nennen.",
"bsp": "Ich bin morgen den ganzen Tag zu Hause."
},
{
"s": "<m>Geht es auch</m> früher?",
"erkl": "Andere Zeit.",
"bsp": "Geht es auch heute noch?"
}
]
},
{
"funktion": "Mit dem Handwerker sprechen",
"farbe": "gold",
"items": [
{
"s": "<m>Das Problem ist hier.</m>",
"erkl": "Zeigen.",
"bsp": "Kommen Sie, das Problem ist hier im Bad."
},
{
"s": "<m>Wie lange dauert die Reparatur?</m>",
"erkl": "Dauer.",
"bsp": "Wie lange dauert die Reparatur ungefähr?"
},
{
"s": "<m>Was kostet das?</m>",
"erkl": "Kosten.",
"bsp": "Was kostet das ungefähr?"
}
]
},
{
"funktion": "Nach der Reparatur",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Funktioniert es jetzt wieder?</m>",
"erkl": "Prüfen.",
"bsp": "Funktioniert die Heizung jetzt wieder?"
},
{
"s": "<m>Wer bezahlt die Rechnung?</m>",
"erkl": "Kosten klären.",
"bsp": "Wer bezahlt die Rechnung – ich oder der Vermieter?"
},
{
"s": "<m>Vielen Dank für Ihre Hilfe!</m>",
"erkl": "Danken.",
"bsp": "Vielen Dank, dass Sie so schnell gekommen sind!"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Bei mir",
"pron"
],
[
"ist",
"verb"
],
[
"die Heizung",
"nomen"
],
[
"kaputt.",
""
]
],
"regel": "Verb auf Platz 2."
},
{
"satz": [
[
"Seit gestern",
"pron"
],
[
"funktioniert",
"verb"
],
[
"das Licht",
"nomen"
],
[
"nicht.",
""
]
],
"regel": "Zeit vorne → Verb auf Platz 2."
}
],
"saetze": [
{
"teile": [
[
"Wann",
"pron"
],
[
"können",
"verb"
],
[
"Sie",
"nomen"
],
[
"kommen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Das Wasser",
"nomen"
],
[
"läuft",
"verb"
],
[
"nicht",
""
],
[
"ab.",
"verb"
]
],
"hilfe": "trennbar: ab am Ende"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"bin",
"verb"
],
[
"ab 16 Uhr",
""
],
[
"zu Hause.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Wie lange",
"pron"
],
[
"dauert",
"verb"
],
[
"die Reparatur?",
"nomen"
]
],
"hilfe": "W-Frage"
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
"situation": "Bei Frau Rossi ist die Heizung kaputt – im Januar.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag, hier ist Rossi, Wohnung 7. <m>Bei mir ist die Heizung kaputt.</m>"
},
{
"wer": "B",
"t": "Oh, seit wann?"
},
{
"wer": "A",
"t": "<m>Seit</m> gestern Abend. Es ist sehr kalt. <m>Wann können Sie kommen?</m>"
},
{
"wer": "B",
"t": "Morgen zwischen 8 und 12 Uhr."
},
{
"wer": "A",
"t": "<m>Geht es auch</m> heute noch? Ich habe ein kleines Kind."
},
{
"wer": "B",
"t": "Ich versuche es. Ich komme um 17 Uhr."
},
{
"wer": "A",
"t": "… <m>Das Problem ist hier.</m> <m>Wie lange dauert die Reparatur?</m>"
},
{
"wer": "B",
"t": "Eine Stunde. Das Ventil ist kaputt."
},
{
"wer": "A",
"t": "<m>Vielen Dank für Ihre Hilfe!</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Bei mir ist die Heizung ___.",
"loes": "kaputt"
},
{
"wer": "A",
"t": "Seit gestern ___ das Licht nicht.",
"loes": "funktioniert"
},
{
"wer": "A",
"t": "Wann können Sie ___?",
"loes": "kommen"
},
{
"wer": "A",
"t": "Ich bin ab 16 Uhr zu ___.",
"loes": "Hause"
},
{
"wer": "A",
"t": "Wie lange dauert die ___?",
"loes": "Reparatur"
},
{
"wer": "A",
"t": "Wer bezahlt die ___?",
"loes": "Rechnung"
}
],
"woerter": [
"kaputt",
"funktioniert",
"kommen",
"Hause",
"Reparatur",
"Rechnung"
]
},
"wassagen": [
{
"situation": "Aus der Decke tropft Wasser.",
"o": [
"„Wasser!“",
"„Bei mir tropft Wasser von der Decke. Es ist dringend!“",
"„Ich warte bis Montag.“"
],
"r": 1,
"warum": "Problem + dringend."
},
{
"situation": "Der Handwerker kann erst in zwei Wochen.",
"o": [
"„Geht es auch früher? Es ist sehr dringend.“",
"„Okay.“",
"„Dann nicht.“"
],
"r": 0,
"warum": "Nachfragen lohnt sich."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Die Heizung ist kalt",
"bild": "bilder/dialog/heizung-kaputt.jpg",
"a": "Deine Heizung ist kaputt. Du rufst den Vermieter an.",
"b": "Du bist der Vermieter und schickst einen Handwerker.",
"ziel": "Die Heizung funktioniert wieder.",
"hilfe": [
"Bei mir ist … kaputt.",
"Seit …",
"Wann können Sie kommen?",
"Das Problem ist hier."
],
"beispiel": [
{
"wer": "A",
"t": "Hallo, bei mir ist die Heizung kaputt."
},
{
"wer": "B",
"t": "Seit wann?"
},
{
"wer": "A",
"t": "Seit heute Morgen."
},
{
"wer": "B",
"t": "Ich schicke morgen einen Handwerker."
}
],
"c": "Du bist der Handwerker und kommst in die Wohnung.",
"wendung": "Der Handwerker braucht ein Ersatzteil – das kommt erst übermorgen."
},
{
"titel": "Wasser im Bad",
"bild": "bilder/dialog/wasserschaden-melden.jpg",
"a": "In deinem Bad läuft Wasser aus der Wand.",
"b": "Du arbeitest beim Notdienst am Telefon.",
"ziel": "Der Notdienst kommt sofort.",
"hilfe": [
"Bei mir läuft Wasser …",
"Es ist dringend!",
"Wo ist der Haupthahn?"
],
"c": "Du bist die Nachbarin unten – bei dir wird die Decke nass.",
"wendung": "Es ist Sonntagabend – der Notdienst kostet extra."
},
{
"titel": "Der Elektriker",
"bild": "bilder/dialog/elektriker-bestellen.jpg",
"a": "In der Küche funktionieren zwei Steckdosen nicht.",
"b": "Du bist der Elektriker. Die Reparatur ist teuer.",
"ziel": "Klar: Was ist kaputt, was kostet es, wer zahlt.",
"hilfe": [
"Seit … funktioniert … nicht.",
"Was kostet das?",
"Wer bezahlt die Rechnung?"
],
"c": "Du bist der Partner von A und willst wissen, wer bezahlt.",
"wendung": "A hat selbst versucht, es zu reparieren."
}
],
"fragen": [
{
"q": "Was ist in deiner Wohnung schon kaputtgegangen?",
"bsp": "Bei mir war die <m>Heizung</m> kaputt. Es war im Winter sehr kalt.",
"folge": [
"Wer hat es repariert?",
"Wie lange hat es gedauert?"
],
"antw": [
"Bei mir war … kaputt.",
"… hat es repariert.",
"Es hat … gedauert."
]
},
{
"q": "Reparierst du selbst etwas oder rufst du sofort jemanden an?",
"bsp": "Kleine Sachen <m>repariere ich selbst</m>. Bei Strom oder Wasser rufe ich einen Handwerker.",
"folge": [
"Was kannst du gut?",
"Hast du Werkzeug?"
],
"antw": [
"Kleine Sachen …",
"Bei … rufe ich …",
"Ich kann gut …"
]
},
{
"q": "Wen rufst du an, wenn etwas kaputt ist: Vermieter oder Handwerker?",
"bsp": "Ich rufe zuerst den <m>Vermieter</m> an. Er schickt dann einen Handwerker.",
"folge": [
"Reagiert er schnell?",
"Wer bezahlt?"
],
"antw": [
"Ich rufe zuerst … an.",
"Er / Sie …",
"Bezahlen muss …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von einer Reparatur in deiner Wohnung.",
"hilfe": [
"Bei mir war …",
"Ich habe …",
"Der Handwerker …",
"Am Ende …"
]
},
{
"frage": "Erklär am Telefon genau, was in deiner Wohnung kaputt ist (ausgedacht).",
"hilfe": [
"In der Küche …",
"Seit …",
"Es ist dringend, weil …"
]
}
],
"mission": {
"titel": "Deine Mission zu Hause",
"aufgaben": [
"Lern fünf Wörter für Dinge in der Wohnung, die kaputtgehen können (Heizung, Wasserhahn …).",
"Übe laut: „Bei mir ist … kaputt. Wann können Sie kommen?“",
"Finde die Telefonnummer deiner Hausverwaltung und speichere sie."
],
"satz": "Erzähl uns nächstes Mal: Welche Wörter hast du gelernt?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was hast du schon einmal selbst repariert?",
"bsp": "Den Wasserhahn. <m>Ich habe schon versucht</m>, die Heizung zu entlüften – aber das hat nicht geklappt.",
"folge": [
"Hast du Werkzeug?",
"Was machst du nie selbst?"
],
"achtung": "versuchen + <m>zu</m> + Infinitiv.",
"bild": "bilder/dialog/heizung-kaputt.jpg"
},
{
"f": "Bevor der Handwerker kommt: Was fragst du wegen der Kosten?",
"bsp": "<m>Könnten Sie mir vorher einen Kostenvoranschlag machen?</m> <m>Ist die Anfahrt im Preis enthalten?</m>",
"folge": [
"Wer zahlt: du oder der Vermieter?",
"Ist dir das zu teuer?"
],
"achtung": "<m>Könnten Sie</m> … = höflich.",
"bild": "bilder/wort-ki/reparatur.webp"
}
],
"dialog": [
{
"f": "Am nächsten Tag tropft es wieder. Was sagst du dem Handwerker?",
"bsp": "<m>Es sieht so aus, als ob</m> die Reparatur nicht geklappt hat. Bitte kommen Sie noch einmal – kostenlos.",
"folge": [
"Musst du noch einmal zahlen?",
"Wie bleibst du freundlich?"
],
"achtung": "<m>als ob</m> → Verb am Ende.",
"bild": "bilder/wort-ki/handwerker.webp"
}
],
"luecken": []
},
"titel": "Der Handwerker kommt",
"emoji": "🔧",
"intro": "Heizung kaputt, Wasserschaden, Termin mit dem Handwerker – so beschreibst du Probleme in der Wohnung.",
"titelBild": "bilder/wort-ki/handwerker.webp",
"titelZuruf": "Wo ist das Problem?",
"einstieg": {
"bild": "bilder/dialog/heizung-kaputt.jpg",
"frage": "Was machst du, wenn in der Wohnung etwas kaputt ist?",
"o": [
"Ich repariere es selbst",
"Ich rufe den Vermieter an",
"Ich warte erst mal"
],
"aufloesung": "Erzähl kurz: Was war bei dir zuletzt kaputt?"
},
"wortfeld": [
{
"w": "der Kostenvoranschlag",
"bild": "bilder/wort-ki/reparatur.webp",
"bsp": "Können Sie mir einen Kostenvoranschlag machen?"
},
{
"w": "der Notdienst",
"bild": "bilder/dialog/wasserschaden-melden.jpg",
"bsp": "Am Wochenende ruft man den Notdienst."
},
{
"w": "die Anfahrt",
"bild": "bilder/wort-ki/handwerker.webp",
"bsp": "Die Anfahrt kostet 50 Euro."
},
{
"w": "der Mangel",
"bild": "bilder/dialog/heizung-kaputt.jpg",
"bsp": "Ich habe den Mangel schriftlich gemeldet."
},
{
"w": "die Kleinreparatur",
"bild": "bilder/wort-ki/reparatur.webp",
"bsp": "Kleinreparaturen bis 100 Euro zahlt oft der Mieter."
},
{
"w": "der Schimmel",
"bild": "bilder/dialog/wasserschaden-melden.jpg",
"bsp": "Im Schlafzimmer ist Schimmel an der Wand."
},
{
"w": "die Arbeitsstunde",
"bild": "bilder/wort-ki/handwerker.webp",
"bsp": "Eine Arbeitsstunde kostet 65 Euro."
},
{
"w": "der Dreck",
"bild": "bilder/dialog/b2-handwerker-dreck.jpg",
"bsp": "Nach der Reparatur war überall Dreck."
}
],
"redemittel": [
{
"funktion": "Genau beschreiben",
"farbe": "rot",
"items": [
{
"s": "<m>Es sieht so aus, als ob</m> …",
"erkl": "Vermutung.",
"bsp": "Es sieht so aus, als ob das Rohr undicht ist."
},
{
"s": "<m>Das Problem tritt vor allem auf, wenn</m> …",
"erkl": "Wann.",
"bsp": "Das Problem tritt vor allem auf, wenn ich dusche."
},
{
"s": "<m>Ich habe schon versucht,</m> …",
"erkl": "Was man schon gemacht hat.",
"bsp": "Ich habe schon versucht, die Heizung zu entlüften."
}
]
},
{
"funktion": "Kosten klären",
"farbe": "gold",
"items": [
{
"s": "<m>Könnten Sie mir vorher einen Kostenvoranschlag machen?</m>",
"erkl": "Vorher wissen.",
"bsp": "Könnten Sie mir vorher einen Kostenvoranschlag machen?"
},
{
"s": "<m>Ist die Anfahrt im Preis enthalten?</m>",
"erkl": "Extra-Kosten.",
"bsp": "Ist die Anfahrt im Preis enthalten?"
},
{
"s": "<m>Ist das eine Kleinreparatur oder</m> zahlt der Vermieter?",
"erkl": "Wer zahlt.",
"bsp": "Ist das eine Kleinreparatur, oder zahlt das der Vermieter?"
}
]
},
{
"funktion": "Beim Vermieter melden",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Hiermit möchte ich folgenden Mangel melden:</m> …",
"erkl": "Schriftlich.",
"bsp": "Hiermit möchte ich folgenden Mangel melden: Schimmel im Schlafzimmer."
},
{
"s": "<m>Ich bitte Sie, das bis</m> … <m>zu beheben.</m>",
"erkl": "Frist.",
"bsp": "Ich bitte Sie, das bis zum 15. zu beheben."
},
{
"s": "<m>Ich habe bereits am</m> … <m>Bescheid gegeben.</m>",
"erkl": "Erinnerung.",
"bsp": "Ich habe bereits am 3. Mai Bescheid gegeben."
}
]
},
{
"funktion": "Unzufrieden",
"farbe": "rot",
"items": [
{
"s": "<m>Leider ist das Problem nicht behoben.</m>",
"erkl": "Nicht fertig.",
"bsp": "Leider ist das Problem nicht behoben – es tropft immer noch."
},
{
"s": "<m>Ich hätte erwartet, dass</m> …",
"erkl": "Erwartung.",
"bsp": "Ich hätte erwartet, dass Sie den Dreck wegmachen."
},
{
"s": "<m>Die Rechnung ist höher als vereinbart.</m>",
"erkl": "Kosten.",
"bsp": "Die Rechnung ist deutlich höher als vereinbart."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Es sieht so aus,",
"pron"
],
[
"als ob",
"pron"
],
[
"das Rohr",
"nomen"
],
[
"undicht",
""
],
[
"ist.",
"verb"
]
],
"regel": "als ob: Verb am Ende."
},
{
"satz": [
[
"Ich hätte erwartet,",
"pron"
],
[
"dass",
"pron"
],
[
"Sie",
"nomen"
],
[
"den Dreck",
""
],
[
"wegmachen.",
"verb"
]
],
"regel": "dass: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Das Problem tritt auf,",
"pron"
],
[
"wenn",
"pron"
],
[
"ich",
"nomen"
],
[
"dusche.",
"verb"
]
],
"hilfe": "wenn: Verb am Ende"
},
{
"teile": [
[
"Ich habe versucht,",
"pron"
],
[
"die Heizung",
""
],
[
"zu entlüften.",
"verb"
]
],
"hilfe": "zu-Infinitiv"
},
{
"teile": [
[
"Ist",
"verb"
],
[
"die Anfahrt",
"nomen"
],
[
"im Preis",
""
],
[
"enthalten?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Leider",
"pron"
],
[
"ist",
"verb"
],
[
"das Problem",
"nomen"
],
[
"nicht",
""
],
[
"behoben.",
"verb"
]
],
"hilfe": "Zustandspassiv"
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
"situation": "Herr Yilmaz ist mit der Reparatur nicht zufrieden.",
"zeilen": [
{
"wer": "A",
"t": "Guten Tag. <m>Leider ist das Problem nicht behoben.</m> Der Wasserhahn tropft immer noch."
},
{
"wer": "B",
"t": "Hm, ich habe die Dichtung gewechselt."
},
{
"wer": "A",
"t": "<m>Das Problem tritt vor allem auf, wenn</m> man warmes Wasser nimmt. <m>Es sieht so aus, als ob</m> das Ventil kaputt ist."
},
{
"wer": "B",
"t": "Da haben Sie vielleicht recht. Ich schaue noch einmal."
},
{
"wer": "A",
"t": "Und noch etwas: <m>Die Rechnung ist höher als vereinbart.</m> Sie hatten 80 Euro gesagt."
},
{
"wer": "B",
"t": "Die Anfahrt kam noch dazu."
},
{
"wer": "A",
"t": "Das hätten Sie vorher sagen müssen. <m>Ich hätte erwartet, dass</m> die Anfahrt im Preis enthalten ist."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Es sieht so aus, als ___ das Rohr undicht ist.",
"loes": "ob"
},
{
"wer": "A",
"t": "Könnten Sie mir einen ___ machen?",
"loes": "Kostenvoranschlag"
},
{
"wer": "A",
"t": "Ist die ___ im Preis enthalten?",
"loes": "Anfahrt"
},
{
"wer": "A",
"t": "Hiermit möchte ich folgenden ___ melden.",
"loes": "Mangel"
},
{
"wer": "A",
"t": "Leider ist das Problem nicht ___.",
"loes": "behoben"
},
{
"wer": "A",
"t": "Ich bitte Sie, das bis Freitag zu ___.",
"loes": "beheben"
}
],
"woerter": [
"ob",
"Kostenvoranschlag",
"Anfahrt",
"Mangel",
"behoben",
"beheben"
]
},
"wassagen": [
{
"situation": "Du willst vor der Reparatur wissen, was es kostet.",
"o": [
"„Könnten Sie mir vorher einen Kostenvoranschlag machen?“",
"„Machen Sie einfach.“",
"„Billig, bitte.“"
],
"r": 0,
"warum": "So gibt es keine Überraschung."
},
{
"situation": "Der Vermieter reagiert seit zwei Wochen nicht auf deinen Anruf.",
"o": [
"„Ich zahle keine Miete mehr.“",
"„Hiermit möchte ich folgenden Mangel melden … Ich bitte Sie, das bis zum 15. zu beheben.“",
"„Ich warte.“"
],
"r": 1,
"warum": "Schriftlich + Frist."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Der Kostenvoranschlag",
"bild": "bilder/wort-ki/reparatur.webp",
"a": "Deine Spülmaschine ist kaputt. Du willst wissen, ob sich die Reparatur lohnt.",
"b": "Du bist der Handwerker und machst einen Kostenvoranschlag.",
"ziel": "Entscheidung: Reparieren oder neu kaufen.",
"hilfe": [
"Könnten Sie mir einen Kostenvoranschlag machen?",
"Ist die Anfahrt …?",
"Lohnt sich das?"
],
"c": "Du bist die Partnerin von A und willst lieber eine neue Maschine kaufen.",
"wendung": "Die Maschine ist erst 3 Jahre alt – vielleicht gibt es noch Garantie."
},
{
"titel": "Schimmel!",
"bild": "bilder/dialog/wasserschaden-melden.jpg",
"a": "In deinem Schlafzimmer ist Schimmel. Du meldest es dem Vermieter.",
"b": "Du bist die Vermieterin und meinst: A lüftet zu wenig.",
"ziel": "Klar: Wer ist verantwortlich, was passiert jetzt?",
"hilfe": [
"Hiermit möchte ich … melden.",
"Ich lüfte jeden Tag.",
"Es sieht so aus, als ob …"
],
"c": "Du bist ein Gutachter und schaust dir die Wand an.",
"wendung": "Der Gutachter findet ein undichtes Rohr in der Wand."
},
{
"titel": "Dreck und Ärger",
"bild": "bilder/dialog/b2-handwerker-dreck.jpg",
"a": "Der Handwerker hat die Reparatur gemacht – aber die Wohnung ist voller Dreck.",
"b": "Du bist der Handwerker. Aufräumen gehört nicht zu deinem Job.",
"ziel": "Eine faire Lösung.",
"hilfe": [
"Ich hätte erwartet, dass …",
"Leider …",
"Die Rechnung ist …"
],
"c": "Du bist der Chef der Firma am Telefon.",
"wendung": "Der Teppich ist kaputt."
}
],
"fragen": [
{
"q": "Wie beschreibst du einem Handwerker ein Problem genau?",
"bsp": "Ich sage, <m>seit wann</m> es kaputt ist und <m>wann</m> das Problem auftritt – zum Beispiel nur morgens.",
"folge": [
"Machst du Fotos?",
"Was ist schwer zu erklären?"
],
"antw": [
"Ich sage, seit wann …",
"Das Problem tritt auf, wenn …",
"Schwer zu erklären ist …"
]
},
{
"q": "Bist du mit Handwerkern in Deutschland zufrieden?",
"bsp": "Meistens ja, aber man muss oft <m>lange auf einen Termin warten</m>.",
"folge": [
"Was war dein bestes Erlebnis?",
"Was ärgert dich?"
],
"antw": [
"Meistens …, aber …",
"Mein bestes Erlebnis …",
"Mich ärgert …"
]
},
{
"q": "Wer muss zahlen – Mieter oder Vermieter? Was weißt du darüber?",
"bsp": "Kleine Reparaturen zahlt oft der <m>Mieter</m>, große der Vermieter. Das steht im Mietvertrag.",
"folge": [
"Was steht in deinem Vertrag?",
"Gab es schon Streit?"
],
"antw": [
"Kleine Reparaturen …",
"Das steht …",
"Bei mir …"
]
}
],
"challenge": [
{
"frage": "Gib 90 Sekunden Tipps: Was macht man, wenn in der Mietwohnung etwas kaputt ist?",
"hilfe": [
"Zuerst …",
"Wichtig ist, dass …",
"Wenn der Vermieter nicht reagiert, …"
]
},
{
"frage": "Beschreib 90 Sekunden ganz genau ein technisches Problem (ausgedacht).",
"hilfe": [
"Es sieht so aus, als ob …",
"Das Problem tritt auf, wenn …",
"Ich habe schon versucht …"
]
}
],
"mission": {
"titel": "Deine Mission zu Hause",
"aufgaben": [
"Schau in deinen Mietvertrag: Was steht zu Kleinreparaturen? Bring es mit.",
"Schreib eine Mängelanzeige an deinen Vermieter (gern erfunden).",
"Frag einen Handwerker: „Könnten Sie mir vorher einen Kostenvoranschlag machen?“"
],
"satz": "Erzähl uns nächstes Mal: Was steht in deinem Vertrag?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Lohnt es sich heute noch, eine alte Heizung zu reparieren?",
"bsp": "<m>Wirtschaftlich betrachtet</m> ist eine neue Wärmepumpe langfristig günstiger – aber sie kostet erst einmal viel.",
"folge": [
"Was würdest du machen?",
"Wer sollte das bezahlen?"
],
"achtung": "<m>Wirtschaftlich betrachtet</m> + Verb auf Platz 2.",
"bild": "bilder/dialog/heizung-kaputt.jpg"
},
{
"f": "Die Arbeit ist schlecht gemacht. Was sagst du der Firma?",
"bsp": "<m>Die Arbeit wurde nicht fachgerecht ausgeführt.</m> <m>Ich mache hiermit von meinem Recht auf Nachbesserung Gebrauch.</m>",
"folge": [
"Welche Frist setzt du?",
"Was, wenn die Firma ablehnt?"
],
"achtung": "Passiv Präteritum: <m>wurde</m> ausgeführt.",
"bild": "bilder/dialog/b2-handwerker-dreck.jpg"
}
],
"dialog": [
{
"f": "Die Firma ist inzwischen insolvent. Was würdest du tun?",
"bsp": "<m>Ich würde</m> mich beraten lassen – vielleicht zahlt eine Versicherung.",
"folge": [
"Wer könnte helfen?",
"Was lernst du daraus?"
],
"achtung": "sich beraten <m>lassen</m>.",
"bild": "bilder/wort-ki/handwerker.webp"
}
],
"luecken": []
},
"titel": "Der Handwerker kommt",
"emoji": "🔧",
"intro": "Heizung kaputt, Wasserschaden, Termin mit dem Handwerker – so beschreibst du Probleme in der Wohnung.",
"titelBild": "bilder/wort-ki/handwerker.webp",
"titelZuruf": "Wo ist das Problem?",
"einstieg": {
"bild": "bilder/dialog/heizung-kaputt.jpg",
"frage": "Was machst du, wenn in der Wohnung etwas kaputt ist?",
"o": [
"Ich repariere es selbst",
"Ich rufe den Vermieter an",
"Ich warte erst mal"
],
"aufloesung": "Erzähl kurz: Was war bei dir zuletzt kaputt?"
},
"wortfeld": [
{
"w": "der Fachkräftemangel",
"bild": "bilder/wort-ki/handwerker.webp",
"bsp": "Der Fachkräftemangel im Handwerk wird immer größer."
},
{
"w": "die Instandhaltung",
"bild": "bilder/wort-ki/reparatur.webp",
"bsp": "Die Instandhaltung ist Pflicht des Vermieters."
},
{
"w": "die Gewährleistung",
"bild": "bilder/wort-ki/reparatur.webp",
"bsp": "Auf die Arbeit haben Sie zwei Jahre Gewährleistung."
},
{
"w": "die Nachbesserung",
"bild": "bilder/dialog/b2-handwerker-dreck.jpg",
"bsp": "Ich bestehe auf einer kostenlosen Nachbesserung."
},
{
"w": "die Sanierung",
"bild": "bilder/wort-ki/heizung.webp",
"bsp": "Die energetische Sanierung des Hauses dauert ein Jahr."
},
{
"w": "das Recht auf Reparatur",
"bild": "bilder/wort-ki/reparatur.webp",
"bsp": "Die EU stärkt das Recht auf Reparatur."
},
{
"w": "die Wärmepumpe",
"bild": "bilder/wort-ki/heizung.webp",
"bsp": "Die Wärmepumpe soll die alte Gasheizung ersetzen."
},
{
"w": "die Ausbildung",
"bild": "bilder/wort-ki/handwerker.webp",
"bsp": "Immer weniger junge Menschen machen eine Ausbildung im Handwerk."
}
],
"redemittel": [
{
"funktion": "Ansprüche geltend machen",
"farbe": "rot",
"items": [
{
"s": "<m>Ich mache hiermit von meinem Recht auf Nachbesserung Gebrauch.</m>",
"erkl": "Gewährleistung.",
"bsp": "Ich mache hiermit von meinem Recht auf Nachbesserung Gebrauch."
},
{
"s": "<m>Die Arbeit wurde nicht fachgerecht ausgeführt.</m>",
"erkl": "Qualität.",
"bsp": "Die Arbeit wurde nicht fachgerecht ausgeführt."
},
{
"s": "<m>Ich setze Ihnen eine Frist bis</m> …",
"erkl": "Frist.",
"bsp": "Ich setze Ihnen eine Frist bis zum 30. dieses Monats."
}
]
},
{
"funktion": "Als Handwerker",
"farbe": "gold",
"items": [
{
"s": "<m>Aus fachlicher Sicht</m> …",
"erkl": "Expertise.",
"bsp": "Aus fachlicher Sicht lohnt sich eine Reparatur nicht mehr."
},
{
"s": "<m>Ich kann Ihnen zusichern, dass</m> …",
"erkl": "Versprechen.",
"bsp": "Ich kann Ihnen zusichern, dass wir das kostenlos beheben."
},
{
"s": "<m>Das liegt außerhalb unseres Verantwortungsbereichs.</m>",
"erkl": "Grenze.",
"bsp": "Der Wasserschaden im Keller liegt außerhalb unseres Verantwortungsbereichs."
}
]
},
{
"funktion": "Abwägen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wirtschaftlich betrachtet</m> …",
"erkl": "Kosten-Perspektive.",
"bsp": "Wirtschaftlich betrachtet ist eine neue Heizung sinnvoller."
},
{
"s": "<m>Hinzu kommt, dass</m> …",
"erkl": "Weiteres Argument.",
"bsp": "Hinzu kommt, dass die Ersatzteile kaum noch erhältlich sind."
},
{
"s": "<m>Auf lange Sicht</m> …",
"erkl": "Langfristig.",
"bsp": "Auf lange Sicht spart die Wärmepumpe Geld."
}
]
},
{
"funktion": "Debattieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Es ist paradox, dass</m> …",
"erkl": "Widerspruch zeigen.",
"bsp": "Es ist paradox, dass Handwerker gesucht werden, aber alle studieren wollen."
},
{
"s": "<m>Man müsste</m> … <m>aufwerten.</m>",
"erkl": "Forderung.",
"bsp": "Man müsste die duale Ausbildung gesellschaftlich aufwerten."
},
{
"s": "<m>Daraus folgt, dass</m> …",
"erkl": "Schluss.",
"bsp": "Daraus folgt, dass wir mehr in Ausbildung investieren müssen."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Die Arbeit",
"nomen"
],
[
"wurde",
"verb"
],
[
"nicht",
""
],
[
"fachgerecht",
""
],
[
"ausgeführt.",
"verb"
]
],
"regel": "Passiv Präteritum."
},
{
"satz": [
[
"Es ist paradox,",
"pron"
],
[
"dass",
"pron"
],
[
"Handwerker",
"nomen"
],
[
"gesucht",
""
],
[
"werden.",
"verb"
]
],
"regel": "Passiv im dass-Satz."
}
],
"saetze": [
{
"teile": [
[
"Ich kann Ihnen zusichern,",
"pron"
],
[
"dass",
"pron"
],
[
"wir",
"nomen"
],
[
"das",
""
],
[
"beheben.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Hinzu kommt,",
"pron"
],
[
"dass",
"pron"
],
[
"Ersatzteile",
"nomen"
],
[
"kaum",
""
],
[
"erhältlich sind.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Auf lange Sicht",
"pron"
],
[
"spart",
"verb"
],
[
"die Wärmepumpe",
"nomen"
],
[
"Geld.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Man",
"nomen"
],
[
"müsste",
"verb"
],
[
"die Ausbildung",
""
],
[
"aufwerten.",
"verb"
]
],
"hilfe": "Konjunktiv II"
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
"situation": "Eine Eigentümerin diskutiert mit einem Heizungsbauer über die alte Gasheizung.",
"zeilen": [
{
"wer": "A",
"t": "Die Heizung ist schon wieder ausgefallen. Lohnt sich eine Reparatur noch?"
},
{
"wer": "B",
"t": "<m>Aus fachlicher Sicht</m> eher nicht. Die Anlage ist 28 Jahre alt. <m>Hinzu kommt, dass</m> Ersatzteile kaum noch erhältlich sind."
},
{
"wer": "A",
"t": "Eine Wärmepumpe ist aber sehr teuer."
},
{
"wer": "B",
"t": "Kurzfristig ja. <m>Auf lange Sicht</m> sparen Sie aber Heizkosten, und es gibt Förderung."
},
{
"wer": "A",
"t": "<m>Wirtschaftlich betrachtet</m> klingt das sinnvoll. Wie lange müsste ich warten?"
},
{
"wer": "B",
"t": "Ehrlich gesagt: vier Monate. Wir finden einfach keine Fachkräfte."
},
{
"wer": "A",
"t": "<m>Es ist paradox, dass</m> alle über Klimaschutz reden, aber niemand die Wärmepumpen einbauen kann."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Die Arbeit wurde nicht ___ ausgeführt.",
"loes": "fachgerecht"
},
{
"wer": "A",
"t": "Ich mache von meinem Recht auf ___ Gebrauch.",
"loes": "Nachbesserung"
},
{
"wer": "A",
"t": "Ich setze Ihnen eine ___ bis zum 30.",
"loes": "Frist"
},
{
"wer": "B",
"t": "Aus ___ Sicht lohnt sich das nicht.",
"loes": "fachlicher"
},
{
"wer": "B",
"t": "Auf lange ___ sparen Sie Geld.",
"loes": "Sicht"
},
{
"wer": "A",
"t": "Es ist ___, dass Handwerker fehlen, aber alle studieren.",
"loes": "paradox"
}
]
},
"wassagen": [
{
"situation": "Die Reparatur vor drei Monaten hält nicht. Du willst, dass der Handwerker kostenlos nachbessert.",
"o": [
"„Machen Sie das nochmal, aber gratis!“",
"„Ich mache hiermit von meinem Recht auf Nachbesserung Gebrauch.“",
"„Schade.“"
],
"r": 1,
"warum": "Gewährleistung = gesetzliches Recht."
},
{
"situation": "Als Handwerker willst du sagen, dass etwas nicht deine Aufgabe ist.",
"o": [
"„Nicht mein Problem.“",
"„Das liegt außerhalb unseres Verantwortungsbereichs.“",
"„Keine Lust.“"
],
"r": 1,
"warum": "Professionell abgrenzen."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die Nachbesserung",
"bild": "bilder/dialog/b2-handwerker-dreck.jpg",
"a": "Dein neues Bad ist undicht – nach zwei Monaten.",
"b": "Du bist Chef der Handwerksfirma und meinst: A hat falsch geputzt.",
"ziel": "Klärung der Verantwortung und ein Plan.",
"hilfe": [
"Die Arbeit wurde nicht fachgerecht ausgeführt.",
"Ich mache von meinem Recht … Gebrauch.",
"Aus fachlicher Sicht …"
],
"c": "Du bist ein unabhängiger Sachverständiger.",
"wendung": "Der Sachverständige findet: Beide haben ein bisschen recht."
},
{
"titel": "Heizungstausch in der WEG",
"bild": "bilder/wort-ki/heizung.webp",
"a": "Du willst als Eigentümerin eine Wärmepumpe für das ganze Haus.",
"b": "Du bist Eigentümer und findest das viel zu teuer.",
"ziel": "Eine Abstimmung mit Begründung.",
"hilfe": [
"Wirtschaftlich betrachtet …",
"Auf lange Sicht …",
"Hinzu kommt, dass …"
],
"c": "Du leitest die Eigentümerversammlung.",
"wendung": "Die Förderung endet in drei Monaten."
},
{
"titel": "Podium: Rettet das Handwerk!",
"bild": "bilder/wort-ki/handwerker.webp",
"a": "Du bist Handwerksmeisterin und findest keinen Nachwuchs.",
"b": "Du bist Bildungsforscher und siehst die Gründe in der Schule.",
"ziel": "Konkrete Ideen gegen den Fachkräftemangel.",
"hilfe": [
"Es ist paradox, dass …",
"Man müsste … aufwerten.",
"Daraus folgt, dass …"
],
"c": "Du bist eine Schülerin, die überlegt, was sie werden soll.",
"wendung": "C fragt: Was verdiene ich als Elektrikerin?"
}
],
"fragen": [
{
"q": "Warum gibt es in Deutschland so wenige Handwerker – und was müsste sich ändern?",
"bsp": "<m>Das liegt nicht zuletzt daran, dass</m> viele junge Leute lieber studieren. Handwerk müsste mehr Ansehen bekommen.",
"folge": [
"Wie ist es in deinem Land?",
"Würdest du ein Handwerk lernen?"
],
"antw": [
"Das liegt nicht zuletzt daran, dass …",
"Es müsste …",
"In meinem Land …"
]
},
{
"q": "Sollten Eigentümer gezwungen werden, alte Heizungen zu ersetzen?",
"bsp": "<m>Wirtschaftlich betrachtet</m> ist das für viele kaum bezahlbar – ohne Förderung geht es nicht.",
"folge": [
"Was ist fair?",
"Wer sollte zahlen?"
],
"antw": [
"Wirtschaftlich betrachtet …",
"Fair wäre …",
"Ohne …"
]
},
{
"q": "Wie gehst du vor, wenn eine Reparatur schlecht gemacht wurde?",
"bsp": "Ich dokumentiere alles mit Fotos und <m>setze eine Frist</m> zur Nachbesserung.",
"folge": [
"Hast du so etwas erlebt?",
"Wann holst du einen Anwalt?"
],
"antw": [
"Ich dokumentiere …",
"Ich setze …",
"Einen Anwalt hole ich, wenn …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden die Vor- und Nachteile einer Wärmepumpe.",
"hilfe": [
"Kurzfristig …",
"Auf lange Sicht …",
"Hinzu kommt, dass …"
]
},
{
"frage": "Halte 90 Sekunden eine Rede für den Tag des Handwerks.",
"hilfe": [
"Ohne Handwerk …",
"Es ist paradox …",
"Deshalb …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Lies über das Heizungsgesetz oder Förderungen und fass das Wichtigste zusammen.",
"Formuliere eine Nachbesserungs-Aufforderung mit Frist (gern erfunden).",
"Frag einen Handwerker oder Bekannten nach seinem Beruf – auf Deutsch."
],
"satz": "Erzähl uns nächstes Mal: Was hast du erfahren?"
}
}
},
"sp-buero": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie war dein Wochenende?",
"bsp": "<m>Mein Wochenende war</m> schön. Ich war mit Freunden im Park.",
"folge": [
"Und deins?",
"Was machst du nächstes Wochenende?"
],
"achtung": "Perfekt / Präteritum: ich <m>war</m> …",
"bild": "bilder/dialog/meeting.jpg"
},
{
"f": "Der Drucker funktioniert nicht. Wen fragst du und wie?",
"bsp": "Ich frage eine Kollegin: <m>Kannst du mir kurz helfen?</m> <m>Wie funktioniert der Drucker?</m>",
"folge": [
"Duzt ihr euch im Büro?",
"Wen fragst du sonst?"
],
"achtung": "Kollegen oft <m>du</m>, Chef oft <m>Sie</m>.",
"bild": "bilder/dialog/neue-kollegin-zeigen.jpg"
}
],
"dialog": [
{
"f": "Du brauchst schon nächste Woche Urlaub. Wie fragst du deinen Chef?",
"bsp": "<m>Haben Sie kurz Zeit?</m> <m>Ich möchte gern</m> nächste Woche <m>Urlaub nehmen</m>.",
"folge": [
"Was sagt der Chef?",
"Wann fragst du normalerweise?"
],
"achtung": "Chef: <m>Sie</m>.",
"bild": "bilder/wort-ki/buero.webp"
}
],
"luecken": []
},
"titel": "Im Büro",
"emoji": "💼",
"intro": "Kollegen begrüßen, um Hilfe bitten, im Meeting mitreden, Urlaub beantragen – Deutsch für den Arbeitsalltag.",
"titelBild": "bilder/wort-ki/buero.webp",
"titelZuruf": "Guten Morgen, alle zusammen!",
"einstieg": {
"bild": "bilder/dialog/meeting.jpg",
"frage": "Was ist für dich auf Deutsch bei der Arbeit am schwierigsten?",
"o": [
"Meetings",
"Telefonieren",
"Small Talk"
],
"aufloesung": "Erzähl kurz: Wo und als was arbeitest du?"
},
"wortfeld": [
{
"w": "das Büro",
"bild": "bilder/wort-ki/buero.webp",
"bsp": "Mein Büro ist im dritten Stock."
},
{
"w": "die Kollegin",
"bild": "bilder/wort/kollegin.jpg",
"bsp": "Meine Kollegin hilft mir oft."
},
{
"w": "der Chef",
"bild": "bilder/wort/chef.jpg",
"bsp": "Der Chef ist heute im Homeoffice."
},
{
"w": "die Besprechung",
"bild": "bilder/wort-ki/besprechung.webp",
"bsp": "Die Besprechung beginnt um 10 Uhr."
},
{
"w": "der Urlaubsantrag",
"bild": "bilder/wort-ki/urlaubsantrag.webp",
"bsp": "Ich stelle einen Urlaubsantrag für August."
},
{
"w": "die Krankmeldung",
"bild": "bilder/wort/krankmeldung.jpg",
"bsp": "Ich schicke meine Krankmeldung an die Personalabteilung."
},
{
"w": "die Aufgabe",
"bild": "bilder/dialog/hilfe-buero.jpg",
"bsp": "Ich habe heute viele Aufgaben."
},
{
"w": "die Pause",
"bild": "bilder/dialog/neue-kollegin-zeigen.jpg",
"bsp": "Wir machen um 12 Uhr Mittagspause."
}
],
"redemittel": [
{
"funktion": "Small Talk",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wie war dein Wochenende?</m>",
"erkl": "Montagmorgen.",
"bsp": "Guten Morgen! Wie war dein Wochenende?"
},
{
"s": "<m>Gehst du mit in die Kantine?</m>",
"erkl": "Mittagspause.",
"bsp": "Gehst du mit in die Kantine?"
},
{
"s": "<m>Schönen Feierabend!</m>",
"erkl": "Am Ende des Tages.",
"bsp": "Tschüss, schönen Feierabend!"
}
]
},
{
"funktion": "Um Hilfe bitten",
"farbe": "gold",
"items": [
{
"s": "<m>Kannst du mir kurz helfen?</m>",
"erkl": "Hilfe.",
"bsp": "Entschuldigung, kannst du mir kurz helfen?"
},
{
"s": "<m>Wie funktioniert</m> der Drucker?",
"erkl": "Technik.",
"bsp": "Wie funktioniert das neue Programm?"
},
{
"s": "<m>Wo finde ich</m> …?",
"erkl": "Etwas suchen.",
"bsp": "Wo finde ich die Formulare?"
}
]
},
{
"funktion": "Mit dem Chef sprechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Haben Sie kurz Zeit?</m>",
"erkl": "Gespräch.",
"bsp": "Frau Berger, haben Sie kurz Zeit?"
},
{
"s": "<m>Ich möchte gern Urlaub nehmen.</m>",
"erkl": "Urlaub.",
"bsp": "Ich möchte gern vom 5. bis 16. August Urlaub nehmen."
},
{
"s": "<m>Ich bin heute leider krank.</m>",
"erkl": "Krankmeldung.",
"bsp": "Ich bin heute leider krank und komme nicht."
}
]
},
{
"funktion": "In der Besprechung",
"farbe": "rot",
"items": [
{
"s": "<m>Ich habe eine Frage.</m>",
"erkl": "Sich melden.",
"bsp": "Entschuldigung, ich habe eine Frage."
},
{
"s": "<m>Das sehe ich auch so.</m>",
"erkl": "Zustimmen.",
"bsp": "Das sehe ich auch so."
},
{
"s": "<m>Ich bin nicht sicher, ob</m> …",
"erkl": "Vorsichtig.",
"bsp": "Ich bin nicht sicher, ob das bis Freitag klappt."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Kannst",
"verb"
],
[
"du",
"nomen"
],
[
"mir",
""
],
[
"kurz",
""
],
[
"helfen?",
"verb"
]
],
"regel": "Modalverb zuerst, Infinitiv am Ende."
},
{
"satz": [
[
"Ich",
"nomen"
],
[
"möchte",
"verb"
],
[
"im August",
""
],
[
"Urlaub",
""
],
[
"nehmen.",
"verb"
]
],
"regel": "möchte + Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Wie",
"pron"
],
[
"war",
"verb"
],
[
"dein Wochenende?",
"nomen"
]
],
"hilfe": "W-Frage"
},
{
"teile": [
[
"Wo",
"pron"
],
[
"finde",
"verb"
],
[
"ich",
"nomen"
],
[
"die Formulare?",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"bin",
"verb"
],
[
"heute",
""
],
[
"leider",
""
],
[
"krank.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Die Besprechung",
"nomen"
],
[
"beginnt",
"verb"
],
[
"um 10 Uhr.",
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
"situation": "Amira ist neu im Büro.",
"zeilen": [
{
"wer": "A",
"t": "Guten Morgen! Ich bin Amira, ich bin neu hier."
},
{
"wer": "B",
"t": "Herzlich willkommen! Ich bin Tom. <m>Wie war dein Wochenende?</m>"
},
{
"wer": "A",
"t": "Gut, danke! Tom, <m>kannst du mir kurz helfen?</m> <m>Wie funktioniert</m> der Drucker?"
},
{
"wer": "B",
"t": "Klar, du brauchst eine Karte. Ich zeige es dir."
},
{
"wer": "C",
"t": "Amira, die Besprechung beginnt in fünf Minuten."
},
{
"wer": "A",
"t": "Danke! … Frau Berger, <m>haben Sie kurz Zeit?</m> <m>Ich möchte gern</m> im Oktober eine Woche <m>Urlaub nehmen.</m>"
},
{
"wer": "C",
"t": "Kein Problem – stellen Sie bitte einen Urlaubsantrag."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "B",
"t": "Wie war dein ___?",
"loes": "Wochenende"
},
{
"wer": "A",
"t": "Kannst du mir kurz ___?",
"loes": "helfen"
},
{
"wer": "A",
"t": "Wo ___ ich die Formulare?",
"loes": "finde"
},
{
"wer": "A",
"t": "Ich möchte gern ___ nehmen.",
"loes": "Urlaub"
},
{
"wer": "C",
"t": "Die ___ beginnt um 10 Uhr.",
"loes": "Besprechung"
},
{
"wer": "B",
"t": "Schönen ___!",
"loes": "Feierabend"
}
],
"woerter": [
"Wochenende",
"helfen",
"finde",
"Urlaub",
"Besprechung",
"Feierabend"
]
},
"wassagen": [
{
"situation": "Du bist krank und rufst morgens deine Chefin an.",
"o": [
"„Ich komme nicht.“",
"„Guten Morgen, ich bin heute leider krank und komme nicht. Ich gehe zum Arzt.“",
"„Krank.“"
],
"r": 1,
"warum": "Kurz informieren – Details zur Krankheit muss man nicht sagen."
},
{
"situation": "In der Besprechung verstehst du etwas nicht.",
"o": [
"„Entschuldigung, ich habe eine Frage.“",
"Nichts sagen.",
"„Was soll das?“"
],
"r": 0,
"warum": "Fragen zeigt Interesse."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Der erste Tag",
"bild": "bilder/dialog/neue-kollegin-zeigen.jpg",
"a": "Du bist neu im Büro und hast viele Fragen.",
"b": "Du arbeitest schon lange hier und zeigst A alles (Kantine, Drucker, Büro).",
"ziel": "A kennt die wichtigsten Dinge und Personen.",
"hilfe": [
"Ich bin neu hier.",
"Wo finde ich …?",
"Wie funktioniert …?",
"Gehst du mit in die Kantine?"
],
"beispiel": [
{
"wer": "A",
"t": "Hallo, ich bin neu hier."
},
{
"wer": "B",
"t": "Willkommen! Ich zeige dir alles."
},
{
"wer": "A",
"t": "Danke! Wo finde ich die Kantine?"
},
{
"wer": "B",
"t": "Im Erdgeschoss."
}
],
"c": "Du bist die Chefin und begrüßt A.",
"wendung": "A soll heute schon eine Präsentation machen."
},
{
"titel": "Urlaub beantragen",
"bild": "bilder/wort-ki/urlaubsantrag.webp",
"a": "Du möchtest im Dezember zwei Wochen Urlaub.",
"b": "Du bist der Chef. Im Dezember ist viel Arbeit.",
"ziel": "Eine Lösung für beide.",
"hilfe": [
"Haben Sie kurz Zeit?",
"Ich möchte gern Urlaub nehmen.",
"Geht es auch …?",
"Wir können tauschen."
],
"c": "Du bist eine Kollegin und willst auch im Dezember Urlaub.",
"wendung": "Die Flüge von A sind schon gebucht."
},
{
"titel": "Hilfe, der Computer!",
"bild": "bilder/dialog/hilfe-buero.jpg",
"a": "Dein Computer funktioniert nicht und du hast um 11 Uhr eine Deadline.",
"b": "Du arbeitest in der IT.",
"ziel": "A schafft die Deadline.",
"hilfe": [
"Kannst du mir kurz helfen?",
"Mein Computer …",
"Ich bin nicht sicher, ob …"
],
"c": "Du bist ein Kollege und bietest deinen Laptop an.",
"wendung": "Das Passwort von A ist abgelaufen."
}
],
"fragen": [
{
"q": "Was arbeitest du – oder was möchtest du arbeiten?",
"bsp": "Ich arbeite als <m>Verkäuferin</m> in einem Supermarkt. Später möchte ich im Büro arbeiten.",
"folge": [
"Was machst du dort genau?",
"Was gefällt dir?"
],
"antw": [
"Ich arbeite als …",
"Ich möchte …",
"Mir gefällt …"
]
},
{
"q": "Worüber sprichst du mit Kollegen in der Pause?",
"bsp": "Wir sprechen über das <m>Wochenende</m>, über Essen und manchmal über den Chef.",
"folge": [
"Duzt ihr euch?",
"Isst du mit Kollegen?"
],
"antw": [
"Wir sprechen über …",
"Wir duzen / siezen uns.",
"In der Pause …"
]
},
{
"q": "Wie sagst du deinem Chef, dass du krank bist?",
"bsp": "Ich rufe morgens an: „<m>Ich bin heute leider krank.</m> Ich bringe die Krankmeldung.“",
"folge": [
"Rufst du an oder schreibst du?",
"Wie ist das in deinem Land?"
],
"antw": [
"Ich rufe an und sage: …",
"Ich schreibe …",
"In meinem Land …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von deinem Job.",
"hilfe": [
"Ich arbeite als …",
"Ich mache jeden Tag …",
"Mir gefällt …",
"Nicht so toll …"
]
},
{
"frage": "Stell dich am ersten Tag dem Team vor.",
"hilfe": [
"Ich heiße …",
"Ich komme aus …",
"Ich mache hier …",
"Ich freue mich …"
]
}
],
"mission": {
"titel": "Deine Mission bei der Arbeit",
"aufgaben": [
"Frag eine Kollegin auf Deutsch: „Wie war dein Wochenende?“",
"Bitte jemanden um Hilfe: „Kannst du mir kurz helfen?“",
"Sag am Ende des Tages: „Schönen Feierabend!“"
],
"satz": "Erzähl uns nächstes Mal: Wie haben deine Kollegen reagiert?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie sagst du im Meeting deine Meinung, wenn du anderer Meinung bist?",
"bsp": "<m>Darf ich kurz etwas ergänzen?</m> <m>Ich sehe das etwas anders, weil</m> der Termin zu knapp ist.",
"folge": [
"Fällt dir das leicht?",
"Wie ist das in deinem Land?"
],
"achtung": "weil → Verb am Ende.",
"bild": "bilder/dialog/meeting.jpg"
},
{
"f": "Du hast zu viele Aufgaben. Wie sagst du höflich Nein?",
"bsp": "<m>Das schaffe ich bis Freitag leider nicht, weil</m> ich noch das Projekt habe. <m>Was hat gerade Priorität?</m>",
"folge": [
"Sagst du oft Nein?",
"Wer entscheidet die Priorität?"
],
"achtung": "erst Grund, dann Frage.",
"bild": "bilder/wort-ki/besprechung.webp"
}
],
"dialog": [
{
"f": "Am Freitag ist die Präsentation nicht fertig. Was sagst du?",
"bsp": "Es tut mir leid. Ich brauche noch einen Tag. <m>Könnte</m> ich sie am Montag schicken?",
"folge": [
"Wie reagiert die Chefin?",
"Wie planst du das nächste Mal?"
],
"achtung": "<m>Könnte</m> ich … = höflich bitten.",
"bild": "bilder/wort-ki/buero.webp"
}
],
"luecken": []
},
"titel": "Im Büro",
"emoji": "💼",
"intro": "Kollegen begrüßen, um Hilfe bitten, im Meeting mitreden, Urlaub beantragen – Deutsch für den Arbeitsalltag.",
"titelBild": "bilder/wort-ki/buero.webp",
"titelZuruf": "Guten Morgen, alle zusammen!",
"einstieg": {
"bild": "bilder/dialog/meeting.jpg",
"frage": "Was ist für dich auf Deutsch bei der Arbeit am schwierigsten?",
"o": [
"Meetings",
"Telefonieren",
"Small Talk"
],
"aufloesung": "Erzähl kurz: Wo und als was arbeitest du?"
},
"wortfeld": [
{
"w": "die Deadline",
"bild": "bilder/dialog/hilfe-buero.jpg",
"bsp": "Die Deadline für das Projekt ist Freitag."
},
{
"w": "die Tagesordnung",
"bild": "bilder/dialog/meeting.jpg",
"bsp": "Was steht heute auf der Tagesordnung?"
},
{
"w": "das Feedback",
"bild": "bilder/wort/chef.jpg",
"bsp": "Ich bekomme regelmäßig Feedback von meiner Chefin."
},
{
"w": "die Überstunden",
"bild": "bilder/wort-ki/buero.webp",
"bsp": "Diesen Monat habe ich 15 Überstunden gemacht."
},
{
"w": "das Homeoffice",
"bild": "bilder/wort-ki/buero.webp",
"bsp": "Zwei Tage pro Woche arbeite ich im Homeoffice."
},
{
"w": "delegieren",
"bild": "bilder/wort-ki/besprechung.webp",
"bsp": "Gute Chefs können Aufgaben delegieren."
},
{
"w": "die Zuständigkeit",
"bild": "bilder/wort/kollegin.jpg",
"bsp": "Das liegt nicht in meiner Zuständigkeit."
},
{
"w": "die Gehaltserhöhung",
"bild": "bilder/wort/chef.jpg",
"bsp": "Ich möchte über eine Gehaltserhöhung sprechen."
}
],
"redemittel": [
{
"funktion": "Im Meeting mitreden",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Darf ich kurz etwas ergänzen?</m>",
"erkl": "Sich einbringen.",
"bsp": "Darf ich kurz etwas ergänzen?"
},
{
"s": "<m>Ich sehe das etwas anders, weil</m> …",
"erkl": "Widersprechen.",
"bsp": "Ich sehe das etwas anders, weil wir zu wenig Zeit haben."
},
{
"s": "<m>Um noch einmal auf</m> … <m>zurückzukommen</m>",
"erkl": "Thema zurückholen.",
"bsp": "Um noch einmal auf das Budget zurückzukommen …"
}
]
},
{
"funktion": "Grenzen setzen",
"farbe": "rot",
"items": [
{
"s": "<m>Das schaffe ich bis Freitag leider nicht, weil</m> …",
"erkl": "Nein sagen.",
"bsp": "Das schaffe ich bis Freitag leider nicht, weil ich noch das andere Projekt habe."
},
{
"s": "<m>Was hat gerade Priorität?</m>",
"erkl": "Priorität klären.",
"bsp": "Was hat gerade Priorität – A oder B?"
},
{
"s": "<m>Dafür ist eigentlich</m> … <m>zuständig.</m>",
"erkl": "Zuständigkeit.",
"bsp": "Dafür ist eigentlich die Buchhaltung zuständig."
}
]
},
{
"funktion": "Feedback geben und nehmen",
"farbe": "gold",
"items": [
{
"s": "<m>Mir ist aufgefallen, dass</m> …",
"erkl": "Feedback einleiten.",
"bsp": "Mir ist aufgefallen, dass die Berichte oft zu spät kommen."
},
{
"s": "<m>Danke für das Feedback. Ich werde</m> …",
"erkl": "Feedback annehmen.",
"bsp": "Danke für das Feedback. Ich werde in Zukunft früher Bescheid geben."
},
{
"s": "<m>Könntest du mir ein Beispiel geben?</m>",
"erkl": "Konkret machen.",
"bsp": "Könntest du mir ein Beispiel geben?"
}
]
},
{
"funktion": "Mit dem Chef verhandeln",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich würde gern über</m> … <m>sprechen.</m>",
"erkl": "Thema setzen.",
"bsp": "Ich würde gern über meine Entwicklung sprechen."
},
{
"s": "<m>In den letzten Monaten habe ich</m> …",
"erkl": "Leistung zeigen.",
"bsp": "In den letzten Monaten habe ich zwei Projekte erfolgreich abgeschlossen."
},
{
"s": "<m>Wäre es möglich,</m> … <m>?</m>",
"erkl": "Wunsch.",
"bsp": "Wäre es möglich, einen Tag mehr im Homeoffice zu arbeiten?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Das schaffe ich leider nicht,",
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
"noch ein anderes Projekt",
""
],
[
"habe.",
"verb"
]
],
"regel": "weil: Verb am Ende."
},
{
"satz": [
[
"Wäre",
"verb"
],
[
"es",
"nomen"
],
[
"möglich,",
"pron"
],
[
"im Homeoffice",
""
],
[
"zu arbeiten?",
"verb"
]
],
"regel": "Konjunktiv II + zu-Infinitiv."
}
],
"saetze": [
{
"teile": [
[
"Darf",
"verb"
],
[
"ich",
"nomen"
],
[
"kurz",
""
],
[
"etwas",
""
],
[
"ergänzen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Was",
"pron"
],
[
"hat",
"verb"
],
[
"gerade",
""
],
[
"Priorität?",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Mir ist aufgefallen,",
"pron"
],
[
"dass",
"pron"
],
[
"die Berichte",
"nomen"
],
[
"zu spät",
""
],
[
"kommen.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"werde",
"verb"
],
[
"früher",
""
],
[
"Bescheid",
""
],
[
"geben.",
"verb"
]
],
"hilfe": "Futur"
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
"situation": "Im Teammeeting gibt es zu viele Aufgaben.",
"zeilen": [
{
"wer": "C",
"t": "Lukas, kannst du bis Freitag auch noch die Präsentation machen?"
},
{
"wer": "A",
"t": "<m>Das schaffe ich bis Freitag leider nicht, weil</m> ich noch den Kundenbericht fertig machen muss. <m>Was hat gerade Priorität?</m>"
},
{
"wer": "C",
"t": "Hm, der Bericht."
},
{
"wer": "B",
"t": "<m>Darf ich kurz etwas ergänzen?</m> Ich könnte die Präsentation übernehmen."
},
{
"wer": "A",
"t": "Super, danke! Ich gebe dir meine Notizen."
},
{
"wer": "C",
"t": "Gut. <m>Um noch einmal auf</m> das Budget <m>zurückzukommen</m> – wer kümmert sich darum?"
},
{
"wer": "A",
"t": "<m>Dafür ist eigentlich</m> die Buchhaltung <m>zuständig.</m> Ich schreibe Frau Klein eine Mail."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Darf ich kurz etwas ___?",
"loes": "ergänzen"
},
{
"wer": "A",
"t": "Ich sehe das etwas ___, weil …",
"loes": "anders"
},
{
"wer": "A",
"t": "Was hat gerade ___?",
"loes": "Priorität"
},
{
"wer": "A",
"t": "Dafür ist eigentlich die IT ___.",
"loes": "zuständig"
},
{
"wer": "A",
"t": "Danke für das ___.",
"loes": "Feedback"
},
{
"wer": "A",
"t": "Ich würde gern über eine ___ sprechen.",
"loes": "Gehaltserhöhung"
}
],
"woerter": [
"ergänzen",
"anders",
"Priorität",
"zuständig",
"Feedback",
"Gehaltserhöhung"
]
},
"wassagen": [
{
"situation": "Dein Chef gibt dir noch eine Aufgabe. Du hast schon zu viel.",
"o": [
"„Nein!“",
"„Das schaffe ich bis Freitag leider nicht, weil … Was hat gerade Priorität?“",
"„Okay.“ (und dann Überstunden)"
],
"r": 1,
"warum": "Nein sagen + Priorität klären."
},
{
"situation": "Im Meeting willst du etwas sagen, aber alle reden.",
"o": [
"„Darf ich kurz etwas ergänzen?“",
"Laut dazwischenrufen.",
"Gar nichts sagen."
],
"r": 0,
"warum": "Höflich, aber hörbar."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Zu viel Arbeit",
"bild": "bilder/wort-ki/besprechung.webp",
"a": "Du hast zu viele Aufgaben und machst jeden Tag Überstunden.",
"b": "Du bist die Chefin und brauchst alles bis Ende des Monats.",
"ziel": "Eine neue Verteilung der Aufgaben.",
"hilfe": [
"Das schaffe ich leider nicht, weil …",
"Was hat gerade Priorität?",
"Wäre es möglich, …?"
],
"c": "Du bist ein Kollege und hättest etwas Zeit.",
"wendung": "Ein großer Kunde ruft an und braucht sofort etwas."
},
{
"titel": "Das Feedbackgespräch",
"bild": "bilder/wort/chef.jpg",
"a": "Du bekommst Feedback von deinem Chef – teilweise kritisch.",
"b": "Du bist der Chef und gibst Lob und Kritik.",
"ziel": "Klare Ziele für die nächsten Monate.",
"hilfe": [
"Mir ist aufgefallen, dass …",
"Könnten Sie mir ein Beispiel geben?",
"Danke für das Feedback. Ich werde …"
],
"c": "Du bist von der Personalabteilung und machst Notizen.",
"wendung": "A möchte am Ende über eine Gehaltserhöhung sprechen."
},
{
"titel": "Homeoffice-Streit",
"bild": "bilder/wort-ki/buero.webp",
"a": "Du willst drei Tage Homeoffice pro Woche.",
"b": "Du bist die Teamleiterin und willst alle im Büro.",
"ziel": "Eine faire Regel.",
"hilfe": [
"Ich würde gern über … sprechen.",
"Ich sehe das etwas anders, weil …",
"Wäre es möglich …?"
],
"c": "Du bist ein Kollege mit Kindern, der auch mehr Homeoffice will.",
"wendung": "Die Firma will Büroflächen sparen."
}
],
"fragen": [
{
"q": "Was ist in deutschen Büros anders als in deinem Land?",
"bsp": "Hier ist man sehr <m>pünktlich</m> und die Meetings haben eine feste Tagesordnung.",
"folge": [
"Was gefällt dir?",
"Was ist schwierig?"
],
"antw": [
"Hier ist man …",
"Bei uns …",
"Schwierig ist …"
]
},
{
"q": "Wie sagst du Nein, wenn du zu viel Arbeit hast?",
"bsp": "Ich sage: „<m>Das schaffe ich bis Freitag leider nicht, weil</m> …“ und frage, was wichtiger ist.",
"folge": [
"Fällt dir das leicht?",
"Wie reagiert dein Chef?"
],
"antw": [
"Ich sage: …",
"Ich frage, …",
"Mein Chef …"
]
},
{
"q": "Homeoffice oder Büro – was ist dir lieber?",
"bsp": "Mir ist ein <m>Mix</m> lieber: zwei Tage zu Hause, drei Tage im Büro.",
"folge": [
"Was ist der Vorteil?",
"Was fehlt dir im Homeoffice?"
],
"antw": [
"Mir ist … lieber.",
"Der Vorteil ist …",
"Mir fehlt …"
]
}
],
"challenge": [
{
"frage": "Gib 90 Sekunden Tipps für Meetings auf Deutsch.",
"hilfe": [
"Wichtig ist …",
"Man sollte …",
"Wenn man etwas nicht versteht, …"
]
},
{
"frage": "Überzeuge 90 Sekunden deine Chefin, dass du mehr Homeoffice brauchst.",
"hilfe": [
"In den letzten Monaten habe ich …",
"Außerdem …",
"Wäre es möglich …?"
]
}
],
"mission": {
"titel": "Deine Mission bei der Arbeit",
"aufgaben": [
"Sag in einem Meeting einmal: „Darf ich kurz etwas ergänzen?“",
"Schreib eine höfliche Mail auf Deutsch, in der du eine Frist verschiebst.",
"Gib einem Kollegen ein positives Feedback auf Deutsch."
],
"satz": "Erzähl uns nächstes Mal: Wie lief es?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie gehst du mit Lästereien im Team um?",
"bsp": "<m>Ich würde es begrüßen, wenn du so etwas künftig direkt mit mir besprichst.</m>",
"folge": [
"Sprichst du Konflikte direkt an?",
"Wann holst du die Chefin dazu?"
],
"achtung": "<m>wenn</m> → Verb am Ende.",
"bild": "bilder/dialog/meeting.jpg"
},
{
"f": "Ein Meeting dreht sich im Kreis. Was sagst du?",
"bsp": "<m>Lassen Sie uns zunächst festhalten, worin wir uns einig sind.</m> <m>Wer übernimmt bis wann</m> was?",
"folge": [
"Moderierst du gern?",
"Was macht ein gutes Meeting aus?"
],
"achtung": "zusammenfassen + Verantwortung klären.",
"bild": "bilder/dialog/c1-kollege-laestert.jpg"
}
],
"dialog": [
{
"f": "Der Kollege lästert eine Woche später wieder. Was jetzt?",
"bsp": "<m>Ich möchte etwas ansprechen, das mich schon länger beschäftigt.</m> Jetzt würde ich auch die Teamleitung einbeziehen.",
"folge": [
"War das richtig?",
"Was wäre deine Grenze?"
],
"achtung": "Relativsatz: <m>das</m> mich … <m>beschäftigt</m>.",
"bild": "bilder/wort-ki/buero.webp"
}
],
"luecken": []
},
"titel": "Im Büro",
"emoji": "💼",
"intro": "Kollegen begrüßen, um Hilfe bitten, im Meeting mitreden, Urlaub beantragen – Deutsch für den Arbeitsalltag.",
"titelBild": "bilder/wort-ki/buero.webp",
"titelZuruf": "Guten Morgen, alle zusammen!",
"einstieg": {
"bild": "bilder/dialog/meeting.jpg",
"frage": "Was ist für dich auf Deutsch bei der Arbeit am schwierigsten?",
"o": [
"Meetings",
"Telefonieren",
"Small Talk"
],
"aufloesung": "Erzähl kurz: Wo und als was arbeitest du?"
},
"wortfeld": [
{
"w": "die Unternehmenskultur",
"bild": "bilder/wort-ki/buero.webp",
"bsp": "Die Unternehmenskultur ist offen und flach."
},
{
"w": "das Konfliktgespräch",
"bild": "bilder/dialog/c1-kollege-laestert.jpg",
"bsp": "Ein Konfliktgespräch ist unangenehm, aber wichtig."
},
{
"w": "lästern",
"bild": "bilder/dialog/c1-kollege-laestert.jpg",
"bsp": "Ein Kollege lästert hinter meinem Rücken."
},
{
"w": "die Work-Life-Balance",
"bild": "bilder/wort-ki/buero.webp",
"bsp": "Eine gute Work-Life-Balance ist mir wichtig."
},
{
"w": "die Vier-Tage-Woche",
"bild": "bilder/wort-ki/besprechung.webp",
"bsp": "Einige Firmen testen die Vier-Tage-Woche."
},
{
"w": "die Führungskraft",
"bild": "bilder/wort/chef.jpg",
"bsp": "Als Führungskraft trägt man Verantwortung."
},
{
"w": "der Burnout",
"bild": "bilder/dialog/hilfe-buero.jpg",
"bsp": "Dauerhafter Stress kann zu Burnout führen."
},
{
"w": "die Wertschätzung",
"bild": "bilder/wort/kollegin.jpg",
"bsp": "Wertschätzung motiviert mehr als Geld."
}
],
"redemittel": [
{
"funktion": "Konflikte ansprechen",
"farbe": "rot",
"items": [
{
"s": "<m>Ich möchte etwas ansprechen, das mich schon länger beschäftigt.</m>",
"erkl": "Einleiten.",
"bsp": "Ich möchte etwas ansprechen, das mich schon länger beschäftigt."
},
{
"s": "<m>Mir wurde zugetragen, dass</m> …",
"erkl": "Gehörtes ansprechen.",
"bsp": "Mir wurde zugetragen, dass du dich über meine Arbeit beschwert hast."
},
{
"s": "<m>Ich würde es begrüßen, wenn du so etwas künftig direkt mit mir besprichst.</m>",
"erkl": "Wunsch für die Zukunft.",
"bsp": "Ich würde es begrüßen, wenn du Kritik künftig direkt mit mir besprichst."
}
]
},
{
"funktion": "Souverän moderieren",
"farbe": "gold",
"items": [
{
"s": "<m>Lassen Sie uns zunächst festhalten, worin wir uns einig sind.</m>",
"erkl": "Gemeinsamkeiten.",
"bsp": "Lassen Sie uns zunächst festhalten, worin wir uns einig sind."
},
{
"s": "<m>Ich schlage vor, wir vertagen diesen Punkt.</m>",
"erkl": "Steuern.",
"bsp": "Ich schlage vor, wir vertagen diesen Punkt auf nächste Woche."
},
{
"s": "<m>Wer übernimmt bis wann was?</m>",
"erkl": "Verbindlichkeit.",
"bsp": "Bevor wir schließen: Wer übernimmt bis wann was?"
}
]
},
{
"funktion": "Diplomatisch widersprechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich verstehe den Gedanken dahinter, gebe aber zu bedenken, dass</m> …",
"erkl": "Sanfter Einwand.",
"bsp": "Ich verstehe den Gedanken dahinter, gebe aber zu bedenken, dass das Team schon überlastet ist."
},
{
"s": "<m>Wäre es nicht sinnvoller,</m> …?",
"erkl": "Alternative.",
"bsp": "Wäre es nicht sinnvoller, das Projekt in Phasen aufzuteilen?"
},
{
"s": "<m>Bei allem Respekt –</m> …",
"erkl": "Deutlicher.",
"bsp": "Bei allem Respekt – diese Deadline ist unrealistisch."
}
]
},
{
"funktion": "Diskutieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Studien legen nahe, dass</m> …",
"erkl": "Belege.",
"bsp": "Studien legen nahe, dass die Vier-Tage-Woche die Produktivität steigert."
},
{
"s": "<m>Das mag für</m> … <m>gelten, aber nicht für</m> …",
"erkl": "Einschränken.",
"bsp": "Das mag für Bürojobs gelten, aber nicht für die Pflege."
},
{
"s": "<m>Entscheidend ist letztlich,</m> …",
"erkl": "Kern.",
"bsp": "Entscheidend ist letztlich, ob die Ergebnisse stimmen."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Ich möchte etwas ansprechen,",
"pron"
],
[
"das",
"pron"
],
[
"mich",
"nomen"
],
[
"schon länger",
""
],
[
"beschäftigt.",
"verb"
]
],
"regel": "Relativsatz: Verb am Ende."
},
{
"satz": [
[
"Mir",
"nomen"
],
[
"wurde",
"verb"
],
[
"zugetragen,",
"verb"
],
[
"dass",
"pron"
],
[
"du",
"nomen"
],
[
"dich",
""
],
[
"beschwert hast.",
"verb"
]
],
"regel": "Passiv + dass-Satz."
}
],
"saetze": [
{
"teile": [
[
"Ich würde es begrüßen,",
"pron"
],
[
"wenn",
"pron"
],
[
"du",
"nomen"
],
[
"das",
""
],
[
"direkt",
""
],
[
"besprichst.",
"verb"
]
],
"hilfe": "wenn: Verb am Ende"
},
{
"teile": [
[
"Lassen Sie uns festhalten,",
"pron"
],
[
"worin",
"pron"
],
[
"wir",
"nomen"
],
[
"uns",
""
],
[
"einig sind.",
"verb"
]
],
"hilfe": "W-Nebensatz"
},
{
"teile": [
[
"Wäre",
"verb"
],
[
"es",
"nomen"
],
[
"nicht",
""
],
[
"sinnvoller,",
""
],
[
"das Projekt",
""
],
[
"aufzuteilen?",
"verb"
]
],
"hilfe": "zu-Infinitiv trennbar"
},
{
"teile": [
[
"Studien legen nahe,",
"pron"
],
[
"dass",
"pron"
],
[
"die Produktivität",
"nomen"
],
[
"steigt.",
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
"situation": "Selin spricht einen Kollegen an, der über sie gelästert hat.",
"zeilen": [
{
"wer": "A",
"t": "Jan, hast du zehn Minuten? <m>Ich möchte etwas ansprechen, das mich schon länger beschäftigt.</m>"
},
{
"wer": "B",
"t": "Klar, worum geht's?"
},
{
"wer": "A",
"t": "<m>Mir wurde zugetragen, dass</m> du in der Kaffeeküche gesagt hast, meine Präsentation sei ‚peinlich‘ gewesen."
},
{
"wer": "B",
"t": "Oh … das war nicht so gemeint. Ich fand nur die Folien etwas überladen."
},
{
"wer": "A",
"t": "Das ist ein berechtigter Punkt, den ich gern höre. <m>Ich würde es</m> aber <m>begrüßen, wenn du so etwas künftig direkt mit mir besprichst.</m>"
},
{
"wer": "B",
"t": "Du hast recht. Das war unfair. Tut mir leid."
},
{
"wer": "A",
"t": "Danke. Und wenn du Tipps für die Folien hast – gern!"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich möchte etwas ansprechen, das mich schon länger ___.",
"loes": "beschäftigt"
},
{
"wer": "A",
"t": "Mir wurde ___, dass du gelästert hast.",
"loes": "zugetragen"
},
{
"wer": "A",
"t": "Ich würde es ___, wenn du das direkt sagst.",
"loes": "begrüßen"
},
{
"wer": "C",
"t": "Ich schlage vor, wir ___ diesen Punkt.",
"loes": "vertagen"
},
{
"wer": "A",
"t": "Bei allem ___ – diese Deadline ist unrealistisch.",
"loes": "Respekt"
},
{
"wer": "A",
"t": "Studien legen ___, dass die Vier-Tage-Woche funktioniert.",
"loes": "nahe"
}
]
},
"wassagen": [
{
"situation": "Ein Kollege hat hinter deinem Rücken über dich gesprochen.",
"o": [
"„Du bist ein Lästermaul!“",
"„Mir wurde zugetragen, dass … Ich würde es begrüßen, wenn du das künftig direkt mit mir besprichst.“",
"Nichts sagen und sauer sein."
],
"r": 1,
"warum": "Sachlich, direkt, zukunftsorientiert."
},
{
"situation": "Deine Chefin plant etwas Unrealistisches.",
"o": [
"„Das ist Unsinn.“",
"„Ich verstehe den Gedanken dahinter, gebe aber zu bedenken, dass das Team überlastet ist.“",
"„Super Idee!“"
],
"r": 1,
"warum": "Diplomatisch widersprechen."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Das Konfliktgespräch",
"bild": "bilder/dialog/c1-kollege-laestert.jpg",
"a": "Eine Kollegin übernimmt im Meeting immer deine Ideen als ihre eigenen.",
"b": "Du bist die Kollegin und siehst das ganz anders.",
"ziel": "Eine klare Vereinbarung für die Zukunft.",
"hilfe": [
"Ich möchte etwas ansprechen, das …",
"Ich würde es begrüßen, wenn …",
"Lassen Sie uns zunächst festhalten …"
],
"c": "Du bist Teamleiter und moderierst das Gespräch.",
"wendung": "Es gibt eine E-Mail, die zeigt: A hatte die Idee zuerst."
},
{
"titel": "Die Vier-Tage-Woche",
"bild": "bilder/wort-ki/besprechung.webp",
"a": "Du willst in deiner Abteilung die Vier-Tage-Woche testen.",
"b": "Du bist Geschäftsführer und hast Angst vor Produktivitätsverlust.",
"ziel": "Ein Testlauf mit klaren Regeln – oder ein begründetes Nein.",
"hilfe": [
"Studien legen nahe, dass …",
"Das mag für … gelten, aber …",
"Entscheidend ist letztlich …"
],
"c": "Du bist Betriebsrätin und vertrittst die Mitarbeiter.",
"wendung": "Ein wichtiger Kunde erwartet Erreichbarkeit an fünf Tagen."
},
{
"titel": "Burnout im Team",
"bild": "bilder/dialog/hilfe-buero.jpg",
"a": "Du bist Führungskraft und merkst, dass eine Mitarbeiterin völlig erschöpft ist.",
"b": "Du bist die Mitarbeiterin und willst dir keine Schwäche anmerken lassen.",
"ziel": "Ein Plan, der allen hilft.",
"hilfe": [
"Ich möchte etwas ansprechen …",
"Wäre es nicht sinnvoller …?",
"Wer übernimmt bis wann was?"
],
"c": "Du bist eine Kollegin, die die Arbeit mit übernehmen müsste.",
"wendung": "Gerade jetzt kommt das wichtigste Projekt des Jahres."
}
],
"fragen": [
{
"q": "Sollte die Vier-Tage-Woche in Deutschland Standard werden?",
"bsp": "<m>Ich würde es begrüßen</m>, wenn Firmen es testen – aber nicht jede Branche kann das.",
"folge": [
"Welche Branchen nicht?",
"Würdest du weniger verdienen wollen?"
],
"antw": [
"Ich würde es begrüßen, wenn …",
"Nicht jede …",
"Für mich …"
]
},
{
"q": "Wie gehst du mit einem Konflikt im Team um?",
"bsp": "Ich spreche ihn <m>direkt und unter vier Augen</m> an – nie vor allen anderen.",
"folge": [
"Hast du so etwas erlebt?",
"Wann holst du die Chefin dazu?"
],
"antw": [
"Ich spreche … an.",
"Nie …",
"Die Chefin hole ich, wenn …"
]
},
{
"q": "Was macht eine gute Führungskraft aus?",
"bsp": "<m>Entscheidend ist</m>, dass sie zuhört und klare Entscheidungen trifft.",
"folge": [
"Hattest du einen guten Chef?",
"Möchtest du selbst führen?"
],
"antw": [
"Entscheidend ist, dass …",
"Mein bester Chef …",
"Ich möchte (nicht) …"
]
}
],
"challenge": [
{
"frage": "Moderiere 90 Sekunden ein (ausgedachtes) schwieriges Meeting.",
"hilfe": [
"Lassen Sie uns zunächst festhalten …",
"Ich schlage vor …",
"Wer übernimmt bis wann was?"
]
},
{
"frage": "Halte 90 Sekunden ein Plädoyer für mehr Wertschätzung am Arbeitsplatz.",
"hilfe": [
"Studien legen nahe …",
"Gerade …",
"Entscheidend ist letztlich …"
]
}
],
"mission": {
"titel": "Deine Mission bei der Arbeit",
"aufgaben": [
"Moderiere einen Teil eines Meetings auf Deutsch oder bereite es vor.",
"Fasse am Ende eines Gesprächs zusammen: „Wer übernimmt bis wann was?“",
"Sprich etwas an, das dich stört – diplomatisch und klar."
],
"satz": "Erzähl uns nächstes Mal: Wie hast du es formuliert?"
}
}
},
"sp-pflege": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie begrüßt du morgens eine ältere Person freundlich?",
"bsp": "<m>Guten Morgen, Frau Schulz! Wie geht es Ihnen heute?</m> <m>Haben Sie gut geschlafen?</m>",
"folge": [
"Was fragst du noch?",
"Wie zeigst du, dass du dir Zeit nimmst?"
],
"achtung": "ältere Menschen: <m>Sie</m>.",
"bild": "bilder/wort-ki/pflegekraft.webp"
},
{
"f": "Du hilfst jemandem beim Aufstehen. Was sagst du?",
"bsp": "<m>Ich helfe Ihnen jetzt beim Aufstehen.</m> <m>Sagen Sie bitte, wenn es wehtut.</m>",
"folge": [
"Was ist dabei wichtig?",
"Hast du schon jemandem geholfen?"
],
"achtung": "helfen + <m>Dativ</m>: Ihnen.",
"bild": "bilder/wort-ki/grundpflege.webp"
}
],
"dialog": [
{
"f": "Frau Schulz hat heute Geburtstag. Was sagst du ihr?",
"bsp": "Alles Gute zum Geburtstag, Frau Schulz! <m>Wie geht es Ihnen heute?</m>",
"folge": [
"Wie feiert man im Heim?",
"Was schenkst du?"
],
"achtung": "<m>zum</m> Geburtstag – zu + dem.",
"bild": "bilder/beruf/pflege.jpg"
}
],
"luecken": []
},
"titel": "Im Pflegeheim",
"emoji": "🧓",
"intro": "Mit Bewohnern sprechen, Übergabe machen, mit Angehörigen reden – Deutsch für den Pflegealltag.",
"titelBild": "bilder/beruf/pflege.jpg",
"titelZuruf": "Guten Morgen, Frau Schulz! Wie geht es Ihnen heute?",
"einstieg": {
"bild": "bilder/wort-ki/pflegekraft.webp",
"frage": "Arbeitest du in der Pflege oder kennst du jemanden?",
"o": [
"Ja, ich arbeite in der Pflege",
"Ich kenne jemanden",
"Nein"
],
"aufloesung": "Erzählt kurz: Was ist in der Pflege auf Deutsch besonders schwierig?"
},
"wortfeld": [
{
"w": "die Pflegekraft",
"bild": "bilder/wort-ki/pflegekraft.webp",
"bsp": "Die Pflegekraft hilft beim Anziehen."
},
{
"w": "die Bewohnerin",
"bild": "bilder/wort-ki/bewohnerin.webp",
"bsp": "Die Bewohnerin in Zimmer 12 ist 89 Jahre alt."
},
{
"w": "die Schicht",
"bild": "bilder/wort-ki/schichtuebergabe.webp",
"bsp": "Heute habe ich Frühschicht."
},
{
"w": "die Übergabe",
"bild": "bilder/wort-ki/schichtuebergabe.webp",
"bsp": "Bei der Übergabe erzählen wir, was passiert ist."
},
{
"w": "die Medikamente",
"bild": "bilder/wort-ki/medikamente-stellen.webp",
"bsp": "Ich bringe Ihnen Ihre Medikamente."
},
{
"w": "die Angehörigen",
"bild": "bilder/wort-ki/angehoerigen.webp",
"bsp": "Die Angehörigen kommen am Sonntag zu Besuch."
},
{
"w": "waschen und anziehen",
"bild": "bilder/wort-ki/grundpflege.webp",
"bsp": "Ich helfe Ihnen beim Waschen und Anziehen."
},
{
"w": "die Dokumentation",
"bild": "bilder/wort-ki/pflegedokumentation.webp",
"bsp": "Nach der Pflege schreibe ich die Dokumentation."
}
],
"redemittel": [
{
"funktion": "Mit Bewohnern sprechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Guten Morgen, Frau</m> Schulz! <m>Wie geht es Ihnen heute?</m>",
"erkl": "Begrüßen.",
"bsp": "Guten Morgen, Herr Braun! Wie geht es Ihnen heute?"
},
{
"s": "<m>Haben Sie gut geschlafen?</m>",
"erkl": "Nachfragen.",
"bsp": "Haben Sie gut geschlafen?"
},
{
"s": "<m>Haben Sie Schmerzen?</m>",
"erkl": "Wichtig.",
"bsp": "Haben Sie heute Schmerzen? Wo?"
}
]
},
{
"funktion": "Erklären, was man macht",
"farbe": "gold",
"items": [
{
"s": "<m>Ich helfe Ihnen jetzt beim</m> Aufstehen.",
"erkl": "Ankündigen.",
"bsp": "Ich helfe Ihnen jetzt beim Waschen."
},
{
"s": "<m>Ist das so in Ordnung?</m>",
"erkl": "Prüfen.",
"bsp": "Ist das Wasser so in Ordnung?"
},
{
"s": "<m>Sagen Sie bitte, wenn</m> es wehtut.",
"erkl": "Sicherheit.",
"bsp": "Sagen Sie bitte, wenn Ihnen kalt ist."
}
]
},
{
"funktion": "Bei der Übergabe",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Frau</m> Schulz <m>hat gut gegessen.</m>",
"erkl": "Berichten.",
"bsp": "Herr Braun hat heute wenig gegessen."
},
{
"s": "<m>Sie hatte</m> in der Nacht <m>Schmerzen.</m>",
"erkl": "Problem.",
"bsp": "Sie hatte am Nachmittag Fieber."
},
{
"s": "<m>Bitte achtet heute auf</m> …",
"erkl": "Hinweis.",
"bsp": "Bitte achtet heute auf das Trinken."
}
]
},
{
"funktion": "Mit Angehörigen",
"farbe": "rot",
"items": [
{
"s": "<m>Ihrer Mutter geht es heute</m> gut.",
"erkl": "Informieren.",
"bsp": "Ihrem Vater geht es heute besser."
},
{
"s": "<m>Sie hat nach Ihnen gefragt.</m>",
"erkl": "Persönliches.",
"bsp": "Er hat heute nach Ihnen gefragt."
},
{
"s": "<m>Bitte sprechen Sie mit der Stationsleitung.</m>",
"erkl": "Weiterleiten.",
"bsp": "Für diese Frage sprechen Sie bitte mit der Stationsleitung."
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"helfe",
"verb"
],
[
"Ihnen",
""
],
[
"jetzt",
""
],
[
"beim Waschen.",
""
]
],
"regel": "Verb auf Platz 2, helfen + Dativ."
},
{
"satz": [
[
"Frau Schulz",
"nomen"
],
[
"hat",
"verb"
],
[
"heute",
""
],
[
"wenig",
""
],
[
"gegessen.",
"verb"
]
],
"regel": "Perfekt: Partizip am Ende."
}
],
"saetze": [
{
"teile": [
[
"Haben",
"verb"
],
[
"Sie",
"nomen"
],
[
"gut",
""
],
[
"geschlafen?",
"verb"
]
],
"hilfe": "Perfekt-Frage"
},
{
"teile": [
[
"Wie",
"pron"
],
[
"geht",
"verb"
],
[
"es",
"nomen"
],
[
"Ihnen",
""
],
[
"heute?",
""
]
],
"hilfe": "W-Frage"
},
{
"teile": [
[
"Sie",
"nomen"
],
[
"hatte",
"verb"
],
[
"in der Nacht",
""
],
[
"Schmerzen.",
""
]
],
"hilfe": "Präteritum"
},
{
"teile": [
[
"Ist",
"verb"
],
[
"das",
"nomen"
],
[
"so",
""
],
[
"in Ordnung?",
""
]
],
"hilfe": "Verb zuerst"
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
"situation": "Pflegerin Mariana beginnt die Frühschicht.",
"zeilen": [
{
"wer": "A",
"t": "<m>Guten Morgen, Frau</m> Schulz! <m>Wie geht es Ihnen heute?</m>"
},
{
"wer": "B",
"t": "Ach, nicht so gut. Mein Rücken."
},
{
"wer": "A",
"t": "<m>Haben Sie Schmerzen?</m> Wie stark?"
},
{
"wer": "B",
"t": "Ein bisschen. Aber es geht."
},
{
"wer": "A",
"t": "<m>Ich helfe Ihnen jetzt beim</m> Aufstehen. Langsam … <m>Ist das so in Ordnung?</m>"
},
{
"wer": "B",
"t": "Ja, danke, Mariana."
},
{
"wer": "A",
"t": "… Übergabe: <m>Frau</m> Schulz <m>hatte</m> heute Morgen Rücken<m>schmerzen.</m> <m>Bitte achtet heute auf</m> ihre Schmerzen und gebt Bescheid."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Wie geht es ___ heute?",
"loes": "Ihnen"
},
{
"wer": "A",
"t": "Haben Sie gut ___?",
"loes": "geschlafen"
},
{
"wer": "A",
"t": "Haben Sie ___?",
"loes": "Schmerzen"
},
{
"wer": "A",
"t": "Ich helfe Ihnen jetzt beim ___.",
"loes": "Aufstehen"
},
{
"wer": "A",
"t": "Sagen Sie bitte, wenn es ___.",
"loes": "wehtut"
},
{
"wer": "A",
"t": "Frau Schulz hat heute wenig ___.",
"loes": "gegessen"
}
],
"woerter": [
"Ihnen",
"geschlafen",
"Schmerzen",
"Aufstehen",
"wehtut",
"gegessen"
]
},
"wassagen": [
{
"situation": "Du willst einem Bewohner beim Waschen helfen.",
"o": [
"Einfach anfangen.",
"„Ich helfe Ihnen jetzt beim Waschen. Sagen Sie bitte, wenn Ihnen kalt ist.“",
"„Waschen!“"
],
"r": 1,
"warum": "Immer ankündigen, was man macht."
},
{
"situation": "Die Tochter einer Bewohnerin fragt nach der Diagnose.",
"o": [
"„Ich weiß nicht.“",
"„Für diese Frage sprechen Sie bitte mit der Stationsleitung oder dem Arzt.“",
"Etwas raten."
],
"r": 1,
"warum": "Medizinische Fragen weiterleiten."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Der Morgen",
"bild": "bilder/wort-ki/grundpflege.webp",
"a": "Du bist Pflegekraft und beginnst die Morgenpflege.",
"b": "Du bist ein Bewohner (88 Jahre), müde und ein bisschen schlecht gelaunt.",
"ziel": "Der Bewohner ist angezogen und beim Frühstück.",
"hilfe": [
"Guten Morgen, …! Wie geht es Ihnen?",
"Haben Sie gut geschlafen?",
"Ich helfe Ihnen jetzt beim …",
"Ist das so in Ordnung?"
],
"beispiel": [
{
"wer": "A",
"t": "Guten Morgen, Herr Braun! Wie geht es Ihnen?"
},
{
"wer": "B",
"t": "Ich bin müde."
},
{
"wer": "A",
"t": "Haben Sie gut geschlafen?"
},
{
"wer": "B",
"t": "Nein, nicht so gut."
}
],
"c": "Du bist eine Kollegin und hilfst beim Aufstehen.",
"wendung": "Der Bewohner möchte heute nicht aufstehen."
},
{
"titel": "Die Übergabe",
"bild": "bilder/wort-ki/schichtuebergabe.webp",
"a": "Du hattest Frühschicht und machst die Übergabe.",
"b": "Du hast Spätschicht und fragst nach.",
"ziel": "Die Spätschicht weiß alles Wichtige.",
"hilfe": [
"… hat gut / wenig gegessen.",
"… hatte Schmerzen.",
"Bitte achtet heute auf …"
],
"c": "Du bist die Stationsleitung und hörst zu.",
"wendung": "Ein Bewohner ist gestürzt – aber nicht verletzt."
},
{
"titel": "Besuch am Sonntag",
"bild": "bilder/wort-ki/angehoerigen.webp",
"a": "Du bist Pflegekraft. Der Sohn einer Bewohnerin kommt zu Besuch.",
"b": "Du bist der Sohn und machst dir Sorgen um deine Mutter.",
"ziel": "Der Sohn ist beruhigt.",
"hilfe": [
"Ihrer Mutter geht es heute …",
"Sie hat nach Ihnen gefragt.",
"Bitte sprechen Sie mit …"
],
"c": "Du bist die Bewohnerin und freust dich über den Besuch.",
"wendung": "Der Sohn findet, seine Mutter trinkt zu wenig."
}
],
"fragen": [
{
"q": "Kennst du jemanden, der in der Pflege arbeitet? Was macht er oder sie?",
"bsp": "Meine <m>Schwester</m> ist Pflegerin. Sie hilft alten Menschen beim Waschen und Essen.",
"folge": [
"Mag sie ihren Beruf?",
"Wo arbeitet sie?"
],
"antw": [
"Mein / Meine … ist …",
"Er / Sie hilft …",
"Er / Sie arbeitet …"
]
},
{
"q": "Wie sprichst du freundlich mit einem alten Menschen?",
"bsp": "Ich spreche <m>langsam und deutlich</m> und frage: „Wie geht es Ihnen heute?“",
"folge": [
"Was ist wichtig?",
"Hast du Großeltern?"
],
"antw": [
"Ich spreche …",
"Ich frage: …",
"Wichtig ist …"
]
},
{
"q": "Wer kümmert sich in deinem Land um alte Menschen – die Familie oder ein Heim?",
"bsp": "In meinem Land kümmert sich meistens <m>die Familie</m>. Altenheime gibt es wenige.",
"folge": [
"Was findest du besser?",
"Wie ist es in Deutschland?"
],
"antw": [
"In meinem Land …",
"In Deutschland …",
"Ich finde … besser."
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von einem Arbeitstag (in der Pflege oder einem anderen Beruf).",
"hilfe": [
"Ich fange um … an.",
"Zuerst …",
"Dann …",
"Am schönsten ist …"
]
},
{
"frage": "Mach eine kurze Übergabe über drei (ausgedachte) Bewohner.",
"hilfe": [
"Frau … hat …",
"Herr … hatte …",
"Bitte achtet auf …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Lerne fünf freundliche Sätze für die Pflege auswendig (z. B. „Haben Sie gut geschlafen?“).",
"Ruf einen älteren Menschen an (Oma, Nachbarin) und frag, wie es ihm geht.",
"Erklär uns ein Wort aus der Pflege, das du neu gelernt hast."
],
"satz": "Erzähl uns nächstes Mal: Welche Sätze hast du benutzt?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was ist in der Pflege am schwierigsten – was meinst du?",
"bsp": "Geduld. <m>Ich verstehe, dass Sie keine Lust haben</m> – das muss man oft sagen.",
"folge": [
"Kennst du jemanden in der Pflege?",
"Was ist schön an dem Beruf?"
],
"achtung": "<m>dass</m> → Verb am Ende.",
"bild": "bilder/wort-ki/pflegekraft.webp"
},
{
"f": "Ein Bewohner will seine Tabletten nicht nehmen. Was sagst du?",
"bsp": "<m>Möchten Sie lieber zuerst frühstücken?</m> <m>Wir machen das ganz in Ruhe.</m>",
"folge": [
"Was machst du, wenn er Nein sagt?",
"Wen informierst du?"
],
"achtung": "Wahl anbieten: <m>Möchten Sie lieber</m> …?",
"bild": "bilder/dialog/bewohnerin-verweigert.jpg"
}
],
"dialog": [
{
"f": "Die Tochter ruft besorgt an. Was sagst du ihr?",
"bsp": "<m>Ich kann gut verstehen, dass Sie sich Sorgen machen.</m> Ihr Vater hat heute gut gegessen.",
"folge": [
"Was darfst du am Telefon sagen?",
"Wie beruhigst du sie?"
],
"achtung": "sich Sorgen machen – <m>Sie</m> machen <m>sich</m> …",
"bild": "bilder/beruf/pflege.jpg"
}
],
"luecken": []
},
"titel": "Im Pflegeheim",
"emoji": "🧓",
"intro": "Mit Bewohnern sprechen, Übergabe machen, mit Angehörigen reden – Deutsch für den Pflegealltag.",
"titelBild": "bilder/beruf/pflege.jpg",
"titelZuruf": "Guten Morgen, Frau Schulz! Wie geht es Ihnen heute?",
"einstieg": {
"bild": "bilder/wort-ki/pflegekraft.webp",
"frage": "Arbeitest du in der Pflege oder kennst du jemanden?",
"o": [
"Ja, ich arbeite in der Pflege",
"Ich kenne jemanden",
"Nein"
],
"aufloesung": "Erzählt kurz: Was ist in der Pflege auf Deutsch besonders schwierig?"
},
"wortfeld": [
{
"w": "die Grundpflege",
"bild": "bilder/wort-ki/grundpflege.webp",
"bsp": "Zur Grundpflege gehören Waschen, Anziehen und Essen."
},
{
"w": "die Pflegedokumentation",
"bild": "bilder/wort-ki/pflegedokumentation.webp",
"bsp": "Alles muss in der Pflegedokumentation stehen."
},
{
"w": "Medikamente stellen",
"bild": "bilder/wort-ki/medikamente-stellen.webp",
"bsp": "Am Abend stellen wir die Medikamente für morgen."
},
{
"w": "verweigern",
"bild": "bilder/dialog/bewohnerin-verweigert.jpg",
"bsp": "Die Bewohnerin verweigert die Tabletten."
},
{
"w": "die Demenz",
"bild": "bilder/wort-ki/bewohnerin.webp",
"bsp": "Bei Demenz braucht man viel Geduld."
},
{
"w": "der Sturz",
"bild": "bilder/wort-ki/pflegekraft.webp",
"bsp": "Nach einem Sturz informieren wir sofort den Arzt."
},
{
"w": "die Pflegestufe",
"bild": "bilder/wort-ki/angehoerigen.webp",
"bsp": "Die Pflegestufe heißt heute Pflegegrad."
},
{
"w": "der Personalmangel",
"bild": "bilder/wort-ki/schichtuebergabe.webp",
"bsp": "Wegen Personalmangel sind wir heute nur zu zweit."
}
],
"redemittel": [
{
"funktion": "Einfühlsam sprechen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich verstehe, dass Sie</m> keine Lust haben.",
"erkl": "Gefühle annehmen.",
"bsp": "Ich verstehe, dass Sie heute traurig sind."
},
{
"s": "<m>Möchten Sie lieber</m> zuerst frühstücken?",
"erkl": "Wahl lassen.",
"bsp": "Möchten Sie lieber später duschen?"
},
{
"s": "<m>Wir machen das ganz in Ruhe.</m>",
"erkl": "Beruhigen.",
"bsp": "Keine Sorge, wir machen das ganz in Ruhe."
}
]
},
{
"funktion": "Professionell übergeben",
"farbe": "gold",
"items": [
{
"s": "<m>Auffällig war heute, dass</m> …",
"erkl": "Wichtiges.",
"bsp": "Auffällig war heute, dass Herr Braun sehr unruhig war."
},
{
"s": "<m>Die Vitalwerte waren</m> unauffällig.",
"erkl": "Werte.",
"bsp": "Die Vitalwerte waren unauffällig, der Blutdruck etwas hoch."
},
{
"s": "<m>Ich habe</m> den Arzt <m>informiert und es dokumentiert.</m>",
"erkl": "Maßnahme.",
"bsp": "Ich habe die Hausärztin informiert und es dokumentiert."
}
]
},
{
"funktion": "Mit Angehörigen reden",
"farbe": "rot",
"items": [
{
"s": "<m>Ich kann gut verstehen, dass Sie sich Sorgen machen.</m>",
"erkl": "Verständnis.",
"bsp": "Ich kann gut verstehen, dass Sie sich Sorgen machen."
},
{
"s": "<m>Wir achten darauf, dass</m> …",
"erkl": "Sicherheit geben.",
"bsp": "Wir achten darauf, dass Ihre Mutter genug trinkt."
},
{
"s": "<m>Wollen wir einen Termin für ein Gespräch machen?</m>",
"erkl": "Gespräch anbieten.",
"bsp": "Wollen wir einen Termin mit der Pflegedienstleitung machen?"
}
]
},
{
"funktion": "Im Team",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Kannst du mir bei</m> Herrn Braun <m>helfen?</m>",
"erkl": "Hilfe.",
"bsp": "Kannst du mir beim Umlagern helfen?"
},
{
"s": "<m>Ich schaffe das heute allein nicht.</m>",
"erkl": "Grenze.",
"bsp": "Ich schaffe die Runde heute allein nicht."
},
{
"s": "<m>Wer übernimmt</m> Zimmer 5?",
"erkl": "Aufteilen.",
"bsp": "Wer übernimmt heute die Medikamente?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Auffällig war,",
"pron"
],
[
"dass",
"pron"
],
[
"Herr Braun",
"nomen"
],
[
"sehr unruhig",
""
],
[
"war.",
"verb"
]
],
"regel": "dass: Verb am Ende."
},
{
"satz": [
[
"Wir achten darauf,",
"pron"
],
[
"dass",
"pron"
],
[
"Ihre Mutter",
"nomen"
],
[
"genug",
""
],
[
"trinkt.",
"verb"
]
],
"regel": "darauf, dass …: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Ich verstehe,",
"pron"
],
[
"dass",
"pron"
],
[
"Sie",
"nomen"
],
[
"traurig",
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
"Möchten",
"verb"
],
[
"Sie",
"nomen"
],
[
"lieber",
""
],
[
"später",
""
],
[
"duschen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"habe",
"verb"
],
[
"den Arzt",
""
],
[
"informiert.",
"verb"
]
],
"hilfe": "Perfekt"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"schaffe",
"verb"
],
[
"das",
""
],
[
"heute allein",
""
],
[
"nicht.",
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
"situation": "Herr Wolf, ein Bewohner mit Demenz, will seine Tabletten nicht nehmen.",
"zeilen": [
{
"wer": "B",
"t": "Nein! Ich nehme das nicht. Das ist Gift!"
},
{
"wer": "A",
"t": "<m>Ich verstehe, dass Sie</m> Angst haben, Herr Wolf. <m>Wir machen das ganz in Ruhe.</m>"
},
{
"wer": "B",
"t": "Wer sind Sie überhaupt?"
},
{
"wer": "A",
"t": "Ich bin Kemal, Ihr Pfleger. <m>Möchten Sie lieber</m> zuerst Ihren Kaffee trinken? Danach die Tabletten."
},
{
"wer": "B",
"t": "Hm … Kaffee ist gut."
},
{
"wer": "A",
"t": "… Übergabe: <m>Auffällig war heute, dass</m> Herr Wolf die Tabletten zuerst verweigert hat. Mit Kaffee ging es. <m>Ich habe</m> es <m>dokumentiert.</m>"
},
{
"wer": "C",
"t": "Gut, danke. Ich informiere morgen die Ärztin."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich verstehe, dass Sie Angst ___.",
"loes": "haben"
},
{
"wer": "A",
"t": "Wir machen das ganz in ___.",
"loes": "Ruhe"
},
{
"wer": "A",
"t": "Möchten Sie ___ zuerst frühstücken?",
"loes": "lieber"
},
{
"wer": "A",
"t": "Auffällig war heute, dass er sehr unruhig ___.",
"loes": "war"
},
{
"wer": "A",
"t": "Ich habe die Ärztin informiert und es ___.",
"loes": "dokumentiert"
},
{
"wer": "A",
"t": "Wir achten ___, dass Ihre Mutter genug trinkt.",
"loes": "darauf"
}
],
"woerter": [
"haben",
"Ruhe",
"lieber",
"war",
"dokumentiert",
"darauf"
]
},
"wassagen": [
{
"situation": "Eine Bewohnerin mit Demenz will nicht duschen.",
"o": [
"„Sie müssen jetzt duschen!“",
"„Ich verstehe. Möchten Sie lieber später duschen? Wir machen das ganz in Ruhe.“",
"„Dann eben nicht.“"
],
"r": 1,
"warum": "Wahl lassen, nicht zwingen."
},
{
"situation": "Du bist allein und hast zu viele Bewohner.",
"o": [
"„Ich schaffe die Runde heute allein nicht. Kannst du mir helfen?“",
"Schneller arbeiten und Fehler machen.",
"Nichts sagen."
],
"r": 0,
"warum": "Grenzen sagen ist professionell."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Die Bewohnerin verweigert",
"bild": "bilder/dialog/bewohnerin-verweigert.jpg",
"a": "Du bist Pflegekraft. Eine Bewohnerin will nicht essen.",
"b": "Du bist die Bewohnerin (leichte Demenz). Du willst nach Hause zu deiner Mutter.",
"ziel": "Die Bewohnerin isst etwas und ist ruhig.",
"hilfe": [
"Ich verstehe, dass Sie …",
"Möchten Sie lieber …?",
"Wir machen das ganz in Ruhe."
],
"c": "Du bist eine erfahrene Kollegin und gibst Tipps.",
"wendung": "Die Bewohnerin erkennt plötzlich A als ihre Tochter."
},
{
"titel": "Die besorgte Tochter",
"bild": "bilder/dialog/angehoerige-kritik.jpg",
"a": "Du bist Pflegekraft. Eine Angehörige kritisiert die Pflege.",
"b": "Du bist die Tochter. Deine Mutter hatte gestern ein schmutziges Hemd an.",
"ziel": "Die Tochter fühlt sich ernst genommen, es gibt ein Gespräch.",
"hilfe": [
"Ich kann gut verstehen, dass Sie sich Sorgen machen.",
"Wir achten darauf, dass …",
"Wollen wir einen Termin …?"
],
"c": "Du bist die Pflegedienstleitung.",
"wendung": "Die Mutter hat sich das Hemd selbst ausgesucht."
},
{
"titel": "Nach dem Sturz",
"bild": "bilder/wort-ki/pflegekraft.webp",
"a": "Ein Bewohner ist gestürzt. Du findest ihn.",
"b": "Du bist der Bewohner – du hast Schmerzen im Arm.",
"ziel": "Alles richtig gemacht: Hilfe, Info, Dokumentation.",
"hilfe": [
"Haben Sie Schmerzen? Wo?",
"Ich habe die Ärztin informiert.",
"Auffällig war …"
],
"c": "Du bist die Ärztin am Telefon.",
"wendung": "Der Bewohner will nicht, dass seine Familie es erfährt."
}
],
"fragen": [
{
"q": "Warum fehlen in Deutschland so viele Pflegekräfte?",
"bsp": "Weil die Arbeit <m>sehr anstrengend</m> ist und viele finden, dass sie zu wenig verdient.",
"folge": [
"Was müsste sich ändern?",
"Würdest du in der Pflege arbeiten?"
],
"antw": [
"Weil …",
"Es müsste …",
"Ich würde (nicht) …"
]
},
{
"q": "Was machst du, wenn jemand etwas nicht will – zum Beispiel essen oder aufstehen?",
"bsp": "Ich bleibe <m>ruhig</m> und biete eine Wahl an: „Möchten Sie lieber zuerst …?“",
"folge": [
"Was hilft noch?",
"Wann holst du Hilfe?"
],
"antw": [
"Ich bleibe …",
"Ich biete … an.",
"Hilfe hole ich, wenn …"
]
},
{
"q": "Wie würdest du einer besorgten Tochter am Telefon antworten?",
"bsp": "Ich würde sagen: „<m>Ich kann gut verstehen, dass Sie sich Sorgen machen.</m>“ und dann erzählen, wie der Tag war.",
"folge": [
"Was darf man am Telefon sagen?",
"Was nicht?"
],
"antw": [
"Ich würde sagen: …",
"Dann …",
"Nicht sagen darf man …"
]
}
],
"challenge": [
{
"frage": "Mach 90 Sekunden eine professionelle Übergabe.",
"hilfe": [
"Auffällig war heute …",
"Die Vitalwerte …",
"Ich habe … informiert.",
"Bitte achtet auf …"
]
},
{
"frage": "Erkläre 90 Sekunden, warum der Pflegeberuf wichtig ist.",
"hilfe": [
"Ohne Pflege …",
"Jeden Tag …",
"Deshalb …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Schreib eine kurze Übergabe (3 Sätze) über einen erfundenen Bewohner.",
"Lies einen Artikel über Pflege in Deutschland und bring eine Zahl mit.",
"Übe einen einfühlsamen Satz für schwierige Momente."
],
"satz": "Erzähl uns nächstes Mal: Welche Zahl hat dich überrascht?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Sollten Pflegekräfte mehr mitentscheiden dürfen – zum Beispiel bei Medikamenten?",
"bsp": "Ja. <m>Ich habe in den letzten Tagen beobachtet, dass</m> Pflegekräfte Veränderungen oft zuerst merken.",
"folge": [
"Was spricht dagegen?",
"Wie ist das in deinem Land?"
],
"achtung": "<m>dass</m> → Verb am Ende.",
"bild": "bilder/wort-ki/pflegekraft.webp"
},
{
"f": "Du musst einer Familie eine schlechte Nachricht sagen. Wie beginnst du?",
"bsp": "<m>Ich muss Ihnen leider mitteilen, dass</m> sich der Zustand verschlechtert hat. <m>Nehmen Sie sich ruhig Zeit.</m>",
"folge": [
"Was ist dabei wichtig?",
"Wie reagierst du auf Tränen?"
],
"achtung": "langsam sprechen, Pausen lassen.",
"bild": "bilder/dialog/c1-pflege-arzt-ueberzeugen.jpg"
}
],
"dialog": [
{
"f": "Nach einer Woche gibt es keine Besserung. Was schlägst du der Ärztin vor?",
"bsp": "<m>Aus pflegerischer Sicht halte ich es für dringend geboten</m>, die Dosis noch einmal zu prüfen.",
"folge": [
"Wie überzeugst du sie?",
"Was dokumentierst du?"
],
"achtung": "für geboten halten + <m>zu</m> + Infinitiv.",
"bild": "bilder/beruf/pflege.jpg"
}
],
"luecken": []
},
"titel": "Im Pflegeheim",
"emoji": "🧓",
"intro": "Mit Bewohnern sprechen, Übergabe machen, mit Angehörigen reden – Deutsch für den Pflegealltag.",
"titelBild": "bilder/beruf/pflege.jpg",
"titelZuruf": "Guten Morgen, Frau Schulz! Wie geht es Ihnen heute?",
"einstieg": {
"bild": "bilder/wort-ki/pflegekraft.webp",
"frage": "Arbeitest du in der Pflege oder kennst du jemanden?",
"o": [
"Ja, ich arbeite in der Pflege",
"Ich kenne jemanden",
"Nein"
],
"aufloesung": "Erzählt kurz: Was ist in der Pflege auf Deutsch besonders schwierig?"
},
"wortfeld": [
{
"w": "der Pflegenotstand",
"bild": "bilder/wort-ki/schichtuebergabe.webp",
"bsp": "Der Pflegenotstand verschärft sich jedes Jahr."
},
{
"w": "die Würde",
"bild": "bilder/wort-ki/bewohnerin.webp",
"bsp": "Die Würde der Bewohner steht an erster Stelle."
},
{
"w": "die Selbstbestimmung",
"bild": "bilder/wort-ki/bewohnerin.webp",
"bsp": "Auch im Heim haben Menschen ein Recht auf Selbstbestimmung."
},
{
"w": "die Palliativpflege",
"bild": "bilder/wort-ki/angehoerigen.webp",
"bsp": "In der Palliativpflege geht es um Lebensqualität."
},
{
"w": "der Pflegeroboter",
"bild": "bilder/wort-ki/pflegekraft.webp",
"bsp": "Ein Pflegeroboter könnte Pflegekräfte entlasten."
},
{
"w": "die Anerkennung",
"bild": "bilder/wort-ki/pflegedokumentation.webp",
"bsp": "Die Anerkennung meines ausländischen Abschlusses dauerte ein Jahr."
},
{
"w": "die Fixierung",
"bild": "bilder/dialog/c1-pflege-arzt-ueberzeugen.jpg",
"bsp": "Eine Fixierung ist nur mit richterlicher Genehmigung erlaubt."
},
{
"w": "die Fachkraftquote",
"bild": "bilder/wort-ki/schichtuebergabe.webp",
"bsp": "Die Fachkraftquote liegt bei 50 Prozent."
}
],
"redemittel": [
{
"funktion": "Fachlich überzeugen",
"farbe": "gold",
"items": [
{
"s": "<m>Aus pflegerischer Sicht halte ich es für dringend geboten,</m> …",
"erkl": "Fachposition.",
"bsp": "Aus pflegerischer Sicht halte ich es für dringend geboten, die Medikation zu überprüfen."
},
{
"s": "<m>Ich habe in den letzten Tagen beobachtet, dass</m> …",
"erkl": "Beobachtung.",
"bsp": "Ich habe in den letzten Tagen beobachtet, dass Frau Lang deutlich verwirrter ist."
},
{
"s": "<m>Ich würde vorschlagen, dass wir</m> …",
"erkl": "Vorschlag.",
"bsp": "Ich würde vorschlagen, dass wir das Schmerzmittel anpassen."
}
]
},
{
"funktion": "Schwierige Gespräche",
"farbe": "rot",
"items": [
{
"s": "<m>Ich muss Ihnen leider mitteilen, dass</m> …",
"erkl": "Schlechte Nachricht.",
"bsp": "Ich muss Ihnen leider mitteilen, dass sich der Zustand Ihres Vaters verschlechtert hat."
},
{
"s": "<m>Nehmen Sie sich ruhig Zeit.</m>",
"erkl": "Raum geben.",
"bsp": "Nehmen Sie sich ruhig Zeit. Ich bin da."
},
{
"s": "<m>Was ist Ihnen jetzt am wichtigsten?</m>",
"erkl": "Wünsche klären.",
"bsp": "Was ist Ihnen und Ihrem Vater jetzt am wichtigsten?"
}
]
},
{
"funktion": "Ethisch abwägen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wir befinden uns hier in einem Spannungsfeld zwischen</m> … <m>und</m> …",
"erkl": "Dilemma.",
"bsp": "Wir befinden uns hier in einem Spannungsfeld zwischen Sicherheit und Selbstbestimmung."
},
{
"s": "<m>Der mutmaßliche Wille</m> der Bewohnerin <m>muss im Mittelpunkt stehen.</m>",
"erkl": "Wille.",
"bsp": "Der mutmaßliche Wille des Bewohners muss im Mittelpunkt stehen."
},
{
"s": "<m>Es wäre unverantwortlich,</m> …",
"erkl": "Grenze.",
"bsp": "Es wäre unverantwortlich, die Gefahr zu ignorieren."
}
]
},
{
"funktion": "Politisch diskutieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Solange</m> … <m>nicht</m> …, <m>wird sich der Notstand weiter verschärfen.</m>",
"erkl": "Bedingung.",
"bsp": "Solange die Bezahlung nicht besser wird, wird sich der Notstand weiter verschärfen."
},
{
"s": "<m>Es wäre ein Trugschluss zu glauben, dass</m> …",
"erkl": "Irrtum.",
"bsp": "Es wäre ein Trugschluss zu glauben, dass Roboter menschliche Zuwendung ersetzen."
},
{
"s": "<m>Die Politik ist gefordert,</m> …",
"erkl": "Forderung.",
"bsp": "Die Politik ist gefordert, die Anerkennung ausländischer Abschlüsse zu beschleunigen."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Ich halte es für geboten,",
"pron"
],
[
"die Medikation",
""
],
[
"zu überprüfen.",
"verb"
]
],
"regel": "zu-Infinitiv am Ende."
},
{
"satz": [
[
"Es wäre ein Trugschluss zu glauben,",
"pron"
],
[
"dass",
"pron"
],
[
"Roboter",
"nomen"
],
[
"Zuwendung",
""
],
[
"ersetzen.",
"verb"
]
],
"regel": "dass: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Ich habe beobachtet,",
"pron"
],
[
"dass",
"pron"
],
[
"sie",
"nomen"
],
[
"verwirrter",
""
],
[
"ist.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich muss Ihnen mitteilen,",
"pron"
],
[
"dass",
"pron"
],
[
"sich der Zustand",
"nomen"
],
[
"verschlechtert hat.",
"verb"
]
],
"hilfe": "Perfekt im Nebensatz"
},
{
"teile": [
[
"Der Wille",
"nomen"
],
[
"muss",
"verb"
],
[
"im Mittelpunkt",
""
],
[
"stehen.",
"verb"
]
],
"hilfe": "Modalverb + Infinitiv"
},
{
"teile": [
[
"Die Politik",
"nomen"
],
[
"ist",
"verb"
],
[
"gefordert,",
""
],
[
"zu handeln.",
"verb"
]
],
"hilfe": "zu-Infinitiv"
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
"situation": "Pflegefachkraft Adaeze überzeugt eine Ärztin, die Medikation zu ändern.",
"zeilen": [
{
"wer": "A",
"t": "Frau Doktor, haben Sie kurz Zeit? Es geht um Herrn Becker."
},
{
"wer": "C",
"t": "Ja, bitte."
},
{
"wer": "A",
"t": "<m>Ich habe in den letzten Tagen beobachtet, dass</m> er nachts sehr unruhig ist und kaum isst. Seit wir das neue Medikament geben."
},
{
"wer": "C",
"t": "Das kann viele Ursachen haben."
},
{
"wer": "A",
"t": "Natürlich. Aber <m>aus pflegerischer Sicht halte ich es für dringend geboten,</m> die Medikation zu überprüfen. Die Unruhe begann genau am Tag der Umstellung."
},
{
"wer": "C",
"t": "Haben Sie das dokumentiert?"
},
{
"wer": "A",
"t": "Ja, lückenlos. <m>Ich würde vorschlagen, dass wir</m> es eine Woche mit der alten Dosis versuchen."
},
{
"wer": "C",
"t": "Einverstanden. Gute Beobachtung."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Aus pflegerischer Sicht halte ich es für dringend ___, …",
"loes": "geboten"
},
{
"wer": "A",
"t": "Ich habe ___, dass er nachts unruhig ist.",
"loes": "beobachtet"
},
{
"wer": "A",
"t": "Ich muss Ihnen leider ___, dass …",
"loes": "mitteilen"
},
{
"wer": "A",
"t": "Wir befinden uns in einem ___ zwischen Sicherheit und Freiheit.",
"loes": "Spannungsfeld"
},
{
"wer": "A",
"t": "Der mutmaßliche ___ muss im Mittelpunkt stehen.",
"loes": "Wille"
},
{
"wer": "A",
"t": "Es wäre ein ___ zu glauben, dass Roboter helfen.",
"loes": "Trugschluss"
}
]
},
"wassagen": [
{
"situation": "Du willst eine Ärztin von deiner Beobachtung überzeugen.",
"o": [
"„Das Medikament ist schlecht.“",
"„Ich habe in den letzten Tagen beobachtet, dass … Ich würde vorschlagen, dass wir …“",
"„Machen Sie was!“"
],
"r": 1,
"warum": "Beobachtung + Vorschlag = professionell."
},
{
"situation": "Du musst einer Angehörigen eine schlechte Nachricht sagen.",
"o": [
"„Ihr Vater stirbt bald.“",
"„Ich muss Ihnen leider mitteilen, dass sich der Zustand Ihres Vaters verschlechtert hat. Nehmen Sie sich ruhig Zeit.“",
"Nichts sagen."
],
"r": 1,
"warum": "Klar, aber mit Mitgefühl."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die Ärztin überzeugen",
"bild": "bilder/dialog/c1-pflege-arzt-ueberzeugen.jpg",
"a": "Du bist Pflegefachkraft und willst eine Schmerztherapie für einen Bewohner.",
"b": "Du bist der Arzt und sehr vorsichtig mit starken Schmerzmitteln.",
"ziel": "Eine gemeinsame Entscheidung.",
"hilfe": [
"Aus pflegerischer Sicht …",
"Ich habe beobachtet, dass …",
"Der mutmaßliche Wille …"
],
"c": "Du bist die Tochter des Bewohners.",
"wendung": "Der Bewohner hat eine Patientenverfügung."
},
{
"titel": "Sicherheit oder Freiheit?",
"bild": "bilder/wort-ki/bewohnerin.webp",
"a": "Ein Bewohner mit Demenz läuft nachts weg. Du willst ein Bettgitter.",
"b": "Du bist sein Sohn und gegen jede Fixierung.",
"ziel": "Eine Lösung, die Würde und Sicherheit verbindet.",
"hilfe": [
"Wir befinden uns in einem Spannungsfeld …",
"Es wäre unverantwortlich, …",
"Ich würde vorschlagen …"
],
"c": "Du bist die Pflegedienstleitung und suchst Alternativen.",
"wendung": "Es gibt ein Sensor-System, das aber das Heim bezahlen müsste."
},
{
"titel": "Talkshow: Wer pflegt uns morgen?",
"bild": "bilder/wort-ki/pflegekraft.webp",
"a": "Du bist Pflegekraft aus dem Ausland und erzählst von der Anerkennung.",
"b": "Du bist Gesundheitspolitiker.",
"ziel": "Drei Ideen gegen den Pflegenotstand.",
"hilfe": [
"Solange …, wird sich …",
"Es wäre ein Trugschluss zu glauben …",
"Die Politik ist gefordert …"
],
"c": "Du entwickelst Pflegeroboter.",
"wendung": "Eine Zuschauerin pflegt ihre Mutter seit acht Jahren zu Hause."
}
],
"fragen": [
{
"q": "Sollten Pflegekräfte so viel verdienen wie Ärzte? Warum (nicht)?",
"bsp": "<m>Ich halte es für dringend geboten</m>, die Gehälter deutlich zu erhöhen – auch wenn sie nicht gleich sein müssen.",
"folge": [
"Wer soll das bezahlen?",
"Was ist neben Geld wichtig?"
],
"antw": [
"Ich halte es für geboten, dass …",
"Neben Geld …",
"Finanziert werden könnte das …"
]
},
{
"q": "Können Roboter oder KI in der Pflege helfen?",
"bsp": "Bei der <m>Dokumentation</m> ja – aber Nähe und Gespräche kann keine Maschine ersetzen.",
"folge": [
"Wo siehst du Grenzen?",
"Würdest du von einem Roboter gepflegt werden?"
],
"antw": [
"Bei … ja, aber …",
"Eine Grenze ist …",
"Ich persönlich …"
]
},
{
"q": "Wie überbringt man einer Familie eine schlechte Nachricht?",
"bsp": "Man spricht <m>langsam</m>, lässt Pausen und fragt: „Was ist Ihnen jetzt am wichtigsten?“",
"folge": [
"Was sollte man vermeiden?",
"Wie bleibt man selbst stark?"
],
"antw": [
"Man spricht …",
"Vermeiden sollte man …",
"Wichtig ist …"
]
}
],
"challenge": [
{
"frage": "Erkläre 90 Sekunden das Spannungsfeld zwischen Sicherheit und Selbstbestimmung in der Pflege.",
"hilfe": [
"Einerseits …",
"Andererseits …",
"Der mutmaßliche Wille …"
]
},
{
"frage": "Halte 90 Sekunden eine Rede zum Internationalen Tag der Pflege.",
"hilfe": [
"Jeden Tag …",
"Solange …",
"Die Politik ist gefordert …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Lies über das Thema Pflegenotstand und fass zwei Argumente zusammen.",
"Formuliere eine fachliche Beobachtung für eine Ärztin (gern erfunden).",
"Diskutiere mit jemandem: Wer sollte alte Eltern pflegen – Familie oder Profis?"
],
"satz": "Erzähl uns nächstes Mal: Was habt ihr diskutiert?"
}
}
},
"sp-bewerbung": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Stell dich in drei Sätzen vor – wie im Vorstellungsgespräch.",
"bsp": "<m>Mein Name ist</m> Ana <m>und ich komme aus</m> Brasilien. <m>Ich lebe seit</m> zwei Jahren <m>in Deutschland.</m>",
"folge": [
"Was arbeitest du?",
"Was kannst du gut?"
],
"achtung": "<m>seit</m> + Dativ: seit zwei Jahren.",
"bild": "bilder/dialog/bewerbung.jpg"
},
{
"f": "Was sind deine Stärken?",
"bsp": "<m>Ich bin zuverlässig und pünktlich.</m> <m>Ich kann gut im Team arbeiten.</m>",
"folge": [
"Gib ein Beispiel!",
"Was ist eine Schwäche?"
],
"achtung": "Modalverb + Infinitiv am Ende.",
"bild": "bilder/wort/vorstellungsgespraech.jpg"
}
],
"dialog": [
{
"f": "Warum möchtest du diese Arbeit? (Hotel, Supermarkt, Büro …)",
"bsp": "<m>Ich interessiere mich für die Stelle, weil</m> ich gern mit Menschen arbeite.",
"folge": [
"Was ist dein Traumjob?",
"Was ist dir bei der Arbeit wichtig?"
],
"achtung": "sich interessieren <m>für</m> + Akkusativ.",
"bild": "bilder/wort/vorstellungsgespraech.jpg"
}
],
"luecken": []
},
"titel": "Das Vorstellungsgespräch",
"emoji": "🤝",
"intro": "Sich vorstellen, Stärken nennen, Fragen beantworten und stellen – so überzeugst du im Vorstellungsgespräch.",
"titelBild": "bilder/wort/vorstellungsgespraech.jpg",
"titelZuruf": "Erzählen Sie mal etwas über sich!",
"einstieg": {
"bild": "bilder/dialog/bewerbung.jpg",
"frage": "Wie fühlst du dich vor einem Vorstellungsgespräch?",
"o": [
"Ganz entspannt",
"Etwas nervös",
"Sehr nervös"
],
"aufloesung": "Erzähl kurz: Wie war dein letztes Vorstellungsgespräch?"
},
"wortfeld": [
{
"w": "das Vorstellungsgespräch",
"bild": "bilder/wort/vorstellungsgespraech.jpg",
"bsp": "Morgen habe ich ein Vorstellungsgespräch."
},
{
"w": "der Lebenslauf",
"bild": "bilder/wort/lebenslauf.jpg",
"bsp": "In meinem Lebenslauf steht meine Berufserfahrung."
},
{
"w": "die Bewerbung",
"bild": "bilder/dialog/bewerbung.jpg",
"bsp": "Ich schicke meine Bewerbung per E-Mail."
},
{
"w": "die Erfahrung",
"bild": "bilder/wort/lebenslauf.jpg",
"bsp": "Ich habe fünf Jahre Erfahrung als Koch."
},
{
"w": "die Stärke",
"bild": "bilder/wort/vorstellungsgespraech.jpg",
"bsp": "Meine Stärke ist, dass ich gut im Team arbeite."
},
{
"w": "das Gehalt",
"bild": "bilder/wort/gehalt.jpg",
"bsp": "Wie hoch ist das Gehalt?"
},
{
"w": "die Arbeitszeit",
"bild": "bilder/dialog/bewerbung.jpg",
"bsp": "Die Arbeitszeit ist von 8 bis 16 Uhr."
},
{
"w": "die Stelle",
"bild": "bilder/dialog/bewerbung.jpg",
"bsp": "Ich interessiere mich für die Stelle als Verkäuferin."
}
],
"redemittel": [
{
"funktion": "Sich vorstellen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Mein Name ist</m> … <m>und ich komme aus</m> …",
"erkl": "Anfang.",
"bsp": "Mein Name ist Ana Silva und ich komme aus Portugal."
},
{
"s": "<m>Ich habe</m> … <m>Jahre als</m> … <m>gearbeitet.</m>",
"erkl": "Erfahrung.",
"bsp": "Ich habe drei Jahre als Lagerist gearbeitet."
},
{
"s": "<m>Ich lebe seit</m> … <m>in Deutschland.</m>",
"erkl": "Hintergrund.",
"bsp": "Ich lebe seit zwei Jahren in Deutschland."
}
]
},
{
"funktion": "Stärken nennen",
"farbe": "gold",
"items": [
{
"s": "<m>Ich bin</m> zuverlässig <m>und</m> pünktlich.",
"erkl": "Eigenschaften.",
"bsp": "Ich bin freundlich und flexibel."
},
{
"s": "<m>Ich kann gut</m> im Team arbeiten.",
"erkl": "Können.",
"bsp": "Ich kann gut mit Kunden sprechen."
},
{
"s": "<m>Ich lerne schnell.</m>",
"erkl": "Lernbereitschaft.",
"bsp": "Ich lerne schnell und gern Neues."
}
]
},
{
"funktion": "Warum diese Stelle?",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich interessiere mich für die Stelle, weil</m> …",
"erkl": "Motivation.",
"bsp": "Ich interessiere mich für die Stelle, weil ich gern mit Menschen arbeite."
},
{
"s": "<m>Ihre Firma gefällt mir, weil</m> …",
"erkl": "Firma.",
"bsp": "Ihre Firma gefällt mir, weil sie in der Nähe ist und gute Produkte hat."
},
{
"s": "<m>Ich möchte gern</m> mehr Verantwortung <m>übernehmen.</m>",
"erkl": "Ziel.",
"bsp": "Ich möchte gern in Deutschland in meinem Beruf arbeiten."
}
]
},
{
"funktion": "Fragen stellen",
"farbe": "rot",
"items": [
{
"s": "<m>Wie sind die Arbeitszeiten?</m>",
"erkl": "Zeiten.",
"bsp": "Wie sind die Arbeitszeiten? Gibt es Schichten?"
},
{
"s": "<m>Wann kann ich anfangen?</m>",
"erkl": "Start.",
"bsp": "Wann könnte ich anfangen?"
},
{
"s": "<m>Wie geht es jetzt weiter?</m>",
"erkl": "Nächster Schritt.",
"bsp": "Wie geht es jetzt weiter? Wann höre ich von Ihnen?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"habe",
"verb"
],
[
"drei Jahre",
""
],
[
"als Koch",
""
],
[
"gearbeitet.",
"verb"
]
],
"regel": "Perfekt: Partizip am Ende."
},
{
"satz": [
[
"Ich interessiere mich,",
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
"gern mit Menschen",
""
],
[
"arbeite.",
"verb"
]
],
"regel": "weil: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Ich",
"nomen"
],
[
"lebe",
"verb"
],
[
"seit zwei Jahren",
""
],
[
"in Deutschland.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"kann",
"verb"
],
[
"gut",
""
],
[
"im Team",
""
],
[
"arbeiten.",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Wann",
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
"anfangen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Wie",
"pron"
],
[
"sind",
"verb"
],
[
"die Arbeitszeiten?",
"nomen"
]
],
"hilfe": "W-Frage"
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
"situation": "Ana bewirbt sich in einem Supermarkt.",
"zeilen": [
{
"wer": "B",
"t": "Guten Tag, Frau Silva. Erzählen Sie doch etwas über sich."
},
{
"wer": "A",
"t": "Gern. <m>Mein Name ist</m> Ana Silva <m>und ich komme aus</m> Portugal. <m>Ich lebe seit</m> zwei Jahren <m>in Deutschland.</m>"
},
{
"wer": "B",
"t": "Was haben Sie vorher gemacht?"
},
{
"wer": "A",
"t": "<m>Ich habe</m> vier <m>Jahre als</m> Verkäuferin <m>gearbeitet.</m> <m>Ich bin</m> freundlich <m>und</m> zuverlässig."
},
{
"wer": "B",
"t": "Warum möchten Sie bei uns arbeiten?"
},
{
"wer": "A",
"t": "<m>Ich interessiere mich für die Stelle, weil</m> ich gern mit Kunden arbeite. <m>Wie sind die Arbeitszeiten?</m>"
},
{
"wer": "B",
"t": "Wir arbeiten im Schichtdienst – Früh- oder Spätschicht."
},
{
"wer": "A",
"t": "Das ist kein Problem. <m>Wie geht es jetzt weiter?</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Mein ___ ist Ana Silva.",
"loes": "Name"
},
{
"wer": "A",
"t": "Ich lebe ___ zwei Jahren in Deutschland.",
"loes": "seit"
},
{
"wer": "A",
"t": "Ich habe drei Jahre als Koch ___.",
"loes": "gearbeitet"
},
{
"wer": "A",
"t": "Ich bin ___ und pünktlich.",
"loes": "zuverlässig"
},
{
"wer": "A",
"t": "Ich interessiere mich für die ___, weil …",
"loes": "Stelle"
},
{
"wer": "A",
"t": "Wann kann ich ___?",
"loes": "anfangen"
}
],
"woerter": [
"Name",
"seit",
"gearbeitet",
"zuverlässig",
"Stelle",
"anfangen"
]
},
"wassagen": [
{
"situation": "Die Chefin fragt: ‚Was sind Ihre Stärken?‘",
"o": [
"„Ich weiß nicht.“",
"„Ich bin zuverlässig und ich lerne schnell. In meinem letzten Job …“",
"„Alles.“"
],
"r": 1,
"warum": "Stärke + kurzes Beispiel."
},
{
"situation": "Am Ende fragt der Chef: ‚Haben Sie noch Fragen?‘",
"o": [
"„Nein.“",
"„Ja: Wie sind die Arbeitszeiten? Und wie geht es jetzt weiter?“",
"„Wie viel Urlaub?“ (als einzige Frage)"
],
"r": 1,
"warum": "Fragen zeigen Interesse."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Das erste Gespräch",
"bild": "bilder/wort/vorstellungsgespraech.jpg",
"a": "Du bewirbst dich als Verkäufer im Elektromarkt.",
"b": "Du bist die Filialleiterin und stellst Fragen.",
"ziel": "B und C wissen, ob A passt.",
"hilfe": [
"Mein Name ist …",
"Ich habe … als … gearbeitet.",
"Ich bin …",
"Wie sind die Arbeitszeiten?"
],
"beispiel": [
{
"wer": "B",
"t": "Erzählen Sie etwas über sich."
},
{
"wer": "A",
"t": "Mein Name ist Ali. Ich komme aus Syrien."
},
{
"wer": "B",
"t": "Was haben Sie vorher gemacht?"
},
{
"wer": "A",
"t": "Ich habe fünf Jahre als Verkäufer gearbeitet."
}
],
"c": "Du bist ein Kollege aus dem Team und fragst nach Teamarbeit.",
"wendung": "B fragt: Warum haben Sie ein Jahr nicht gearbeitet?"
},
{
"titel": "Stärken und Schwächen",
"bild": "bilder/dialog/bewerbung.jpg",
"a": "Du bewirbst dich als Pflegehelferin.",
"b": "Du bist der Heimleiter und fragst nach Stärken und Schwächen.",
"ziel": "A beschreibt eine Stärke und eine Schwäche gut.",
"hilfe": [
"Meine Stärke ist …",
"Manchmal bin ich …, aber ich …",
"Ich lerne schnell."
],
"c": "Du bist eine Freundin von A und hast A vorher mit Tipps vorbereitet.",
"wendung": "B fragt: Können Sie auch am Wochenende arbeiten?"
},
{
"titel": "Fragen am Ende",
"bild": "bilder/wort/gehalt.jpg",
"a": "Du bist fast fertig im Gespräch. Jetzt stellst du Fragen.",
"b": "Du bist der Chef einer Bäckerei und beantwortest Fragen.",
"ziel": "A weiß alles über die Stelle.",
"hilfe": [
"Wie sind die Arbeitszeiten?",
"Wann kann ich anfangen?",
"Gibt es eine Probezeit?",
"Wie geht es jetzt weiter?"
],
"c": "Du bist die Chefin der Personalabteilung und erklärst Gehalt und Probezeit.",
"wendung": "Der Chef bietet A die Stelle sofort an."
}
],
"fragen": [
{
"q": "Was ist dein Traumjob – und warum?",
"bsp": "Mein Traumjob ist <m>Köchin</m>, weil ich gern koche und mit Menschen arbeite.",
"folge": [
"Was brauchst du dafür?",
"Was machst du jetzt?"
],
"antw": [
"Mein Traumjob ist …, weil …",
"Dafür brauche ich …",
"Jetzt …"
]
},
{
"q": "Was sind deine drei größten Stärken?",
"bsp": "Ich bin <m>pünktlich</m>, <m>freundlich</m> und ich lerne schnell.",
"folge": [
"Gib ein Beispiel!",
"Was sagen Freunde über dich?"
],
"antw": [
"Ich bin …",
"Ich kann gut …",
"Zum Beispiel …"
]
},
{
"q": "Hattest du schon ein Vorstellungsgespräch in Deutschland? Wie war es?",
"bsp": "Ja, ich war <m>sehr nervös</m>, aber die Chefin war nett. Ich habe die Stelle bekommen!",
"folge": [
"Was hat man dich gefragt?",
"Was würdest du anders machen?"
],
"antw": [
"Ja / Nein, …",
"Man hat gefragt: …",
"Ich würde …"
]
}
],
"challenge": [
{
"frage": "Stell dich 90 Sekunden wie im Vorstellungsgespräch vor.",
"hilfe": [
"Mein Name ist …",
"Ich habe … gearbeitet.",
"Meine Stärken sind …",
"Ich interessiere mich für …, weil …"
]
},
{
"frage": "Erzähl von deinem ersten Job.",
"hilfe": [
"Mein erster Job war …",
"Ich musste …",
"Ich habe gelernt …"
]
}
],
"mission": {
"titel": "Deine Mission für die Bewerbung",
"aufgaben": [
"Übe deine Selbstvorstellung (drei Sätze) laut vor dem Spiegel.",
"Lies eine Stellenanzeige und bring drei neue Wörter mit.",
"Schreib auf: Warum möchtest du diese Arbeit? (2 Sätze)"
],
"satz": "Erzähl uns nächstes Mal deine Selbstvorstellung!"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Erzähl von einer Aufgabe, für die du verantwortlich warst.",
"bsp": "<m>In meiner letzten Position war ich für</m> die Kasse <m>verantwortlich</m>. <m>Dabei habe ich gelernt</m>, ruhig zu bleiben.",
"folge": [
"Was war schwierig?",
"Was hast du gut gemacht?"
],
"achtung": "verantwortlich <m>für</m> + Akkusativ.",
"bild": "bilder/dialog/bewerbung.jpg"
},
{
"f": "Im Gespräch fragt man dich nach deiner Schwäche. Was sagst du?",
"bsp": "<m>Eine meiner Schwächen ist</m> Ungeduld, <m>aber ich arbeite daran, indem</m> ich mir mehr Pausen plane.",
"folge": [
"Ist das eine gute Antwort?",
"Was sagst du lieber nicht?"
],
"achtung": "<m>indem</m> → Verb am Ende.",
"bild": "bilder/wort/lebenslauf.jpg"
}
],
"dialog": [
{
"f": "Du bekommst ein Angebot – aber nur befristet. Würdest du annehmen?",
"bsp": "Vielleicht. <m>Mich reizt an dieser Stelle</m> das Team, aber ich frage, ob eine Verlängerung möglich ist.",
"folge": [
"Wann würdest du Nein sagen?",
"Was ist dir wichtiger: Sicherheit oder Interesse?"
],
"achtung": "<m>ob</m> → Verb am Ende.",
"bild": "bilder/wort/vorstellungsgespraech.jpg"
}
],
"luecken": []
},
"titel": "Das Vorstellungsgespräch",
"emoji": "🤝",
"intro": "Sich vorstellen, Stärken nennen, Fragen beantworten und stellen – so überzeugst du im Vorstellungsgespräch.",
"titelBild": "bilder/wort/vorstellungsgespraech.jpg",
"titelZuruf": "Erzählen Sie mal etwas über sich!",
"einstieg": {
"bild": "bilder/dialog/bewerbung.jpg",
"frage": "Wie fühlst du dich vor einem Vorstellungsgespräch?",
"o": [
"Ganz entspannt",
"Etwas nervös",
"Sehr nervös"
],
"aufloesung": "Erzähl kurz: Wie war dein letztes Vorstellungsgespräch?"
},
"wortfeld": [
{
"w": "die Probezeit",
"bild": "bilder/dialog/bewerbung.jpg",
"bsp": "Die Probezeit dauert sechs Monate."
},
{
"w": "die Gehaltsvorstellung",
"bild": "bilder/wort-ki/gehaltsvorstellung.webp",
"bsp": "Was ist Ihre Gehaltsvorstellung?"
},
{
"w": "die Weiterbildung",
"bild": "bilder/wort/lebenslauf.jpg",
"bsp": "Die Firma bietet Weiterbildungen an."
},
{
"w": "der Quereinsteiger",
"bild": "bilder/wort/vorstellungsgespraech.jpg",
"bsp": "Als Quereinsteiger habe ich andere Erfahrungen."
},
{
"w": "die Teamfähigkeit",
"bild": "bilder/wort/vorstellungsgespraech.jpg",
"bsp": "Teamfähigkeit ist hier sehr wichtig."
},
{
"w": "befristet",
"bild": "bilder/dialog/bewerbung.jpg",
"bsp": "Der Vertrag ist zuerst auf ein Jahr befristet."
},
{
"w": "die Anerkennung",
"bild": "bilder/wort/lebenslauf.jpg",
"bsp": "Die Anerkennung meines Abschlusses läuft noch."
},
{
"w": "die Herausforderung",
"bild": "bilder/wort/vorstellungsgespraech.jpg",
"bsp": "Welche Herausforderung haben Sie gemeistert?"
}
],
"redemittel": [
{
"funktion": "Erfahrungen zeigen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>In meiner letzten Position war ich für</m> … <m>verantwortlich.</m>",
"erkl": "Verantwortung.",
"bsp": "In meiner letzten Position war ich für zehn Mitarbeiter verantwortlich."
},
{
"s": "<m>Ein Beispiel dafür ist</m> …",
"erkl": "Beweis.",
"bsp": "Ein Beispiel dafür ist ein Projekt, bei dem wir die Kosten um 20 % gesenkt haben."
},
{
"s": "<m>Dabei habe ich gelernt,</m> …",
"erkl": "Lernen.",
"bsp": "Dabei habe ich gelernt, auch unter Druck ruhig zu bleiben."
}
]
},
{
"funktion": "Schwierige Fragen",
"farbe": "rot",
"items": [
{
"s": "<m>Eine meiner Schwächen ist</m> …, <m>aber ich arbeite daran, indem</m> …",
"erkl": "Schwäche.",
"bsp": "Eine meiner Schwächen ist Ungeduld, aber ich arbeite daran, indem ich mir mehr Zeit nehme."
},
{
"s": "<m>Die Lücke im Lebenslauf erklärt sich dadurch, dass</m> …",
"erkl": "Lücke.",
"bsp": "Die Lücke im Lebenslauf erklärt sich dadurch, dass ich einen Sprachkurs gemacht habe."
},
{
"s": "<m>Meine Gehaltsvorstellung liegt bei</m> …",
"erkl": "Gehalt.",
"bsp": "Meine Gehaltsvorstellung liegt bei 45.000 Euro brutto im Jahr."
}
]
},
{
"funktion": "Motivation",
"farbe": "gold",
"items": [
{
"s": "<m>Mich reizt an dieser Stelle besonders,</m> …",
"erkl": "Was begeistert.",
"bsp": "Mich reizt an dieser Stelle besonders, dass ich international arbeiten kann."
},
{
"s": "<m>Ich kann mich gut mit</m> … <m>identifizieren.</m>",
"erkl": "Firma.",
"bsp": "Ich kann mich gut mit Ihren Werten identifizieren."
},
{
"s": "<m>In fünf Jahren sehe ich mich</m> …",
"erkl": "Zukunft.",
"bsp": "In fünf Jahren sehe ich mich in einer Position mit mehr Verantwortung."
}
]
},
{
"funktion": "Eigene Fragen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wie sieht ein typischer Arbeitstag aus?</m>",
"erkl": "Alltag.",
"bsp": "Wie sieht ein typischer Arbeitstag in dieser Position aus?"
},
{
"s": "<m>Welche Möglichkeiten zur Weiterbildung gibt es?</m>",
"erkl": "Entwicklung.",
"bsp": "Welche Möglichkeiten zur Weiterbildung gibt es?"
},
{
"s": "<m>Bis wann kann ich mit einer Rückmeldung rechnen?</m>",
"erkl": "Zeitplan.",
"bsp": "Bis wann kann ich mit einer Rückmeldung rechnen?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich arbeite daran,",
"pron"
],
[
"indem",
"pron"
],
[
"ich",
"nomen"
],
[
"mir mehr Zeit",
""
],
[
"nehme.",
"verb"
]
],
"regel": "indem: Verb am Ende."
},
{
"satz": [
[
"In fünf Jahren",
"pron"
],
[
"sehe",
"verb"
],
[
"ich",
"nomen"
],
[
"mich",
""
],
[
"in einer Führungsposition.",
""
]
],
"regel": "Zeit vorne → Verb auf Platz 2."
}
],
"saetze": [
{
"teile": [
[
"In meiner letzten Position",
"pron"
],
[
"war",
"verb"
],
[
"ich",
"nomen"
],
[
"für das Team",
""
],
[
"verantwortlich.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Dabei",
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
"viel",
""
],
[
"gelernt.",
"verb"
]
],
"hilfe": "Perfekt"
},
{
"teile": [
[
"Wie",
"pron"
],
[
"sieht",
"verb"
],
[
"ein typischer Tag",
"nomen"
],
[
"aus?",
"verb"
]
],
"hilfe": "trennbar"
},
{
"teile": [
[
"Bis wann",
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
"mit einer Antwort",
""
],
[
"rechnen?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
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
"situation": "Herr Mensah bewirbt sich als Elektroniker.",
"zeilen": [
{
"wer": "B",
"t": "Herr Mensah, warum haben Sie zwischen 2023 und 2024 nicht gearbeitet?"
},
{
"wer": "A",
"t": "<m>Die Lücke im Lebenslauf erklärt sich dadurch, dass</m> ich einen Intensivkurs Deutsch gemacht und auf die Anerkennung gewartet habe."
},
{
"wer": "B",
"t": "Verstehe. Was können Sie besonders gut?"
},
{
"wer": "A",
"t": "<m>In meiner letzten Position war ich für</m> die Wartung von Industrieanlagen <m>verantwortlich.</m> <m>Dabei habe ich gelernt,</m> Fehler schnell zu finden."
},
{
"wer": "B",
"t": "Und eine Schwäche?"
},
{
"wer": "A",
"t": "<m>Eine meiner Schwächen ist</m> Perfektionismus, <m>aber ich arbeite daran, indem</m> ich Prioritäten setze."
},
{
"wer": "B",
"t": "Was ist Ihre Gehaltsvorstellung?"
},
{
"wer": "A",
"t": "<m>Meine Gehaltsvorstellung liegt bei</m> 3.400 Euro brutto im Monat. <m>Welche Möglichkeiten zur Weiterbildung gibt es?</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "In meiner letzten Position war ich für das Lager ___.",
"loes": "verantwortlich"
},
{
"wer": "A",
"t": "Dabei habe ich ___, ruhig zu bleiben.",
"loes": "gelernt"
},
{
"wer": "A",
"t": "Ich arbeite daran, ___ ich mir mehr Zeit nehme.",
"loes": "indem"
},
{
"wer": "A",
"t": "Meine ___ liegt bei 3.000 Euro brutto.",
"loes": "Gehaltsvorstellung"
},
{
"wer": "B",
"t": "Die ___ dauert sechs Monate.",
"loes": "Probezeit"
},
{
"wer": "A",
"t": "Bis wann kann ich mit einer ___ rechnen?",
"loes": "Rückmeldung"
}
],
"woerter": [
"verantwortlich",
"gelernt",
"indem",
"Gehaltsvorstellung",
"Probezeit",
"Rückmeldung"
]
},
"wassagen": [
{
"situation": "Die Frage: ‚Was ist Ihre größte Schwäche?‘",
"o": [
"„Ich habe keine.“",
"„Eine meiner Schwächen ist …, aber ich arbeite daran, indem …“",
"„Ich bin faul.“"
],
"r": 1,
"warum": "Echte Schwäche + was du dagegen tust."
},
{
"situation": "Die Frage: ‚Was ist Ihre Gehaltsvorstellung?‘",
"o": [
"„Egal.“",
"„Meine Gehaltsvorstellung liegt bei 42.000 Euro brutto im Jahr.“",
"„So viel wie möglich.“"
],
"r": 1,
"warum": "Konkrete Zahl – vorher recherchieren!"
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Die Lücke im Lebenslauf",
"bild": "bilder/wort/lebenslauf.jpg",
"a": "Du hast eine Lücke von 18 Monaten im Lebenslauf.",
"b": "Du bist die Personalchefin und fragst kritisch nach.",
"ziel": "A überzeugt trotz Lücke.",
"hilfe": [
"Die Lücke erklärt sich dadurch, dass …",
"Dabei habe ich gelernt …",
"In meiner letzten Position …"
],
"c": "Du bist der Fachbereichsleiter und interessierst dich für die Fachkenntnisse.",
"wendung": "B fragt nach einem Zeugnis vom letzten Arbeitgeber – A hat keins."
},
{
"titel": "Gehaltsverhandlung",
"bild": "bilder/wort-ki/gehaltsvorstellung.webp",
"a": "Du bekommst ein Angebot, aber das Gehalt ist zu niedrig.",
"b": "Du bist der Chef und hast wenig Budget.",
"ziel": "Ein Paket, mit dem A zufrieden ist.",
"hilfe": [
"Meine Gehaltsvorstellung liegt bei …",
"Mich reizt an dieser Stelle …",
"Welche Möglichkeiten …?"
],
"c": "Du bist von der Personalabteilung und kennst andere Vorteile (Jobticket, Homeoffice).",
"wendung": "Ein anderes Unternehmen hat A auch ein Angebot gemacht."
},
{
"titel": "Quereinsteiger",
"bild": "bilder/wort/vorstellungsgespraech.jpg",
"a": "Du warst Lehrerin und willst jetzt in die IT wechseln.",
"b": "Du bist Teamleiter IT und skeptisch.",
"ziel": "B sieht die Vorteile von A.",
"hilfe": [
"Ein Beispiel dafür ist …",
"Mich reizt besonders …",
"In fünf Jahren sehe ich mich …"
],
"c": "Du bist eine Kollegin, die selbst Quereinsteigerin war.",
"wendung": "B stellt eine technische Testfrage."
}
],
"fragen": [
{
"q": "Was ist die schwierigste Frage in einem Vorstellungsgespräch – und wie antwortest du?",
"bsp": "Die Frage nach <m>Schwächen</m>. Ich sage eine echte Schwäche und was ich dagegen tue.",
"folge": [
"Was ist eine schlechte Antwort?",
"Was fragst du selbst?"
],
"antw": [
"Die schwierigste Frage ist …",
"Ich antworte …",
"Ich frage …"
]
},
{
"q": "Was ist dir bei einer neuen Stelle wichtiger: Gehalt, Team oder Arbeitszeit?",
"bsp": "Mir ist das <m>Team</m> am wichtigsten. Ein gutes Team ist mehr wert als 200 Euro mehr.",
"folge": [
"Würdest du für mehr Geld wechseln?",
"Was ist ein No-Go?"
],
"antw": [
"Mir ist … am wichtigsten.",
"Ich würde …",
"Ein No-Go ist …"
]
},
{
"q": "Wie erklärst du eine Lücke im Lebenslauf?",
"bsp": "Ich sage ehrlich: <m>Die Lücke erklärt sich dadurch, dass</m> ich nach Deutschland gezogen bin und Deutsch gelernt habe.",
"folge": [
"Ist Ehrlichkeit immer gut?",
"Was sagen Arbeitgeber?"
],
"antw": [
"Die Lücke erklärt sich dadurch, dass …",
"In dieser Zeit habe ich …",
"Ehrlich zu sein …"
]
}
],
"challenge": [
{
"frage": "Beantworte 90 Sekunden: ‚Warum sollten wir gerade Sie einstellen?‘",
"hilfe": [
"Erstens …",
"In meiner letzten Position …",
"Mich reizt besonders …"
]
},
{
"frage": "Gib 90 Sekunden Tipps für Vorstellungsgespräche in Deutschland.",
"hilfe": [
"Wichtig ist …",
"Man sollte …",
"Auf keinen Fall …"
]
}
],
"mission": {
"titel": "Deine Mission für die Bewerbung",
"aufgaben": [
"Schreib eine Antwort auf die Frage „Was ist Ihre größte Schwäche?“ und bring sie mit.",
"Erzähl ein Beispiel für eine Aufgabe, die du gut gelöst hast (STAR: Situation, Aufgabe, Handlung, Ergebnis).",
"Finde heraus, was in deinem Beruf ein normales Gehalt ist."
],
"satz": "Erzähl uns nächstes Mal deine Antworten!"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was unterscheidet dich von anderen Bewerbern?",
"bsp": "<m>Was mich von anderen Bewerbern unterscheidet, ist</m> meine internationale Erfahrung.",
"folge": [
"Gib ein konkretes Beispiel!",
"Wie bleibst du dabei bescheiden?"
],
"achtung": "<m>Was</m> mich …, <m>ist</m> … – Spaltsatz.",
"bild": "bilder/dialog/bewerbung.jpg"
},
{
"f": "Wie verhandelst du dein Gehalt?",
"bsp": "<m>Angesichts meiner Qualifikation halte ich eine Vergütung im Bereich von</m> 55.000 Euro <m>für angemessen</m>.",
"folge": [
"Was machst du bei einem niedrigeren Angebot?",
"Was ist dir außer Geld wichtig?"
],
"achtung": "für angemessen <m>halten</m>.",
"bild": "bilder/dialog/c1-gehalt-und-luecke.jpg"
}
],
"dialog": [
{
"f": "Nach der Probezeit: Wie sprichst du ein neues Gehalt an?",
"bsp": "<m>Ich konnte nachweislich</m> Kosten senken. <m>Wäre es denkbar</m>, mein Gehalt jetzt anzupassen?",
"folge": [
"Wann ist der richtige Moment?",
"Welche Argumente hast du?"
],
"achtung": "Erfolg + Bitte: erst Fakten, dann Frage.",
"bild": "bilder/wort/vorstellungsgespraech.jpg"
}
],
"luecken": []
},
"titel": "Das Vorstellungsgespräch",
"emoji": "🤝",
"intro": "Sich vorstellen, Stärken nennen, Fragen beantworten und stellen – so überzeugst du im Vorstellungsgespräch.",
"titelBild": "bilder/wort/vorstellungsgespraech.jpg",
"titelZuruf": "Erzählen Sie mal etwas über sich!",
"einstieg": {
"bild": "bilder/dialog/bewerbung.jpg",
"frage": "Wie fühlst du dich vor einem Vorstellungsgespräch?",
"o": [
"Ganz entspannt",
"Etwas nervös",
"Sehr nervös"
],
"aufloesung": "Erzähl kurz: Wie war dein letztes Vorstellungsgespräch?"
},
"wortfeld": [
{
"w": "das Assessment-Center",
"bild": "bilder/wort/vorstellungsgespraech.jpg",
"bsp": "Im Assessment-Center gibt es Gruppenaufgaben."
},
{
"w": "die Führungserfahrung",
"bild": "bilder/wort/chef.jpg",
"bsp": "Für die Stelle ist Führungserfahrung erforderlich."
},
{
"w": "die Kündigungsfrist",
"bild": "bilder/wort/lebenslauf.jpg",
"bsp": "Meine Kündigungsfrist beträgt drei Monate."
},
{
"w": "die Vergütung",
"bild": "bilder/wort/gehalt.jpg",
"bsp": "Die Vergütung setzt sich aus Fixgehalt und Bonus zusammen."
},
{
"w": "die Unternehmenswerte",
"bild": "bilder/dialog/bewerbung.jpg",
"bsp": "Die Unternehmenswerte sollten zu meinen eigenen passen."
},
{
"w": "die Diskriminierung",
"bild": "bilder/dialog/c1-gehalt-und-luecke.jpg",
"bsp": "Anonyme Bewerbungen sollen Diskriminierung verhindern."
},
{
"w": "der Fachkräftemangel",
"bild": "bilder/wort/vorstellungsgespraech.jpg",
"bsp": "Durch den Fachkräftemangel verhandeln Bewerber selbstbewusster."
},
{
"w": "die Gehaltsspanne",
"bild": "bilder/wort-ki/gehaltsvorstellung.webp",
"bsp": "Ich nenne lieber eine Gehaltsspanne als eine feste Zahl."
}
],
"redemittel": [
{
"funktion": "Souverän präsentieren",
"farbe": "gold",
"items": [
{
"s": "<m>Was mich von anderen Bewerbern unterscheidet, ist</m> …",
"erkl": "Alleinstellungsmerkmal.",
"bsp": "Was mich von anderen Bewerbern unterscheidet, ist meine internationale Erfahrung."
},
{
"s": "<m>Ich konnte nachweislich</m> …",
"erkl": "Erfolge.",
"bsp": "Ich konnte nachweislich die Kundenzufriedenheit um 15 Prozent steigern."
},
{
"s": "<m>Gerade meine</m> … <m>Erfahrung würde Ihrem Team zugutekommen, weil</m> …",
"erkl": "Nutzen.",
"bsp": "Gerade meine interkulturelle Erfahrung würde Ihrem Team zugutekommen, weil Sie neue Märkte erschließen."
}
]
},
{
"funktion": "Klug verhandeln",
"farbe": "rot",
"items": [
{
"s": "<m>Angesichts meiner Qualifikation halte ich eine Vergütung im Bereich von</m> … <m>für angemessen.</m>",
"erkl": "Gehalt.",
"bsp": "Angesichts meiner Qualifikation halte ich eine Vergütung im Bereich von 60.000 bis 65.000 Euro für angemessen."
},
{
"s": "<m>Wäre es denkbar,</m> …?",
"erkl": "Flexibilität.",
"bsp": "Wäre es denkbar, das Gehalt nach der Probezeit neu zu verhandeln?"
},
{
"s": "<m>Für mich ist neben dem Gehalt auch</m> … <m>entscheidend.</m>",
"erkl": "Andere Faktoren.",
"bsp": "Für mich ist neben dem Gehalt auch die Möglichkeit zur Weiterentwicklung entscheidend."
}
]
},
{
"funktion": "Kritisch nachfragen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wie gehen Sie im Unternehmen mit</m> … <m>um?</m>",
"erkl": "Kultur.",
"bsp": "Wie gehen Sie im Unternehmen mit Fehlern um?"
},
{
"s": "<m>Was war der Grund, warum die Stelle frei geworden ist?</m>",
"erkl": "Hintergrund.",
"bsp": "Was war der Grund, warum die Stelle frei geworden ist?"
},
{
"s": "<m>Woran würden Sie nach einem Jahr meinen Erfolg messen?</m>",
"erkl": "Erwartungen.",
"bsp": "Woran würden Sie nach einem Jahr meinen Erfolg messen?"
}
]
},
{
"funktion": "Diskutieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Es ist erwiesen, dass</m> …",
"erkl": "Fakten.",
"bsp": "Es ist erwiesen, dass Bewerber mit ausländischem Namen seltener eingeladen werden."
},
{
"s": "<m>Kritiker wenden ein, dass</m> …",
"erkl": "Gegenargument.",
"bsp": "Kritiker wenden ein, dass anonyme Bewerbungen das Problem nur verschieben."
},
{
"s": "<m>Letzten Endes kommt es darauf an,</m> …",
"erkl": "Fazit.",
"bsp": "Letzten Endes kommt es darauf an, dass Kompetenz zählt – nicht Herkunft."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Was mich unterscheidet,",
"pron"
],
[
"ist",
"verb"
],
[
"meine internationale Erfahrung.",
"nomen"
]
],
"regel": "Nebensatz als Subjekt → Verb auf Platz 2."
},
{
"satz": [
[
"Woran",
"pron"
],
[
"würden",
"verb"
],
[
"Sie",
"nomen"
],
[
"meinen Erfolg",
""
],
[
"messen?",
"verb"
]
],
"regel": "würden + Infinitiv am Ende."
}
],
"saetze": [
{
"teile": [
[
"Ich",
"nomen"
],
[
"konnte",
"verb"
],
[
"die Zufriedenheit",
""
],
[
"deutlich",
""
],
[
"steigern.",
"verb"
]
],
"hilfe": "Modalverb Präteritum"
},
{
"teile": [
[
"Wäre",
"verb"
],
[
"es",
"nomen"
],
[
"denkbar,",
""
],
[
"das Gehalt",
""
],
[
"neu",
""
],
[
"zu verhandeln?",
"verb"
]
],
"hilfe": "zu-Infinitiv"
},
{
"teile": [
[
"Es ist erwiesen,",
"pron"
],
[
"dass",
"pron"
],
[
"Bewerber",
"nomen"
],
[
"seltener",
""
],
[
"eingeladen werden.",
"verb"
]
],
"hilfe": "Passiv im dass-Satz"
},
{
"teile": [
[
"Kritiker wenden ein,",
"pron"
],
[
"dass",
"pron"
],
[
"das Problem",
"nomen"
],
[
"bleibt.",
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
"situation": "Frau Kowalska verhandelt am Ende eines Gesprächs für eine Teamleitung.",
"zeilen": [
{
"wer": "B",
"t": "Warum sollten wir uns für Sie entscheiden?"
},
{
"wer": "A",
"t": "<m>Was mich von anderen Bewerbern unterscheidet, ist</m> die Kombination aus Fachwissen und Führungserfahrung. <m>Ich konnte nachweislich</m> die Fluktuation in meinem Team halbieren."
},
{
"wer": "B",
"t": "Beeindruckend. Was sind Ihre Gehaltsvorstellungen?"
},
{
"wer": "A",
"t": "<m>Angesichts meiner Qualifikation halte ich eine Vergütung im Bereich von</m> 72.000 bis 76.000 Euro <m>für angemessen.</m>"
},
{
"wer": "B",
"t": "Unser Budget liegt eher bei 68.000."
},
{
"wer": "A",
"t": "<m>Für mich ist neben dem Gehalt auch</m> Weiterbildung <m>entscheidend.</m> <m>Wäre es denkbar,</m> das Gehalt nach der Probezeit neu zu verhandeln und ein Führungscoaching zu finanzieren?"
},
{
"wer": "B",
"t": "Das lässt sich einrichten. Darf ich fragen: Haben Sie noch Fragen an uns?"
},
{
"wer": "A",
"t": "Ja. <m>Woran würden Sie nach einem Jahr meinen Erfolg messen?</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Was mich von anderen Bewerbern ___, ist …",
"loes": "unterscheidet"
},
{
"wer": "A",
"t": "Ich konnte ___ die Kosten senken.",
"loes": "nachweislich"
},
{
"wer": "A",
"t": "Angesichts meiner Qualifikation halte ich … für ___.",
"loes": "angemessen"
},
{
"wer": "A",
"t": "Wäre es ___, das Gehalt später neu zu verhandeln?",
"loes": "denkbar"
},
{
"wer": "A",
"t": "Woran würden Sie meinen Erfolg ___?",
"loes": "messen"
},
{
"wer": "A",
"t": "Kritiker ___ ein, dass …",
"loes": "wenden"
}
]
},
"wassagen": [
{
"situation": "Du willst ein Gehalt nennen, aber flexibel bleiben.",
"o": [
"„Ich will 70.000.“",
"„Angesichts meiner Qualifikation halte ich eine Vergütung im Bereich von 68.000 bis 72.000 Euro für angemessen.“",
"„Was zahlen Sie denn?“"
],
"r": 1,
"warum": "Spanne + Begründung."
},
{
"situation": "Du willst die Unternehmenskultur prüfen.",
"o": [
"„Ist es hier nett?“",
"„Wie gehen Sie im Unternehmen mit Fehlern um?“",
"„Gibt es Obst?“"
],
"r": 1,
"warum": "Eine kluge Frage zeigt Reflexion."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Die Teamleitung",
"bild": "bilder/dialog/c1-gehalt-und-luecke.jpg",
"a": "Du bewirbst dich auf eine Führungsposition.",
"b": "Du bist die Geschäftsführerin und fragst sehr kritisch.",
"ziel": "Eine Entscheidung mit Begründung.",
"hilfe": [
"Was mich unterscheidet, ist …",
"Ich konnte nachweislich …",
"Woran würden Sie … messen?"
],
"c": "Du bist ein künftiger Mitarbeiter von A im Gespräch.",
"wendung": "C fragt: Wie würden Sie mit einem Mitarbeiter umgehen, der ständig zu spät kommt?"
},
{
"titel": "Die Verhandlung",
"bild": "bilder/wort-ki/gehaltsvorstellung.webp",
"a": "Du hast zwei Angebote und verhandelst mit deiner Lieblingsfirma.",
"b": "Du bist Personalchef und willst A unbedingt, hast aber Grenzen.",
"ziel": "Ein Vertrag, den beide unterschreiben wollen.",
"hilfe": [
"Angesichts meiner Qualifikation …",
"Wäre es denkbar …?",
"Für mich ist neben dem Gehalt …"
],
"c": "Du bist die künftige Chefin von A und bringst Argumente für die Stelle.",
"wendung": "Die andere Firma erhöht während des Gesprächs per E-Mail ihr Angebot."
},
{
"titel": "Podium: Anonyme Bewerbungen",
"bild": "bilder/dialog/bewerbung.jpg",
"a": "Du forderst anonyme Bewerbungen für alle Firmen.",
"b": "Du bist Unternehmer und hältst das für bürokratisch.",
"ziel": "Ein differenziertes Ergebnis.",
"hilfe": [
"Es ist erwiesen, dass …",
"Kritiker wenden ein, dass …",
"Letzten Endes kommt es darauf an …"
],
"c": "Du bist Forscherin und kennst Studien zu Diskriminierung.",
"wendung": "Ein Bewerber erzählt: Mit deutschem Namen bekam er sofort Einladungen."
}
],
"fragen": [
{
"q": "Sollten Bewerbungen anonym sein – ohne Foto, Name und Alter?",
"bsp": "<m>Ich halte das für sinnvoll</m>, weil es Diskriminierung verringert. Aber im Gespräch sieht man sich ja doch.",
"folge": [
"Was spricht dagegen?",
"Wie ist es in deinem Land?"
],
"antw": [
"Ich halte das für …, weil …",
"Dagegen spricht …",
"In meinem Land …"
]
},
{
"q": "Wie verhandelst du dein Gehalt, ohne unbescheiden zu wirken?",
"bsp": "Ich nenne eine <m>konkrete Zahl mit Begründung</m> – meine Erfahrung und den Marktwert.",
"folge": [
"Nennst du zuerst die Zahl?",
"Was machst du bei einem Nein?"
],
"antw": [
"Ich nenne …",
"Angesichts meiner …",
"Bei einem Nein …"
]
},
{
"q": "Was unterscheidet dich von anderen Bewerbern? Pitch dich in 30 Sekunden.",
"bsp": "<m>Was mich unterscheidet, ist</m> meine Erfahrung in zwei Ländern – ich verstehe Kunden aus beiden Kulturen.",
"folge": [
"Was würde ein Chef fragen?",
"Wie bleibst du überzeugend?"
],
"antw": [
"Was mich unterscheidet, ist …",
"Ich konnte nachweislich …",
"Ihrem Team würde …"
]
}
],
"challenge": [
{
"frage": "Pitch 90 Sekunden: Warum bist du die beste Wahl für deinen Traumjob?",
"hilfe": [
"Was mich unterscheidet …",
"Ich konnte nachweislich …",
"Gerade meine … würde …"
]
},
{
"frage": "Erkläre 90 Sekunden, wie man ein Gehalt in Deutschland klug verhandelt.",
"hilfe": [
"Zunächst sollte man …",
"Wichtig ist …",
"Letzten Endes …"
]
}
],
"mission": {
"titel": "Deine Mission für die Bewerbung",
"aufgaben": [
"Nimm deinen 30-Sekunden-Pitch als Sprachnachricht auf und hör ihn dir an.",
"Formuliere deine Gehaltsvorstellung mit zwei Argumenten.",
"Lies eine Stellenanzeige für Führungskräfte und erklär uns die Anforderungen."
],
"satz": "Erzähl uns nächstes Mal deinen Pitch!"
}
}
},
"sp-telefon": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie fühlst du dich, wenn du auf Deutsch telefonierst?",
"bsp": "Ein bisschen nervös. Ich sage oft: <m>Wie ist Ihr Name, bitte?</m> Können Sie das buchstabieren?",
"folge": [
"Was ist am schwierigsten?",
"Mit wem telefonierst du auf Deutsch?"
],
"achtung": "buchstabieren: A wie Anton …",
"bild": "bilder/dialog/telefon-melden.jpg"
},
{
"f": "Frau Berger ist nicht da. Was sagst du am Telefon?",
"bsp": "<m>Frau Berger ist leider nicht da.</m> <m>Kann ich etwas ausrichten?</m>",
"folge": [
"Was notierst du?",
"Was sagst du zum Schluss?"
],
"achtung": "ausrichten – trennbar.",
"bild": "bilder/dialog/telefon-melden.jpg"
}
],
"dialog": [
{
"f": "Der Anrufer ist sehr ungeduldig. Was sagst du?",
"bsp": "<m>Einen Moment, bitte.</m> <m>Ich wiederhole:</m> Ihre Nummer ist 0171 …",
"folge": [
"Wie bleibst du ruhig?",
"Was nervt dich am Telefon?"
],
"achtung": "ruhig wiederholen = Sicherheit.",
"bild": "bilder/bereich/sp-anruf.webp"
}
],
"luecken": []
},
"titel": "Am Telefon mit Kunden",
"emoji": "📞",
"intro": "Sich richtig melden, Nachrichten aufnehmen, Kunden helfen, Beschwerden lösen – sicher telefonieren im Beruf.",
"titelBild": "bilder/bereich/sp-anruf.webp",
"titelZuruf": "Firma Weber, guten Tag!",
"einstieg": {
"bild": "bilder/dialog/telefon-melden.jpg",
"frage": "Wie fühlst du dich beim Telefonieren auf Deutsch?",
"o": [
"Kein Problem",
"Etwas unsicher",
"Ich hasse es!"
],
"aufloesung": "Erzählt kurz: Warum ist Telefonieren schwieriger als ein Gespräch?"
},
"wortfeld": [
{
"w": "der Kunde",
"bild": "bilder/wort-ki/kunde.webp",
"bsp": "Ein Kunde ruft wegen einer Bestellung an."
},
{
"w": "anrufen",
"bild": "bilder/dialog/telefon-melden.jpg",
"bsp": "Ich rufe Sie morgen wieder an."
},
{
"w": "der Rückruf",
"bild": "bilder/wort-ki/rueckruf.webp",
"bsp": "Herr Lang bittet um Rückruf."
},
{
"w": "der Anrufbeantworter",
"bild": "bilder/wort-ki/anrufbeantworter.webp",
"bsp": "Bitte sprechen Sie auf den Anrufbeantworter."
},
{
"w": "verbinden",
"bild": "bilder/dialog/telefon-ausrichten.jpg",
"bsp": "Einen Moment, ich verbinde Sie."
},
{
"w": "ausrichten",
"bild": "bilder/dialog/telefon-ausrichten.jpg",
"bsp": "Kann ich ihr etwas ausrichten?"
},
{
"w": "buchstabieren",
"bild": "bilder/dialog/telefon-melden.jpg",
"bsp": "Können Sie Ihren Namen bitte buchstabieren?"
},
{
"w": "die Beschwerde",
"bild": "bilder/wort-ki/beschwerde.webp",
"bsp": "Der Kunde hat eine Beschwerde."
}
],
"redemittel": [
{
"funktion": "Sich melden",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Firma</m> Weber, <m>Sie sprechen mit</m> … <m>Guten Tag!</m>",
"erkl": "Annehmen.",
"bsp": "Firma Weber, Sie sprechen mit Laura Kim. Guten Tag!"
},
{
"s": "<m>Was kann ich für Sie tun?</m>",
"erkl": "Anliegen fragen.",
"bsp": "Was kann ich für Sie tun?"
},
{
"s": "<m>Wie ist Ihr Name, bitte?</m>",
"erkl": "Name.",
"bsp": "Wie ist Ihr Name, bitte? Können Sie ihn buchstabieren?"
}
]
},
{
"funktion": "Weiterverbinden",
"farbe": "gold",
"items": [
{
"s": "<m>Einen Moment, bitte. Ich verbinde Sie.</m>",
"erkl": "Verbinden.",
"bsp": "Einen Moment, bitte. Ich verbinde Sie mit Herrn Lang."
},
{
"s": "<m>Frau</m> Berger <m>ist leider nicht da.</m>",
"erkl": "Nicht da.",
"bsp": "Herr Lang ist leider gerade in einer Besprechung."
},
{
"s": "<m>Kann ich etwas ausrichten?</m>",
"erkl": "Nachricht.",
"bsp": "Kann ich ihm etwas ausrichten?"
}
]
},
{
"funktion": "Nachricht aufnehmen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Wie ist Ihre Telefonnummer?</m>",
"erkl": "Nummer.",
"bsp": "Wie ist Ihre Telefonnummer?"
},
{
"s": "<m>Ich wiederhole:</m> …",
"erkl": "Prüfen.",
"bsp": "Ich wiederhole: 0176 – 23 45 67."
},
{
"s": "<m>Sie ruft Sie</m> heute Nachmittag <m>zurück.</m>",
"erkl": "Zusagen.",
"bsp": "Er ruft Sie morgen früh zurück."
}
]
},
{
"funktion": "Nicht verstanden",
"farbe": "rot",
"items": [
{
"s": "<m>Entschuldigung, die Verbindung ist schlecht.</m>",
"erkl": "Technik.",
"bsp": "Entschuldigung, die Verbindung ist schlecht. Können Sie das wiederholen?"
},
{
"s": "<m>Können Sie bitte etwas langsamer sprechen?</m>",
"erkl": "Tempo.",
"bsp": "Können Sie bitte etwas langsamer sprechen?"
},
{
"s": "<m>Habe ich das richtig verstanden:</m> …?",
"erkl": "Sicher sein.",
"bsp": "Habe ich das richtig verstanden: Sie brauchen die Lieferung bis Freitag?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Kann",
"verb"
],
[
"ich",
"nomen"
],
[
"ihr",
""
],
[
"etwas",
""
],
[
"ausrichten?",
"verb"
]
],
"regel": "trennbar im Infinitiv am Ende."
},
{
"satz": [
[
"Er",
"nomen"
],
[
"ruft",
"verb"
],
[
"Sie",
""
],
[
"morgen",
""
],
[
"zurück.",
"verb"
]
],
"regel": "zurückrufen: zurück am Ende."
}
],
"saetze": [
{
"teile": [
[
"Was",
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
"für Sie",
""
],
[
"tun?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Einen Moment,",
"pron"
],
[
"ich",
"nomen"
],
[
"verbinde",
"verb"
],
[
"Sie.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Können",
"verb"
],
[
"Sie",
"nomen"
],
[
"das",
""
],
[
"buchstabieren?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Herr Lang",
"nomen"
],
[
"ist",
"verb"
],
[
"leider",
""
],
[
"nicht da.",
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
"situation": "Laura arbeitet am Empfang einer Firma.",
"zeilen": [
{
"wer": "A",
"t": "<m>Firma</m> Weber, <m>Sie sprechen mit</m> Laura Kim. <m>Guten Tag!</m>"
},
{
"wer": "B",
"t": "Guten Tag, hier ist Schröder. Ich möchte Herrn Lang sprechen."
},
{
"wer": "A",
"t": "<m>Einen Moment, bitte.</m> … Oh, <m>Herr Lang ist leider nicht da.</m> <m>Kann ich etwas ausrichten?</m>"
},
{
"wer": "B",
"t": "Ja, er soll mich bitte zurückrufen. Es geht um die Lieferung."
},
{
"wer": "A",
"t": "Gern. <m>Wie ist Ihre Telefonnummer?</m>"
},
{
"wer": "B",
"t": "0151 – 44 67 89 12."
},
{
"wer": "A",
"t": "<m>Ich wiederhole:</m> 0151 – 44 67 89 12. <m>Er ruft Sie</m> heute Nachmittag <m>zurück.</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Was kann ich für Sie ___?",
"loes": "tun"
},
{
"wer": "A",
"t": "Einen Moment, ich ___ Sie.",
"loes": "verbinde"
},
{
"wer": "A",
"t": "Herr Lang ist leider nicht ___.",
"loes": "da"
},
{
"wer": "A",
"t": "Kann ich etwas ___?",
"loes": "ausrichten"
},
{
"wer": "A",
"t": "Können Sie Ihren Namen bitte ___?",
"loes": "buchstabieren"
},
{
"wer": "A",
"t": "Er ruft Sie morgen ___.",
"loes": "zurück"
}
],
"woerter": [
"tun",
"verbinde",
"da",
"ausrichten",
"buchstabieren",
"zurück"
]
},
"wassagen": [
{
"situation": "Du verstehst den Namen des Anrufers nicht.",
"o": [
"„Was?“",
"„Entschuldigung, können Sie Ihren Namen bitte buchstabieren?“",
"Einfach irgendwas aufschreiben."
],
"r": 1,
"warum": "Namen immer buchstabieren lassen."
},
{
"situation": "Die Kollegin ist nicht im Büro.",
"o": [
"„Sie ist nicht da. Tschüss.“",
"„Frau Berger ist leider nicht da. Kann ich etwas ausrichten?“",
"„Rufen Sie später an.“"
],
"r": 1,
"warum": "Immer eine Nachricht anbieten."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Am Empfang",
"bild": "bilder/dialog/telefon-melden.jpg",
"a": "Du arbeitest am Empfang und nimmst Anrufe an.",
"b": "Du rufst an und willst die Chefin sprechen. Sie ist nicht da.",
"ziel": "Die Nachricht kommt richtig an.",
"hilfe": [
"Firma …, Sie sprechen mit …",
"… ist leider nicht da.",
"Kann ich etwas ausrichten?",
"Ich wiederhole: …"
],
"beispiel": [
{
"wer": "A",
"t": "Firma Klein, guten Tag!"
},
{
"wer": "B",
"t": "Hallo, ich möchte Frau Klein sprechen."
},
{
"wer": "A",
"t": "Sie ist leider nicht da. Kann ich etwas ausrichten?"
},
{
"wer": "B",
"t": "Ja, bitte. Sie soll mich zurückrufen."
}
],
"c": "Du bist die Chefin und rufst später zurück.",
"wendung": "B hat einen sehr schwierigen Namen."
},
{
"titel": "Die Bestellung",
"bild": "bilder/wort-ki/kunde.webp",
"a": "Du arbeitest im Kundenservice eines Onlineshops.",
"b": "Du bist Kunde und willst wissen, wo deine Bestellung ist.",
"ziel": "Der Kunde weiß, wann die Bestellung kommt.",
"hilfe": [
"Was kann ich für Sie tun?",
"Wie ist Ihre Bestellnummer?",
"Einen Moment, ich frage nach.",
"Habe ich das richtig verstanden?"
],
"c": "Du arbeitest im Lager und weißt mehr.",
"wendung": "Die Bestellung ging an eine falsche Adresse."
},
{
"titel": "Schlechte Verbindung",
"bild": "bilder/wort-ki/anrufbeantworter.webp",
"a": "Du rufst bei einer Firma an. Die Verbindung ist schlecht.",
"b": "Du arbeitest in der Firma und verstehst A kaum.",
"ziel": "Alle Informationen sind richtig angekommen.",
"hilfe": [
"Die Verbindung ist schlecht.",
"Können Sie das wiederholen?",
"Ich wiederhole …"
],
"c": "Du bist ein Kollege von B und übernimmst das Gespräch.",
"wendung": "Die Verbindung bricht ab – A muss eine Nachricht auf den Anrufbeantworter sprechen."
}
],
"fragen": [
{
"q": "Mit wem telefonierst du auf Deutsch?",
"bsp": "Ich telefoniere mit dem <m>Arzt</m>, mit der Schule und manchmal mit dem Vermieter.",
"folge": [
"Was ist am schwierigsten?",
"Schreibst du lieber?"
],
"antw": [
"Ich telefoniere mit …",
"Am schwierigsten ist …",
"Ich schreibe lieber …"
]
},
{
"q": "Was sagst du, wenn du am Telefon nichts verstehst?",
"bsp": "Ich sage: „<m>Können Sie das bitte wiederholen?</m> Langsamer, bitte.“",
"folge": [
"Fällt dir das schwer?",
"Was machst du sonst?"
],
"antw": [
"Ich sage: …",
"Manchmal …",
"Ich frage nach …"
]
},
{
"q": "Wie meldest du dich am Telefon?",
"bsp": "Ich sage meinen <m>Namen</m>: „Hier ist Ana Silva, guten Tag.“",
"folge": [
"Wie ist das in deinem Land?",
"Was sagt man am Ende?"
],
"antw": [
"Ich sage: …",
"In meinem Land …",
"Am Ende sagt man …"
]
}
],
"challenge": [
{
"frage": "Sprich 90 Sekunden eine (ausgedachte) Nachricht auf einen Anrufbeantworter.",
"hilfe": [
"Guten Tag, hier ist …",
"Ich rufe an, weil …",
"Bitte rufen Sie mich zurück unter …"
]
},
{
"frage": "Erklär einer neuen Kollegin, wie man in deiner Firma Anrufe annimmt.",
"hilfe": [
"Zuerst sagst du …",
"Wenn jemand nicht da ist, …",
"Wichtig ist …"
]
}
],
"mission": {
"titel": "Deine Mission am Telefon",
"aufgaben": [
"Ruf irgendwo auf Deutsch an (Arzt, Geschäft, Bibliothek) und stell eine Frage.",
"Buchstabier deinen Namen auf Deutsch (A wie Anton …).",
"Sag am Ende: „Vielen Dank, auf Wiederhören!“"
],
"satz": "Erzähl uns nächstes Mal: Wen hast du angerufen?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Rufst du lieber an oder schreibst du lieber eine Mail – und warum?",
"bsp": "Ich schreibe lieber, weil ich dann Zeit habe. Aber am Telefon frage ich: <m>Passt es Ihnen gerade?</m>",
"folge": [
"Wann ist Telefonieren besser?",
"Was ist bei Mails schwierig?"
],
"achtung": "<m>Ihnen</m> passt es – Dativ.",
"bild": "bilder/dialog/telefon-melden.jpg"
},
{
"f": "Ein Kunde ruft verärgert an. Was sagst du zuerst?",
"bsp": "<m>Das tut mir leid, dass</m> die Lieferung nicht angekommen ist. <m>Ich verstehe Ihren Ärger.</m>",
"folge": [
"Was bietest du an?",
"Wie beendest du das Gespräch?"
],
"achtung": "erst Verständnis, dann Lösung.",
"bild": "bilder/dialog/telefon-melden.jpg"
}
],
"dialog": [
{
"f": "Auch der Express-Versand kommt nicht an. Was schlägst du vor?",
"bsp": "<m>Ich schlage Ihnen Folgendes vor:</m> Sie bekommen Ihr Geld zurück und die Ware kostenlos.",
"folge": [
"Ist das fair?",
"Was würdest du als Kunde wollen?"
],
"achtung": "<m>Folgendes</m> + Doppelpunkt.",
"bild": "bilder/bereich/sp-anruf.webp"
}
],
"luecken": []
},
"titel": "Am Telefon mit Kunden",
"emoji": "📞",
"intro": "Sich richtig melden, Nachrichten aufnehmen, Kunden helfen, Beschwerden lösen – sicher telefonieren im Beruf.",
"titelBild": "bilder/bereich/sp-anruf.webp",
"titelZuruf": "Firma Weber, guten Tag!",
"einstieg": {
"bild": "bilder/dialog/telefon-melden.jpg",
"frage": "Wie fühlst du dich beim Telefonieren auf Deutsch?",
"o": [
"Kein Problem",
"Etwas unsicher",
"Ich hasse es!"
],
"aufloesung": "Erzählt kurz: Warum ist Telefonieren schwieriger als ein Gespräch?"
},
"wortfeld": [
{
"w": "das Anliegen",
"bild": "bilder/wort-ki/kunde.webp",
"bsp": "Was ist Ihr Anliegen?"
},
{
"w": "die Reklamation",
"bild": "bilder/wort-ki/beschwerde.webp",
"bsp": "Der Kunde hat eine Reklamation."
},
{
"w": "die Bestellnummer",
"bild": "bilder/wort-ki/kunde.webp",
"bsp": "Nennen Sie mir bitte Ihre Bestellnummer."
},
{
"w": "die Warteschleife",
"bild": "bilder/wort-ki/anrufbeantworter.webp",
"bsp": "Ich hänge seit 20 Minuten in der Warteschleife."
},
{
"w": "die Lösung",
"bild": "bilder/dialog/telefon-ausrichten.jpg",
"bsp": "Wir finden sicher eine Lösung."
},
{
"w": "die Gutschrift",
"bild": "bilder/wort-ki/rueckruf.webp",
"bsp": "Sie bekommen eine Gutschrift über 20 Euro."
},
{
"w": "sich verwählen",
"bild": "bilder/dialog/telefon-melden.jpg",
"bsp": "Entschuldigung, ich habe mich verwählt."
},
{
"w": "zuständig",
"bild": "bilder/dialog/telefon-ausrichten.jpg",
"bsp": "Ich verbinde Sie mit der zuständigen Kollegin."
}
],
"redemittel": [
{
"funktion": "Professionell helfen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Worum geht es genau?</m>",
"erkl": "Anliegen.",
"bsp": "Worum geht es genau?"
},
{
"s": "<m>Darf ich Ihnen ein paar Fragen stellen?</m>",
"erkl": "Struktur.",
"bsp": "Darf ich Ihnen ein paar Fragen dazu stellen?"
},
{
"s": "<m>Ich kümmere mich darum und melde mich bis</m> …",
"erkl": "Zusage.",
"bsp": "Ich kümmere mich darum und melde mich bis morgen Mittag."
}
]
},
{
"funktion": "Beschwerden annehmen",
"farbe": "rot",
"items": [
{
"s": "<m>Das tut mir leid, dass</m> … <m>Das ist natürlich ärgerlich.</m>",
"erkl": "Verständnis.",
"bsp": "Das tut mir leid, dass die Lieferung zu spät kam. Das ist natürlich ärgerlich."
},
{
"s": "<m>Ich verstehe Ihren Ärger.</m>",
"erkl": "Empathie.",
"bsp": "Ich verstehe Ihren Ärger vollkommen."
},
{
"s": "<m>Ich schlage Ihnen Folgendes vor:</m> …",
"erkl": "Lösung.",
"bsp": "Ich schlage Ihnen Folgendes vor: Wir schicken einen Ersatz per Express."
}
]
},
{
"funktion": "Selbst anrufen",
"farbe": "gold",
"items": [
{
"s": "<m>Ich rufe an wegen</m> …",
"erkl": "Grund.",
"bsp": "Guten Tag, ich rufe an wegen Ihrer Anfrage vom Montag."
},
{
"s": "<m>Passt es Ihnen gerade?</m>",
"erkl": "Höflich.",
"bsp": "Passt es Ihnen gerade, oder soll ich später anrufen?"
},
{
"s": "<m>Ich fasse kurz zusammen:</m> …",
"erkl": "Abschluss.",
"bsp": "Ich fasse kurz zusammen: Sie bekommen das Angebot bis Freitag."
}
]
},
{
"funktion": "Gespräch beenden",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Kann ich sonst noch etwas für Sie tun?</m>",
"erkl": "Abschluss.",
"bsp": "Kann ich sonst noch etwas für Sie tun?"
},
{
"s": "<m>Vielen Dank für Ihren Anruf.</m>",
"erkl": "Danken.",
"bsp": "Vielen Dank für Ihren Anruf und Ihre Geduld."
},
{
"s": "<m>Auf Wiederhören!</m>",
"erkl": "Verabschieden.",
"bsp": "Einen schönen Tag noch – auf Wiederhören!"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Ich",
"nomen"
],
[
"kümmere",
"verb"
],
[
"mich",
""
],
[
"darum",
""
],
[
"und melde mich",
""
],
[
"bis morgen.",
""
]
],
"regel": "Verb auf Platz 2."
},
{
"satz": [
[
"Das tut mir leid,",
"pron"
],
[
"dass",
"pron"
],
[
"die Lieferung",
"nomen"
],
[
"zu spät",
""
],
[
"kam.",
"verb"
]
],
"regel": "dass: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Worum",
"pron"
],
[
"geht",
"verb"
],
[
"es",
"nomen"
],
[
"genau?",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Passt",
"verb"
],
[
"es",
"nomen"
],
[
"Ihnen",
""
],
[
"gerade?",
""
]
],
"hilfe": "Verb zuerst"
},
{
"teile": [
[
"Ich",
"nomen"
],
[
"rufe",
"verb"
],
[
"wegen Ihrer Anfrage",
""
],
[
"an.",
"verb"
]
],
"hilfe": "trennbar"
},
{
"teile": [
[
"Kann",
"verb"
],
[
"ich",
"nomen"
],
[
"sonst noch",
""
],
[
"etwas für Sie",
""
],
[
"tun?",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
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
"situation": "Ein verärgerter Kunde ruft beim Kundenservice an.",
"zeilen": [
{
"wer": "A",
"t": "Kundenservice, Sie sprechen mit Herrn Okafor. <m>Was kann ich für Sie tun?</m>"
},
{
"wer": "B",
"t": "Ich habe vor zwei Wochen eine Kaffeemaschine bestellt und sie ist immer noch nicht da!"
},
{
"wer": "A",
"t": "<m>Das tut mir leid. Das ist natürlich ärgerlich.</m> Darf ich Ihre Bestellnummer haben?"
},
{
"wer": "B",
"t": "4471-2290."
},
{
"wer": "A",
"t": "Danke … Ich sehe, das Paket liegt noch im Lager. <m>Ich schlage Ihnen Folgendes vor:</m> Wir schicken es heute per Express, und Sie bekommen eine Gutschrift über 10 Euro."
},
{
"wer": "B",
"t": "Na gut, das ist fair."
},
{
"wer": "A",
"t": "<m>Ich fasse kurz zusammen:</m> Express-Versand heute, Gutschrift auf Ihr Kundenkonto. <m>Kann ich sonst noch etwas für Sie tun?</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Worum ___ es genau?",
"loes": "geht"
},
{
"wer": "A",
"t": "Das ist natürlich ___.",
"loes": "ärgerlich"
},
{
"wer": "A",
"t": "Ich schlage Ihnen ___ vor: …",
"loes": "Folgendes"
},
{
"wer": "A",
"t": "Ich ___ mich darum.",
"loes": "kümmere"
},
{
"wer": "A",
"t": "Ich fasse kurz ___: …",
"loes": "zusammen"
},
{
"wer": "A",
"t": "Auf ___!",
"loes": "Wiederhören"
}
],
"woerter": [
"geht",
"ärgerlich",
"Folgendes",
"kümmere",
"zusammen",
"Wiederhören"
]
},
"wassagen": [
{
"situation": "Ein Kunde schreit am Telefon.",
"o": [
"„Schreien Sie nicht!“",
"„Ich verstehe Ihren Ärger. Worum geht es genau? Wir finden eine Lösung.“",
"Auflegen."
],
"r": 1,
"warum": "Ruhig bleiben, Verständnis zeigen, Lösung suchen."
},
{
"situation": "Am Ende des Telefonats.",
"o": [
"„Tschüss.“",
"„Ich fasse kurz zusammen: … Vielen Dank für Ihren Anruf. Auf Wiederhören!“",
"Einfach auflegen."
],
"r": 1,
"warum": "Zusammenfassen vermeidet Missverständnisse."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Die Reklamation",
"bild": "bilder/dialog/telefon-melden.jpg",
"a": "Du arbeitest im Kundenservice.",
"b": "Du bist Kunde. Dein neues Handy ist nach einer Woche kaputt.",
"ziel": "Der Kunde ist zufrieden.",
"hilfe": [
"Das tut mir leid, dass …",
"Ich schlage Ihnen Folgendes vor: …",
"Ich fasse kurz zusammen: …"
],
"c": "Du bist die Teamleiterin und gibst A grünes Licht für eine Lösung.",
"wendung": "Der Kunde hat das Handy fallen lassen – sagt es aber nicht."
},
{
"titel": "Der Rückruf",
"bild": "bilder/wort-ki/rueckruf.webp",
"a": "Du rufst einen Kunden zurück, der um Rückruf gebeten hat.",
"b": "Du bist der Kunde und hast gerade keine Zeit.",
"ziel": "Ein neuer Termin für das Gespräch.",
"hilfe": [
"Ich rufe an wegen …",
"Passt es Ihnen gerade?",
"Wann darf ich Sie wieder anrufen?"
],
"c": "Du bist eine Kollegin von A, die die Details kennt.",
"wendung": "Der Kunde hat inzwischen bei der Konkurrenz bestellt."
},
{
"titel": "Falsch verbunden",
"bild": "bilder/dialog/telefon-ausrichten.jpg",
"a": "Du rufst an, weil du eine Rechnung nicht verstehst.",
"b": "Du arbeitest im Verkauf – nicht zuständig für Rechnungen.",
"ziel": "A bekommt die richtige Antwort.",
"hilfe": [
"Worum geht es genau?",
"Ich verbinde Sie mit der zuständigen …",
"Ich fasse kurz zusammen …"
],
"c": "Du arbeitest in der Buchhaltung.",
"wendung": "Die Buchhaltung ist in der Mittagspause."
}
],
"fragen": [
{
"q": "Telefonierst du lieber oder schreibst du lieber? Wann was?",
"bsp": "Bei <m>dringenden Sachen</m> rufe ich an, sonst schreibe ich lieber eine Mail.",
"folge": [
"Warum?",
"Was ist am Telefon schwierig?"
],
"antw": [
"Bei … rufe ich an.",
"Sonst …",
"Schwierig ist …"
]
},
{
"q": "Wie bleibst du freundlich, wenn ein Kunde oder eine Hotline unfreundlich ist?",
"bsp": "Ich bleibe ruhig und sage: „<m>Ich verstehe Ihren Ärger.</m>“ Dann suche ich eine Lösung.",
"folge": [
"Hast du das erlebt?",
"Was hilft dir?"
],
"antw": [
"Ich bleibe ruhig und sage: …",
"Dann …",
"Mir hilft …"
]
},
{
"q": "Warum sind Telefonate in einer Fremdsprache so schwierig?",
"bsp": "Weil man <m>kein Gesicht sieht</m> und keine Gesten hat. Und die Leute sprechen schnell.",
"folge": [
"Was hilft dir?",
"Wird es mit der Zeit leichter?"
],
"antw": [
"Weil …",
"Mir hilft …",
"Mit der Zeit …"
]
}
],
"challenge": [
{
"frage": "Führe 90 Sekunden ein Telefonat mit einem (unsichtbaren) verärgerten Kunden.",
"hilfe": [
"Das tut mir leid …",
"Worum geht es genau?",
"Ich schlage Ihnen Folgendes vor …",
"Ich fasse zusammen …"
]
},
{
"frage": "Gib 90 Sekunden Tipps für gutes Telefonieren im Beruf.",
"hilfe": [
"Zuerst …",
"Wichtig ist …",
"Am Ende …"
]
}
],
"mission": {
"titel": "Deine Mission am Telefon",
"aufgaben": [
"Ruf eine Hotline an und klär eine Frage – fasse am Ende zusammen: „Ich fasse kurz zusammen: …“",
"Hinterlass eine Nachricht auf einer Mailbox auf Deutsch.",
"Frag am Telefon: „Passt es Ihnen gerade?“"
],
"satz": "Erzähl uns nächstes Mal: Wie lief das Gespräch?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie bleibst du ruhig, wenn jemand am Telefon laut wird?",
"bsp": "<m>Ich kann Ihre Verärgerung vollkommen nachvollziehen.</m> <m>Lassen Sie mich zunächst klarstellen, dass</m> wir eine Lösung finden.",
"folge": [
"Was hilft dir?",
"Wann legst du auf?"
],
"achtung": "<m>dass</m> → Verb am Ende.",
"bild": "bilder/dialog/telefon-melden.jpg"
},
{
"f": "Ein Großkunde droht mit Kündigung. Was bietest du an?",
"bsp": "<m>Um Ihnen entgegenzukommen, könnten wir</m> die nächste Lieferung kostenlos machen. <m>Was müsste passieren, damit</m> Sie bleiben?",
"folge": [
"Wo ist deine Grenze?",
"Wer muss zustimmen?"
],
"achtung": "<m>um … zu</m> + Infinitiv.",
"bild": "bilder/dialog/c1-grosskunde-droht.jpg"
}
],
"dialog": [
{
"f": "Die Ware ist am nächsten Morgen nicht da. Was sagst du jetzt?",
"bsp": "<m>Ich sichere Ihnen persönlich zu, dass</m> ich mich darum kümmere. <m>Ich melde mich verbindlich bis</m> 12 Uhr.",
"folge": [
"Was tust du intern?",
"Wie rettest du das Vertrauen?"
],
"achtung": "verbindlich = mit klarer Uhrzeit.",
"bild": "bilder/bereich/sp-anruf.webp"
}
],
"luecken": []
},
"titel": "Am Telefon mit Kunden",
"emoji": "📞",
"intro": "Sich richtig melden, Nachrichten aufnehmen, Kunden helfen, Beschwerden lösen – sicher telefonieren im Beruf.",
"titelBild": "bilder/bereich/sp-anruf.webp",
"titelZuruf": "Firma Weber, guten Tag!",
"einstieg": {
"bild": "bilder/dialog/telefon-melden.jpg",
"frage": "Wie fühlst du dich beim Telefonieren auf Deutsch?",
"o": [
"Kein Problem",
"Etwas unsicher",
"Ich hasse es!"
],
"aufloesung": "Erzählt kurz: Warum ist Telefonieren schwieriger als ein Gespräch?"
},
"wortfeld": [
{
"w": "der Großkunde",
"bild": "bilder/dialog/c1-grosskunde-droht.jpg",
"bsp": "Der Großkunde droht, den Vertrag zu kündigen."
},
{
"w": "die Eskalation",
"bild": "bilder/dialog/c1-grosskunde-droht.jpg",
"bsp": "Bei einer Eskalation informiert man die Geschäftsführung."
},
{
"w": "die Kundenbindung",
"bild": "bilder/wort-ki/kunde.webp",
"bsp": "Guter Service stärkt die Kundenbindung."
},
{
"w": "die Kulanzlösung",
"bild": "bilder/wort-ki/rueckruf.webp",
"bsp": "Wir bieten Ihnen eine Kulanzlösung an."
},
{
"w": "der Vertragsbruch",
"bild": "bilder/wort-ki/beschwerde.webp",
"bsp": "Die verspätete Lieferung ist ein Vertragsbruch."
},
{
"w": "der Chatbot",
"bild": "bilder/bereich/sp-anruf.webp",
"bsp": "Viele Firmen ersetzen Hotlines durch Chatbots."
},
{
"w": "die Erreichbarkeit",
"bild": "bilder/wort-ki/anrufbeantworter.webp",
"bsp": "Die ständige Erreichbarkeit belastet viele Beschäftigte."
},
{
"w": "die Zufriedenheit",
"bild": "bilder/wort-ki/kunde.webp",
"bsp": "Wir messen regelmäßig die Kundenzufriedenheit."
}
],
"redemittel": [
{
"funktion": "Krisengespräch führen",
"farbe": "rot",
"items": [
{
"s": "<m>Ich kann Ihre Verärgerung vollkommen nachvollziehen.</m>",
"erkl": "Empathie.",
"bsp": "Ich kann Ihre Verärgerung vollkommen nachvollziehen."
},
{
"s": "<m>Lassen Sie mich zunächst klarstellen, dass</m> …",
"erkl": "Fakten ordnen.",
"bsp": "Lassen Sie mich zunächst klarstellen, dass der Fehler bei uns liegt."
},
{
"s": "<m>Ich sichere Ihnen persönlich zu, dass</m> …",
"erkl": "Verbindlichkeit.",
"bsp": "Ich sichere Ihnen persönlich zu, dass die Ware bis Donnerstag bei Ihnen ist."
}
]
},
{
"funktion": "Verhandeln am Telefon",
"farbe": "gold",
"items": [
{
"s": "<m>Um Ihnen entgegenzukommen, könnten wir</m> …",
"erkl": "Angebot.",
"bsp": "Um Ihnen entgegenzukommen, könnten wir Ihnen 15 Prozent Rabatt auf die nächste Bestellung gewähren."
},
{
"s": "<m>Was müsste passieren, damit</m> …?",
"erkl": "Bedürfnis.",
"bsp": "Was müsste passieren, damit Sie weiter mit uns arbeiten?"
},
{
"s": "<m>Ich bespreche das intern und melde mich verbindlich bis</m> …",
"erkl": "Zeit gewinnen.",
"bsp": "Ich bespreche das intern und melde mich verbindlich bis 16 Uhr."
}
]
},
{
"funktion": "Grenzen ziehen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich bitte Sie, im Ton sachlich zu bleiben, sonst</m> …",
"erkl": "Respekt.",
"bsp": "Ich bitte Sie, im Ton sachlich zu bleiben, sonst muss ich das Gespräch beenden."
},
{
"s": "<m>Das liegt leider nicht in meinem Ermessen.</m>",
"erkl": "Grenze.",
"bsp": "Eine Rückerstattung des gesamten Betrags liegt leider nicht in meinem Ermessen."
},
{
"s": "<m>Ich halte das schriftlich fest.</m>",
"erkl": "Dokumentieren.",
"bsp": "Ich halte unsere Vereinbarung schriftlich fest und schicke sie Ihnen."
}
]
},
{
"funktion": "Diskutieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Es steht außer Frage, dass</m> …",
"erkl": "Unbestreitbar.",
"bsp": "Es steht außer Frage, dass Chatbots Kosten sparen."
},
{
"s": "<m>Allerdings geht dabei</m> … <m>verloren.</m>",
"erkl": "Nachteil.",
"bsp": "Allerdings geht dabei der persönliche Kontakt verloren."
},
{
"s": "<m>Es bedarf einer Balance zwischen</m> … <m>und</m> …",
"erkl": "Lösung.",
"bsp": "Es bedarf einer Balance zwischen Effizienz und Menschlichkeit."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Um Ihnen entgegenzukommen,",
"pron"
],
[
"könnten",
"verb"
],
[
"wir",
"nomen"
],
[
"Ihnen",
""
],
[
"Rabatt",
""
],
[
"gewähren.",
"verb"
]
],
"regel": "um … zu am Anfang → Verb direkt danach."
},
{
"satz": [
[
"Was müsste passieren,",
"pron"
],
[
"damit",
"pron"
],
[
"Sie",
"nomen"
],
[
"weiter mit uns",
""
],
[
"arbeiten?",
"verb"
]
],
"regel": "damit: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Lassen Sie mich klarstellen,",
"pron"
],
[
"dass",
"pron"
],
[
"der Fehler",
"nomen"
],
[
"bei uns",
""
],
[
"liegt.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Ich sichere Ihnen zu,",
"pron"
],
[
"dass",
"pron"
],
[
"die Ware",
"nomen"
],
[
"morgen",
""
],
[
"ankommt.",
"verb"
]
],
"hilfe": "trennbar im Nebensatz"
},
{
"teile": [
[
"Das",
"nomen"
],
[
"liegt",
"verb"
],
[
"leider",
""
],
[
"nicht",
""
],
[
"in meinem Ermessen.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Es steht außer Frage,",
"pron"
],
[
"dass",
"pron"
],
[
"Chatbots",
"nomen"
],
[
"Kosten",
""
],
[
"sparen.",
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
"situation": "Ein wichtiger Großkunde droht am Telefon mit Kündigung.",
"zeilen": [
{
"wer": "B",
"t": "Das ist jetzt die dritte verspätete Lieferung! Wir überlegen ernsthaft, den Vertrag zu kündigen."
},
{
"wer": "A",
"t": "<m>Ich kann Ihre Verärgerung vollkommen nachvollziehen.</m> <m>Lassen Sie mich zunächst klarstellen, dass</m> der Fehler eindeutig bei uns liegt."
},
{
"wer": "B",
"t": "Das hilft mir nicht. Meine Produktion steht still."
},
{
"wer": "A",
"t": "<m>Was müsste passieren, damit</m> Sie weiter mit uns arbeiten?"
},
{
"wer": "B",
"t": "Die Ware muss bis morgen da sein. Und wir wollen eine Entschädigung."
},
{
"wer": "A",
"t": "<m>Ich sichere Ihnen persönlich zu, dass</m> die Ware morgen um 10 Uhr bei Ihnen ist. <m>Um Ihnen entgegenzukommen, könnten wir</m> die Lieferkosten für das nächste Quartal übernehmen."
},
{
"wer": "B",
"t": "Das ist ein Anfang. Ich will das schriftlich."
},
{
"wer": "A",
"t": "Selbstverständlich. <m>Ich halte das schriftlich fest</m> und schicke es Ihnen in einer Stunde."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Ich kann Ihre Verärgerung vollkommen ___.",
"loes": "nachvollziehen"
},
{
"wer": "A",
"t": "Lassen Sie mich zunächst ___, dass …",
"loes": "klarstellen"
},
{
"wer": "A",
"t": "Ich ___ Ihnen persönlich zu, dass …",
"loes": "sichere"
},
{
"wer": "A",
"t": "Um Ihnen ___, könnten wir …",
"loes": "entgegenzukommen"
},
{
"wer": "A",
"t": "Das liegt leider nicht in meinem ___.",
"loes": "Ermessen"
},
{
"wer": "A",
"t": "Es bedarf einer ___ zwischen Effizienz und Menschlichkeit.",
"loes": "Balance"
}
]
},
"wassagen": [
{
"situation": "Ein Kunde beleidigt dich am Telefon.",
"o": [
"Zurück beleidigen.",
"„Ich bitte Sie, im Ton sachlich zu bleiben, sonst muss ich das Gespräch beenden.“",
"Weinen."
],
"r": 1,
"warum": "Klare Grenze, ruhig formuliert."
},
{
"situation": "Du willst herausfinden, was der Kunde wirklich braucht.",
"o": [
"„Was wollen Sie denn?“",
"„Was müsste passieren, damit Sie weiter mit uns arbeiten?“",
"„Das geht nicht.“"
],
"r": 1,
"warum": "Offene Frage nach dem Bedürfnis."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Der Großkunde droht",
"bild": "bilder/dialog/c1-grosskunde-droht.jpg",
"a": "Du bist Key-Account-Managerin und musst einen wichtigen Kunden halten.",
"b": "Du bist der Einkaufsleiter des Kunden und sehr verärgert.",
"ziel": "Der Kunde bleibt – zu welchen Bedingungen?",
"hilfe": [
"Ich kann Ihre Verärgerung …",
"Was müsste passieren, damit …?",
"Ich sichere Ihnen zu …"
],
"c": "Du bist die Geschäftsführerin von A und kommst ins Gespräch dazu.",
"wendung": "B hat schon ein Angebot der Konkurrenz auf dem Tisch."
},
{
"titel": "Grenzen am Telefon",
"bild": "bilder/dialog/telefon-ausrichten.jpg",
"a": "Du arbeitest in der Hotline. Ein Anrufer wird beleidigend.",
"b": "Du bist der Anrufer – sehr frustriert nach 40 Minuten Warteschleife.",
"ziel": "Das Gespräch wird sachlich – oder professionell beendet.",
"hilfe": [
"Ich bitte Sie, im Ton sachlich zu bleiben …",
"Das liegt nicht in meinem Ermessen.",
"Ich halte das schriftlich fest."
],
"c": "Du bist die Teamleitung und übernimmst, falls nötig.",
"wendung": "Der Anrufer hat eigentlich recht – das Problem ist ein Systemfehler."
},
{
"titel": "Podium: Mensch oder Chatbot?",
"bild": "bilder/bereich/sp-anruf.webp",
"a": "Du vertrittst ein Tech-Unternehmen, das KI-Hotlines verkauft.",
"b": "Du bist von der Verbraucherzentrale und forderst ein Recht auf einen Menschen.",
"ziel": "Ein ausgewogenes Fazit.",
"hilfe": [
"Es steht außer Frage, dass …",
"Allerdings geht dabei … verloren.",
"Es bedarf einer Balance …"
],
"c": "Du arbeitest seit 20 Jahren im Callcenter.",
"wendung": "Eine Studie zeigt: Kunden sind mit KI-Hotlines zufriedener – solange sie es nicht wissen."
}
],
"fragen": [
{
"q": "Sollten Firmen einen echten Menschen statt Sprachcomputer am Telefon haben müssen?",
"bsp": "Ja. <m>Ich kann die Verärgerung</m> vieler Kunden <m>vollkommen nachvollziehen</m>, wenn sie nur mit Maschinen sprechen.",
"folge": [
"Wo sind Sprachcomputer sinnvoll?",
"Würde das teurer?"
],
"antw": [
"Ich kann … nachvollziehen.",
"Sinnvoll ist …",
"Das hätte zur Folge, dass …"
]
},
{
"q": "Wie deeskalierst du ein schwieriges Telefonat?",
"bsp": "Ich höre zu, <m>fasse zusammen</m> und biete konkrete nächste Schritte mit Uhrzeit an.",
"folge": [
"Was ist dabei am schwersten?",
"Wann gibst du ab?"
],
"antw": [
"Ich höre zu und …",
"Am schwersten ist …",
"Ich gebe ab, wenn …"
]
},
{
"q": "Welche Sätze machen am Telefon einen professionellen Eindruck?",
"bsp": "Zum Beispiel: „<m>Ich bespreche das intern und melde mich verbindlich bis</m> 14 Uhr.“",
"folge": [
"Welche Sätze wirken unprofessionell?",
"Was sagst du nie?"
],
"antw": [
"Professionell wirkt …",
"Unprofessionell ist …",
"Ich sage nie …"
]
}
],
"challenge": [
{
"frage": "Führe 90 Sekunden ein Krisentelefonat mit einem Großkunden.",
"hilfe": [
"Ich kann Ihre Verärgerung …",
"Lassen Sie mich klarstellen …",
"Ich sichere Ihnen zu …"
]
},
{
"frage": "Erkläre 90 Sekunden, wie KI den Kundenservice verändert.",
"hilfe": [
"Es steht außer Frage …",
"Allerdings …",
"Es bedarf einer Balance …"
]
}
],
"mission": {
"titel": "Deine Mission am Telefon",
"aufgaben": [
"Führe ein berufliches Telefonat auf Deutsch und notiere danach drei gute Sätze.",
"Bereite ein schwieriges Gespräch vor: Was sagst du, wenn der Kunde droht?",
"Übe eine verbindliche Zusage mit Uhrzeit."
],
"satz": "Erzähl uns nächstes Mal: Welche Sätze haben funktioniert?"
}
}
},
"sp-kita": {
"ab": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Viel Hilfe: Wörter mit Bild, feste Sätze, Beispiel-Dialoge",
"merk": "Höflich fragen: „Ich hätte gern …“ – „Können Sie mir helfen?“ – „Entschuldigung, können Sie das bitte wiederholen?“",
"tipp": "Du verstehst etwas nicht? Kein Problem! Sag: „Langsamer, bitte“ oder „Was bedeutet …?“ – das ist ganz normal.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Was sagst du morgens der Erzieherin, wenn du dein Kind bringst?",
"bsp": "<m>Guten Morgen! Lina hat heute schlecht geschlafen.</m> <m>Heute holt mein Mann sie ab.</m>",
"folge": [
"Was ist noch wichtig zu sagen?",
"Wer bringt bei euch die Kinder?"
],
"achtung": "abholen – trennbar: holt … <m>ab</m>.",
"bild": "bilder/wort-ki/erzieherin.webp"
},
{
"f": "Du holst dein Kind ab. Was fragst du die Erzieherin?",
"bsp": "<m>Wie war der Tag?</m> <m>Hat sie gut gegessen?</m> <m>Hat sie geschlafen?</m>",
"folge": [
"Was erzählt die Erzieherin?",
"Was fragst du dein Kind?"
],
"achtung": "Perfekt: <m>hat</m> … gegessen.",
"bild": "bilder/wort-ki/abholen.webp"
}
],
"dialog": [
{
"f": "Dein Kind hatte heute Bauchschmerzen. Was fragst du?",
"bsp": "<m>Was können wir zu Hause machen?</m> Soll ich morgen zum Arzt gehen?",
"folge": [
"Bleibt das Kind morgen zu Hause?",
"Wen rufst du an?"
],
"achtung": "<m>Soll</m> ich …? = Frage nach Rat.",
"bild": "bilder/wort-ki/kita.webp"
}
],
"luecken": []
},
"titel": "Im Kindergarten",
"emoji": "🧸",
"intro": "Kind abholen, mit der Erzieherin sprechen, Elterngespräch – Deutsch für Eltern und für die Arbeit in der Kita.",
"titelBild": "bilder/wort-ki/kita.webp",
"titelZuruf": "Guten Morgen! Na, wie geht's heute?",
"einstieg": {
"bild": "bilder/wort-ki/erzieherin.webp",
"frage": "Was verbindest du mit dem Kindergarten?",
"o": [
"Meine Kinder gehen hin",
"Ich arbeite dort",
"Meine eigene Kindheit"
],
"aufloesung": "Erzähl kurz: Wie war der Kindergarten in deinem Land?"
},
"wortfeld": [
{
"w": "die Kita",
"bild": "bilder/wort-ki/kita.webp",
"bsp": "Meine Tochter geht in die Kita."
},
{
"w": "die Erzieherin",
"bild": "bilder/wort-ki/erzieherin.webp",
"bsp": "Die Erzieherin heißt Frau Möller."
},
{
"w": "abholen",
"bild": "bilder/wort-ki/abholen.webp",
"bsp": "Ich hole mein Kind um 15 Uhr ab."
},
{
"w": "die Brotdose",
"bild": "bilder/wort-ki/brotdose.webp",
"bsp": "In der Brotdose ist ein Käsebrot."
},
{
"w": "die Eingewöhnung",
"bild": "bilder/wort-ki/eingewoehnung.webp",
"bsp": "Die Eingewöhnung dauert zwei Wochen."
},
{
"w": "das Elterngespräch",
"bild": "bilder/wort-ki/elterngespraech.webp",
"bsp": "Nächste Woche haben wir ein Elterngespräch."
},
{
"w": "die Wechselkleidung",
"bild": "bilder/wort-ki/kita.webp",
"bsp": "Bitte bringen Sie Wechselkleidung mit."
},
{
"w": "krank sein",
"bild": "bilder/wort-ki/abholen.webp",
"bsp": "Mein Sohn ist heute krank und bleibt zu Hause."
}
],
"redemittel": [
{
"funktion": "Morgens bringen",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Guten Morgen!</m> Lina <m>hat heute schlecht geschlafen.</m>",
"erkl": "Infos geben.",
"bsp": "Guten Morgen! Ben hat heute schlecht geschlafen."
},
{
"s": "<m>Heute holt</m> mein Mann <m>sie ab.</m>",
"erkl": "Wer abholt.",
"bsp": "Heute holt die Oma ihn ab."
},
{
"s": "<m>Ich bin heute erst um</m> 16 Uhr <m>da.</m>",
"erkl": "Zeit.",
"bsp": "Ich bin heute erst um 16:30 Uhr da."
}
]
},
{
"funktion": "Nachmittags abholen",
"farbe": "gold",
"items": [
{
"s": "<m>Wie war</m> der Tag?",
"erkl": "Fragen.",
"bsp": "Wie war der Tag? Hat sie gut gegessen?"
},
{
"s": "<m>Hat er gut gegessen?</m>",
"erkl": "Essen.",
"bsp": "Hat er mittags gut gegessen?"
},
{
"s": "<m>Hat sie geschlafen?</m>",
"erkl": "Schlaf.",
"bsp": "Hat sie mittags geschlafen?"
}
]
},
{
"funktion": "Bei Problemen",
"farbe": "rot",
"items": [
{
"s": "<m>Mein Kind ist heute krank.</m>",
"erkl": "Krankmeldung.",
"bsp": "Guten Morgen, mein Kind ist heute krank und kommt nicht."
},
{
"s": "<m>Er weint morgens oft.</m>",
"erkl": "Sorge.",
"bsp": "Sie weint morgens oft. Was können wir machen?"
},
{
"s": "<m>Was können wir</m> zu Hause <m>machen?</m>",
"erkl": "Rat fragen.",
"bsp": "Was können wir zu Hause machen?"
}
]
},
{
"funktion": "Als Erzieherin",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Sie hat heute schön gespielt.</m>",
"erkl": "Positiv berichten.",
"bsp": "Er hat heute schön mit Tim gespielt."
},
{
"s": "<m>Bitte bringen Sie morgen</m> … <m>mit.</m>",
"erkl": "Bitte.",
"bsp": "Bitte bringen Sie morgen Gummistiefel mit."
},
{
"s": "<m>Haben Sie kurz Zeit für ein Gespräch?</m>",
"erkl": "Gespräch.",
"bsp": "Haben Sie nächste Woche Zeit für ein Gespräch?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Heute",
"pron"
],
[
"holt",
"verb"
],
[
"mein Mann",
"nomen"
],
[
"sie",
""
],
[
"ab.",
"verb"
]
],
"regel": "Zeit vorne, abholen: ab am Ende."
},
{
"satz": [
[
"Hat",
"verb"
],
[
"sie",
"nomen"
],
[
"gut",
""
],
[
"gegessen?",
"verb"
]
],
"regel": "Perfekt-Frage: Partizip am Ende."
}
],
"saetze": [
{
"teile": [
[
"Mein Kind",
"nomen"
],
[
"ist",
"verb"
],
[
"heute",
""
],
[
"krank.",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Wie",
"pron"
],
[
"war",
"verb"
],
[
"der Tag?",
"nomen"
]
],
"hilfe": "W-Frage"
},
{
"teile": [
[
"Bitte",
"pron"
],
[
"bringen",
"verb"
],
[
"Sie",
"nomen"
],
[
"Gummistiefel",
""
],
[
"mit.",
"verb"
]
],
"hilfe": "trennbar"
},
{
"teile": [
[
"Er",
"nomen"
],
[
"hat",
"verb"
],
[
"schön",
""
],
[
"gespielt.",
"verb"
]
],
"hilfe": "Perfekt"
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
"situation": "Herr Rahimi holt seine Tochter Lina ab.",
"zeilen": [
{
"wer": "A",
"t": "Hallo, Frau Möller! <m>Wie war der Tag?</m>"
},
{
"wer": "B",
"t": "Sehr schön! Lina <m>hat heute schön gespielt</m> – im Garten mit Emma."
},
{
"wer": "A",
"t": "Toll! <m>Hat sie gut gegessen?</m>"
},
{
"wer": "B",
"t": "Ja, Nudeln mit Tomatensoße. Aber sie hat mittags nicht geschlafen."
},
{
"wer": "A",
"t": "Ah, dann geht sie heute früh ins Bett. <m>Heute holt</m> morgen meine Frau sie <m>ab.</m>"
},
{
"wer": "B",
"t": "Alles klar. Und <m>bitte bringen Sie morgen</m> Wechselkleidung <m>mit</m> – sie ist in eine Pfütze gesprungen."
},
{
"wer": "A",
"t": "Oh, typisch Lina! Mache ich. Tschüss!"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Wie war der ___?",
"loes": "Tag"
},
{
"wer": "A",
"t": "Hat sie gut ___?",
"loes": "gegessen"
},
{
"wer": "A",
"t": "Heute holt mein Mann ihn ___.",
"loes": "ab"
},
{
"wer": "B",
"t": "Bitte bringen Sie morgen ___ mit.",
"loes": "Wechselkleidung"
},
{
"wer": "A",
"t": "Mein Kind ist heute ___.",
"loes": "krank"
},
{
"wer": "B",
"t": "Er hat heute schön ___.",
"loes": "gespielt"
}
],
"woerter": [
"Tag",
"gegessen",
"ab",
"Wechselkleidung",
"krank",
"gespielt"
]
},
"wassagen": [
{
"situation": "Heute holt die Oma dein Kind ab. Was sagst du morgens?",
"o": [
"Nichts.",
"„Heute holt die Oma sie ab, um 15 Uhr.“",
"„Oma kommt.“"
],
"r": 1,
"warum": "Die Kita muss immer wissen, wer abholt."
},
{
"situation": "Dein Kind ist krank.",
"o": [
"„Guten Morgen, mein Sohn ist heute krank und kommt nicht.“",
"Das Kind trotzdem bringen.",
"Nicht Bescheid sagen."
],
"r": 0,
"warum": "Morgens früh anrufen oder in der App melden."
},
{
"situation": "Du verstehst die Antwort nicht. Was sagst du?",
"o": [
"„Was?“",
"„Entschuldigung, können Sie das bitte wiederholen?“",
"„Nein.“"
],
"r": 1,
"warum": "Höflich nachfragen ist immer gut."
},
{
"situation": "Was ist höflicher?",
"o": [
"„Ich will eine Tüte.“",
"„Ich hätte gern eine Tüte, bitte.“",
"„Tüte!“"
],
"r": 1,
"warum": "„Ich hätte gern …“ ist freundlich und höflich."
}
],
"rollen": [
{
"titel": "Abholen",
"bild": "bilder/wort-ki/abholen.webp",
"a": "Du holst dein Kind ab und fragst nach dem Tag.",
"b": "Du bist die Erzieherin. Erzähl vom Tag (Essen, Schlafen, Spielen).",
"ziel": "A weiß alles über den Tag.",
"hilfe": [
"Wie war der Tag?",
"Hat sie gut gegessen?",
"Hat er geschlafen?",
"Sie hat schön gespielt."
],
"beispiel": [
{
"wer": "A",
"t": "Hallo! Wie war der Tag?"
},
{
"wer": "B",
"t": "Gut! Er hat viel gespielt."
},
{
"wer": "A",
"t": "Hat er gut gegessen?"
},
{
"wer": "B",
"t": "Ja, sehr gut."
}
],
"c": "Du bist das Kind (4 Jahre) und willst noch nicht nach Hause.",
"wendung": "Das Kind hat heute ein anderes Kind gebissen."
},
{
"titel": "Die Eingewöhnung",
"bild": "bilder/dialog/kita-eingewoehnung.jpg",
"a": "Dein Kind ist neu in der Kita und weint jeden Morgen.",
"b": "Du bist die Erzieherin und erklärst die Eingewöhnung.",
"ziel": "A hat einen Plan und fühlt sich besser.",
"hilfe": [
"Er weint morgens oft.",
"Was können wir machen?",
"Wie lange dauert …?",
"Das ist normal."
],
"c": "Du bist eine andere Mutter mit Erfahrung.",
"wendung": "Die Erzieherin sagt: Heute bleiben Sie nur 10 Minuten."
},
{
"titel": "Was mitbringen?",
"bild": "bilder/wort-ki/brotdose.webp",
"a": "Du bist neu und weißt nicht, was dein Kind braucht.",
"b": "Du bist die Kita-Leitung und erklärst alles (Brotdose, Hausschuhe, Wechselkleidung).",
"ziel": "Eine komplette Liste.",
"hilfe": [
"Was muss ich mitbringen?",
"Bitte bringen Sie … mit.",
"Brauchen wir auch …?"
],
"c": "Du bist der Partner von A und machst eine Liste.",
"wendung": "Morgen ist Ausflug in den Wald."
}
],
"fragen": [
{
"q": "Hast du Kinder oder kleine Kinder in der Familie? Wie alt sind sie?",
"bsp": "Ich habe <m>eine Tochter</m>. Sie ist vier Jahre alt und geht in die Kita.",
"folge": [
"Was macht sie gern?",
"Wer bringt sie in die Kita?"
],
"antw": [
"Ich habe …",
"Er / Sie ist … Jahre alt.",
"Er / Sie geht …"
]
},
{
"q": "Was hast du als Kind am liebsten gespielt?",
"bsp": "Ich habe am liebsten <m>draußen</m> mit meinen Freunden Fußball gespielt.",
"folge": [
"Was spielen Kinder heute?",
"Wie war dein Kindergarten?"
],
"antw": [
"Ich habe am liebsten …",
"Heute spielen Kinder …",
"Mein Kindergarten war …"
]
},
{
"q": "Was fragst du die Erzieherin, wenn du dein Kind abholst?",
"bsp": "Ich frage: „<m>Wie war der Tag? Hat sie gut gegessen?</m>“",
"folge": [
"Was erzählt sie meistens?",
"Was fragst du dein Kind?"
],
"antw": [
"Ich frage: …",
"Sie erzählt …",
"Mein Kind …"
]
}
],
"challenge": [
{
"frage": "Erzähl 90 Sekunden von deiner Kindheit.",
"hilfe": [
"Als Kind habe ich …",
"Mein Lieblingsspiel war …",
"Im Kindergarten …"
]
},
{
"frage": "Erklär einer neuen Familie den Kita-Alltag in Deutschland.",
"hilfe": [
"Morgens …",
"Mittags …",
"Nachmittags …",
"Man braucht …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Sag morgens oder beim Abholen einen ganzen Satz auf Deutsch zur Erzieherin (oder übe ihn).",
"Lern fünf Wörter aus der Kita (Turnbeutel, Elternabend, Wechselkleidung …).",
"Frag dein Kind (oder ein Kind in der Familie) auf Deutsch, was es heute gemacht hat."
],
"satz": "Erzähl uns nächstes Mal: Was hast du gesagt?"
}
},
"bb": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Etwas weniger Hilfe: Probleme lösen, nachfragen, höflich bleiben",
"merk": "Problem klar sagen, nachfragen, Lösung vorschlagen: „Das Problem ist, dass …“ – „Wäre es möglich, …?“",
"tipp": "Wiederhole das Wichtigste mit eigenen Worten: „Also, ich soll …?“ – so gibt es keine Missverständnisse.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie war der Kindergarten in deinem Land – anders als hier?",
"bsp": "Ganz anders. <m>Uns ist aufgefallen, dass</m> die Kinder hier viel draußen spielen.",
"folge": [
"Was findest du besser?",
"Was vermisst du?"
],
"achtung": "<m>dass</m> → Verb am Ende.",
"bild": "bilder/wort-ki/erzieherin.webp"
},
{
"f": "Du machst dir Sorgen um dein Kind. Wie sprichst du die Erzieherin an?",
"bsp": "<m>Ich mache mir etwas Sorgen, weil</m> er morgens oft weint. <m>Wie erleben Sie ihn in der Gruppe?</m>",
"folge": [
"Was antwortet die Erzieherin?",
"Was könnt ihr zusammen tun?"
],
"achtung": "weil → Verb am Ende.",
"bild": "bilder/wort-ki/elterngespraech.webp"
}
],
"dialog": [
{
"f": "Drei Monate später: Was würdest du im Elterngespräch fragen?",
"bsp": "<m>Was können wir zu Hause tun, damit</m> er sicherer wird? Und: Hat sich etwas verändert?",
"folge": [
"Was wäre ein gutes Zeichen?",
"Wie oft sollte es Gespräche geben?"
],
"achtung": "<m>damit</m> → Verb am Ende.",
"bild": "bilder/wort-ki/kita.webp"
}
],
"luecken": []
},
"titel": "Im Kindergarten",
"emoji": "🧸",
"intro": "Kind abholen, mit der Erzieherin sprechen, Elterngespräch – Deutsch für Eltern und für die Arbeit in der Kita.",
"titelBild": "bilder/wort-ki/kita.webp",
"titelZuruf": "Guten Morgen! Na, wie geht's heute?",
"einstieg": {
"bild": "bilder/wort-ki/erzieherin.webp",
"frage": "Was verbindest du mit dem Kindergarten?",
"o": [
"Meine Kinder gehen hin",
"Ich arbeite dort",
"Meine eigene Kindheit"
],
"aufloesung": "Erzähl kurz: Wie war der Kindergarten in deinem Land?"
},
"wortfeld": [
{
"w": "die Entwicklung",
"bild": "bilder/wort-ki/elterngespraech.webp",
"bsp": "Im Elterngespräch sprechen wir über die Entwicklung Ihres Kindes."
},
{
"w": "die Sprachförderung",
"bild": "bilder/wort-ki/erzieherin.webp",
"bsp": "In der Kita gibt es Sprachförderung."
},
{
"w": "zweisprachig",
"bild": "bilder/wort-ki/kita.webp",
"bsp": "Unsere Kinder wachsen zweisprachig auf."
},
{
"w": "die Trotzphase",
"bild": "bilder/dialog/kita-eingewoehnung.jpg",
"bsp": "Mit drei Jahren sind viele Kinder in der Trotzphase."
},
{
"w": "der Elternabend",
"bild": "bilder/wort-ki/elterngespraech.webp",
"bsp": "Am Donnerstag ist Elternabend."
},
{
"w": "die Bezugserzieherin",
"bild": "bilder/wort-ki/erzieherin.webp",
"bsp": "Die Bezugserzieherin begleitet die Eingewöhnung."
},
{
"w": "die Schließzeit",
"bild": "bilder/wort-ki/kita.webp",
"bsp": "In den Sommerferien gibt es drei Wochen Schließzeit."
},
{
"w": "sich streiten",
"bild": "bilder/wort-ki/kita.webp",
"bsp": "Die Kinder haben sich um ein Spielzeug gestritten."
}
],
"redemittel": [
{
"funktion": "Im Elterngespräch (Eltern)",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Uns ist aufgefallen, dass</m> …",
"erkl": "Beobachtung.",
"bsp": "Uns ist aufgefallen, dass sie zu Hause weniger spricht."
},
{
"s": "<m>Wie erleben Sie</m> ihn in der Gruppe?",
"erkl": "Fragen.",
"bsp": "Wie erleben Sie sie in der Gruppe?"
},
{
"s": "<m>Was können wir zu Hause tun, damit</m> …?",
"erkl": "Unterstützen.",
"bsp": "Was können wir zu Hause tun, damit er mehr Deutsch spricht?"
}
]
},
{
"funktion": "Im Elterngespräch (Erzieherin)",
"farbe": "gold",
"items": [
{
"s": "<m>Wir beobachten, dass</m> …",
"erkl": "Beobachtung.",
"bsp": "Wir beobachten, dass er sich oft zurückzieht."
},
{
"s": "<m>Besonders gut kann sie schon</m> …",
"erkl": "Stärken.",
"bsp": "Besonders gut kann sie schon puzzeln und erzählen."
},
{
"s": "<m>Ich würde vorschlagen, dass</m> …",
"erkl": "Vorschlag.",
"bsp": "Ich würde vorschlagen, dass wir in drei Monaten noch einmal sprechen."
}
]
},
{
"funktion": "Sorgen ansprechen",
"farbe": "rot",
"items": [
{
"s": "<m>Ich mache mir etwas Sorgen, weil</m> …",
"erkl": "Sorge.",
"bsp": "Ich mache mir etwas Sorgen, weil er oft mit blauen Flecken nach Hause kommt."
},
{
"s": "<m>Können Sie mir erklären, was passiert ist?</m>",
"erkl": "Klärung.",
"bsp": "Können Sie mir erklären, was heute passiert ist?"
},
{
"s": "<m>Mir ist wichtig, dass</m> …",
"erkl": "Wunsch.",
"bsp": "Mir ist wichtig, dass sie nicht allein gelassen wird."
}
]
},
{
"funktion": "Zweisprachigkeit",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Zu Hause sprechen wir</m> Arabisch.",
"erkl": "Sprache.",
"bsp": "Zu Hause sprechen wir Türkisch und Deutsch."
},
{
"s": "<m>Ist es schlimm, wenn</m> …?",
"erkl": "Unsicherheit.",
"bsp": "Ist es schlimm, wenn wir zu Hause kein Deutsch sprechen?"
},
{
"s": "<m>Er mischt manchmal die Sprachen.</m>",
"erkl": "Beobachtung.",
"bsp": "Sie mischt manchmal die Sprachen – ist das normal?"
}
]
}
],
"satzbau": {
"titel": "So baut ihr eure Sätze",
"bauplan": [
{
"satz": [
[
"Was können wir tun,",
"pron"
],
[
"damit",
"pron"
],
[
"er",
"nomen"
],
[
"mehr Deutsch",
""
],
[
"spricht?",
"verb"
]
],
"regel": "damit: Verb am Ende."
},
{
"satz": [
[
"Ich mache mir Sorgen,",
"pron"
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
"oft",
""
],
[
"weint.",
"verb"
]
],
"regel": "weil: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Uns ist aufgefallen,",
"pron"
],
[
"dass",
"pron"
],
[
"sie",
"nomen"
],
[
"weniger",
""
],
[
"spricht.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Wie",
"pron"
],
[
"erleben",
"verb"
],
[
"Sie",
"nomen"
],
[
"ihn",
""
],
[
"in der Gruppe?",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Besonders gut",
"pron"
],
[
"kann",
"verb"
],
[
"sie",
"nomen"
],
[
"schon",
""
],
[
"puzzeln.",
"verb"
]
],
"hilfe": "Infinitiv am Ende"
},
{
"teile": [
[
"Zu Hause",
"pron"
],
[
"sprechen",
"verb"
],
[
"wir",
"nomen"
],
[
"Arabisch.",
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
"situation": "Familie Demir hat ein Elterngespräch über ihren Sohn Emir.",
"zeilen": [
{
"wer": "B",
"t": "Schön, dass Sie da sind. Emir ist ein fröhliches Kind. <m>Besonders gut kann er schon</m> bauen und erzählen."
},
{
"wer": "A",
"t": "Das freut uns! <m>Uns ist aufgefallen, dass</m> er zu Hause fast nur Türkisch spricht."
},
{
"wer": "B",
"t": "In der Kita spricht er viel Deutsch. <m>Er mischt manchmal die Sprachen</m> – das ist ganz normal."
},
{
"wer": "A",
"t": "<m>Ist es schlimm, wenn</m> wir zu Hause Türkisch sprechen?"
},
{
"wer": "B",
"t": "Nein, im Gegenteil! Eine starke Muttersprache hilft beim Deutschlernen."
},
{
"wer": "A",
"t": "<m>Was können wir zu Hause tun, damit</m> er noch mehr Deutsch lernt?"
},
{
"wer": "B",
"t": "Bücher auf Deutsch, die Bibliothek, Kontakt mit deutschen Kindern. <m>Ich würde vorschlagen, dass</m> wir in drei Monaten noch einmal sprechen."
}
]
},
"luecken": {
"zeilen": [
{
"wer": "A",
"t": "Uns ist ___, dass er weniger spricht.",
"loes": "aufgefallen"
},
{
"wer": "A",
"t": "Was können wir tun, ___ er mehr Deutsch spricht?",
"loes": "damit"
},
{
"wer": "B",
"t": "Besonders gut kann sie schon ___.",
"loes": "puzzeln"
},
{
"wer": "A",
"t": "Ich mache mir etwas ___, weil …",
"loes": "Sorgen"
},
{
"wer": "A",
"t": "Er ___ manchmal die Sprachen.",
"loes": "mischt"
},
{
"wer": "B",
"t": "Ich würde ___, dass wir noch einmal sprechen.",
"loes": "vorschlagen"
}
],
"woerter": [
"aufgefallen",
"damit",
"puzzeln",
"Sorgen",
"mischt",
"vorschlagen"
]
},
"wassagen": [
{
"situation": "Dein Kind kommt mit einer Beule nach Hause. Niemand hat etwas gesagt.",
"o": [
"„Sie passen nicht auf!“",
"„Ich mache mir etwas Sorgen. Können Sie mir erklären, was passiert ist?“",
"Nichts sagen."
],
"r": 1,
"warum": "Sorge sagen + nachfragen, ohne Vorwurf."
},
{
"situation": "Du bist unsicher, ob deine Muttersprache dem Kind schadet.",
"o": [
"„Ist es schlimm, wenn wir zu Hause kein Deutsch sprechen?“",
"Einfach aufhören, die Muttersprache zu sprechen.",
"Nicht fragen."
],
"r": 0,
"warum": "Fragen! Die Antwort ist meistens: Nein, im Gegenteil."
},
{
"situation": "Du willst höflich um etwas bitten. Was passt am besten?",
"o": [
"„Machen Sie das!“",
"„Könnten Sie das bitte noch einmal prüfen?“",
"„Prüfen.“"
],
"r": 1,
"warum": "Konjunktiv II (könnten) macht die Bitte höflich."
}
],
"rollen": [
{
"titel": "Das Elterngespräch",
"bild": "bilder/wort-ki/elterngespraech.webp",
"a": "Du bist Mutter/Vater und hast ein Entwicklungsgespräch.",
"b": "Du bist die Bezugserzieherin und berichtest Stärken und eine Sorge (das Kind spricht wenig).",
"ziel": "Ein gemeinsamer Plan.",
"hilfe": [
"Wir beobachten, dass …",
"Besonders gut kann …",
"Was können wir zu Hause tun, damit …?"
],
"c": "Du bist die Kita-Leitung und schlägst Sprachförderung vor.",
"wendung": "Die Eltern wollen nicht, dass ihr Kind in eine ‚Förder‘-Gruppe kommt."
},
{
"titel": "Der Streit",
"bild": "bilder/wort-ki/kita.webp",
"a": "Dein Kind wurde von einem anderen Kind gebissen.",
"b": "Du bist die Erzieherin und erklärst die Situation.",
"ziel": "Alle verstehen die Situation, es gibt eine Lösung.",
"hilfe": [
"Ich mache mir Sorgen, weil …",
"Können Sie mir erklären …?",
"Mir ist wichtig, dass …"
],
"c": "Du bist die Mutter des anderen Kindes und kommst gerade zum Abholen.",
"wendung": "Am Tag vorher hat das Kind von A das andere Kind gehauen."
},
{
"titel": "Schließzeit im Sommer",
"bild": "bilder/wort-ki/kita.webp",
"a": "Die Kita ist drei Wochen zu. Du und dein Partner müsst arbeiten.",
"b": "Du bist die Kita-Leitung und erklärst die Schließzeit.",
"ziel": "Eine Idee für die drei Wochen.",
"hilfe": [
"Wir haben ein Problem, weil …",
"Gibt es eine Notbetreuung?",
"Wie wäre es, wenn …?"
],
"c": "Du bist ein anderer Vater mit dem gleichen Problem.",
"wendung": "Es gibt eine Notbetreuung – aber nur für Eltern in bestimmten Berufen."
}
],
"fragen": [
{
"q": "Was ist in der Kita in Deutschland anders als in deinem Land?",
"bsp": "Hier sind die Kinder <m>bei jedem Wetter draußen</m>. Bei uns bleiben sie bei Regen drin.",
"folge": [
"Was findest du gut?",
"Was ist schwierig?"
],
"antw": [
"Hier …, bei uns …",
"Gut finde ich …",
"Schwierig ist …"
]
},
{
"q": "Wie sprichst du eine Sorge bei der Erzieherin an?",
"bsp": "Ich sage: „<m>Ich mache mir etwas Sorgen, weil</m> er morgens oft weint. Wie erleben Sie ihn?“",
"folge": [
"Wie reagiert sie?",
"Was macht ihr dann zusammen?"
],
"antw": [
"Ich sage: …",
"Sie …",
"Zusammen …"
]
},
{
"q": "Sollten Kinder in der Kita schon Englisch lernen?",
"bsp": "Ja, <m>spielerisch</m> schon. Aber Deutsch ist für viele Kinder wichtiger.",
"folge": [
"Welche Sprache spricht ihr zu Hause?",
"Wie lernen Kinder am besten?"
],
"antw": [
"Ja / Nein, weil …",
"Zu Hause sprechen wir …",
"Kinder lernen am besten, wenn …"
]
}
],
"challenge": [
{
"frage": "Spiel 90 Sekunden die Erzieherin in einem Elterngespräch.",
"hilfe": [
"Ihr Kind ist …",
"Besonders gut kann es …",
"Wir beobachten, dass …",
"Ich würde vorschlagen …"
]
},
{
"frage": "Gib 90 Sekunden Tipps für die Eingewöhnung in der Kita.",
"hilfe": [
"Am Anfang …",
"Wichtig ist …",
"Nach ein paar Tagen …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Bereite drei Fragen für das nächste Elterngespräch vor (oder für ein erfundenes).",
"Lies einen Elternbrief der Kita und erklär uns das Wichtigste.",
"Sag der Erzieherin etwas Positives: „Besonders gut finde ich …“"
],
"satz": "Erzähl uns nächstes Mal: Was hast du gefragt?"
}
},
"bc": {
"bereich": "Freies Sprechen",
"nivWahl": true,
"nwText": "Wörter, Sätze, Rollenspiele und freies Gespräch",
"ablaufListe": [
[
"Einstieg",
"Ein Bild, eine Frage – jeder sagt kurz etwas."
],
[
"Niveau wählen",
"Ihr entscheidet zusammen, welches Niveau ihr nehmt."
],
[
"Wörter",
"Die wichtigsten Wörter für die Situation – mit Bild."
],
[
"Sätze für die Situation",
"Was sagt man wann? Antippen, laut lesen."
],
[
"Satzbau",
"Farbiger Bauplan und Sätze selbst bauen."
],
[
"Beispiel-Dialog",
"Zwei lesen, eine Person hört zu."
],
[
"Was sagst du hier?",
"Kurze Situationen – die beste Antwort finden."
],
[
"Lückendialog",
"Was fehlt? Erst sagen, dann tippen."
],
[
"Rollenspiele zu dritt",
"Rollenkarten, Hilfen und eine Überraschungskarte."
],
[
"Freies Gespräch",
"Fragen zum Thema – erzählt von euch."
],
[
"90 Sekunden",
"Jede Person spricht allein – ihr schafft das!"
]
],
"nivText": "Wenig Hilfe: verhandeln, beschweren, diplomatisch und flüssig sprechen",
"merk": "Diplomatisch und bestimmt: „Ich verstehe Ihren Standpunkt, allerdings …“ – „Ich würde vorschlagen, dass …“",
"tipp": "Variiere deine Sätze: Statt immer „Ich möchte …“ auch „Mir wäre wichtig, dass …“ oder „Ich hätte gern gewusst, ob …“.",
"anwenden": {
"einstieg": [],
"dach": [],
"quiz": [],
"wassagen": [],
"redemittel": [
{
"f": "Wie spricht man mit Eltern über etwas Sensibles?",
"bsp": "<m>Das ist keine Kritik an Ihnen, sondern</m> eine Beobachtung. <m>Wie sehen Sie das?</m>",
"folge": [
"Was darf man nicht sagen?",
"Wie reagieren Eltern oft?"
],
"achtung": "<m>nicht …, sondern …</m> – Gegensatz.",
"bild": "bilder/wort-ki/erzieherin.webp"
},
{
"f": "Die Erzieherin empfiehlt eine Förderung. Was sagst du als Vater oder Mutter?",
"bsp": "<m>Das muss nicht zwangsläufig bedeuten, dass</m> etwas nicht stimmt – aber ich möchte es verstehen.",
"folge": [
"Welche Fragen stellst du?",
"Wem vertraust du?"
],
"achtung": "<m>zwangsläufig</m> = automatisch, sicher.",
"bild": "bilder/wort-ki/elterngespraech.webp"
}
],
"dialog": [
{
"f": "Die Kinderärztin sieht keinen Handlungsbedarf. Was würdest du jetzt tun?",
"bsp": "<m>Ich hätte mir gewünscht</m>, dass wir uns alle zusammensetzen. Ich würde noch einmal mit der Kita sprechen.",
"folge": [
"Wem glaubst du mehr?",
"Was ist für das Kind am besten?"
],
"achtung": "Konjunktiv II Vergangenheit: <m>hätte</m> … gewünscht.",
"bild": "bilder/wort-ki/kita.webp"
}
],
"luecken": []
},
"titel": "Im Kindergarten",
"emoji": "🧸",
"intro": "Kind abholen, mit der Erzieherin sprechen, Elterngespräch – Deutsch für Eltern und für die Arbeit in der Kita.",
"titelBild": "bilder/wort-ki/kita.webp",
"titelZuruf": "Guten Morgen! Na, wie geht's heute?",
"einstieg": {
"bild": "bilder/wort-ki/erzieherin.webp",
"frage": "Was verbindest du mit dem Kindergarten?",
"o": [
"Meine Kinder gehen hin",
"Ich arbeite dort",
"Meine eigene Kindheit"
],
"aufloesung": "Erzähl kurz: Wie war der Kindergarten in deinem Land?"
},
"wortfeld": [
{
"w": "die frühkindliche Bildung",
"bild": "bilder/wort-ki/kita.webp",
"bsp": "Frühkindliche Bildung legt den Grundstein für den Schulerfolg."
},
{
"w": "der Kita-Platz",
"bild": "bilder/wort-ki/kita.webp",
"bsp": "In vielen Städten fehlen Kita-Plätze."
},
{
"w": "der Rechtsanspruch",
"bild": "bilder/wort-ki/elterngespraech.webp",
"bsp": "Seit 2013 gibt es einen Rechtsanspruch auf einen Kita-Platz."
},
{
"w": "der Betreuungsschlüssel",
"bild": "bilder/wort-ki/erzieherin.webp",
"bsp": "Der Betreuungsschlüssel ist in vielen Kitas zu schlecht."
},
{
"w": "die Vereinbarkeit",
"bild": "bilder/wort-ki/abholen.webp",
"bsp": "Die Vereinbarkeit von Familie und Beruf ist schwierig."
},
{
"w": "die Mehrsprachigkeit",
"bild": "bilder/wort-ki/erzieherin.webp",
"bsp": "Mehrsprachigkeit ist eine Ressource, kein Defizit."
},
{
"w": "die Inklusion",
"bild": "bilder/dialog/kita-eingewoehnung.jpg",
"bsp": "Inklusion bedeutet, dass alle Kinder gemeinsam lernen."
},
{
"w": "die Kindeswohlgefährdung",
"bild": "bilder/wort-ki/elterngespraech.webp",
"bsp": "Bei Verdacht auf Kindeswohlgefährdung muss die Kita handeln."
}
],
"redemittel": [
{
"funktion": "Sensibel ansprechen",
"farbe": "rot",
"items": [
{
"s": "<m>Ich möchte etwas ansprechen, was mir schon eine Weile auffällt.</m>",
"erkl": "Einleiten.",
"bsp": "Ich möchte etwas ansprechen, was mir schon eine Weile auffällt."
},
{
"s": "<m>Das ist keine Kritik an Ihnen, sondern</m> …",
"erkl": "Vorwurf vermeiden.",
"bsp": "Das ist keine Kritik an Ihnen, sondern eine Beobachtung, die wir gemeinsam anschauen sollten."
},
{
"s": "<m>Wie sehen Sie das?</m>",
"erkl": "Perspektive.",
"bsp": "Wie sehen Sie das? Erleben Sie das zu Hause auch?"
}
]
},
{
"funktion": "Fachlich empfehlen",
"farbe": "gold",
"items": [
{
"s": "<m>Aus pädagogischer Sicht wäre es sinnvoll,</m> …",
"erkl": "Empfehlung.",
"bsp": "Aus pädagogischer Sicht wäre es sinnvoll, eine Ergotherapie abzuklären."
},
{
"s": "<m>Das muss nicht zwangsläufig bedeuten, dass</m> …",
"erkl": "Beruhigen.",
"bsp": "Das muss nicht zwangsläufig bedeuten, dass etwas nicht stimmt."
},
{
"s": "<m>Wir möchten Sie dabei bestmöglich unterstützen.</m>",
"erkl": "Partnerschaft.",
"bsp": "Wir möchten Sie dabei bestmöglich unterstützen."
}
]
},
{
"funktion": "Als Eltern kritisch",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Ich hätte mir gewünscht, früher informiert zu werden.</m>",
"erkl": "Kritik.",
"bsp": "Ich hätte mir gewünscht, früher darüber informiert zu werden."
},
{
"s": "<m>Worauf stützt sich diese Einschätzung?</m>",
"erkl": "Begründung.",
"bsp": "Worauf stützt sich diese Einschätzung?"
},
{
"s": "<m>Bevor wir weitere Schritte gehen, möchte ich</m> …",
"erkl": "Tempo bestimmen.",
"bsp": "Bevor wir weitere Schritte gehen, möchte ich mit unserer Kinderärztin sprechen."
}
]
},
{
"funktion": "Politisch diskutieren",
"farbe": "tuerkis",
"items": [
{
"s": "<m>Es ist ein Armutszeugnis, dass</m> …",
"erkl": "Scharfe Kritik.",
"bsp": "Es ist ein Armutszeugnis, dass trotz Rechtsanspruch Tausende Plätze fehlen."
},
{
"s": "<m>Man darf nicht vergessen, dass</m> …",
"erkl": "Gegenperspektive.",
"bsp": "Man darf nicht vergessen, dass die Kommunen kaum Erzieherinnen finden."
},
{
"s": "<m>Langfristig zahlt sich jede Investition in</m> … <m>aus.</m>",
"erkl": "Argument.",
"bsp": "Langfristig zahlt sich jede Investition in frühkindliche Bildung aus."
}
]
}
],
"satzbau": {
"titel": "Komplexe Sätze sicher bauen",
"bauplan": [
{
"satz": [
[
"Ich hätte mir gewünscht,",
"pron"
],
[
"früher",
""
],
[
"informiert",
""
],
[
"zu werden.",
"verb"
]
],
"regel": "Passiv-Infinitiv: informiert zu werden."
},
{
"satz": [
[
"Das muss nicht bedeuten,",
"pron"
],
[
"dass",
"pron"
],
[
"etwas",
"nomen"
],
[
"nicht",
""
],
[
"stimmt.",
"verb"
]
],
"regel": "dass: Verb am Ende."
}
],
"saetze": [
{
"teile": [
[
"Aus pädagogischer Sicht",
"pron"
],
[
"wäre",
"verb"
],
[
"es",
"nomen"
],
[
"sinnvoll,",
""
],
[
"das",
""
],
[
"abzuklären.",
"verb"
]
],
"hilfe": "zu-Infinitiv trennbar"
},
{
"teile": [
[
"Worauf",
"pron"
],
[
"stützt",
"verb"
],
[
"sich",
"nomen"
],
[
"diese Einschätzung?",
""
]
],
"hilfe": "Verb auf Platz 2"
},
{
"teile": [
[
"Es ist ein Armutszeugnis,",
"pron"
],
[
"dass",
"pron"
],
[
"Plätze",
"nomen"
],
[
"fehlen.",
"verb"
]
],
"hilfe": "dass: Verb am Ende"
},
{
"teile": [
[
"Langfristig",
"pron"
],
[
"zahlt",
"verb"
],
[
"sich",
"nomen"
],
[
"die Investition",
""
],
[
"aus.",
"verb"
]
],
"hilfe": "trennbar"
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
"situation": "Eine Erzieherin spricht mit einem Vater über eine mögliche Entwicklungsverzögerung.",
"zeilen": [
{
"wer": "B",
"t": "<m>Ich möchte etwas ansprechen, was mir schon eine Weile auffällt.</m> Mira hat Schwierigkeiten, einen Stift zu halten, und vermeidet Bastelangebote."
},
{
"wer": "A",
"t": "Oh. Das höre ich zum ersten Mal. <m>Ich hätte mir gewünscht, früher informiert zu werden.</m>"
},
{
"wer": "B",
"t": "Das verstehe ich. <m>Das ist keine Kritik an Ihnen, sondern</m> eine Beobachtung. Wir wollten erst sicher sein."
},
{
"wer": "A",
"t": "<m>Worauf stützt sich diese Einschätzung?</m>"
},
{
"wer": "B",
"t": "Auf drei Monate Beobachtung und unseren Entwicklungsbogen. <m>Das muss nicht zwangsläufig bedeuten, dass</m> etwas nicht stimmt. <m>Aus pädagogischer Sicht wäre es sinnvoll,</m> das ärztlich abklären zu lassen."
},
{
"wer": "A",
"t": "<m>Bevor wir weitere Schritte gehen, möchte ich</m> mit unserer Kinderärztin sprechen."
},
{
"wer": "B",
"t": "Sehr gern. <m>Wir möchten Sie dabei bestmöglich unterstützen.</m>"
}
]
},
"luecken": {
"zeilen": [
{
"wer": "B",
"t": "Das ist keine ___ an Ihnen, sondern eine Beobachtung.",
"loes": "Kritik"
},
{
"wer": "B",
"t": "Das muss nicht ___ bedeuten, dass etwas nicht stimmt.",
"loes": "zwangsläufig"
},
{
"wer": "A",
"t": "Ich hätte mir gewünscht, früher informiert zu ___.",
"loes": "werden"
},
{
"wer": "A",
"t": "Worauf ___ sich diese Einschätzung?",
"loes": "stützt"
},
{
"wer": "A",
"t": "Es ist ein ___, dass so viele Plätze fehlen.",
"loes": "Armutszeugnis"
},
{
"wer": "A",
"t": "Langfristig zahlt sich jede Investition ___.",
"loes": "aus"
}
]
},
"wassagen": [
{
"situation": "Als Erzieherin musst du den Eltern eine Sorge mitteilen.",
"o": [
"„Ihr Kind ist auffällig.“",
"„Ich möchte etwas ansprechen, was mir auffällt. Das ist keine Kritik an Ihnen, sondern eine Beobachtung.“",
"Lieber nichts sagen."
],
"r": 1,
"warum": "Wertschätzend und klar."
},
{
"situation": "Die Kita empfiehlt eine Therapie. Du willst erst mehr wissen.",
"o": [
"„Nein, mein Kind ist normal!“",
"„Worauf stützt sich diese Einschätzung? Bevor wir weitere Schritte gehen, möchte ich mit der Kinderärztin sprechen.“",
"„Okay, machen wir.“"
],
"r": 1,
"warum": "Kritisch nachfragen, eigenes Tempo bestimmen."
},
{
"situation": "Du bist verärgert, willst aber professionell bleiben. Was sagst du?",
"o": [
"„Das ist ja unglaublich!“",
"„Ich muss gestehen, dass ich etwas enttäuscht bin. Wie können wir das lösen?“",
"„Sie haben keine Ahnung.“"
],
"r": 1,
"warum": "Gefühl benennen, sachlich bleiben, Lösung suchen."
}
],
"rollen": [
{
"titel": "Das schwierige Gespräch",
"bild": "bilder/wort-ki/elterngespraech.webp",
"a": "Du bist Erzieherin und musst Eltern eine Entwicklungsauffälligkeit mitteilen.",
"b": "Du bist Mutter und reagierst zunächst abwehrend.",
"ziel": "Ein gemeinsamer nächster Schritt.",
"hilfe": [
"Ich möchte etwas ansprechen …",
"Das ist keine Kritik an Ihnen …",
"Worauf stützt sich …?"
],
"c": "Du bist der Vater und eher offen.",
"wendung": "Die Eltern haben die gleiche Beobachtung zu Hause gemacht, sich aber nicht getraut, etwas zu sagen."
},
{
"titel": "Kein Kita-Platz",
"bild": "bilder/wort-ki/kita.webp",
"a": "Du findest seit einem Jahr keinen Kita-Platz und musst wieder arbeiten.",
"b": "Du arbeitest im Jugendamt.",
"ziel": "A kennt ihre Rechte und Optionen.",
"hilfe": [
"Es ist ein Armutszeugnis, dass …",
"Ich hätte mir gewünscht …",
"Bevor wir weitere Schritte gehen …"
],
"c": "Du bist Anwältin für Familienrecht.",
"wendung": "Es gibt einen Platz – aber 45 Minuten entfernt."
},
{
"titel": "Podium: Kita für alle – Pflicht?",
"bild": "bilder/wort-ki/elterngespraech.webp",
"a": "Du forderst eine Kita-Pflicht ab drei Jahren für bessere Sprachförderung.",
"b": "Du bist gegen eine Pflicht – Eltern sollen entscheiden.",
"ziel": "Ein differenziertes Ergebnis.",
"hilfe": [
"Langfristig zahlt sich … aus.",
"Man darf nicht vergessen …",
"Aus pädagogischer Sicht …"
],
"c": "Du leitest eine Kita und kennst den Personalmangel.",
"wendung": "Eine neue Studie: Kinder mit Kita-Besuch sprechen bei der Einschulung besser Deutsch."
}
],
"fragen": [
{
"q": "Sollte die Kita für alle Kinder kostenlos und verpflichtend sein?",
"bsp": "Kostenlos ja – <m>aus pädagogischer Sicht wäre es sinnvoll</m>, besonders für die Sprache. Verpflichtend sehe ich kritisch.",
"folge": [
"Was spricht für eine Pflicht?",
"Wer entscheidet: Staat oder Eltern?"
],
"antw": [
"Aus pädagogischer Sicht …",
"Kritisch sehe ich …",
"Entscheiden sollten …"
]
},
{
"q": "Wie spricht man Eltern auf eine mögliche Entwicklungsverzögerung an?",
"bsp": "Man betont: „<m>Das ist keine Kritik an Ihnen, sondern</m> eine Beobachtung“ – und bietet Unterstützung an.",
"folge": [
"Wie reagieren Eltern oft?",
"Was darf man nicht sagen?"
],
"antw": [
"Man betont: …",
"Eltern reagieren oft …",
"Nicht sagen sollte man …"
]
},
{
"q": "Wer trägt mehr Verantwortung für die Erziehung: Eltern oder Kita?",
"bsp": "<m>Das muss nicht zwangsläufig ein Gegensatz sein</m> – am besten arbeiten beide eng zusammen.",
"folge": [
"Wie ist es in deinem Land?",
"Was erwartest du von der Kita?"
],
"antw": [
"Das muss nicht zwangsläufig …",
"Am besten …",
"Ich erwarte …"
]
}
],
"challenge": [
{
"frage": "Führe 90 Sekunden ein wertschätzendes, aber klares Elterngespräch.",
"hilfe": [
"Ich möchte etwas ansprechen …",
"Das ist keine Kritik …",
"Aus pädagogischer Sicht …"
]
},
{
"frage": "Halte 90 Sekunden ein Plädoyer für mehr Investitionen in Kitas.",
"hilfe": [
"Es ist ein Armutszeugnis …",
"Man darf nicht vergessen …",
"Langfristig …"
]
}
],
"mission": {
"titel": "Deine Mission",
"aufgaben": [
"Lies einen Artikel über Kita-Plätze oder Erziehermangel und fass ihn zusammen.",
"Formuliere eine sensible Rückmeldung an Eltern (gern erfunden).",
"Diskutiere mit jemandem: Was ist wichtiger in der Kita – Bildung oder freies Spielen?"
],
"satz": "Erzähl uns nächstes Mal: Zu welchem Ergebnis seid ihr gekommen?"
}
}
}
};

/* Wohnungsbesichtigung: echte Fotos statt KI-Bilder (Julia 18.12.2026) */
(function(){const W=window.SPRECHEN&&window.SPRECHEN['sp-wohnung'];if(!W)return;
 const B={ab:['bilder/wort/wohnung.jpg','bilder/wort/vermieter.jpg','bilder/wort/miete.jpg'],bb:['bilder/wort/wohnzimmer.jpg','bilder/wort/kueche.jpg','bilder/wort/bad.jpg'],bc:['bilder/wort/vertrag.jpg','bilder/wort/vermieter.jpg','bilder/wort/stadt.jpg']};
 Object.keys(B).forEach(n=>(W[n].rollen||[]).forEach((r,i)=>{if(B[n][i])r.bild=B[n][i];}));})();
