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
