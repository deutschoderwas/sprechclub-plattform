/* nachbereitung-pakete.js — feste Inhalte pro Thema für die Nachbereitung
   (Abschlussübungen in 3 Stufen, Vokabeln mit Beispielen, Hausaufgabe).
   Die Nachbereitung erkennt das Thema am Material der Stunde
   (z. B. einheit-wow.html?thema=relativsaetze). Was die KI aus der
   Live-Tafel macht, kommt zusätzlich dazu. */
window.NB_PAKETE = window.NB_PAKETE || {};
window.NB_PAKETE.relativsaetze = {
  titel: 'Relativsätze',
  regel: 'Komma – Relativpronomen – Verb ans Ende. Genus und Zahl kommen vom Nomen, der Fall kommt aus dem Relativsatz.',
  vocab: [
    { de:'der Relativsatz', info:'ein Nebensatz, der ein Nomen genauer beschreibt', example:'„Das ist der Mann, der nebenan wohnt.“ – „der nebenan wohnt“ ist der Relativsatz.' },
    { de:'jemandem vertrauen', info:'sicher sein, dass jemand ehrlich und zuverlässig ist (+ Dativ)', example:'Das ist meine Schwester, der ich blind vertraue.' },
    { de:'jemandem helfen', info:'etwas für jemanden tun, damit es leichter wird (+ Dativ)', example:'Das sind die Nachbarn, denen ich oft helfe.' },
    { de:'sich freuen auf', info:'an etwas denken, das noch kommt, und froh sein (+ Akkusativ)', example:'Das ist der Urlaub, auf den ich mich so freue.' },
    { de:'sich freuen über', info:'froh sein über etwas, das schon passiert ist (+ Akkusativ)', example:'Sie hat den Job bekommen, worüber sie sich riesig freut.' },
    { de:'sich bewerben um', info:'eine Stelle haben wollen und Unterlagen schicken', example:'Der Job, um den ich mich beworben habe, ist in Hamburg.' },
    { de:'träumen von', info:'sich etwas sehr wünschen', example:'Das sind die Länder, von denen ich träume.' },
    { de:'aufwachsen', info:'als Kind irgendwo leben und groß werden', example:'Das Dorf, wo ich aufgewachsen bin, ist sehr klein.' },
    { de:'bewundern', info:'jemanden toll finden und ein Vorbild in ihm sehen', example:'Das ist mein Opa, den ich sehr bewundere.' },
    { de:'die Meinung schätzen', info:'finden, dass die Meinung von jemandem wichtig und gut ist', example:'Das ist mein früherer Chef, dessen Meinung ich sehr schätze.' }
  ],
  stufen: [
    { id:'g', name:'Grundlagen', klein:'der · den · dem', ue:[
      ['Das ist der Nachbar, ___ immer so laut Musik hört.',['der','den','dem'],0,'Der Nachbar hört Musik → er macht es selbst → der.'],
      ['Die Jacke, ___ ich gestern gekauft habe, ist zu klein.',['der','die','den'],1,'die Jacke → die (Akkusativ feminin bleibt die).'],
      ['Der Film, ___ wir gesehen haben, war lustig.',['der','den','dem'],1,'Wir haben den Film gesehen → den.'],
      ['Das ist die Kollegin, mit ___ ich jeden Tag arbeite.',['die','der','dem'],1,'mit + Dativ, feminin → der.'],
      ['Das sind die Kinder, ___ der Ball gehört.',['die','denen','den'],1,'gehören + Dativ, Plural → denen.']]},
    { id:'a', name:'Aufbau', klein:'Präposition · wo · was', ue:[
      ['Die Freundin, ___ ich mein Fahrrad geliehen habe, ist im Urlaub.',['die','der','denen'],1,'jemandem etwas leihen → Dativ, feminin → der.'],
      ['Das ist das Thema, über ___ wir lange gesprochen haben.',['das','dem','den'],0,'sprechen über + Akkusativ, neutral → über das.'],
      ['Die Kollegen, mit ___ ich mich gut verstehe, sind nett.',['denen','dem','die'],0,'mit + Dativ Plural → mit denen.'],
      ['Das Café, ___ wir uns kennengelernt haben, ist jetzt zu.',['was','wo','das'],1,'ein Ort → wo (= in dem).'],
      ['Es gibt nichts, ___ mich mehr nervt als Stau.',['das','was','wo'],1,'nach nichts → was.']]},
    { id:'p', name:'Profi', klein:'dessen · worüber · Wer …', ue:[
      ['Das ist die Sängerin, ___ Konzert ich besucht habe.',['dessen','deren'],1,'die Sängerin (f) → deren.'],
      ['Das ist ein Land, ___ Geschichte mich fasziniert.',['dessen','deren'],0,'das Land (n) → dessen.'],
      ['Wir fahren nächste Woche ans Meer, ___ ich mich schon freue.',['worüber','worauf','was'],1,'sich freuen auf (kommt noch) → worauf.'],
      ['Er hat mir geholfen, ___ ich ihm sehr dankbar bin.',['wofür','worüber','was'],0,'dankbar sein für → wofür.'],
      ['___ früh aufsteht, hat mehr vom Tag.',['Der','Wer','Was'],1,'allgemein: jeder, der … → Wer.']]}
  ],
  hausaufgabe: 'Stell drei Menschen, Orte oder Dinge aus deinem Leben vor – jeweils mit einem Relativsatz. Zum Beispiel: „Das ist meine Freundin, mit der ich jeden Sonntag spazieren gehe.“ Nimm es als Audio oder Video auf – oder schreib es.',
  hinweis: 'Achte auf das Komma und darauf, dass das Verb ganz am Ende steht.'
};

