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
