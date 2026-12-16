/* gespraech.js – Gesprächsmodus für Freies Sprechen und Debatte (Julia 16.12.2026)
   Feedback der Schüler: „viel zu viele Infos, viel zu wenig Fragen für die
   Kommunikation in den Kleingruppen“. Gibt es hier Daten für ein Thema und
   Niveau, zeigt einheit-wow.html statt der Stoff-Folien:
   Sprechkarten Runde 1 + Runde 2 (je 6 Karten) und „Entweder – oder?“.
   Aufbau: GESPRAECH[thema][ab|bb|bc] = { r1:{titel,karten:[{f,nach,bsp}]}, r2:{…}, eo:[[a,b],…] }
   Regeln: duzen, kein Gendern, Fragen kurz und konkret, Beispiel = ganze Antwort. */
window.GESPRAECH = window.GESPRAECH || {};

/* Debatte (Julia 16.12.): „Bei der Debatte debattiert man – viele Themen, Argumente, weniger ist mehr.“
   Darum nur: Blitzumfrage → Thesen-Karten (These + je 2 Argumente dafür/dagegen) → Schlussabstimmung. */
GESPRAECH['debatte-online-einkaufen'] = {
 ab: { thesen: [
  { t: 'Online einkaufen ist besser als im Geschäft.', pro: ['Man spart Zeit.', 'Man kann Preise leicht vergleichen.'], contra: ['Man kann nichts anprobieren.', 'Man redet mit keinem Menschen.'] },
  { t: 'Kleidung sollte man nur im Geschäft kaufen.', pro: ['Man kann sie anprobieren.', 'Man muss nichts zurückschicken.'], contra: ['Online gibt es mehr Auswahl.', 'Im Geschäft ist es oft voll.'] },
  { t: 'Lebensmittel online bestellen ist praktisch.', pro: ['Man muss nichts tragen.', 'Gut für Familien ohne Auto.'], contra: ['Man kann Obst nicht aussuchen.', 'Die Lieferung kostet extra.'] },
  { t: 'Wir brauchen keine Verkäufer mehr.', pro: ['Im Internet steht alles.', 'Selbst-Kassen gehen schnell.'], contra: ['Verkäufer helfen und beraten.', 'Viele Menschen verlieren ihre Arbeit.'] },
  { t: 'Einkaufen macht Spaß.', pro: ['Man trifft Freunde in der Stadt.', 'Man entdeckt neue Sachen.'], contra: ['Es ist oft stressig und voll.', 'Es kostet viel Zeit.'] },
  { t: 'Die vielen Pakete sind schlecht für die Umwelt.', pro: ['Viel Verpackung und Müll.', 'Viele Lieferwagen in der Stadt.'], contra: ['Ein Lieferwagen ersetzt viele Autos.', 'Man fährt selbst nicht in die Stadt.'] },
  { t: 'Geschenke kauft man besser im Laden.', pro: ['Man sieht das Geschenk vorher.', 'Es ist persönlicher.'], contra: ['Online findet man besondere Sachen.', 'Man kann direkt an die Person schicken.'] },
  { t: 'Bar bezahlen ist besser als mit Karte.', pro: ['Man sieht, wie viel Geld man ausgibt.', 'Keiner sieht die eigenen Daten.'], contra: ['Mit Karte geht es schneller.', 'Man braucht kein Kleingeld.'] } ] },
 bb: { thesen: [
  { t: 'Wir sollten öfter im Geschäft kaufen statt online.', pro: ['So bleiben die Innenstädte lebendig.', 'Kleine Läden und Arbeitsplätze bleiben erhalten.'], contra: ['Online ist oft günstiger und bequemer.', 'Nicht jeder hat Läden in der Nähe.'] },
  { t: 'Rücksendungen sollten etwas kosten.', pro: ['Dann bestellt man weniger unnötig.', 'Gut für die Umwelt.'], contra: ['Dann trauen sich Kunden weniger zu bestellen.', 'Unfair, wenn die Ware kaputt ist.'] },
  { t: 'Lieferung am selben Tag ist unnötig.', pro: ['Fahrer stehen unter großem Druck.', 'Man kann ruhig ein paar Tage warten.'], contra: ['Bei Notfällen ist sie praktisch.', 'Kunden wollen es so.'] },
  { t: 'Bewertungen im Internet kann man nicht glauben.', pro: ['Viele Bewertungen sind gekauft.', 'Jeder hat einen anderen Geschmack.'], contra: ['Viele Bewertungen zeigen ein klares Bild.', 'Ohne Bewertungen kauft man blind.'] },
  { t: 'Die Stadt sollte kleine Läden finanziell unterstützen.', pro: ['Läden machen eine Stadt attraktiv.', 'Große Konzerne zahlen oft weniger Steuern.'], contra: ['Steuergeld sollte man anders nutzen.', 'Der Markt entscheidet, was Kunden wollen.'] },
  { t: 'Onlineshopping macht süchtig.', pro: ['Ein Klick – und schon gekauft.', 'Rabatte und Werbung verführen.'], contra: ['Es liegt an der Person, nicht am Internet.', 'Im Laden kauft man auch spontan.'] },
  { t: 'Geschäfte sollten auch sonntags öffnen.', pro: ['Viele arbeiten unter der Woche lange.', 'So können Läden mit dem Internet mithalten.'], contra: ['Verkäufer brauchen einen freien Tag.', 'Der Sonntag ist für Familie und Ruhe da.'] },
  { t: 'In 20 Jahren gibt es keine normalen Geschäfte mehr.', pro: ['Schon heute schließen viele Läden.', 'Junge Leute kaufen fast alles online.'], contra: ['Menschen wollen Erlebnisse und Kontakt.', 'Märkte und Cafés wird es immer geben.'] } ] },
 bc: { thesen: [
  { t: 'Rücksendungen im Onlinehandel sollten grundsätzlich kostenpflichtig sein.', pro: ['Kostenlose Retouren verleiten zu Massenbestellungen.', 'Millionen Retouren belasten Umwelt und Verkehr.'], contra: ['Kunden müssen Ware prüfen können – das ist ihr Recht.', 'Kleine Händler verlieren gegenüber großen Plattformen.'] },
  { t: 'Der Staat sollte den stationären Einzelhandel gezielt fördern.', pro: ['Lebendige Innenstädte sind ein öffentliches Gut.', 'Plattformen profitieren von unfairen Steuervorteilen.'], contra: ['Subventionen verzerren den Wettbewerb.', 'Kunden entscheiden – der Staat sollte das respektieren.'] },
  { t: 'Große Onlineplattformen sind zu mächtig und gehören stärker reguliert.', pro: ['Sie bestimmen Preise und Bedingungen für Händler.', 'Sie sammeln enorme Mengen an Daten.'], contra: ['Sie ermöglichen auch kleinen Händlern Zugang zu Kunden.', 'Zu viel Regulierung bremst Innovation.'] },
  { t: 'Wer billige Lieferungen will, nimmt schlechte Arbeitsbedingungen in Kauf.', pro: ['Der Preisdruck landet bei den Zustellern.', 'Faire Löhne würden Lieferungen teurer machen.'], contra: ['Verantwortlich sind Unternehmen und Gesetzgeber, nicht Kunden.', 'Kunden haben kaum Einblick in die Bedingungen.'] },
  { t: 'Personalisierte Werbung sollte verboten werden.', pro: ['Sie nutzt Schwächen gezielt aus.', 'Der Schutz der Privatsphäre geht vor.'], contra: ['Sie zeigt Kunden passende Angebote.', 'Ohne Werbung wären viele Dienste nicht kostenlos.'] },
  { t: 'Nachhaltiger Konsum ist eine Frage des Geldbeutels.', pro: ['Fair produzierte Waren kosten deutlich mehr.', 'Wer wenig verdient, muss aufs Geld achten.'], contra: ['Am nachhaltigsten ist es, weniger zu kaufen.', 'Gebraucht kaufen ist günstig und nachhaltig.'] },
  { t: 'Innenstädte brauchen mehr Wohnungen statt Geschäfte.', pro: ['Leerstand könnte Wohnungsnot lindern.', 'Bewohner beleben die Stadt auch abends.'], contra: ['Ohne Handel verlieren Zentren ihren Charakter.', 'Umbauten sind teuer und kompliziert.'] },
  { t: 'Der Kunde ist mitverantwortlich für das Ladensterben.', pro: ['Jeder Online-Kauf ist eine Entscheidung gegen den Laden.', 'Wer Läden will, muss dort auch kaufen.'], contra: ['Hohe Mieten und fehlende Digitalisierung sind die Hauptgründe.', 'Kunden handeln rational, wenn sie sparen.'] } ] }
};

