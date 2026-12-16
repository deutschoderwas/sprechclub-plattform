/* ============================================================
   jahresstart.js — die Jahresstart-Box mit Julias zwei Optionen

   Julia, 16.12.2026: „Neues Jahr, neues Glück mit der Deutschen
   Sprache. Für den Jahresstart gebe ich euch 30% Rabatt und wir
   starten ab dem 02.01 den Unterricht im Club. Werde jetzt Club
   Mitglied und starte sofort im neuen Jahr mit uns zu sprechen. Du
   möchtest es noch in diesem Jahr testen und auch sofort starten?
   Dann kannst du 3 Tage kostenlos testen und zum regulären Preis
   bleiben. (2 Optionen)“

   Entscheidungen (16.12.): Rabatt dauerhaft · Monat -30 %, 6 Monate
   -50 % · Lernclub bleibt · buchbar bis 01.01. 23:59 · sofort zahlen,
   die bezahlte Zeit beginnt am 02.01.2027.

   Daten: window.JAHRESSTART (aktion.js). Was etwas kostet, entscheidet
   der Server (api/_tueren.js + Stripe-Coupons JAHRESSTART30/50). Der
   Browser sagt nur „jahresstart: true“ – das haengen wir hier an die
   Anfrage an create-checkout, damit keine Seite ihre Kauf-Logik
   umbauen muss (dieselbe Idee wie die Vorschau-Sperre in aktion.js).
   ============================================================ */