/* ===== Konnektoren (Grammatik-Bibliothek, ab 08.12.2026) =====
   Stufen = Thema der Woche je Niveau: Grundlagen = A2·B1 Teil 1, Aufbau = B1·B2, Profi = B2·C1 Teil 1.
   vb = Übungen für die Vorbereitung, ue = Abschlussübungen für die Nachbereitung. */
window.NB_PAKETE.konnektoren = {
  titel: 'Konnektoren',
  regel: 'Konnektoren verbinden Sätze. Prüf immer: Wo steht das Verb? Position 0 (und, aber, denn) → normal · Nebensatz (weil, dass, obwohl, sodass) → am Ende · Adverb vorne (deshalb, trotzdem, folglich) → direkt danach.',
  regelAlle: [
    ['Position 0','und · aber · oder · denn','Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.','Verb normal auf Platz 2'],
    ['Nebensatz','weil · dass · wenn · obwohl · damit · sodass','Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.','Verb ganz am Ende'],
    ['Adverb vorne','deshalb · trotzdem · folglich','Ich bin krank, <b>deshalb</b> <b>bleibe</b> ich zu Hause.','Verb direkt danach']
  ],
  vocab: [
    { de:'weil', info:'nennt einen Grund – Verb am Ende', example:'Ich lerne Deutsch, weil ich hier arbeite.' },
    { de:'denn', info:'nennt einen Grund – normaler Satz danach', example:'Ich gehe früh schlafen, denn ich bin müde.' },
    { de:'deshalb', info:'zeigt eine Folge – Verb direkt danach', example:'Es regnet, deshalb nehme ich den Bus.' },
    { de:'trotzdem', info:'unerwarteter Gegensatz – Verb direkt danach', example:'Ich bin müde, trotzdem gehe ich zum Sport.' },
    { de:'obwohl', info:'unerwarteter Gegensatz – Verb am Ende', example:'Obwohl es kalt ist, gehe ich schwimmen.' },
    { de:'damit', info:'nennt ein Ziel, anderes Subjekt – Verb am Ende', example:'Ich spreche langsam, damit du mich verstehst.' },
    { de:'nachdem', info:'zuerst das eine, danach das andere – Verb am Ende', example:'Nachdem wir gegessen haben, gehen wir spazieren.' },
    { de:'sodass', info:'zeigt eine Folge – Verb am Ende', example:'Der Zug fiel aus, sodass ich zu spät kam.' },
    { de:'indem', info:'sagt, wie man etwas erreicht – Verb am Ende', example:'Man lernt Wörter, indem man sie oft benutzt.' },
    { de:'folglich', info:'logische Folge, formell – Verb direkt danach', example:'Er hat nicht bezahlt. Folglich kam eine Mahnung.' }
  ],
  stufen: [
    { id:'g', name:'Grundlagen', klein:'weil · denn · aber',
      regel:'<b>und, aber, oder, denn</b> stehen auf Position 0 – der Satz geht normal weiter. Nach <b>weil</b> steht das Verb am Ende.',
      tab:[['','Beispiel'],['denn','Ich bleibe zu Hause, <b>denn</b> ich bin krank.'],['weil','Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.'],['aber','Ich mag Kaffee, <b>aber</b> ich trinke abends keinen.']],
      vb:[['Ich lerne Deutsch, weil ___',['ich in Wien arbeite.','ich arbeite in Wien.'],0,'weil → Verb ans Ende.'],
          ['Ich bin müde, denn ___',['ich schlecht geschlafen habe.','ich habe schlecht geschlafen.'],1,'denn → normaler Satz.'],
          ['Möchtest du Tee ___ Kaffee?',['oder','aber','weil'],0,'Wahl → oder.'],
          ['Das Hotel ist schön, ___ es ist teuer.',['denn','aber','und'],1,'Gegensatz → aber.']],
      fr:[['Warum lernst du Deutsch?','Ich lerne Deutsch, weil ich hier arbeite.'],['Was magst du an deiner Stadt – und was nicht?','Ich mag die Parks, aber der Verkehr nervt mich.']],
      ue:[['Wir bleiben zu Hause, ___ es heute stark regnet.',['weil','denn','aber'],0,'Verb „regnet“ ganz am Ende → weil.'],
          ['Er kommt nicht, ___ er hat keine Zeit.',['weil','denn'],1,'Verb auf Platz 2 → denn.'],
          ['Die Jacke ist schön, ___ sie ist zu teuer.',['denn','aber','oder'],1,'Gegensatz → aber.'],
          ['Warum lachst du? – ___',['Weil der Film lustig ist.','Denn der Film ist lustig.'],0,'Antwort auf „Warum?“ → Weil …'],
          ['Sie geht zum Arzt, weil ___',['sie Fieber hat.','sie hat Fieber.'],0,'weil → Verb ans Ende.']] },
    { id:'a', name:'Aufbau', klein:'obwohl · damit · nachdem',
      regel:'<b>obwohl</b> (Gegensatz), <b>damit</b> (Ziel), <b>bevor / nachdem / während</b> (Zeit) leiten Nebensätze ein – Verb am Ende. <b>trotzdem</b> steht im Hauptsatz – Verb direkt danach. Gleiches Subjekt → <b>um … zu</b>.',
      tab:[['','Beispiel'],['obwohl','<b>Obwohl</b> es regnet, gehen wir raus.'],['trotzdem','Es regnet. <b>Trotzdem</b> gehen wir raus.'],['um … zu','Ich lerne, <b>um</b> die Prüfung <b>zu</b> bestehen.'],['damit','Ich spreche langsam, <b>damit</b> du mich verstehst.']],
      vb:[['___ ich müde bin, gehe ich zum Sport.',['Obwohl','Trotzdem'],0,'Verb „bin“ am Ende → Obwohl.'],
          ['Er spart Geld, ___ ein Auto zu kaufen.',['um','damit'],0,'gleiches Subjekt + zu → um … zu.'],
          ['Ich erkläre es dir, ___ du es verstehst.',['um','damit'],1,'anderes Subjekt → damit.'],
          ['___ ich frühstücke, dusche ich.',['Bevor','Während'],0,'erst duschen, dann frühstücken → Bevor.']],
      fr:[['Was ist dein Ziel mit Deutsch?','Ich lerne Deutsch, um als Pflegerin zu arbeiten.'],['Was machst du, obwohl du eigentlich keine Lust hast?','Ich gehe joggen, obwohl ich oft müde bin.']],
      ue:[['Sie kam zur Party, ___ sie krank war.',['obwohl','trotzdem'],0,'Verb am Ende → obwohl.'],
          ['Es war kalt. ___ sind wir baden gegangen.',['Obwohl','Trotzdem'],1,'Verb direkt danach → Trotzdem.'],
          ['Wir sprechen leise, ___ die Kinder schlafen können.',['um','damit'],1,'anderes Subjekt → damit.'],
          ['___ ich koche, höre ich Musik.',['Während','Nachdem'],0,'gleichzeitig → Während.'],
          ['Nachdem er gegessen ___, ging er spazieren.',['hat','hatte','habe'],1,'Vergangenheit davor → Plusquamperfekt: gegessen hatte.']] },
    { id:'p', name:'Profi', klein:'sodass · indem · zwar … aber · sofern',
      regel:'Folge: <b>sodass / so … dass</b> (Verb am Ende) oder <b>folglich / daher</b> (Verb direkt danach). Mittel: <b>indem</b> – wie erreicht man etwas? Abwägen: <b>zwar … aber</b> oder <b>dennoch</b> + Verb direkt danach. Vergleichen: <b>wohingegen</b> (Verb am Ende). Bedingung: <b>sofern</b> (Verb am Ende) · <b>es sei denn</b> (meist normaler Satz).',
      tab:[['','Beispiel'],['sodass','Der Zug fiel aus, <b>sodass</b> ich zu spät kam.'],['so … dass','Ich war <b>so</b> müde, <b>dass</b> ich einschlief.'],['indem','Man lernt, <b>indem</b> man viel spricht.'],['folglich','Er zahlte nicht. <b>Folglich</b> kam eine Mahnung.'],['zwar … aber','Das Hotel ist <b>zwar</b> teuer, <b>aber</b> sehr schön.'],['wohingegen','Ich mag Berge, <b>wohingegen</b> mein Mann das Meer liebt.'],['sofern','Wir grillen, <b>sofern</b> das Wetter mitspielt.'],['es sei denn','Ich komme, <b>es sei denn</b>, ich muss arbeiten.']],
      vb:[['Es war ___ laut, dass ich nichts hörte.',['so','sodass'],0,'so + Adjektiv … dass.'],
          ['Man spart Geld, ___ man selbst kocht.',['indem','sodass'],0,'Mittel → indem.'],
          ['Der Laden war zu, ___ wir woanders einkaufen mussten.',['sodass','folglich'],0,'Verb am Ende → sodass.'],
          ['Die Preise steigen. Folglich ___',['die Leute sparen.','sparen die Leute.'],1,'Folglich + Verb sofort.'],
          ['Er ist zwar müde, ___ er arbeitet weiter.',['aber','sondern'],0,'nach zwar → aber, nie sondern.'],
          ['Anna mag Berge, ___ Tom lieber am Meer ist.',['wohingegen','indem'],0,'Vergleich, Gegensatz → wohingegen.']],
      fr:[['Wie lernst du am besten Deutsch?','Ich lerne am besten, indem ich jeden Tag Podcasts höre.'],['Erzähl von einem Tag, an dem etwas schiefging – mit welcher Folge?','Mein Wecker klingelte nicht, sodass ich den Zug verpasste.']],
      ue:[['Er übte jeden Tag, ___ er die Prüfung bestand.',['sodass','indem'],0,'Folge → sodass.'],
          ['Sie verbesserte ihr Deutsch, ___ sie Bücher las.',['sodass','indem'],1,'Wie? → indem.'],
          ['Das ist der Park, ___ wir uns kennengelernt haben.',['indem','in dem'],1,'Ort → in dem.'],
          ['Der Film war ___ spannend, dass niemand sprach.',['so','sodass'],0,'so + Adjektiv … dass.'],
          ['Die Firma wächst. ___ stellt sie neue Leute ein.',['Daher','Sodass'],0,'Verb direkt danach → Daher.'],
          ['Das Hotel war teuer. ___ hat es sich gelohnt.',['Dennoch','Obwohl'],0,'Verb direkt danach → Dennoch.'],
          ['Wir grillen am Samstag, ___ das Wetter mitspielt.',['sofern','es sei denn,'],0,'Bedingung + Verb am Ende → sofern.'],
          ['Ich komme mit, ___ ich muss arbeiten.',['sofern','es sei denn,'],1,'„außer wenn“ + normaler Satz → es sei denn.']] }
  ],
  hausaufgabe: 'Erzähl von deiner Woche in 5–6 Sätzen und verbinde sie mit Konnektoren aus deiner Stufe (zum Beispiel weil, deshalb, obwohl, sodass, zwar … aber). Nimm es als Audio oder Video auf – oder schreib es.',
  hinweis: 'Prüf bei jedem Konnektor: Wo steht das Verb?',
  tipp: 'Bei jedem Konnektor kurz fragen: Wo steht jetzt das Verb? Damit machst du 90 Prozent richtig.'
};