/* Freies Sprechen: Runde 1 = Erfahrungen, Runde 2 = Meinung, dazu Entweder – oder.
   Rollenspiele, Challenge und Mission bleiben aus sprechen.js. */
GESPRAECH['sp-arzt'] = {
 ab: {
  r1: { titel: 'Du und der Arzt', karten: [
   { f: 'Wann warst du zuletzt beim Arzt?', nach: ['Warum?', 'Wie lange hast du gewartet?'], bsp: 'Ich war letzten Monat beim Hausarzt. Ich hatte Husten.' },
   { f: 'Hast du einen Hausarzt in Deutschland?', nach: ['Wie hast du ihn gefunden?', 'Bist du zufrieden?'], bsp: 'Ja, meine Ärztin ist in meiner Straße. Sie ist sehr nett.' },
   { f: 'Was machst du, wenn du erkältet bist?', nach: ['Trinkst du Tee?', 'Gehst du dann zur Arbeit?'], bsp: 'Ich trinke viel Tee mit Honig und schlafe viel.' },
   { f: 'Wie machst du einen Termin beim Arzt?', nach: ['Telefon oder online?', 'Ist das schwierig?'], bsp: 'Ich rufe an. Manchmal buche ich auch online.' },
   { f: 'Was ist beim Arzt auf Deutsch für dich schwer?', nach: ['Welche Wörter?', 'Was hilft dir?'], bsp: 'Die Wörter für Schmerzen sind schwer. Ich schreibe sie vorher auf.' },
   { f: 'Wie ist der Arztbesuch in deinem Land?', nach: ['Was ist anders?', 'Was ist besser?'], bsp: 'In meinem Land wartet man nicht so lange auf einen Termin.' } ] },
  r2: { titel: 'Was meint ihr?', karten: [
   { f: 'Gehst du schnell zum Arzt oder wartest du lieber?', nach: ['Warum?', 'Wann gehst du sofort?'], bsp: 'Ich warte lieber ein paar Tage. Oft wird es von allein besser.' },
   { f: 'Was machst du, damit du gesund bleibst?', nach: ['Sport? Essen? Schlaf?', 'Was möchtest du ändern?'], bsp: 'Ich gehe viel spazieren und esse viel Obst.' },
   { f: 'Helfen Hausmittel wirklich?', nach: ['Welche kennst du?', 'Was hat deine Mutter gemacht?'], bsp: 'Ja, bei Halsschmerzen hilft mir warme Milch mit Honig.' },
   { f: 'Ist es gut, wenn man online mit dem Arzt spricht?', nach: ['Hast du das schon gemacht?', 'Wann ist das gut?'], bsp: 'Für kleine Fragen ist das gut. Aber bei Schmerzen will ich den Arzt sehen.' },
   { f: 'Sollte man krank zur Arbeit gehen?', nach: ['Was sagt dein Chef?', 'Was machst du?'], bsp: 'Nein. Man steckt die Kollegen an.' },
   { f: 'Was ist dir bei einer Ärztin wichtig?', nach: ['Freundlich? Viel Zeit?', 'Sprache?'], bsp: 'Mir ist wichtig, dass sie langsam spricht und Zeit hat.' } ] },
  eo: [['Hausarzt', 'Krankenhaus'], ['Tabletten', 'Tee und Schlaf'], ['Termin am Telefon', 'Termin online'], ['Morgens zum Arzt', 'Abends zum Arzt'], ['Ärztin', 'Arzt'], ['Sofort zum Arzt', 'Erst abwarten']]
 },
 bb: {
  r1: { titel: 'Eure Erfahrungen', karten: [
   { f: 'Erzähl von einem Arztbesuch, an den du dich gut erinnerst.', nach: ['Was ist passiert?', 'Wie hast du dich gefühlt?'], bsp: 'Ich hatte mir beim Fußball den Fuß verletzt und musste drei Stunden in der Notaufnahme warten.' },
   { f: 'Wie lange wartest du in Deutschland auf einen Facharzttermin?', nach: ['Was machst du, wenn es zu lange dauert?', 'Kennst du Tricks?'], bsp: 'Beim Hautarzt habe ich zwei Monate gewartet. Das fand ich viel zu lang.' },
   { f: 'Hattest du schon einmal ein Missverständnis beim Arzt?', nach: ['Was hast du falsch verstanden?', 'Wie habt ihr es geklärt?'], bsp: 'Ich habe „nüchtern“ nicht verstanden und vor der Blutabnahme gefrühstückt.' },
   { f: 'Was machst du, wenn du nachts krank wirst?', nach: ['Kennst du die Nummer 116 117?', 'Warst du schon einmal in der Notaufnahme?'], bsp: 'Ich würde die 116 117 anrufen. Das ist der ärztliche Bereitschaftsdienst.' },
   { f: 'Wie informierst du dich über Krankheiten?', nach: ['Googelst du Symptome?', 'Macht dir das manchmal Angst?'], bsp: 'Ich google zuerst – und danach habe ich meistens mehr Angst als vorher.' },
   { f: 'Was ist im deutschen Gesundheitssystem anders als in deinem Land?', nach: ['Was findest du besser?', 'Was vermisst du?'], bsp: 'Hier ist fast alles über die Krankenkasse bezahlt. Bei uns muss man viel selbst zahlen.' } ] },
  r2: { titel: 'Eure Meinung', karten: [
   { f: 'Sollte man beim Arzt immer eine Zweitmeinung holen?', nach: ['Wann ist das sinnvoll?', 'Vertraust du Ärzten?'], bsp: 'Bei einer Operation auf jeden Fall. Bei einer Erkältung nicht.' },
   { f: 'Sind Wartezeiten von mehreren Wochen akzeptabel?', nach: ['Wer sollte das ändern?', 'Was wäre eine Lösung?'], bsp: 'Nein, finde ich nicht. Es gibt zu wenige Ärzte, vor allem auf dem Land.' },
   { f: 'Ist Telemedizin die Zukunft?', nach: ['Welche Vorteile hat sie?', 'Was geht nicht per Video?'], bsp: 'Für Rezepte und Krankschreibungen ja – aber nicht für Untersuchungen.' },
   { f: 'Sollten Privatpatienten schneller einen Termin bekommen?', nach: ['Ist das gerecht?', 'Wie ist das in deinem Land?'], bsp: 'Ich finde das ungerecht. Gesundheit sollte nicht vom Geld abhängen.' },
   { f: 'Sollte man für einen Arztbesuch eine kleine Gebühr zahlen?', nach: ['Würden dann weniger Leute gehen?', 'Wäre das gut oder schlecht?'], bsp: 'Dann gehen vielleicht weniger Leute wegen Kleinigkeiten – aber auch Kranke bleiben zu Hause.' },
   { f: 'Wie viel Verantwortung hat jeder selbst für seine Gesundheit?', nach: ['Was kann man selbst tun?', 'Wo sind Grenzen?'], bsp: 'Sehr viel: Bewegung, Ernährung, Schlaf. Aber nicht jede Krankheit kann man verhindern.' } ] },
  eo: [['Hausmittel', 'Medikamente'], ['Videosprechstunde', 'Praxisbesuch'], ['Gesetzlich versichert', 'Privat versichert'], ['Symptome googeln', 'Sofort den Arzt fragen'], ['Arzt in der Stadt', 'Arzt auf dem Land'], ['Lange warten, guter Arzt', 'Schnell, aber irgendein Arzt']]
 },
 bc: {
  r1: { titel: 'Erfahrungen und Beobachtungen', karten: [
   { f: 'Welche Erfahrung hat dein Bild vom deutschen Gesundheitssystem geprägt?', nach: ['War sie eher positiv oder negativ?', 'Hat sich dein Bild verändert?'], bsp: 'Eine sehr gründliche Untersuchung im Krankenhaus – seitdem habe ich großes Vertrauen.' },
   { f: 'Wie selbstbewusst trittst du beim Arzt auf?', nach: ['Stellst du kritische Fragen?', 'Hast du schon einmal widersprochen?'], bsp: 'Früher habe ich alles hingenommen, inzwischen frage ich gezielt nach Alternativen.' },
   { f: 'Wurden dir schon einmal Leistungen angeboten, die du selbst zahlen solltest?', nach: ['Hast du sie genommen?', 'Wie hast du entschieden?'], bsp: 'Mir wurde eine Ultraschalluntersuchung für 40 Euro angeboten – ich habe abgelehnt.' },
   { f: 'Wie gehst du mit medizinischen Informationen aus dem Internet um?', nach: ['Welchen Quellen vertraust du?', 'Sprichst du mit dem Arzt darüber?'], bsp: 'Ich lese nur seriöse Seiten und bringe meine Fragen zum Termin mit.' },
   { f: 'Was hast du über die Sprache der Medizin gelernt?', nach: ['Welche Begriffe waren schwierig?', 'Wie hast du sie gelernt?'], bsp: 'Ärzte benutzen viele lateinische Begriffe – ich lasse mir alles in einfachen Worten erklären.' },
   { f: 'Wie unterscheidet sich das Verhältnis zwischen Arzt und Patient in deinem Land?', nach: ['Ist es hierarchischer?', 'Was gefällt dir hier besser?'], bsp: 'Bei uns widerspricht man dem Arzt nicht. Hier wird man eher als Partner gesehen.' } ] },
  r2: { titel: 'Diskussion', karten: [
   { f: 'Sollte es eine Einheitsversicherung für alle geben?', nach: ['Was spricht dafür?', 'Was dagegen?'], bsp: 'Ich halte es für gerechter, wenn alle in dieselbe Versicherung einzahlen.' },
   { f: 'Wie lässt sich der Ärztemangel auf dem Land lösen?', nach: ['Mehr Geld? Telemedizin?', 'Wer ist verantwortlich?'], bsp: 'Mit finanziellen Anreizen allein wird es nicht gehen – die Lebensqualität muss stimmen.' },
   { f: 'Sollten Patienten mehr Verantwortung für ihren Lebensstil übernehmen – auch finanziell?', nach: ['Höhere Beiträge für Raucher?', 'Ist das fair?'], bsp: 'Das klingt logisch, wäre aber schwer zu kontrollieren und schnell ungerecht.' },
   { f: 'Kann künstliche Intelligenz Ärzte ersetzen?', nach: ['Wo kann sie helfen?', 'Was bleibt menschlich?'], bsp: 'Bei der Diagnose von Bildern ist sie schon heute stark, aber Empathie kann sie nicht ersetzen.' },
   { f: 'Sind IGeL-Leistungen eine sinnvolle Ergänzung oder ein Geschäftsmodell?', nach: ['Wer profitiert?', 'Wie sollten Patienten reagieren?'], bsp: 'Oft eher ein Geschäftsmodell – deshalb sollte man immer nach dem medizinischen Nutzen fragen.' },
   { f: 'Sollte eine Organspende automatisch gelten, wenn man nicht widerspricht?', nach: ['Wie ist es in deinem Land?', 'Wo liegen die ethischen Grenzen?'], bsp: 'Ich finde die Widerspruchslösung sinnvoll, weil sie Leben retten kann.' } ] },
  eo: [['Schulmedizin', 'Alternative Medizin'], ['Ärztliche Erfahrung', 'Künstliche Intelligenz'], ['Einheitsversicherung', 'Gesetzlich und privat'], ['Widerspruchslösung', 'Zustimmungslösung'], ['Vorsorge stärken', 'Behandlung verbessern'], ['Mehr Eigenverantwortung', 'Mehr Solidarität']]
 }
};

