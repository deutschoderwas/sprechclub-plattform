/* start-linkdesign.js (Vorschau 16.12.2026): Linkseiten-Design auf der Startseite.
   Fügt nur hinzu (Laufzeile, Akt-Überschriften, Notizen, Kritzel, Video-Steuerung),
   rührt Kauf-Knöpfe, Preise und die Jahresstart-Box nicht an.
   Mit "weniger Bewegung" bleibt alles still und sichtbar. */
(function(){
  var W=window,D=document,H=D.documentElement;
  var ruhig=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function q(s){return D.querySelector(s);}
  function alle(s){return [].slice.call(D.querySelectorAll(s));}
  function el(html){var t=D.createElement('div');t.innerHTML=html.trim();return t.firstChild;}
  var PFEIL='<svg viewBox="0 0 34 40" aria-hidden="true"><path d="M4 4c14 2 22 12 20 30M17 28l7 7 6-9"/></svg>';
  var KRITZEL=['M2 9c18-5 40-6 62-3 12 2 24 1 34-3','M2 7c22 4 46 5 70 1 9-1 18 0 26 3','M3 10c14-6 30 2 46-3s34 1 48-4'];

  function los(){
    if(!ruhig&&W.IntersectionObserver) H.classList.add('ld');

    /* Die gelbe Laufzeile oben kommt schon von der Jahresstart-Aktion (offen-leiste), darum keine zweite. */

    /* Hero: persönlicher Gruß in Handschrift */
    var cta=q('.rhero .rtrust')||q('.rhero .rcta');
    if(cta&&!q('.ld-sig')) cta.parentNode.insertBefore(el('<p class="ld-sig">Schön, dass du da bist! – Julia</p>'),cta.nextSibling);

    /* Klare Positionierung direkt unter dem Kopf: lernen UND sprechen.
       Zeilen wie in der Freebie-Bibliothek; Angebote führen zur Preisseite. */
    var kopf=q('header.rhero');
    if(kopf&&!q('.ld-weg')){
      var zeile=function(href,bild,titel,unter,seite){
        return '<a class="ld-zeile" href="'+href+'"><img class="ld-th" src="'+bild+'" alt=""><span class="ld-t"><b>'+titel+'</b><small>'+unter+'</small></span>'+(seite||'')+'<span class="ld-pfeil" aria-hidden="true">→</span></a>';
      };
      kopf.parentNode.insertBefore(el('<section class="ld-weg"><div class="ld-weg-in">'
        +'<h2>Bei uns lernst du Deutsch – <span class="hl-t">und sprichst&nbsp;es.</span></h2>'
        +'<p class="ld-unter">Such dir aus, wie du anfangen willst.</p>'
        +'<div class="ld-liste">'
        +zeile('/preise.html','/start-bilder/20-lernbereich.jpg','<span class="ld-blau">Learn German</span> · Lernclub','Kurse A1–C1, Übungen, Podcast und Amanda. In deinem Tempo.')
        +zeile('/preise.html','/start-bilder/club-julia.jpg','<span class="ld-rot">Speak German</span> · Sprechclub','Jeden Tag live sprechen, in kleinen Gruppen. Alles aus dem Lernclub inklusive.','<span class="ld-herz">mein Herzstück</span>')
        +zeile('/freebie-bibliothek','/start-bilder/julia-freebie.jpg','Deine kostenlose Lernbibliothek','Spickzettel zum Herunterladen und der Niveau-Test.','<span class="ld-gratis">gratis</span>')
        +'</div></div></section>'),kopf.nextSibling);
    }

    /* Die drei Plattform-Karten sind ganz anklickbar und führen zur Preisseite */
    alle('#plattform .rcard').forEach(function(k){
      if(k.getAttribute('data-ld')) return; k.setAttribute('data-ld','1');
      k.style.cursor='pointer'; k.setAttribute('role','link'); k.tabIndex=0;
      var rb=k.querySelector('.rb'); if(rb) rb.insertAdjacentHTML('beforeend','<span class="ld-karte-link">Zu den Preisen →</span>');
      var geh=function(){ location.href='/preise.html'; };
      k.addEventListener('click',function(e){ if(!e.target.closest('a,button')) geh(); });
      k.addEventListener('keydown',function(e){ if(e.key==='Enter') geh(); });
    });

    /* Kontakt: immer WhatsApp */
    var faq=q('.faq-list'); var faqSek=faq&&faq.closest('section');
    if(faqSek&&!q('.ld-frag')){
      faqSek.appendChild(el('<div class="ld-frag"><img src="/start-bilder/team-julia.jpg" alt=""><p>Noch Fragen? Schreib mir auf <a href="https://wa.me/4917643425306?text=Hallo%20Julia%2C%20ich%20habe%20eine%20Frage%20zum%20Club%3A%20" target="_blank" rel="noopener">WhatsApp</a>, ich antworte dir persönlich. <span>Julia</span></p></div>'));
    }

    /* Große Akt-Überschriften wie auf der Linkseite */
    function akt(vor,art,wort,notiz,k){
      if(!vor||q('.ld-akt-'+art)) return;
      vor.parentNode.insertBefore(el('<div class="ld-akt ld-akt-'+art+'"><p class="ld-akt-t"><span class="kw">'+wort+'<svg viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true"><path d="'+KRITZEL[k]+'"/></svg></span> German.</p>'
        +'<div class="ld-notiz"><p>'+notiz+'</p>'+PFEIL+'</div></div>'),vor);
    }
    akt(q('#plattform'),'learn','Learn','Starte leicht – in deinem Tempo.',0);
    akt(q('#einblick'),'speak','Speak','Hier passiert es: Du sprichst. Jeden Tag.',1);

    /* Rote Notizen vor wichtigen Stellen */
    function notiz(vor,text){
      if(!vor||vor.previousElementSibling&&vor.previousElementSibling.classList.contains('ld-notiz-frei')) return;
      vor.parentNode.insertBefore(el('<div class="ld-notiz-frei" data-vor="#'+vor.id+'"><div class="ld-notiz rot"><p>'+text+'</p>'+PFEIL+'</div></div>'),vor);
    }
    notiz(q('#stimmen'),'Das sagen meine Schüler:innen ♥');
    notiz(q('#mitgliedschaft'),'Such dir deinen Weg aus!');
    platz();

    /* Goldene Kritzel unter den blauen Schlüsselwörtern */
    alle('h2 .mark, h2 .hl-t, h2 .dpr-tk').forEach(function(s,i){
      if(s.querySelector('.ld-kritzel')) return;
      s.insertAdjacentHTML('beforeend','<svg class="ld-kritzel" viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true"><path d="'+KRITZEL[i%3]+'"/></svg>');
    });

    if(!H.classList.contains('ld')) return;

    /* Beim Hineinscrollen: Kritzel malen, Notizen und Akte erscheinen */
    var beo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('ld-da');beo.unobserve(e.target);}});},{threshold:.25,rootMargin:'0px 0px -6% 0px'});
    alle('h2, .ld-akt, .ld-notiz-frei .ld-notiz, .ld-liste').forEach(function(x){if(!x.closest('.rhero'))beo.observe(x);});
    alle('.faq-list details, .faq-list .faq, .rteam-liste li').forEach(function(x,i){x.classList.add('ld-auf');x.style.transitionDelay=((i%6)*70)+'ms';beo.observe(x);});
    setTimeout(function(){alle('.ld-auf,h2,.ld-akt,.ld-notiz,.ld-liste').forEach(function(x){x.classList.add('ld-da');});},20000);

    /* Video-Foto kippt beim Scrollen gerade */
    var pol=q('.ld-polaroid'),warte=false;
    function malen(){warte=false;if(!pol)return;var r=pol.getBoundingClientRect(),h=W.innerHeight,p=Math.min(1,Math.max(0,(h-r.top)/(h*.7)));
      pol.style.setProperty('--ld-rx',(12*(1-p)).toFixed(2)+'deg');pol.style.setProperty('--ld-sc',(.94+.06*p).toFixed(3));}
    W.addEventListener('scroll',function(){if(!warte){warte=true;W.requestAnimationFrame(malen);}},{passive:true});malen();
  }

  /* Andere Skripte sortieren die Abschnitte um (Stimmen und Ablauf nach oben).
     Danach Video, Akt-Überschriften und Notizen wieder an ihren Platz rücken. */
  function vor(neu,ziel){ if(neu&&ziel&&ziel.parentNode&&neu.nextElementSibling!==ziel) ziel.parentNode.insertBefore(neu,ziel); }
  function platz(){
    var ein=q('#einblick');
    vor(ein,q('#ablauf'));
    vor(q('.ld-akt-speak'),ein);
    vor(q('.ld-akt-learn'),q('#plattform'));
    alle('.ld-notiz-frei').forEach(function(n){ vor(n,q(n.getAttribute('data-vor'))); });
  }
  W.addEventListener('load',function(){platz();setTimeout(platz,1500);});

  /* Club-Video: nur laufen, wenn man es sieht */
  function video(){
    var v=D.getElementById('ldClubVideo'); if(!v) return;
    if(ruhig){v.removeAttribute('autoplay');v.pause();v.controls=true;return;}
    if(!W.IntersectionObserver) return;
    new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){});}else v.pause();});},{threshold:.25}).observe(v);
  }

  /* nach i18n und den anderen Skripten laufen */
  if(D.readyState==='loading') D.addEventListener('DOMContentLoaded',function(){los();video();});
  else {los();video();}
})();