/* ===== Passiv (15.12.2026) – Grundlagen = Präsens · Aufbau = Vergangenheit + Modalverb · Profi = Passiv-Ersatz ===== */
window.NB_PAKETE.passiv = {
  titel: 'Passiv',
  regel: 'Im Passiv ist wichtig, was passiert – nicht wer es macht. werden steht auf Platz 2, das Partizip II am Ende.',
  regelAlle: [
    ['Präsens','wird + Partizip II','Das Auto <b>wird</b> repariert.','werden auf Platz 2'],
    ['Vergangenheit','wurde · ist … worden','Das Haus <b>wurde</b> 1900 gebaut.','Partizip am Ende'],
    ['Eleganter','lässt sich · ist zu · -bar','Das Problem <b>lässt sich</b> lösen.','= kann (oder muss) … werden']
  ],
  vocab: [
    { de:'werden + Partizip II', info:'Passiv im Präsens – werden auf Platz 2', example:'Das Brot wird jeden Morgen gebacken.' },
    { de:'von + Dativ', info:'sagt, wer es macht', example:'Das Auto wird vom Mechaniker repariert.' },
    { de:'man', info:'Aktiv ohne bestimmte Person – oft statt Passiv', example:'Hier spricht man Deutsch.' },
    { de:'wurde + Partizip II', info:'Passiv im Präteritum – für Berichte und Geschichte', example:'Das Schloss wurde 1750 gebaut.' },
    { de:'ist … worden', info:'Passiv im Perfekt – worden, nicht geworden', example:'Das Paket ist heute geliefert worden.' },
    { de:'muss … werden', info:'Passiv mit Modalverb – werden ganz am Ende', example:'Die Miete muss bis zum 3. bezahlt werden.' },
    { de:'sich lassen + Infinitiv', info:'= kann … werden', example:'Der Fehler lässt sich leicht beheben.' },
    { de:'sein + zu + Infinitiv', info:'= kann oder muss … werden', example:'Der Antrag ist bis Montag einzureichen.' },
    { de:'-bar', info:'Adjektiv: kann … werden', example:'Das Wasser ist trinkbar.' }
  ],
  stufen: [
    { id:'g', name:'Grundlagen', klein:'wird gemacht · von · man',
      regel:'<b>werden</b> (Platz 2) + <b>Partizip II</b> (am Ende). Wer es macht: <b>von + Dativ</b>. Oder einfach: <b>man</b> + Aktiv.',
      tab:[['','Beispiel'],['Aktiv','Der Mechaniker repariert das Auto.'],['Passiv','Das Auto <b>wird</b> repariert.'],['mit von','Das Auto wird <b>vom</b> Mechaniker repariert.'],['man','<b>Man</b> repariert das Auto.']],
      vb:[['Die Briefe ___ heute verschickt.',['wird','werden'],1,'Plural → werden.'],
          ['Du ___ um 8 Uhr abgeholt.',['wirst','wird'],0,'du → wirst.'],
          ['Das Essen wird ___ Koch gemacht.',['vom','von der'],0,'der Koch → vom.'],
          ['„Mein Bruder wird Lehrer.“ Ist das Passiv?',['ja','nein'],1,'werden + Nomen, kein Partizip → kein Passiv.']],
      fr:[['Was wird bei dir zu Hause jede Woche gemacht?','Die Wäsche wird jeden Samstag gewaschen.'],['Was macht man in deinem Land an Silvester?','An Silvester isst man bei uns Linsen.']],
      ue:[['Das Fenster ___ geputzt.',['wird','hat'],0,'Passiv: wird + Partizip II.'],
          ['Ich ___ oft nach dem Weg gefragt.',['werde','wird'],0,'ich → werde.'],
          ['Die Kinder werden ___ Eltern abgeholt.',['von der','von den'],1,'die Eltern (Plural) → von den.'],
          ['Man repariert die Heizung. → Die Heizung ___',['wird repariert.','repariert wird.'],0,'wird auf Platz 2, Partizip am Ende.'],
          ['Hier ___ man Deutsch.',['spricht','wird'],0,'man + Verb im Aktiv.']] },
    { id:'a', name:'Aufbau', klein:'wurde · ist … worden · muss … werden',
      regel:'Vergangenheit: <b>wurde</b> + Partizip II oder <b>ist</b> + Partizip II + <b>worden</b>. Mit Modalverb: <b>muss</b> … Partizip II + <b>werden</b> am Ende.',
      tab:[['','Beispiel'],['Präteritum','Das Haus <b>wurde</b> 1900 gebaut.'],['Perfekt','Das Paket <b>ist</b> geliefert <b>worden</b>.'],['Modalverb','Die Miete <b>muss</b> bezahlt <b>werden</b>.']],
      vb:[['Die Gäste ___ mit Musik begrüßt.',['wurde','wurden'],1,'Plural → wurden.'],
          ['Das Auto ist gestern repariert ___',['worden.','geworden.'],0,'Passiv → worden.'],
          ['Sie ist Ärztin ___',['worden.','geworden.'],1,'Ärztin werden → geworden.'],
          ['Hier darf nicht ___ werden.',['geparkt','parken'],0,'Partizip II: geparkt.']],
      fr:[['Wann wurde ein bekanntes Gebäude in deiner Stadt gebaut?','Unser Rathaus wurde vor 200 Jahren gebaut.'],['Was muss bei dir zu Hause dringend gemacht werden?','Das Bad muss dringend geputzt werden.']],
      ue:[['Ich ___ zum Vorstellungsgespräch eingeladen.',['wurde','wurden'],0,'ich → wurde.'],
          ['Die Fenster ___ schon geputzt worden.',['sind','haben'],0,'Perfekt Passiv immer mit sein.'],
          ['Die Tickets ___ online gekauft werden.',['kann','können'],1,'die Tickets = Plural → können.'],
          ['Das Problem muss schnell ___',['gelöst werden.','gelöst worden.'],0,'Modalverb → Partizip II + werden.'],
          ['Das Konzert ist leider abgesagt ___',['worden.','geworden.'],0,'Passiv → worden.']] },
    { id:'p', name:'Profi', klein:'lässt sich · ist zu · -bar',
      regel:'<b>kann … werden</b> eleganter sagen: <b>sich lassen</b> + Infinitiv · <b>sein + zu</b> + Infinitiv (kann oder muss) · Adjektive auf <b>-bar</b>.',
      tab:[['','Beispiel'],['sich lassen','Das Problem <b>lässt sich</b> lösen.'],['sein + zu','Der Antrag <b>ist</b> bis Montag <b>einzureichen</b>.'],['-bar','Die Schrift ist kaum <b>lesbar</b>.'],['un-…-bar','Das Problem scheint <b>unlösbar</b>.']],
      vb:[['Die Tür ___ nicht schließen.',['lässt sich','lassen sich'],0,'die Tür = Singular → lässt sich.'],
          ['Das Formular ist bis Freitag ___',['auszufüllen.','zu ausfüllen.'],0,'trennbar: zu in der Mitte.'],
          ['„Die Hausordnung ist zu beachten.“ bedeutet:',['Sie kann beachtet werden.','Sie muss beachtet werden.'],1,'Pflicht → muss.'],
          ['Das Wasser kann getrunken werden. → Es ist ___',['trinkbar.','trinkend.'],0,'-bar = kann … werden.']],
      fr:[['Welches Problem in deiner Stadt lässt sich kaum lösen?','Die Wohnungsnot lässt sich in meiner Stadt kaum beheben.'],['Was ist für dich im Alltag unverzichtbar?','Mein Fahrrad ist für mich unverzichtbar.']],
      ue:[['Das Problem kann gelöst werden. → Das Problem ___',['lässt sich lösen.','lässt sich gelöst.'],0,'sich lassen + Infinitiv.'],
          ['Diese Texte ___ schnell übersetzen.',['lässt sich','lassen sich'],1,'Plural → lassen sich.'],
          ['Die Unterlagen ___ bis Ende Mai einzureichen.',['sind','haben'],0,'sein + zu + Infinitiv.'],
          ['„Der Fehler ist vermeidbar.“ bedeutet:',['Er kann vermieden werden.','Er muss vermieden werden.'],0,'-bar = kann … werden.'],
          ['In Deutschland wird viel Brot gegessen. → In Deutschland ___ viel Brot.',['isst man','man isst'],0,'man + Verb auf Platz 2.']] }
  ],
  hausaufgabe: 'Beschreib in 5–6 Sätzen, wie etwas gemacht wird: ein Rezept, ein Fest oder deine Arbeit. Benutze das Passiv aus deiner Stufe (wird gemacht · wurde gemacht · muss gemacht werden · lässt sich machen). Nimm es als Audio oder Video auf – oder schreib es.',
  hinweis: 'Prüf bei jedem Satz: Was steht auf Platz 2 (wird/wurde · ist · muss · lässt sich) – und was steht ganz am Ende?',
  tipp: 'Frag dich im Passiv nicht „Wer?“, sondern „Was passiert?“.'
};