GESPRAECH['sp-wohnung'] = {
 ab: {
  r1: { titel: 'Du und deine Wohnung', karten: [
   { f: 'Wo wohnst du?', nach: ['In einer Wohnung oder einem Haus?', 'Wie viele Zimmer hast du?'], bsp: 'Ich wohne in einer kleinen Wohnung mit zwei Zimmern.' },
   { f: 'Was ist dein Lieblingsplatz in der Wohnung?', nach: ['Warum?', 'Was machst du dort?'], bsp: 'Mein Lieblingsplatz ist der Balkon. Dort trinke ich morgens Kaffee.' },
   { f: 'Wie hast du deine Wohnung gefunden?', nach: ['Im Internet oder über Freunde?', 'Wie lange hast du gesucht?'], bsp: 'Ich habe drei Monate im Internet gesucht. Dann hat mir ein Freund geholfen.' },
   { f: 'Wie sind deine Nachbarn?', nach: ['Kennst du sie?', 'Sprecht ihr miteinander?'], bsp: 'Meine Nachbarin ist sehr nett. Wir sagen immer „Hallo“.' },
   { f: 'Was gefällt dir an deiner Wohnung nicht?', nach: ['Kannst du das ändern?', 'Was wünschst du dir?'], bsp: 'Die Küche ist sehr klein. Ich wünsche mir eine große Küche.' },
   { f: 'Wie hast du in deinem Land gewohnt?', nach: ['Mit wem?', 'Was war anders?'], bsp: 'Ich habe mit meiner Familie in einem großen Haus gewohnt.' } ] },
  r2: { titel: 'Was ist dir wichtig?', karten: [
   { f: 'Was ist dir bei einer Wohnung am wichtigsten?', nach: ['Preis? Lage? Größe?', 'Was ist nicht so wichtig?'], bsp: 'Mir ist die Lage wichtig. Ich will nah an der Arbeit wohnen.' },
   { f: 'Lieber in der Stadt oder auf dem Land wohnen?', nach: ['Warum?', 'Wo möchtest du später wohnen?'], bsp: 'Ich wohne lieber in der Stadt, weil dort alles nah ist.' },
   { f: 'Ist die Miete in deiner Stadt teuer?', nach: ['Wie viel zahlt man ungefähr?', 'Was ist in der Miete drin?'], bsp: 'Ja, sehr teuer. Für zwei Zimmer zahlt man fast 1.000 Euro.' },
   { f: 'Würdest du in einer WG wohnen?', nach: ['Was ist gut daran?', 'Was ist schwierig?'], bsp: 'Ja, für ein Jahr. Dann ist man nicht allein.' },
   { f: 'Was fragst du bei einer Wohnungsbesichtigung?', nach: ['Was willst du sehen?', 'Was ist ein schlechtes Zeichen?'], bsp: 'Ich frage: Wie hoch sind die Nebenkosten? Gibt es einen Keller?' },
   { f: 'Wie sieht deine Traumwohnung aus?', nach: ['Wo ist sie?', 'Was gibt es dort?'], bsp: 'Meine Traumwohnung ist hell, hat einen Balkon und liegt am Park.' } ] },
  eo: [['Wohnung', 'Haus'], ['Stadt', 'Land'], ['Balkon', 'Garten'], ['Allein wohnen', 'Mit anderen wohnen'], ['Groß und weit weg', 'Klein und zentral'], ['Möbliert', 'Leer']]
 },
 bb: {
  r1: { titel: 'Eure Erfahrungen', karten: [
   { f: 'Wie war deine Wohnungssuche in Deutschland?', nach: ['Wie viele Besichtigungen hattest du?', 'Was war am schwierigsten?'], bsp: 'Ich hatte über zwanzig Besichtigungen. Bei manchen waren fünfzig Leute da.' },
   { f: 'Welche Unterlagen musstest du für eine Wohnung vorlegen?', nach: ['War das kompliziert?', 'Was hat dich überrascht?'], bsp: 'Ich brauchte eine Schufa-Auskunft und drei Gehaltsnachweise – das kannte ich nicht.' },
   { f: 'Hattest du schon einmal Ärger mit einem Vermieter?', nach: ['Worum ging es?', 'Wie habt ihr das gelöst?'], bsp: 'Die Heizung war im Winter kaputt, und der Vermieter hat zwei Wochen nicht reagiert.' },
   { f: 'Was war deine schönste und deine schlimmste Wohnung?', nach: ['Warum?', 'Wie lange hast du dort gewohnt?'], bsp: 'Die schönste war eine Altbauwohnung mit hohen Decken, die schlimmste ein feuchtes Kellerzimmer.' },
   { f: 'Wie viel von deinem Geld gibst du für die Miete aus?', nach: ['Findest du das angemessen?', 'Wie ist das in deinem Land?'], bsp: 'Fast die Hälfte. Das finde ich eigentlich zu viel.' },
   { f: 'Welche Regeln im Haus haben dich überrascht?', nach: ['Mülltrennung? Ruhezeiten?', 'Hältst du dich daran?'], bsp: 'Dass man am Sonntag keine Wäsche aufhängen sollte, fand ich sehr überraschend.' } ] },
  r2: { titel: 'Eure Meinung', karten: [
   { f: 'Ist Wohnen in Deutschland zu teuer geworden?', nach: ['Woran liegt das?', 'Wer sollte etwas tun?'], bsp: 'Ja, in den großen Städten auf jeden Fall. Es wird zu wenig gebaut.' },
   { f: 'Sollten Vermieter die Herkunft eines Mieters erfahren dürfen?', nach: ['Hast du Diskriminierung erlebt?', 'Was könnte helfen?'], bsp: 'Nein. Es sollte nur zählen, ob man die Miete zahlen kann.' },
   { f: 'Mieten oder kaufen – was ist klüger?', nach: ['Was spricht fürs Kaufen?', 'Und fürs Mieten?'], bsp: 'Kaufen ist langfristig klüger, aber man braucht viel Eigenkapital.' },
   { f: 'Sollten Städte eine Mietpreisbremse haben?', nach: ['Funktioniert sie?', 'Was sind die Nachteile?'], bsp: 'Grundsätzlich ja, aber viele Vermieter halten sich nicht daran.' },
   { f: 'Ist eine WG auch für Erwachsene mit Job eine gute Idee?', nach: ['Ab welchem Alter nicht mehr?', 'Was sind die Vorteile?'], bsp: 'Warum nicht? Man spart Geld und ist nicht allein.' },
   { f: 'Wie wohnen wir in 30 Jahren?', nach: ['Kleiner? Gemeinsamer? Smarter?', 'Was wünschst du dir?'], bsp: 'Ich glaube, wir wohnen kleiner und teilen mehr – zum Beispiel Küchen und Gärten.' } ] },
  eo: [['Altbau', 'Neubau'], ['Mieten', 'Kaufen'], ['Zentral und laut', 'Ruhig und außerhalb'], ['Privater Vermieter', 'Große Wohnungsgesellschaft'], ['WG', 'Eigene kleine Wohnung'], ['Kurzer Arbeitsweg', 'Mehr Platz']]
 },
 bc: {
  r1: { titel: 'Erfahrungen und Beobachtungen', karten: [
   { f: 'Was hast du auf dem deutschen Wohnungsmarkt gelernt?', nach: ['Was würdest du anders machen?', 'Welchen Tipp gibst du Neuankömmlingen?'], bsp: 'Dass man mit einer vollständigen Bewerbungsmappe zur Besichtigung kommen muss.' },
   { f: 'Wie hat sich dein Viertel in den letzten Jahren verändert?', nach: ['Wer zieht weg, wer zieht her?', 'Findest du das gut?'], bsp: 'Viele kleine Läden sind verschwunden, dafür gibt es teure Cafés – typische Gentrifizierung.' },
   { f: 'Hast du schon einmal deine Rechte als Mieter durchgesetzt?', nach: ['Mit welchem Ergebnis?', 'Kennst du den Mieterverein?'], bsp: 'Ich habe die Nebenkostenabrechnung prüfen lassen und 300 Euro zurückbekommen.' },
   { f: 'Was bedeutet „Zuhause“ für dich?', nach: ['Ist es ein Ort oder Menschen?', 'Hat sich das durch den Umzug verändert?'], bsp: 'Zuhause ist für mich weniger ein Ort als ein Gefühl von Sicherheit.' },
   { f: 'Wie unterscheidet sich die Wohnkultur in deinem Herkunftsland?', nach: ['Eigentum oder Miete?', 'Wohnen mehrere Generationen zusammen?'], bsp: 'Bei uns ist Eigentum selbstverständlich, und oft wohnen drei Generationen in einem Haus.' },
   { f: 'Welche Rolle spielt Nachhaltigkeit bei deiner Wohnungswahl?', nach: ['Energieausweis? Heizung?', 'Wärst du bereit, mehr zu zahlen?'], bsp: 'Seit die Heizkosten so gestiegen sind, schaue ich zuerst auf den Energieausweis.' } ] },
  r2: { titel: 'Diskussion', karten: [
   { f: 'Ist Wohnen ein Menschenrecht – oder eine Ware wie jede andere?', nach: ['Was folgt daraus für die Politik?', 'Wo liegen die Grenzen?'], bsp: 'Wohnen ist ein Grundbedürfnis und darf nicht allein dem Markt überlassen werden.' },
   { f: 'Sollten große Wohnungskonzerne enteignet werden?', nach: ['Was spricht dafür?', 'Welche Risiken gibt es?'], bsp: 'Das halte ich für zu radikal – sinnvoller wäre es, mehr öffentlich zu bauen.' },
   { f: 'Ist die Mietpreisbremse ein wirksames Instrument?', nach: ['Wer profitiert?', 'Gibt es bessere Lösungen?'], bsp: 'Sie lindert Symptome, löst aber nicht das Grundproblem: Es fehlt an Wohnraum.' },
   { f: 'Sollte man leerstehende Wohnungen besteuern oder beschlagnahmen dürfen?', nach: ['Wie ist das in anderen Ländern?', 'Ist das ein Eingriff ins Eigentum?'], bsp: 'Eine Leerstandsabgabe fände ich angemessen, eine Beschlagnahme ginge zu weit.' },
   { f: 'Wie kann man Gentrifizierung verhindern – und sollte man das überhaupt?', nach: ['Hat sie auch Vorteile?', 'Wer verliert?'], bsp: 'Ganz verhindern lässt sie sich nicht, aber man kann Verdrängung abfedern.' },
   { f: 'Wäre gemeinschaftliches Wohnen die Lösung für Einsamkeit im Alter?', nach: ['Würdest du so leben wollen?', 'Was müsste sich ändern?'], bsp: 'Mehrgenerationenhäuser finde ich vielversprechend – sie helfen Jung und Alt.' } ] },
  eo: [['Markt regeln', 'Markt frei lassen'], ['Mehr bauen', 'Bestand besser nutzen'], ['Eigentum', 'Genossenschaft'], ['Verdichtete Stadt', 'Einfamilienhaus im Grünen'], ['Leerstandsabgabe', 'Freiwillige Anreize'], ['Mehrgenerationenhaus', 'Eigene Wohnung bis ins Alter']]
 }
};
