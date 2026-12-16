/* start-fluessig.js (Vorschau 16.12.2026): Bewegung, die zur alten Schicht dazukommt.
   Ohne JS oder mit "weniger Bewegung" bleibt alles einfach sichtbar. */
(function(){
  var W=window,D=document,H=D.documentElement;
  var ruhig=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var maus=W.matchMedia&&W.matchMedia('(hover:hover) and (pointer:fine)').matches;
  function alle(s,r){return [].slice.call((r||D).querySelectorAll(s));}

  /* Club-Video: nur laufen, wenn man es sieht */
  var v=D.getElementById('flClubVideo');
  if(v){
    if(ruhig){v.removeAttribute('autoplay');v.controls=true;}
    else if(W.IntersectionObserver){
      new IntersectionObserver(function(es){es.forEach(function(e){
        if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){});}else v.pause();
      });},{threshold:.25}).observe(v);
    }
  }
  if(ruhig||!W.IntersectionObserver) return;
  H.classList.add('fl');

  /* Hero: Wörter einzeln hochfahren lassen */
  var h1=D.querySelector('.rhero h1'),n=0;
  function zerlege(el){
    [].slice.call(el.childNodes).forEach(function(k){
      if(k.nodeType===3){
        var f=D.createDocumentFragment();
        k.textContent.split(/(\s+)/).forEach(function(t){
          if(!t)return;
          if(/^\s+$/.test(t)){f.appendChild(D.createTextNode(t));return;}
          var s=D.createElement('span');s.className='fl-w';s.textContent=t;s.style.animationDelay=(.08+n++*.07)+'s';f.appendChild(s);
        });
        el.replaceChild(f,k);
      } else if(k.nodeType===1) zerlege(k);
    });
  }
  if(h1&&!h1.getAttribute('data-fl')){h1.setAttribute('data-fl','1');zerlege(h1);}
  alle('.rhero .rhero-txt>*:not(h1)').forEach(function(el,i){el.style.animationDelay=(.45+i*.08)+'s';});

  /* Farbige Lichter hinter dem Hero, Bild folgt der Maus */
  var hero=D.querySelector('.rhero');
  if(hero){
    var lichter=[
      'background:#2DD4BF;width:380px;height:380px;left:-120px;top:10%',
      'background:#FFCE00;width:320px;height:320px;right:-80px;top:-80px;animation-delay:-6s',
      'background:#D42A21;width:260px;height:260px;left:45%;bottom:-60px;opacity:.14;animation-delay:-11s'];
    lichter.forEach(function(css){var b=D.createElement('i');b.className='fl-licht';b.setAttribute('aria-hidden','true');b.style.cssText=css;hero.insertBefore(b,hero.firstChild);});
    var bild=hero.querySelector('.rhero-img');
    if(maus&&bild){
      bild.style.transition='transform .6s cubic-bezier(.2,.75,.2,1)';
      hero.addEventListener('mousemove',function(e){
        var r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        bild.style.transform='perspective(1200px) rotateY('+(x*6).toFixed(2)+'deg) rotateX('+(-y*5).toFixed(2)+'deg)';
      });
      hero.addEventListener('mouseleave',function(){bild.style.transform='';});
    }
  }

  /* Leiste unter dem Hero wird ein Laufband (Inhalt mehrfach, damit es nahtlos läuft) */
  var band=D.querySelector('.proof-in');
  if(band&&!band.classList.contains('fl-band')){
    var teile=alle(':scope > *',band).filter(function(el){return getComputedStyle(el).display!=='none'&&!el.classList.contains('sep');});
    var stueck=teile.map(function(el){return el.outerHTML;}).join('<span class="sep"></span>')+'<span class="sep"></span>';
    var t='';for(var i=0;i<4;i++)t+=stueck;
    band.innerHTML=t+t;band.classList.add('fl-band');
  }

  /* Einblenden + Markierungen malen */
  var beo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('fl-da');beo.unobserve(e.target);}});},{threshold:.2,rootMargin:'0px 0px -8% 0px'});
  alle('.dow-fb, .faq details, .fl-ein-cta').forEach(function(el,i){
    if(el.closest('.rhero'))return;
    el.classList.add('fl-auf');el.style.transitionDelay=((i%6)*70)+'ms';
  });
  alle('.sec-head, section h2, .dow-fb, .faq details, .fl-ein-cta').forEach(function(el){if(!el.closest('.rhero'))beo.observe(el);});
  setTimeout(function(){alle('.fl-auf').forEach(function(el){el.classList.add('fl-da');});},20000);

  /* Video kippt beim Hineinscrollen gerade */
  var rahmen=D.querySelector('.fl-ein-rahmen'),warte=false;
  function malen(){
    warte=false;if(!rahmen)return;
    var r=rahmen.getBoundingClientRect(),h=W.innerHeight,p=Math.min(1,Math.max(0,(h-r.top)/(h*.7)));
    rahmen.style.setProperty('--fl-rx',(16*(1-p)).toFixed(2)+'deg');
    rahmen.style.setProperty('--fl-sc',(.92+.08*p).toFixed(3));
  }
  W.addEventListener('scroll',function(){if(!warte){warte=true;W.requestAnimationFrame(malen);}},{passive:true});
  malen();
})();