/* ===== Vergleichen (22.12.2026) – Grundlagen = Komparativ/Superlativ · Aufbau = je … desto, als/wie, Superlativ vor dem Nomen · Profi = weitaus, umso, im Vergleich zu ===== */
window.NB_PAKETE.vergleichen = {
  titel: 'Vergleichen',
  regel: 'Verschieden → Komparativ + als. Gleich → so … wie. Nummer 1 → am …sten oder der/die/das …ste.',
  regelAlle: [
    ['Komparativ','-er + als','Der Zug ist <b>schneller als</b> das Auto.','nie „wie“ nach dem Komparativ'],
    ['Gleich','so … wie','Ich bin <b>so</b> groß <b>wie</b> du.','auch: genauso … wie'],
    ['Superlativ','am …sten · der …ste','Das ist <b>der schnellste</b> Zug.','vor dem Nomen mit Endung']
  ],
  vocab: [
    { de:'-er + als', info:'Komparativ: zwei Dinge sind verschieden', example:'Berlin ist größer als Hamburg.' },
    { de:'am …sten', info:'Superlativ: die Nummer 1', example:'Das Flugzeug ist am schnellsten.' },
    { de:'gut – besser – am besten', info:'unregelmäßig', example:'Anna spricht am besten Deutsch.' },
    { de:'gern – lieber – am liebsten', info:'unregelmäßig', example:'Ich trinke lieber Tee als Kaffee.' },
    { de:'so … wie', info:'zwei Dinge sind gleich', example:'Köln ist genauso schön wie Hamburg.' },
    { de:'je … desto', info:'je: Verb am Ende · desto: Verb sofort', example:'Je mehr ich übe, desto besser spreche ich.' },
    { de:'der / die / das …ste', info:'Superlativ vor dem Nomen – mit Endung', example:'Wir nehmen den schnellsten Zug.' },
    { de:'immer + Komparativ', info:'eine Entwicklung', example:'Die Sommer werden immer heißer.' },
    { de:'weitaus / viel + Komparativ', info:'verstärkt – nie „sehr“', example:'Das ist weitaus besser.' },
    { de:'im Vergleich zu', info:'+ Dativ', example:'Im Vergleich zum Vorjahr sind die Preise gestiegen.' }
  ],
  stufen: [
    { id:'g', name:'Grundlagen', klein:'schneller als · am schnellsten',
      regel:'Komparativ: Adjektiv + <b>-er</b> + <b>als</b> (alt → älter). Superlativ: <b>am</b> …<b>sten</b>. Unregelmäßig: gut – besser – am besten, gern – lieber – am liebsten. Gleich: <b>so … wie</b>.',
      tab:[['','Beispiel'],['Komparativ','Der Zug ist <b>schneller als</b> das Auto.'],['Superlativ','Das Flugzeug ist <b>am schnellsten</b>.'],['unregelmäßig','Ich trinke <b>lieber</b> Tee.'],['gleich','Ich bin <b>so</b> groß <b>wie</b> du.']],
      vb:[['Mein Opa ist ___ als meine Oma.',['älter','alter'],0,'alt → älter.'],
          ['Berlin ist größer ___ Hamburg.',['als','wie'],0,'Komparativ + als.'],
          ['Im Januar ist es ___.',['am kältesten','am kaltesten'],0,'kalt → am kältesten.'],
          ['Ich esse ___ Pizza als Pasta.',['lieber','gerner'],0,'gern → lieber.']],
      fr:[['Vergleiche deine Heimatstadt mit einer anderen Stadt.','Meine Heimatstadt ist kleiner als Berlin, aber ruhiger.'],['Was isst du am liebsten?','Am liebsten esse ich Pizza.']],
      ue:[['Ein Fahrrad ist ___ als ein Auto.',['billiger','billig'],0,'+ als → billiger.'],
          ['Im Juni sind die Nächte ___.',['am kürzesten','am kürzsten'],0,'z am Ende → am kürzesten.'],
          ['Wer kocht bei euch am ___?',['besten','gutesten'],0,'gut → am besten.'],
          ['Mein Bruder ist so alt ___ mein Cousin.',['wie','als'],0,'gleich → so … wie.'],
          ['Die Zugspitze ist ___ als der Brocken.',['höher','hocher'],0,'hoch → höher.']] },
    { id:'a', name:'Aufbau', klein:'je … desto · als / wie · der …ste',
      regel:'<b>je</b> + Komparativ … Verb am Ende, <b>desto</b> + Komparativ + Verb. Ungleich → <b>als</b>, gleich → <b>so/genauso … wie</b>, anders → <b>als</b>. Vor dem Nomen: <b>der schnellste</b> Zug.',
      tab:[['','Beispiel'],['je … desto','<b>Je</b> mehr ich übe, <b>desto</b> besser spreche ich.'],['als mit Nebensatz','Es war teurer, <b>als</b> wir dachten.'],['gleich','Köln ist <b>genauso</b> schön <b>wie</b> Hamburg.'],['vor dem Nomen','Wir nehmen <b>den schnellsten</b> Zug.']],
      vb:[['Je mehr ich schlafe, ___',['desto fitter bin ich.','desto ich bin fitter.'],0,'desto + Komparativ + Verb.'],
          ['Der Kurs war leichter, ___ ich gedacht hatte.',['als','wie'],0,'Komparativ → als.'],
          ['In Deutschland ist vieles anders ___ in meiner Heimat.',['als','wie'],0,'anders als.'],
          ['Wir nehmen den ___ Weg.',['kürzesten','kürzeste'],0,'Akkusativ maskulin → den kürzesten.']],
      fr:[['Ergänze: Je mehr ich Deutsch spreche, …','Je mehr ich Deutsch spreche, desto sicherer werde ich.'],['Was war die beste Entscheidung deines Lebens?','Die beste Entscheidung war, nach Deutschland zu kommen.']],
      ue:[['Je ___, desto teurer ist die Wohnung.',['größer sie ist','größer ist sie'],0,'je-Teil: Verb am Ende.'],
          ['Mein Deutsch ist nicht so gut ___ dein Deutsch.',['wie','als'],0,'nicht so … wie.'],
          ['Das Essen war besser, ___ ich erwartet hatte.',['als','als wie'],0,'nie „als wie“.'],
          ['Die Zugspitze ist der ___ Berg in Deutschland.',['höchste','höchsten'],0,'Nominativ → der höchste.'],
          ['Mit dem ___ Zug sind wir in zwei Stunden da.',['schnellsten','schnellste'],0,'Dativ → dem schnellsten.']] },
    { id:'p', name:'Profi', klein:'weitaus · immer · umso · im Vergleich zu',
      regel:'Verstärken: <b>viel / weitaus / deutlich</b> + Komparativ (nie „sehr“). Entwicklung: <b>immer</b> + Komparativ. <b>umso</b> + Komparativ, <b>als</b> … (= weil). <b>im Vergleich zu</b>, <b>verglichen mit</b>, <b>gegenüber</b> + Dativ.',
      tab:[['','Beispiel'],['verstärken','Das ist <b>weitaus</b> wichtiger als der Preis.'],['Entwicklung','Die Mieten werden <b>immer</b> teurer.'],['umso …, als','Das ist <b>umso</b> wichtiger, <b>als</b> die Zeit knapp ist.'],['Präposition','<b>Im Vergleich zum</b> Vorjahr sind die Preise gestiegen.']],
      vb:[['Das neue Handy ist ___ besser als das alte.',['weitaus','sehr'],0,'nie „sehr“ vor dem Komparativ.'],
          ['Die Preise steigen jedes Jahr. Alles wird ___',['immer teurer.','am teuersten.'],0,'immer + Komparativ.'],
          ['Das Projekt ist umso dringender, ___ der Termin näher rückt.',['als','wie'],0,'umso …, als.'],
          ['Im Gegensatz zu ___ Bruder mag ich keinen Sport.',['meinem','meinen'],0,'+ Dativ.']],
      fr:[['Was wird in deiner Stadt immer schlimmer – und was immer besser?','Der Verkehr wird immer schlimmer, aber die Radwege werden immer besser.'],['Wie ist dein Leben heute im Vergleich zu früher?','Im Vergleich zu früher arbeite ich weniger und reise mehr.']],
      ue:[['Die Prüfung war ___ so schwer wie gedacht.',['nicht annähernd','weitaus'],0,'nicht annähernd so … wie.'],
          ['Seit dem Umzug fühle ich mich ___ wohler.',['viel','sehr'],0,'viel + Komparativ.'],
          ['Ich freue mich umso mehr, als ich dich ___',['lange nicht gesehen habe.','habe lange nicht gesehen.'],0,'als → Verb am Ende.'],
          ['Gegenüber ___ Vorjahr stiegen die Kosten.',['dem','das'],0,'gegenüber + Dativ.'],
          ['Im Vergleich zu früher ___ wir heute viel online.',['arbeiten','wir arbeiten'],0,'Präposition auf Platz 1 → Verb danach.']] }
  ],
  hausaufgabe: 'Vergleiche in 5–6 Sätzen zwei Orte, an denen du gelebt hast oder die du gut kennst. Benutze die Vergleiche aus deiner Stufe (größer als · am schönsten · je …, desto … · weitaus · im Vergleich zu). Nimm es als Audio oder Video auf – oder schreib es.',
  hinweis: 'Prüf bei jedem Vergleich: Verschieden → als · gleich → so … wie · Nummer 1 → am …sten.',
  tipp: 'Nach dem Komparativ immer „als“ – nie „wie“ und nie „als wie“.'
};
