/* sprechen.js – Freies-Sprechen-Bibliothek (Julia 13.12.2026). Rollenspiele + freie Gesprächsthemen, 3 Niveaus.
   Präsi: einheit-wow.html?bib=sprechen · Vorbereitung: vorbereitung-sprechen.html?thema=<id>. Neues Thema: Datei s_<thema>.py + build_sp.py. */
window.SPR_KAT=[["Einkaufen & Alltag", "🛒"], ["Unterwegs & Reisen", "🚆"], ["Gesundheit", "💊"], ["Wohnen & Behörden", "🏠"], ["Beruf & Arbeit", "💼"]];
window.SPR_THEMEN=[{"id": "sp-apotheke", "titel": "In der Apotheke", "em": "💊", "kat": "Gesundheit"}];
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
"redemittel": [
"Spielt ganz kurz: Eine Person sagt ein Problem („Mir tut … weh“), die nächste fragt nach („Seit wann?“)."
],
"dialog": [
"Lest den Dialog noch einmal – aber Herr Ali hat jetzt Kopfschmerzen und Fieber. Was ändert sich?"
],
"wassagen": []
},
"titel": "In der Apotheke",
"emoji": "💊",
"intro": "Erkältet, Kopfschmerzen, ein Rezept vom Arzt? So kommt ihr in der Apotheke sicher durch.",
"titelBild": "bilder/dialog/apotheke-rezept.jpg",
"titelZuruf": "Was brauchen Sie?",
"einstieg": {
"bild": "bilder/wort/apotheke.jpg",
"frage": "Wart ihr in Deutschland schon mal in der Apotheke?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzählt kurz: Was habt ihr gekauft? War es leicht oder schwer?"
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
"q": "Was machst du, wenn du erkältet bist?",
"folge": [
"Trinkst du Tee?",
"Gehst du zur Arbeit?"
],
"antw": [
"Wenn ich erkältet bin, trinke ich …",
"Ich bleibe im Bett und …",
"Meine Mutter sagt immer: …"
]
},
{
"q": "Wie ist eine Apotheke in deinem Land?",
"folge": [
"Ist sie anders als in Deutschland?",
"Bekommt man dort alles ohne Rezept?"
],
"antw": [
"In meinem Land …",
"In Deutschland ist es anders, weil …",
"Bei uns kann man …"
]
},
{
"q": "Hast du ein Hausmittel gegen Erkältung?",
"folge": [
"Hilft es wirklich?",
"Woher kennst du es?"
],
"antw": [
"Ich trinke immer Tee mit …",
"Meine Oma hat immer …",
"Das hilft, weil …"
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
]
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
"redemittel": [
"Eine Person beschreibt Beschwerden genau, die nächste gibt einen Rat mit „Ich würde Ihnen empfehlen, …“."
],
"dialog": [
"Spielt den Dialog weiter: Nach zwei Wochen kommt Frau Novak zurück – es ist nicht besser."
],
"wassagen": []
},
"titel": "In der Apotheke",
"emoji": "💊",
"intro": "Erkältet, Kopfschmerzen, ein Rezept vom Arzt? So kommt ihr in der Apotheke sicher durch.",
"titelBild": "bilder/dialog/apotheke-rezept.jpg",
"titelZuruf": "Was brauchen Sie?",
"einstieg": {
"bild": "bilder/wort/apotheke.jpg",
"frage": "Wart ihr in Deutschland schon mal in der Apotheke?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzählt kurz: Was habt ihr gekauft? War es leicht oder schwer?"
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
"q": "Gehst du bei Beschwerden lieber zuerst in die Apotheke oder zum Arzt?",
"folge": [
"Warum?",
"Was ist in deinem Land üblich?"
],
"antw": [
"Ich gehe zuerst …, weil …",
"Das hängt davon ab, ob …"
]
},
{
"q": "Wie wichtig ist dir eine persönliche Beratung?",
"folge": [
"Kaufst du Medikamente auch online?",
"Was sind die Vorteile?"
],
"antw": [
"Mir ist wichtig, dass …",
"Online ist zwar …, aber …"
]
},
{
"q": "Was hat dich am deutschen Gesundheitssystem überrascht?",
"folge": [
"Was findest du gut?",
"Was ist kompliziert?"
],
"antw": [
"Mich hat überrascht, dass …",
"Kompliziert finde ich …"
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
]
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
"redemittel": [
"Eine Person äußert eine Bedenke, die nächste reagiert als Fachkraft mit einem Satz von der Folie."
],
"dialog": [
"Spielt den Dialog weiter: Der Kunde möchte trotzdem das Original – warum?"
],
"wassagen": []
},
"titel": "In der Apotheke",
"emoji": "💊",
"intro": "Erkältet, Kopfschmerzen, ein Rezept vom Arzt? So kommt ihr in der Apotheke sicher durch.",
"titelBild": "bilder/dialog/apotheke-rezept.jpg",
"titelZuruf": "Was brauchen Sie?",
"einstieg": {
"bild": "bilder/wort/apotheke.jpg",
"frage": "Wart ihr in Deutschland schon mal in der Apotheke?",
"o": [
"Ja, schon oft",
"Ja, einmal",
"Noch nie"
],
"aufloesung": "Erzählt kurz: Was habt ihr gekauft? War es leicht oder schwer?"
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
"q": "Sollten mehr Medikamente rezeptfrei sein – oder weniger?",
"folge": [
"Wer trägt die Verantwortung?",
"Wie ist das in deinem Land?"
],
"antw": [
"Einerseits …, andererseits …",
"Entscheidend ist meiner Ansicht nach …"
]
},
{
"q": "Vertraust du eher Ärzten, Apothekern oder dem Internet?",
"folge": [
"Warum?",
"Wie prüfst du Informationen?"
],
"antw": [
"Ich verlasse mich eher auf …, weil …",
"Es kommt darauf an, ob …"
]
},
{
"q": "Wie hat sich dein Blick auf Gesundheit verändert, seit du in Deutschland lebst?",
"folge": [
"Was machst du heute anders?",
"Was vermisst du?"
],
"antw": [
"Mir ist aufgefallen, dass …",
"Inzwischen …"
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
]
}
}
};
