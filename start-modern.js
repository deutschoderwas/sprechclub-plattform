/* start-modern.js (10.12.2026)
   - Feedback-Videos (#stimmen) direkt unter den Hero – Julia: „damit sie sofort zu sehen sind“
   - danach „Jeden Tag mit echten Menschen sprechen“ (#ablauf), dann Plattform …
   - Handy: Kaufleiste erst nach ~1 Bildschirm (body.sm-oben) */
(function(){
  function los(){
    var hero=document.querySelector('header.rhero'), proof=document.querySelector('.proof'),
        st=document.getElementById('stimmen'), ab=document.getElementById('ablauf');
    var nach=proof||hero;
    if(nach&&st){ nach.parentNode.insertBefore(st, nach.nextSibling); nach=st; }
    if(nach&&ab){ nach.parentNode.insertBefore(ab, nach.nextSibling); nach=ab; }
    /* 16:19 Julia: „Wochenplan fehlt“ + „unter den Lehrern“ */
    var wp=document.getElementById('wochenplan'), le=document.getElementById('lehrerteam');
    if(le&&wp){ le.parentNode.insertBefore(wp, le.nextSibling); }
    function oben(){ document.body.classList.toggle('sm-oben', (window.scrollY||0) < window.innerHeight*1.1); }
    oben(); window.addEventListener('scroll', oben, {passive:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',los);else los();
})();


/* 16:32 Julia: „nach und nach kommt von jeder Seite etwas“ – Bausteine unter dem Hero
   gleiten beim Scrollen abwechselnd von links, rechts und unten herein. Ohne JS oder bei
   „Bewegung reduzieren“ bleibt alles einfach sichtbar. */
(function(){
  try{ if(matchMedia('(prefers-reduced-motion: reduce)').matches) return; }catch(e){}
  if(!('IntersectionObserver' in window)) return;
  function los(){
    var ziele=[], seiten=['sm-l','sm-r','sm-u'], n=0;
    document.querySelectorAll('body > section, body > div > section').forEach(function(sek){
      if(sek.offsetHeight<50) return;
      var w=sek.querySelector(':scope > .wrap')||sek;
      [].slice.call(w.children).forEach(function(el){
        if(el.offsetHeight<20||el.tagName==='SCRIPT'||el.tagName==='STYLE') return;
        var r=el.getBoundingClientRect(); if(r.top<innerHeight) return;   // was schon zu sehen ist, bleibt
        el.classList.add('sm-rein', seiten[n++%3]); ziele.push(el);
      });
    });
    var beo=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('sm-da'); beo.unobserve(e.target);} }); },{rootMargin:'0px 0px -8% 0px'});
    ziele.forEach(function(el){ beo.observe(el); });
    setTimeout(function(){ ziele.forEach(function(el){ el.classList.add('sm-da'); }); }, 20000); // Sicherheitsnetz
  }
  if(document.readyState==='complete') setTimeout(los,300); else window.addEventListener('load',function(){ setTimeout(los,300); });
})();

/* 16:49 Julia: Kacheln/Karten und der Stundenplan fliegen nacheinander ein.
   Erst wenn ein Raster ins Bild kommt, werden seine Kinder kurz versteckt und
   gleich danach gestaffelt eingeblendet – es bleibt also nie etwas unsichtbar. */
