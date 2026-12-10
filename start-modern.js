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