(function () {
  'use strict';
  if (window.JSBOX) return;
  window.JSBOX = true;
  var J = window.JAHRESSTART, O = window.OFFEN;
  if (!J || !J.laeuft()) return;
  var TEST = !!(O && O.test && O.test());   // 3 Tage kostenlos noch moeglich (bis 27.12.)

  function euro(n) {
    return (Math.round(n * 100) % 100 === 0) ? n.toFixed(0) + ' €' : n.toFixed(2).replace('.', ',') + ' €';
  }

  /* ---------- Kasse: Plan + jahresstart in die Anfrage ----------
     tarif.js legt sich um buyPass() und macht aus premium_month das
     Halbjahr, wenn oben „6 Monate“ gewaehlt ist. Hier waehlt man den
     Tarif aber direkt am Knopf - darum setzen wir passId selbst. */
  var wahl = null;   // { plan, jahresstart, bis }
  if (window.fetch && !window.fetch.jsWahl) {
    var echt = window.fetch;
    window.fetch = function (u, opt) {
      try {
        if (wahl && Date.now() < wahl.bis && String(u || '').indexOf('create-checkout') >= 0 && opt && typeof opt.body === 'string') {
          var b = JSON.parse(opt.body);
          if (b && !b.courseId) {
            b.passId = wahl.plan; delete b.packageId;
            if (wahl.jahresstart) { b.jahresstart = true; delete b.trial; }
            else { b.jahresstart = false; }   /* „3 Tage kostenlos testen“: ausdruecklich kein Jahresstart */
            opt = Object.assign({}, opt, { body: JSON.stringify(b) });
          }
        }
      } catch (e) {}
      return echt.call(this, u, opt);
    };
    window.fetch.jsWahl = true;
  }

  function kaufen(plan, jahresstart, knopf) {
    wahl = { plan: plan, jahresstart: jahresstart, bis: Date.now() + 60000 };
    try {
      /* preise.html */
      if (typeof window.bezahlen === 'function') {
        var alt = knopf ? knopf.textContent : '';
        if (knopf) { knopf.disabled = true; knopf.textContent = 'Einen Moment …'; }
        return window.bezahlen(plan, knopf, alt);
      }
      /* index.html: trial=true -> 3 Tage kostenlos (der Server prueft selbst, ob es noch geht) */
      if (typeof window.buyPass === 'function') return window.buyPass(plan, jahresstart ? false : true);
    } catch (e) {}
    location.href = '/preise';
  }
  window.jahresstartKaufen = kaufen;
  /* Wer danach einen anderen Kaufknopf drueckt, kauft wieder ganz normal. */
  document.addEventListener('click', function (e) {
    if (!(e.target.closest && e.target.closest('.jsb-knopf, #bzHg, .bz-hg, #ecWrap, .ec-hg'))) wahl = null;
  }, true);

  /* ---------- Die Box ---------- */
  /* Julia 16.12.: „viel zu viel, viel zu KI ... Die Menschen werden
     verwirrt sein“. Darum radikal schlicht: zwei Karten, je eine Zeile,
     ein Preis, ein Knopf. Das Halbjahr gibt es weiter ueber den
     Umschalter an der Sprechclub-Karte. */
  var CSS = ''
    + '.jsb{max-width:760px;margin:0 auto 40px;padding:0 4px;font-family:Inter,-apple-system,"Segoe UI",sans-serif;color:#14181B;text-align:center}'
    + '.jsb *{box-sizing:border-box}'
    + '.jsb h3{font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-weight:900;font-size:clamp(24px,3vw,32px);letter-spacing:-.02em;margin:0 0 18px;color:#14181B}'
    + '.jsb-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}'
    + '@media(max-width:640px){.jsb-grid{grid-template-columns:1fr}}'
    + '.jsb-k{background:#fff;border:1.5px solid #E3DED2;border-radius:18px;padding:24px 20px;display:flex;flex-direction:column;align-items:center;gap:6px}'
    + '.jsb-k.eins{border:2px solid #D42A21}'
    + '.jsb-k h4{font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-weight:900;font-size:22px;margin:0;color:#14181B}'
    + '.jsb-k p{margin:0;font-size:15px;color:#5F6B76}'
    + '.jsb-preis{margin:10px 0 14px;font-size:15px;color:#5F6B76}'
    + '.jsb-preis b{font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-size:34px;font-weight:900;color:#14181B;margin-right:4px}'
    + '.jsb-preis s{margin-right:6px}'
    + '.jsb-knopf{margin-top:auto;width:100%;font:inherit;font-weight:700;font-size:16px;cursor:pointer;border:0;border-radius:999px;padding:14px 16px;background:#D42A21;color:#fff}'
    + '.jsb-knopf:hover{filter:brightness(.95)}'
    + '.jsb-knopf.zwei{background:#14181B}'
    + '.jsb-knopf:disabled{opacity:.7;cursor:wait}';

  function boxHtml() {
    var m = J.monat;
    var eins = '<div class="jsb-k eins">'
      + '<h4>Start am 02.01.</h4>'
      + '<p>30 % Rabatt, dauerhaft</p>'
      + '<div class="jsb-preis"><b>' + euro(m.preis) + '</b><s>' + euro(m.alt) + '</s>im Monat</div>'
      + '<button type="button" class="jsb-knopf" data-plan="' + m.id + '" data-js="1">Jetzt sichern</button>'
      + '</div>';
    var zwei = '<div class="jsb-k">'
      + '<h4>Sofort starten</h4>'
      + '<p>' + (TEST ? '3 Tage kostenlos testen' : 'Ab heute dabei') + '</p>'
      + '<div class="jsb-preis"><b>139 €</b>im Monat</div>'
      + '<button type="button" class="jsb-knopf zwei" data-plan="premium_month" data-js="0">' + (TEST ? 'Kostenlos testen' : 'Jetzt starten') + '</button>'
      + '</div>';
    return '<h3>Neues Jahr, neues Glück</h3><div class="jsb-grid">' + eins + zwei + '</div>';
  }

  /* Wohin? Startseite: oben in den Preisbereich (#preise wandert ins
     Preise-Fenster mit). Preisseite: vor die Tarifkarten. */
  function ziel() {
    var kopf = document.querySelector('#preise .sec-head');
    if (kopf) return { el: kopf, wie: 'nach' };
    /* Preisseite: Julia 16.12. „die beiden Optionen in kleinen Kästchen
       weglassen“ - dort stehen beide Knoepfe direkt in der Sprechclub-Karte. */
    return null;
  }

  function bauen() {
    if (document.getElementById('jsBox')) return;
    var z = ziel(); if (!z) return;
    if (!document.getElementById('jsb-stil')) {
      var s = document.createElement('style'); s.id = 'jsb-stil'; s.textContent = CSS; document.head.appendChild(s);
    }
    var box = document.createElement('div');
    box.id = 'jsBox'; box.className = 'jsb';
    box.innerHTML = boxHtml();
    if (z.wie === 'nach') z.el.parentNode.insertBefore(box, z.el.nextSibling);
    else z.el.parentNode.insertBefore(box, z.el);
    box.addEventListener('click', function (e) {
      var k = e.target.closest && e.target.closest('.jsb-knopf');
      if (!k) return;
      kaufen(k.getAttribute('data-plan'), k.getAttribute('data-js') === '1', k);
    });
  }

  /* Countdown bis Aktionsende (01.01. 23:59). */
  function rest() {
    var ms = Math.max(0, J.bis - Date.now()), s = Math.floor(ms / 1000);
    return { t: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  function zwei(n) { return (n < 10 ? '0' : '') + n; }
  window.jahresstartRest = rest;

  /* Klebeleiste unten. Julia 16.12.: „139 nicht erwähnen, so kurz wie
     möglich … moderner und catchiger“ - weisse schwebende Leiste,
     grosse -30 %, Countdown, pulsierender Knopf. index.html schreibt
     dort spaet eigenen Text - darum jede Sekunde nachsetzen. */
  var LCSS = '#kaufbar.jsl{left:12px;right:12px;bottom:12px;margin:0 auto;max-width:720px;background:#fff !important;color:#14181B !important;'
    + 'border:0 !important;border-radius:20px;padding:10px 52px 10px 10px;gap:14px;justify-content:flex-start;box-shadow:0 18px 50px rgba(20,24,27,.22),0 0 0 1px rgba(20,24,27,.06) !important;'
    + 'transform:translateY(140%);transition:transform .5s cubic-bezier(.2,1.3,.4,1);font-family:Inter,-apple-system,"Segoe UI",sans-serif}'
    + '#kaufbar.jsl.an{transform:none}'
    + '#kaufbar.jsl .kbx-t{display:flex;align-items:center;gap:14px;flex:1;min-width:0;text-align:left}'
    + '#kaufbar.jsl #kbxTitel{flex:none;background:#D42A21;color:#fff !important;border-radius:14px;padding:8px 12px;'
    + 'font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-weight:900;font-size:28px !important;letter-spacing:-.03em;line-height:1}'
    + '#kaufbar.jsl #kbxText{margin:0;opacity:1;display:flex;flex-direction:column;gap:3px;font-size:15px}'
    + '#kaufbar.jsl #kbxText b{color:#14181B !important;font-size:16px;font-weight:800}'
    + '#kaufbar.jsl #kbxText i{font-style:normal;font-size:13px;color:#D42A21;font-weight:700;font-variant-numeric:tabular-nums}'
    + '#kaufbar.jsl #kbxKnopf{position:relative;background:#D42A21 !important;color:#fff !important;border:0 !important;box-shadow:none !important;font-weight:800;padding:13px 24px;animation:jslPuls 2.2s ease-in-out infinite}'
    + '#kaufbar.jsl #kbxKnopf::after{content:"";position:absolute;inset:0;border-radius:inherit;animation:jslRing 2.2s ease-out infinite;pointer-events:none}'
    + '#kaufbar.jsl .kurz{display:none}'
    + '#kaufbar.jsl .kbx-zu{color:#14181B;opacity:.4}'
    + '@keyframes jslPuls{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}'
    + '@keyframes jslRing{0%{box-shadow:0 0 0 0 rgba(212,42,33,.5)}70%,100%{box-shadow:0 0 0 12px rgba(212,42,33,0)}}'
    + '@media(max-width:640px){#kaufbar.jsl{flex-direction:row;padding:9px 40px 9px 9px;gap:10px;left:8px;right:8px;bottom:8px}'
    + '#kaufbar.jsl .kbx-t{gap:10px}#kaufbar.jsl #kbxTitel{font-size:22px !important;padding:7px 9px}'
    + '#kaufbar.jsl .kbx-t,#kaufbar.jsl #kbxText{text-align:left !important;align-items:flex-start}#kaufbar.jsl #kbxText i{white-space:nowrap}#kaufbar.jsl #kbxText span{opacity:1;margin:0;font-size:inherit;color:inherit !important}#kaufbar.jsl #kbxText i,#kaufbar.jsl #kbxText i span{color:#D42A21 !important}'
    + '#kaufbar.jsl #kbxText b{font-size:15px}#kaufbar.jsl #kbxText i{font-size:12px}#kaufbar.jsl .lang{display:none}#kaufbar.jsl .kurz{display:inline}'
    + '#kaufbar.jsl #kbxKnopf{width:auto;padding:11px 14px;font-size:14px}}'
    + '@media(prefers-reduced-motion:reduce){#kaufbar.jsl{transition:none}#kaufbar.jsl #kbxKnopf,#kaufbar.jsl #kbxKnopf::after{animation:none}}';
  function leiste() {
    var bar = document.getElementById('kaufbar');
    var t = document.getElementById('kbxTitel'), x = document.getElementById('kbxText'), k = document.getElementById('kbxKnopf');
    if (!bar || !t || !x || !k) return;
    if (!document.getElementById('jsl-stil')) {
      var s = document.createElement('style'); s.id = 'jsl-stil'; s.textContent = LCSS; document.head.appendChild(s);
    }
    bar.classList.add('jsl');
    if (t.textContent !== '−30 %') { t.removeAttribute('data-i18n'); t.textContent = '−30 %'; }
    var r = rest();
    var zeit = zwei(r.h) + ':' + zwei(r.m) + ':' + zwei(r.s);
    var html = '<b><span class="lang">Jahresstart · </span>' + euro(J.monat.preis) + '/Monat</b>'
      + '<i><span class="lang">noch ' + r.t + (r.t === 1 ? ' Tag ' : ' Tage ') + '</span><span class="kurz">noch ' + r.t + ' T. </span>' + zeit + '</i>';
    if (x.innerHTML !== html) { x.removeAttribute('data-i18n'); x.innerHTML = html; }
    if (!k.dataset.js) {
      k.dataset.js = '1'; k.removeAttribute('data-i18n');
      k.setAttribute('onclick', '');
      k.onclick = function () {
        try { if (typeof window.openPreise === 'function') return window.openPreise(); } catch (e) {}
        var b = document.getElementById('jsBox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    }
    if (k.textContent !== 'Jetzt sichern') k.textContent = 'Jetzt sichern';
  }

  /* Startseite: der Preisbereich ist dort ausgeblendet („Preise“ fuehrt
     auf /preise.html). Darum ein sichtbarer Hinweis direkt ueber den
     Knoepfen im oberen Bereich, der zur Box auf der Preisseite fuehrt. */
  function heroHinweis() {
    var cta = document.querySelector('.rcta');
    if (!cta || document.getElementById('jsHero')) return;
    var a = document.createElement('a');
    a.id = 'jsHero';
    a.href = '/preise.html' + (/[?&]jahresstart=1/.test(location.search) ? '?jahresstart=1' : '') + '#jsBox';
    a.innerHTML = '<span class="jsh-f">🎉 Jahresstart · −30 %</span>'
      + '<span class="jsh-t"><b>Neues Jahr, neues Glück:</b> 30 % Rabatt, Unterricht im Club ab dem 02.01. – oder jetzt 3 Tage kostenlos testen.</span>'
      + '<span class="jsh-p">Zu den 2 Optionen →</span>';
    if (!TEST) a.querySelector('.jsh-t').innerHTML = '<b>Neues Jahr, neues Glück:</b> 30 % Rabatt, Unterricht im Club ab dem 02.01. – oder heute sofort starten.';
    var st = document.createElement('style');
    st.textContent = '#jsHero{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:0 0 16px;padding:12px 16px;max-width:560px;'
      + 'background:#FFFDF7;border:1.5px solid #14181B;border-left:7px solid #D42A21;border-radius:16px;box-shadow:4px 4px 0 #14181B;'
      + 'color:#14181B;text-decoration:none;font-family:Inter,-apple-system,"Segoe UI",sans-serif;font-size:15px;line-height:1.45;transition:transform .15s,box-shadow .15s}'
      + '#jsHero:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 #14181B}'
      + '#jsHero .jsh-f{background:#FFCE00;font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:4px 10px;border-radius:999px}'
      + '#jsHero .jsh-t{flex:1 1 100%}#jsHero .jsh-p{font-weight:800;color:#D42A21}';
    document.head.appendChild(st);
    cta.parentNode.insertBefore(a, cta);
  }

  /* Julia, 16.12.: „Alles auf Jahresstart“ - das bisherige Angebot
     (Hauptknopf oben, Sprechclub-Karte) wirbt jetzt mit dem Jahresstart.
     index.html und tarif.js schreiben diese Stellen selbst (teils spaet
     und nach jedem Klick) - darum setzen wir sie wiederholt nach. */
  function zurBox() {
    var b = document.getElementById('jsBox');
    if (b && b.offsetParent !== null) return b.scrollIntoView({ behavior: 'smooth', block: 'start' });
    location.href = '/preise.html' + (/[?&]jahresstart=1/.test(location.search) ? '?jahresstart=1' : '') + '#jsBox';
  }
  function heroUmbau() {
    var k = document.querySelector('.rhero .rcta .zu-weg');
    if (k) {
      k.removeAttribute('data-i18n');
      k.textContent = 'Jetzt sichern';
      if (!k.dataset.js) { k.dataset.js = '1'; k.removeAttribute('onclick'); k.onclick = zurBox; }
    }
    var g = document.querySelector('#dowTest .dt-gross');
    if (g) g.textContent = 'Jahresstart · −30 %';
    var kl = document.getElementById('dowTestKlein');
    /* Julia 16.12.: „den 139 Euro Preis durchstreichen und schöner machen, wie unser LINK“. */
    var klHtml = '<s class="js-alt">' + euro(J.monat.alt) + '</s> <b class="js-neu">' + euro(J.monat.preis) + '</b> (monatlich) · Start ab dem 02.01.2027';
    if (kl && kl.innerHTML !== klHtml) { stilLink(); kl.innerHTML = klHtml; }
    /* Julia 16.12.: „-30 % oben anzeigen“ - gross, ganz oben auf der Startseite. */
    var h1 = document.querySelector('.rhero h1');
    if (h1 && !document.getElementById('jsStempel')) {
      var st = document.createElement('style');
      st.textContent = '#jsStempel{display:inline-flex;align-items:center;gap:10px;margin:0 0 14px;padding:8px 18px 8px 10px;background:#D42A21;color:#fff;'
        + 'border:0;border-radius:999px;text-decoration:none;font-family:Inter,-apple-system,"Segoe UI",sans-serif;'
        + 'font-weight:700;font-size:15px;line-height:1}'
        + '#jsStempel .jss-z{background:#FFCE00;color:#14181B;border-radius:999px;padding:7px 12px;font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-weight:900;font-size:clamp(24px,3vw,32px);letter-spacing:-.02em}'
        + '@media(max-width:480px){#jsStempel{font-size:13.5px}}';
      document.head.appendChild(st);
      var a = document.createElement('a');
      a.id = 'jsStempel'; a.href = '/preise.html#jsBox';
      a.setAttribute('aria-label', 'Jahresstart: 30 Prozent Rabatt. Zu den Angeboten.');
      a.innerHTML = '<span class="jss-z">−30 %</span><span>Jahresstart</span>';
      a.onclick = function (e) { e.preventDefault(); zurBox(); };
      h1.parentNode.insertBefore(a, h1);
    }
    var lbl = document.getElementById('raLabel');
    if (lbl) { lbl.removeAttribute('data-i18n'); lbl.textContent = '🎉 Jahresstart · −30 %'; }
  }
  /* Preisseite, Julia 16.12.: Sprechclub zuerst, „Jetzt mitmachen“ oder
     darunter „3 Tage kostenlos testen“ (danach zum Normalpreis), kein
     Streichpreis, kein -30 %-Abzeichen. */
  /* Einheitlich mit Julias Linkseite: roter durchgestrichener Altpreis,
     fetter neuer Preis, Handschrift-Akzent, gelbe Pinsel-Unterstreichung. */
  function stilLink() {
    if (document.getElementById('js-link-stil')) return;
    var st = document.createElement('style'); st.id = 'js-link-stil';
    st.textContent = '.js-alt{color:#D42A21 !important;text-decoration:line-through !important;text-decoration-thickness:2px !important;font-weight:700}'
      + '#dowTestKlein{display:block !important;font-size:16px !important;color:#39424B !important;opacity:1 !important}#dowTestKlein .js-neu{color:#14181B;font-weight:800;font-size:19px}#dowTestKlein .js-alt{font-size:16px}'
      + '.k--sprech .preis{flex-wrap:wrap}'
      + '.k--sprech .preis .js-alt{font-family:"Cabinet Grotesk",Inter,sans-serif;font-size:30px;font-weight:800;letter-spacing:-1px;align-self:center}'
      + '.k--sprech .preis .je{font-size:17px}'
      + '.js-herz{font-family:"Caveat Brush",cursive;color:#D42A21;font-size:28px;line-height:1;margin:0 0 6px;transform:rotate(-2deg);transform-origin:left;display:inline-block}'
      + '.js-pinsel{display:inline-block;position:relative;isolation:isolate}'
      + '.js-pinsel::after{content:"";position:absolute;left:-4px;right:-6px;bottom:-4px;height:9px;border-radius:9px 4px 9px 5px;background:#FFCE00;transform:rotate(-1.5deg);z-index:-1}'
      + '.js-hinweis{font-weight:600;color:#14181B !important}.js-hinweis b{color:#D42A21}'
      + '@media(max-width:560px){.k--sprech .preis{gap:6px}.k--sprech .preis .zahl{font-size:50px !important}.k--sprech .preis .je{font-size:15px}.k--sprech .preis .js-alt{font-size:22px}.js-herz{font-size:24px}}';
    document.head.appendChild(st);
  }
  function karteUmbau() {
    var z = document.getElementById('pZahl'), k = document.getElementById('pKnopf');
    if (!z || !k) return;
    var halb = !!(window.TARIF && window.TARIF.gewaehlt && window.TARIF.gewaehlt.id === 'premium_6m');
    var t = halb ? J.halb : J.monat;
    function setz(id, txt) { var e = document.getElementById(id); if (e) { var c = e.firstChild; if (c && c.nodeType === 3 && e.children.length) c.nodeValue = txt; else e.textContent = txt; } }
    stilLink();
    var f = document.getElementById('pFahne'); if (f) f.style.display = 'none';
    var h2 = document.querySelector('.k--sprech h2');
    if (h2 && !document.getElementById('jsHerz')) {
      var herz = document.createElement('span'); herz.id = 'jsHerz'; herz.className = 'js-herz'; herz.textContent = 'Mein Herzstück ♥';
      h2.parentNode.insertBefore(herz, h2.previousElementSibling && h2.previousElementSibling.classList.contains('k-art') ? h2.previousElementSibling : h2);
      h2.innerHTML = '<span class="js-pinsel">' + h2.textContent + '</span>';
    }
    var w = document.getElementById('pAltWrap'); if (w) w.style.display = 'none';
    var alt = document.getElementById('jsAlt');
    if (!alt) { alt = document.createElement('s'); alt.id = 'jsAlt'; alt.className = 'js-alt'; z.parentNode.insertBefore(alt, z); }
    alt.textContent = euro(t.alt);
    setz('pZahl', euro(t.preis));
    var je = document.querySelector('#pZahl + .je'); if (je) je.textContent = halb ? '(für 6 Monate)' : '(monatlich)';
    var hw = document.getElementById('pHinweis');
    var hwH = '<b>−' + t.prozent + ' % Rabatt</b> bis zum 31.12. · Start ab dem 02.01.2027' + extraZeile(halb);
    if (hw && hw.innerHTML !== hwH) { hw.className = 'hinweis js-hinweis'; hw.innerHTML = hwH; }
    document.querySelectorAll('.tf-spar').forEach(function (e) { e.textContent = '−' + J.halb.prozent + ' %'; });
    k.textContent = 'Jetzt mitmachen';
    k.className = 'knopf rot puls';
    if (!k.dataset.js) { k.dataset.js = '1'; k.removeAttribute('onclick'); k.onclick = function () { var h = !!(window.TARIF && window.TARIF.gewaehlt && window.TARIF.gewaehlt.id === 'premium_6m'); kaufen(h ? J.halb.id : J.monat.id, true, k); }; }
    /* Zweiter Knopf: sofort starten zum Normalpreis (bis 27.12. mit 3 Tagen kostenlos). */
    var zwei = document.getElementById('jsZwei');
    if (!zwei) {
      zwei = document.createElement('button');
      zwei.id = 'jsZwei'; zwei.type = 'button'; zwei.className = 'knopf rand';
      zwei.style.cssText = 'margin-top:10px';
      zwei.onclick = function () { kaufen(J.monat.id, false, zwei); };
      k.parentNode.insertBefore(zwei, k.nextSibling);
    }
    /* Julia 16.12.: unter „Jetzt mitmachen“ klein „Rabattpreis bleibt für immer“. */
    if (!document.getElementById('jsNotiz1')) {
      var n1 = document.createElement('p'); n1.id = 'jsNotiz1'; n1.className = 'klein'; n1.style.margin = '6px 0 4px';
      n1.textContent = 'Rabattpreis bleibt für immer';
      k.parentNode.insertBefore(n1, zwei);
    }
    zwei.textContent = TEST ? '3 Tage kostenlos testen' : 'Heute schon starten';
    zwei.style.display = halb ? 'none' : '';
    setz('pKlein', halb ? 'eine Zahlung für 6 Monate' : '… und danach zum Normalpreis weitermachen');
  }
  /* Startseite, Abschnitt „Deine Mitgliedschaft“ und Endkarte. Julia 16.12.:
     „hier ist noch der alte Preis“ - wie auf der Preisseite. */
  var SCSS = '#mitgliedschaft .dpr-grid{grid-template-columns:1.25fr 1fr;max-width:900px;align-items:start;gap:22px}'
    + '#mitgliedschaft .dpr-hl{order:-1}'
    + '#mitgliedschaft .dpr-k:not(.dpr-hl){margin-top:28px}'
    + '#mitgliedschaft .dpr-k:not(.dpr-hl) .dpr-in{padding:16px 20px 20px}#mitgliedschaft .dpr-k:not(.dpr-hl) h3{font-size:28px}'
    + '#mitgliedschaft .dpr-k:not(.dpr-hl) .dpr-preis b{font-size:38px}#mitgliedschaft .dpr-k:not(.dpr-hl) .dow-bekommst li{font-size:14px}'
    + '#mitgliedschaft .dpr-in{padding:20px 22px 22px}'
    + '#mitgliedschaft .dpr-preis{flex-wrap:wrap}#mitgliedschaft .dpr-preis .js-alt{font-family:"Cabinet Grotesk",Inter,sans-serif;font-size:28px;font-weight:800;align-self:center}'
    + '#mitgliedschaft .dpr-hl .dpr-btn{margin-top:0}#mitgliedschaft .dpr-hl .dow-bekommst{margin-bottom:16px}'
    + '#jsHerzS::after{content:" \\2665"}'
    + '#mitgliedschaft .js-normal{font-size:13px;color:#5F6B76;text-align:center;margin:8px 0 0}'
    + '.dpr-btn.puls{animation:pPulsS 2.2s ease-in-out infinite}@keyframes pPulsS{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}'
    + '.ekarte #ekAlt{color:#D42A21 !important;text-decoration:line-through;text-decoration-thickness:2px;font-weight:800;margin-right:8px}'
    + '@media(max-width:760px){#mitgliedschaft .dpr-grid{grid-template-columns:1fr}#mitgliedschaft .dpr-k:not(.dpr-hl){margin-top:0}}'
    + '@media(prefers-reduced-motion:reduce){.dpr-btn.puls{animation:none}}';
  function startKarten() {
    var hl = document.querySelector('#mitgliedschaft .dpr-hl');
    if (hl) {
      stilLink();
      if (!document.getElementById('js-start-stil')) { var st = document.createElement('style'); st.id = 'js-start-stil'; st.textContent = SCSS; document.head.appendChild(st); }
      var h3 = hl.querySelector('h3');
      if (h3 && !document.getElementById('jsHerzS')) {
        var herz = document.createElement('span'); herz.id = 'jsHerzS'; herz.className = 'js-herz'; herz.textContent = 'Mein Herzstück';
        var art = hl.querySelector('.dpr-art'); (art || h3).parentNode.insertBefore(herz, art || h3);
        h3.innerHTML = '<span class="js-pinsel">' + h3.textContent + '</span>';
      }
      hl.querySelectorAll('.dow-bekommst li').forEach(function (li) { if (/Halbjahr 30/.test(li.textContent)) li.textContent = 'Im Halbjahr 50 % günstiger'; });
      var pr = hl.querySelector('.dpr-preis');
      if (pr && !pr.querySelector('.js-alt')) {
        var sAlt = document.createElement('s'); sAlt.className = 'js-alt'; sAlt.textContent = euro(J.monat.alt);
        pr.insertBefore(sAlt, pr.firstChild);
      }
      if (pr) { var b = pr.querySelector('b'); if (b) b.textContent = euro(J.monat.preis); var sp = pr.querySelector('span'); if (sp) sp.textContent = '(monatlich)'; }
      var f = document.getElementById('dprFein');
      var fH = '<b>−30 % Rabatt</b> bis zum 31.12. · Start ab dem 02.01.2027' + extraZeile(false);
      if (f && f.innerHTML !== fH) { f.className = 'dpr-fein js-hinweis'; f.innerHTML = fH; }
      var k = document.getElementById('dprSprech');
      if (k) {
        if (k.textContent !== 'Jetzt mitmachen') k.textContent = 'Jetzt mitmachen';
        k.classList.add('puls');
        if (!k.dataset.js) { k.dataset.js = '1'; k.removeAttribute('onclick'); k.onclick = function () { kaufen(J.monat.id, true, k); }; }
        if (!document.getElementById('jsZweiS')) {
          var z = document.createElement('button'); z.id = 'jsZweiS'; z.type = 'button'; z.className = 'dpr-btn rand';
          z.style.marginTop = '10px';
          z.textContent = TEST ? '3 Tage kostenlos testen' : 'Heute schon starten';
          z.onclick = function () { kaufen(J.monat.id, false, z); };
          var n = document.createElement('p'); n.className = 'js-normal'; n.textContent = '… und danach zum Normalpreis weitermachen';
          var n1 = document.createElement('p'); n1.className = 'js-normal'; n1.style.margin = '6px 0 0'; n1.textContent = 'Rabattpreis bleibt für immer';
          k.parentNode.insertBefore(n, k.nextSibling); k.parentNode.insertBefore(z, n); k.parentNode.insertBefore(n1, z);
        }
      }
    }
    /* Endkarte */
    /* Julia 16.12.: „wenn ich auf 6 Monate gehe zeigt es mir wieder 97 Euro“ -
       die Endkarte hat den Umschalter (tarif.js) nicht beachtet und immer das
       Monatsabo verkauft. Jetzt Preis, Text und Kasse nach der Wahl. */
    document.querySelectorAll('.tf-spar').forEach(function (e) { if (e.textContent !== '−' + J.halb.prozent + ' %') e.textContent = '−' + J.halb.prozent + ' %'; });
    var ekN = document.getElementById('ekNeu');
    if (ekN) {
      stilLink();
      var eh = istHalb(), et = eh ? J.halb : J.monat;
      var ekA = document.getElementById('ekAlt');
      if (ekA) { if (ekA.textContent !== euro(et.alt)) ekA.textContent = euro(et.alt); if (ekA.style.display) ekA.style.display = ''; }
      if (ekN.textContent !== euro(et.preis)) ekN.textContent = euro(et.preis);
      var ekT = document.querySelector('.ek-zahl i'); var tT = eh ? 'für 6 Monate' : 'im Monat';
      if (ekT && ekT.textContent !== tT) { ekT.removeAttribute('data-i18n'); ekT.textContent = tT; }
      var abr = document.querySelector('.ek-abr');
      var aT = eh ? '−50 % · Start ab dem 02.01.2027 · eine Zahlung für 6 Monate' : '−30 % · Start ab dem 02.01.2027 · monatlich kündbar';
      if (abr && abr.textContent !== aT) abr.textContent = aT;
      var ekK = document.getElementById('ekBtnK'); if (ekK && ekK.textContent !== 'Jetzt mitmachen') { ekK.removeAttribute('data-i18n'); ekK.textContent = 'Jetzt mitmachen'; }
      var ekB = document.querySelector('.ek-btn');
      if (ekB && !ekB.dataset.js) { ekB.dataset.js = '1'; ekB.removeAttribute('onclick'); ekB.onclick = function () { kaufen(istHalb() ? J.halb.id : J.monat.id, true, null); }; }
    }
  }
  function istHalb() { return !!(window.TARIF && window.TARIF.gewaehlt && window.TARIF.gewaehlt.id === 'premium_6m'); }
  /* Julia 16.12. (Marketing): Preis pro Tag, echte Platzzahl, echte Stimmen. */
  function proTag(halb) { return halb ? '2,29 €' : '3,23 €'; }   /* 97 € / 30 Tage, 417 € / 182 Tage */
  function extraZeile(halb) {
    var n = window.jsPlaetze || 0;
    return '<br><span class="js-tag">= nur ' + proTag(halb) + ' pro Tag fürs tägliche Sprechen</span>'
      + (n >= 10 ? '<br><span class="js-platz">🔥 Schon ' + n + ' Plätze zum Jahresstart vergeben</span>' : '');
  }
  if (!window.jsPlaetzeHolen) {
    window.jsPlaetzeHolen = true;
    try { fetch('/api/jahresstart-zahl').then(function (r) { return r.json(); }).then(function (j) { if (j && j.anzahl) { window.jsPlaetze = j.anzahl; try { umbau(); } catch (e) {} } }).catch(function () {}); } catch (e) {}
  }
  var STIMMEN = [
    'Die mündliche Prüfung fiel mir unglaublich leicht, und das vor allem dank deines Sprechclubs.',
    'Bei ihr fühlt man sich einfach wohl und gleichzeitig lernt man sehr viel.',
    'Die Stimmung ist sehr angenehm und die Zeit läuft sehr schnell.'
  ];
  function stimmenBlock() {
    if (document.getElementById('jsStimmen')) return;
    var nach = document.querySelector('.pakete') || document.querySelector('#mitgliedschaft .dpr-grid');
    if (!nach) return;
    if (!document.getElementById('js-stimmen-stil')) {
      var st = document.createElement('style'); st.id = 'js-stimmen-stil';
      st.textContent = '.js-tag{display:inline-block;margin-top:4px;font-size:13.5px;color:#39424B;font-weight:600}'
        + '.js-platz{display:inline-block;margin-top:4px;font-size:13.5px;color:#D42A21;font-weight:800}'
        + '#jsStimmen{max-width:900px;margin:26px auto 0;padding:0 16px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}'
        + '#jsStimmen figure{margin:0;background:#fff;border:1.5px solid #E6E9EC;border-radius:18px;padding:16px 18px;font-size:14.5px;line-height:1.5;color:#14181B}'
        + '#jsStimmen figure::before{content:"★★★★★";display:block;color:#F5B400;letter-spacing:2px;font-size:13px;margin-bottom:6px}'
        + '#jsStimmen figcaption{margin-top:8px;font-size:12.5px;color:#5F6B76}'
        + '@media(max-width:760px){#jsStimmen{grid-template-columns:1fr}}';
      document.head.appendChild(st);
    }
    var box = document.createElement('div'); box.id = 'jsStimmen';
    box.innerHTML = STIMMEN.map(function (t) { return '<figure>„' + t + '“<figcaption>Mitglied im Sprechclub</figcaption></figure>'; }).join('');
    nach.parentNode.insertBefore(box, nach.nextSibling);
  }
  function umbau() { startKarten(); heroUmbau(); karteUmbau(); stimmenBlock(); }

  function start() {
    bauen(); leiste(); umbau();
    setTimeout(function () { bauen(); leiste(); umbau(); }, 700);
    setTimeout(umbau, 2000);
    document.addEventListener('click', function () { setTimeout(umbau, 200); }, true);
    /* index.html schreibt die Klebeleiste spaeter selbst neu - nachziehen. */
    setInterval(function () { leiste(); startKarten(); }, 1000);
    if (location.hash === '#jsBox') setTimeout(function () {
      var b = document.getElementById('jsBox') || document.querySelector('.k--sprech'); if (b) b.scrollIntoView({ block: 'start' });
    }, 300);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