(function(){
  try{ if(matchMedia('(prefers-reduced-motion: reduce)').matches) return; }catch(e){}
  if(!('IntersectionObserver' in window)) return;
  function raster(){
    var out=[];
    document.querySelectorAll('body > section:not(.rhero), #preiseHeimat section').forEach(function(sek){
      if(sek.offsetHeight<50) return;
      sek.querySelectorAll('div,ul,ol').forEach(function(el){
        if(el.children.length<3||el.offsetHeight<80) return;
        var d=getComputedStyle(el).display; if(d.indexOf('grid')<0&&d.indexOf('flex')<0) return;
        if(el.closest('.sm-raster-x')) return;           // nicht doppelt (verschachtelte Raster)
        el.classList.add('sm-raster-x'); out.push(el);
      });
    });
    return out;
  }
  function einfliegen(el){
    var wp=!!el.closest('#wochenplan');
    var kids=[].slice.call(el.children).filter(function(k){ return k.offsetHeight>0 && k.tagName!=='SCRIPT'; });
    kids.forEach(function(k,i){
      k.classList.add('sm-kind'); if(wp) k.classList.add(i%2?'sm-kr':'sm-kl');
    });
    void el.offsetHeight;                                  // Startzustand setzen
    kids.forEach(function(k,i){
      var ms=Math.min(i*(wp?25:70), 900);
      k.classList.add('sm-go'); k.style.transitionDelay=ms+'ms';
      requestAnimationFrame(function(){ k.classList.add('sm-da'); });
      setTimeout(function(){ k.style.transitionDelay=''; }, ms+900);
    });
  }
  function los(){
    var beo=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ beo.unobserve(e.target); einfliegen(e.target);} }); },{rootMargin:'0px 0px -12% 0px'});
    raster().forEach(function(el){ if(el.getBoundingClientRect().top>innerHeight) beo.observe(el); });
  }
  if(document.readyState==='complete') setTimeout(los,800); else window.addEventListener('load',function(){ setTimeout(los,800); });
})();

/* 16:50 Julia: „mehr Bewegung, mehr Moderne, WENIGER KI“ + „3D gerne, wo es passt“
   1) Weniger KI-Look: Deko-Emojis aus Texten raus (Sterne, Flaggen, ✓, ✕, ☰ bleiben;
      die Feedbacks der Mitglieder bleiben unberührt), lange Gedankenstriche „—“ → „–“.
   2) 3D: Klassenraum-Bild, Preiskarte, Karten und Lehrer kippen leicht mit der Maus mit. */
(function(){
  var EMO=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]️?/gu, BLEIBT=/[★☆✓✔✕✖☰]/;
  function saeubern(wurzel){
    var w=document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT, null), n, liste=[];
    while((n=w.nextNode())) liste.push(n);
    liste.forEach(function(t){
      var p=t.parentNode; if(!p||p.closest('script,style,#stimmen,.langmenu,.langpick,#offen-leiste,textarea')) return;
      var v=t.nodeValue, roh=v.replace(/\s/g,'');
      if(!roh) return;
      var ohne=v.replace(EMO, function(m){ return BLEIBT.test(m)?m:''; });
      if(!ohne.replace(/\s/g,'')) return;                  // nur ein Emoji (z. B. Sprachknopf) → lassen
      ohne=ohne.replace(/^\s+(?=\S)/, v.match(/^\s*/)[0].length?' ':'').replace(/ — /g,' – ').replace(/—/g,'–');
      if(ohne!==v) t.nodeValue=ohne;
    });
  }
  function kippen(el, stark){
    if(!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    try{ if(matchMedia('(prefers-reduced-motion: reduce)').matches) return; }catch(e){}
    el.style.transition='transform .35s cubic-bezier(.2,.8,.2,1)'; el.style.transformStyle='preserve-3d';
    el.addEventListener('pointermove', function(e){
      var r=el.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      el.style.transform='perspective(1000px) rotateY('+(x*stark)+'deg) rotateX('+(-y*stark)+'deg) translateZ(0)';
    });
    el.addEventListener('pointerleave', function(){ el.style.transform=''; });
  }
  function los(){
    document.querySelectorAll('body > section, header.rhero, .proof, #preiseHeimat, footer, #kaufbar').forEach(saeubern);
    var h=document.querySelector('.rhero-img'); if(h) kippen(h, 10);
    var k=document.querySelector('.nend .ekarte'); if(k) kippen(k, 8);
    document.querySelectorAll('.rcard, .rteam-liste > *, #preiseHeimat .dpr-karte, #preiseHeimat [class*="karte"]').forEach(function(c){ if(c.offsetHeight>80) kippen(c, 7); });
  }
  if(document.readyState==='complete') setTimeout(los,600); else window.addEventListener('load',function(){ setTimeout(los,600); });
})();
