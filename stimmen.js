/* stimmen.js – echte Feedbacks (Text + Video) für index.html und preise.html. 09.12.2026 ausgelagert. */
/* Julia, 08.12.2026: „scrollende Feedbacks … ich werde dir echte Feedbacks von echten Schülern geben“.
   NUR echte Feedbacks hier eintragen (mit Erlaubnis). Felder: text, name, wo (Land/Stadt, optional), hand:true = Handschrift.
   Die drei unten standen schon auf der alten Seite – Echtheit wird mit Julia geklärt. */
window.DOW_FEEDBACK = window.DOW_FEEDBACK || [
  /* Echte Nachrichten von Mitgliedern (WhatsApp, Ordner „WEBSEITE MARKETING“ + „neue FEEDBACKS ab Mai 2026“).
     Wortlaut übernommen, nur gekürzt („…“). Ohne Namen, weil wir keine Erlaubnis für Namen haben. */
  { text:'Die mündliche Prüfung fiel mir unglaublich leicht, und das vor allem dank deines Sprechclubs. Die Aufgaben, die wir im Club geübt haben, waren den Aufgaben im spontanen Teil der mündlichen Prüfung sehr ähnlich.', wo:'nach der B2-Prüfung' },
  { text:'Ich bin total begeistert von dem Kurs mit Julia. Mir gefällt es sehr, dass Julia während des Unterrichts wichtige Ausdrücke aufschreibt und dabei hilft, richtige Sätze zu bilden.' },
  { text:'Julia ist die netteste und herzlichste Lehrerin, die ich je kennengelernt habe. Bei ihr fühlt man sich einfach wohl und gleichzeitig lernt man sehr viel.' },
  { text:'Dein Unterricht ist super! Ich finde ihn einfach toll und für mich ist er der beste auf der Welt!' },
  { text:'Jeden Morgen lade ich mich mit positiver Energie auf und fange an, in dieser nicht einfachen Sprache zu sprechen. Die Plattform ist sehr durchdacht und nützlich!', wo:'aus dem Russischen übersetzt' },
  { text:'Ich denke, deutschoderwas braucht keine Werbung, weil die Plattform einfach für sich selbst spricht.' },
  { text:'Es gibt viele freie Gesprächsthemen, bei denen man einfach sprechen und seine Sprachkenntnisse verbessern kann. Aber es gibt auch Lektionen, die sich auf Grammatik konzentrieren.' },
  { text:'Die Stimmung ist sehr angenehm und die Zeit läuft sehr schnell.' },
  { text:'Vielen Dank für den großartigen Club! Ich lerne mit großer Freude. Matteo ist ein wunderbarer Lehrer, erklärt alles gut und sorgt für gute Laune für den ganzen Tag.', wo:'aus dem Russischen übersetzt' }
];
(function(){
  var L=window.DOW_FEEDBACK||[], s=document.getElementById('stimmen'); if(!s) return;
  if(!L.length){ s.style.display='none'; return; }
  function e(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function karte(f){ return '<figure class="dow-fb'+(f.hand?' hand':'')+'"><blockquote class="text">„'+e(f.text)+'“</blockquote>'+((f.name||f.wo)?'<figcaption class="wer">'+(f.name?e(f.name):'')+(f.wo?' <span class="wo">'+(f.name?'· ':'')+e(f.wo)+'</span>':'')+'</figcaption>':'')+'</figure>'; }
  /* Laufband braucht genug Karten: Liste so oft wiederholen, dass sie breiter als der Bildschirm ist, dann verdoppeln (nahtlos) */
  function fuell(id, liste){ var b=document.getElementById(id); if(!b) return; var r=[]; while(r.length<8) r=r.concat(liste); var h=r.map(karte).join(''); b.innerHTML=h+h; }
  var halb=Math.ceil(L.length/2);
  if(L.length<6){ fuell('dowBand1',L); document.getElementById('dowBand2').remove(); }
  else { fuell('dowBand1',L.slice(0,halb)); fuell('dowBand2',L.slice(halb)); }
})();

/* Video-Feedbacks (Julia 08.12.: „Feedback als Videos reinnehmen“ – Schüler haben zugestimmt).
   Dateien in /feedback-videos/. name leer = ohne Namen. */
window.DOW_VIDEOS = window.DOW_VIDEOS || [
  { datei:'olga', name:'Olga' },   // 09.12.2026, gekürzt auf die Kernaussagen
  { datei:'berrak', name:'Berrak' },   // 09.12.2026, aus der Bildschirmaufnahme, gekürzt
  { datei:'kim', name:'Kim' },
  { datei:'anna', name:'Anna' },
  { datei:'katerina', name:'Katerina' },
  { datei:'katka', name:'Katka' },
  { datei:'mitglied-4', name:'Rucha' },
  { datei:'mitglied-5', name:'Florjanda' }
];
(function(){
  var box=document.getElementById('dowVids'); if(!box) return;
  var L=window.DOW_VIDEOS||[]; if(!L.length){ box.parentNode.style.display='none'; return; }
  function e(x){return String(x||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  box.innerHTML=L.map(function(v,i){
    var n=v.name||'';
    return '<figure class="dow-vid" style="--i:'+i+'"><video src="feedback-videos/'+e(v.datei)+'.mp4" poster="feedback-videos/'+e(v.datei)+'.jpg" preload="none" playsinline loop muted></video>'+
      '<button type="button" class="dv-play" aria-label="Feedback von '+e(n)+' abspielen"><span></span></button>'+
      '<figcaption><b>'+e(n)+'</b><i>Feedback</i></figcaption></figure>';
  }).join('');
  [].forEach.call(box.querySelectorAll('.dow-vid'),function(f){
    var v=f.querySelector('video');
    /* Am Computer: beim Drüberfahren stumm anspielen */
    f.addEventListener('mouseenter',function(){ if(f.classList.contains('laut')) return; v.muted=true; var p=v.play(); if(p&&p.catch)p.catch(function(){}); });
    f.addEventListener('mouseleave',function(){ if(!f.classList.contains('laut')) v.pause(); });
    /* Klick: mit Ton von vorne, alle anderen stoppen */
    f.addEventListener('click',function(){
      if(f.classList.contains('laut')){ v.pause(); f.classList.remove('laut'); v.muted=true; return; }
      [].forEach.call(box.querySelectorAll('.dow-vid.laut'),function(o){ o.classList.remove('laut'); var ov=o.querySelector('video'); ov.pause(); ov.muted=true; });
      f.classList.add('laut'); v.muted=false; v.loop=false; v.currentTime=0; var p=v.play(); if(p&&p.catch)p.catch(function(){});
    });
    v.addEventListener('ended',function(){ f.classList.remove('laut'); v.muted=true; v.loop=true; });
  });
})();

