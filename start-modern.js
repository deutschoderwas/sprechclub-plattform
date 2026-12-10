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
