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
  var CSS = ''
    + '.jsb{max-width:1040px;margin:0 auto 34px;padding:0 4px;font-family:Inter,-apple-system,"Segoe UI",sans-serif;color:#14181B;text-align:left}'
    + '.jsb *{box-sizing:border-box}'
    + '.jsb-kopf{text-align:center;margin:0 auto 20px;max-width:720px}'
    + '.jsb-fahne{display:inline-block;background:#FFCE00;color:#14181B;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;padding:6px 13px;border-radius:999px}'
    + '.jsb-kopf h3{font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-weight:900;font-size:clamp(26px,3.4vw,38px);line-height:1.1;letter-spacing:-.02em;margin:14px 0 8px;color:#14181B}'
    + '.jsb-kopf h3 b{color:#D42A21}'
    + '.jsb-kopf p{font-size:17px;line-height:1.55;margin:0;color:#39424B}'
    + '.jsb-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}'
    + '@media(max-width:760px){.jsb-grid{grid-template-columns:1fr}}'
    + '.jsb-k{background:#FFFDF7;border:1.5px solid #14181B;border-radius:20px;padding:22px 20px 20px;box-shadow:6px 6px 0 #14181B;display:flex;flex-direction:column}'
    + '.jsb-k--eins{border-top:7px solid #D42A21}'
    + '.jsb-k--zwei{border-top:7px solid #1B9BC0}'
    + '.jsb-nr{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#5F6B76}'
    + '.jsb-k h4{font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-weight:900;font-size:24px;line-height:1.15;margin:6px 0 8px;color:#14181B}'
    + '.jsb-k p.s{font-size:15.5px;line-height:1.55;margin:0 0 14px;color:#39424B}'
    + '.jsb-t{display:flex;flex-direction:column;gap:10px;margin-top:auto}'
    + '.jsb-z{border:1.5px solid rgba(20,24,27,.16);border-radius:14px;padding:12px 14px;background:#fff}'
    + '.jsb-p{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}'
    + '.jsb-p b{font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-size:28px;font-weight:900;color:#14181B}'
    + '.jsb-p s{color:#8A9099;font-size:16px}'
    + '.jsb-p i{font-style:normal;font-size:14px;color:#39424B}'
    + '.jsb-p em{font-style:normal;background:#FFCE00;color:#14181B;font-size:12px;font-weight:800;padding:3px 8px;border-radius:999px}'
    + '.jsb-klein{font-size:13px;line-height:1.5;color:#5F6B76;margin:6px 0 10px}'
    + '.jsb-knopf{display:block;width:100%;font:inherit;font-weight:800;font-size:16px;cursor:pointer;border:1.5px solid #14181B;border-radius:999px;padding:13px 16px;'
    + 'background:#D42A21;color:#fff;box-shadow:4px 4px 0 #14181B;transition:transform .15s,box-shadow .15s}'
    + '.jsb-knopf:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 #14181B}'
    + '.jsb-knopf.blau{background:#1B9BC0}'
    + '.jsb-knopf.hell{background:#fff;color:#14181B}'
    + '.jsb-knopf:disabled{opacity:.7;cursor:wait}';

  function zeile(preis, alt, takt, prozent, klein, knopfText, knopfKlasse, plan, js) {
    return '<div class="jsb-z"><div class="jsb-p"><b>' + preis + '</b>'
      + (alt ? '<s>' + alt + '</s>' : '') + '<i>' + takt + '</i>'
      + (prozent ? '<em>−' + prozent + ' %</em>' : '') + '</div>'
      + '<p class="jsb-klein">' + klein + '</p>'
      + '<button type="button" class="jsb-knopf ' + (knopfKlasse || '') + '" data-plan="' + plan + '" data-js="' + (js ? 1 : 0) + '">' + knopfText + '</button></div>';
  }

  function boxHtml() {
    var m = J.monat, h = J.halb;
    var eins = '<div class="jsb-k jsb-k--eins">'
      + '<span class="jsb-nr">Option 1 · Jahresstart</span>'
      + '<h4>Werde jetzt Club-Mitglied</h4>'
      + '<p class="s">…und starte sofort im neuen Jahr mit uns zu sprechen. Der Unterricht im Club beginnt am <b>' + J.startText + '</b>, und dein Rabatt bleibt dir <b>dauerhaft</b>.</p>'
      + '<div class="jsb-t">'
      + zeile(euro(m.preis), euro(m.alt), 'im Monat', m.prozent,
          'Heute zahlst du ' + euro(m.preis) + ', deine Mitgliedschaft startet am ' + J.startText + '. Nächste Abbuchung am ' + m.naechste + '. Monatlich kündbar.',
          'Jahresstart sichern', '', m.id, true)
      + zeile(euro(h.preis), euro(h.alt), 'für 6 Monate', h.prozent,
          'Eine Zahlung für 6 Monate ab dem ' + J.startText + ' (' + euro(h.preis / 6) + ' im Monat). Nächste Abbuchung am ' + h.naechste + '.',
          '6 Monate sichern', 'hell', h.id, true)
      + '</div></div>';
    var zwei = TEST
      ? '<div class="jsb-k jsb-k--zwei">'
        + '<span class="jsb-nr">Option 2 · Sofort starten</span>'
        + '<h4>Noch in diesem Jahr testen?</h4>'
        + '<p class="s">Du möchtest es noch in diesem Jahr testen und auch sofort starten? Dann kannst du <b>3 Tage kostenlos testen</b> und zum regulären Preis bleiben.</p>'
        + '<div class="jsb-t">'
        + zeile('0 €', '', 'die ersten 3 Tage', 0,
            'Danach 139 € im Monat. Wird nach 3 Tagen automatisch abgebucht. Vorher jederzeit kündbar.',
            '3 Tage kostenlos testen', 'blau', 'premium_month', false)
        + '</div></div>'
      : '<div class="jsb-k jsb-k--zwei">'
        + '<span class="jsb-nr">Option 2 · Sofort starten</span>'
        + '<h4>Lieber sofort loslegen?</h4>'
        + '<p class="s">Du möchtest nicht bis zum neuen Jahr warten? Dann starte noch heute zum regulären Preis.</p>'
        + '<div class="jsb-t">'
        + zeile('139 €', '', 'im Monat', 0, 'Ab heute dabei. Monatlich kündbar.', 'Sofort starten', 'blau', 'premium_month', false)
        + '</div></div>';
    return '<div class="jsb-kopf"><span class="jsb-fahne">Jahresstart · −30 %</span>'
      + '<h3>Neues Jahr, neues Glück mit der <b>deutschen Sprache</b></h3>'
      + '<p>Für den Jahresstart gebe ich euch <b>30 % Rabatt</b>, und ab dem <b>02.01.</b> starten wir mit dem Unterricht im Club. Du hast zwei Möglichkeiten:</p></div>'
      + '<div class="jsb-grid">' + eins + zwei + '</div>';
  }

  /* Wohin? Startseite: oben in den Preisbereich (#preise wandert ins
     Preise-Fenster mit). Preisseite: vor die Tarifkarten. */
  function ziel() {
    var kopf = document.querySelector('#preise .sec-head');
    if (kopf) return { el: kopf, wie: 'nach' };
    var k = document.querySelector('.k--sprech');
    if (k && k.parentNode) return { el: k.parentNode, wie: 'vor' };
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

  /* Klebeleiste unten (Startseite, Handy) auf den Jahresstart. tarif.js
     und index.html schreiben dort spaet ihren Text - darum nachsetzen. */
  function leiste() {
    var t = document.getElementById('kbxTitel'), x = document.getElementById('kbxText'), k = document.getElementById('kbxKnopf');
    if (t) { t.removeAttribute('data-i18n'); t.textContent = '🎉 Jahresstart · −30 %'; }
    if (x) { x.removeAttribute('data-i18n'); x.textContent = euro(J.monat.preis) + ' statt ' + euro(J.monat.alt) + ' im Monat · Start am 02.01.'; }
    if (k && !k.dataset.js) {
      k.dataset.js = '1'; k.removeAttribute('data-i18n');
      k.setAttribute('onclick', '');
      k.onclick = function () {
        try { if (typeof window.openPreise === 'function') return window.openPreise(); } catch (e) {}
        var b = document.getElementById('jsBox'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    }
    if (k) k.textContent = 'Zum Jahresstart';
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
      k.textContent = 'Jahresstart sichern · ' + euro(J.monat.preis);
      if (!k.dataset.js) { k.dataset.js = '1'; k.removeAttribute('onclick'); k.onclick = zurBox; }
    }
    var g = document.querySelector('#dowTest .dt-gross');
    if (g) g.textContent = 'Jahresstart · −30 %';
    var kl = document.getElementById('dowTestKlein');
    if (kl) kl.textContent = euro(J.monat.preis) + ' statt ' + euro(J.monat.alt) + ' im Monat · Start am 02.01. · '
      + (TEST ? 'oder jetzt 3 Tage kostenlos testen' : 'oder heute sofort starten');
    /* Julia 16.12.: „-30 % oben anzeigen“ - gross, ganz oben auf der Startseite. */
    var h1 = document.querySelector('.rhero h1');
    if (h1 && !document.getElementById('jsStempel')) {
      var st = document.createElement('style');
      st.textContent = '#jsStempel{display:inline-flex;align-items:center;gap:10px;margin:0 0 14px;padding:8px 18px 8px 10px;background:#D42A21;color:#fff;'
        + 'border:1.5px solid #14181B;border-radius:999px;box-shadow:4px 4px 0 #14181B;text-decoration:none;font-family:Inter,-apple-system,"Segoe UI",sans-serif;'
        + 'font-weight:800;font-size:15px;line-height:1;transform:rotate(-2deg);transition:transform .15s}'
        + '#jsStempel:hover{transform:rotate(0) translate(-1px,-1px)}'
        + '#jsStempel .jss-z{background:#FFCE00;color:#14181B;border-radius:999px;padding:7px 12px;font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-weight:900;font-size:clamp(24px,3vw,32px);letter-spacing:-.02em}'
        + '@media(max-width:480px){#jsStempel{font-size:13.5px}}';
      document.head.appendChild(st);
      var a = document.createElement('a');
      a.id = 'jsStempel'; a.href = '/preise.html#jsBox';
      a.setAttribute('aria-label', 'Jahresstart: 30 Prozent Rabatt. Zu den Angeboten.');
      a.innerHTML = '<span class="jss-z">−30 %</span><span>Jahresstart-Rabatt · ab 02.01.</span>';
      a.onclick = function (e) { e.preventDefault(); zurBox(); };
      h1.parentNode.insertBefore(a, h1);
    }
    var lbl = document.getElementById('raLabel');
    if (lbl) { lbl.removeAttribute('data-i18n'); lbl.textContent = '🎉 Jahresstart · −30 %'; }
  }
  function karteUmbau() {
    var z = document.getElementById('pZahl'), k = document.getElementById('pKnopf');
    if (!z || !k) return;
    var halb = !!(window.TARIF && window.TARIF.gewaehlt && window.TARIF.gewaehlt.id === 'premium_6m');
    var t = halb ? J.halb : J.monat;
    function setz(id, txt) { var e = document.getElementById(id); if (e) { var c = e.firstChild; if (c && c.nodeType === 3 && e.children.length) c.nodeValue = txt; else e.textContent = txt; } }
    setz('pFahne', 'Jahresstart · −' + t.prozent + ' %');
    var w = document.getElementById('pAltWrap'); if (w) w.style.display = '';
    setz('pAlt', euro(t.alt)); setz('pSpar', '−' + t.prozent + ' %');
    setz('pZahl', euro(t.preis));
    var je = document.querySelector('#pZahl + .je'); if (je) je.textContent = halb ? 'für 6 Monate' : 'im Monat';
    setz('pHinweis', 'Start am ' + J.startText + ' · Rabatt bleibt dauerhaft');
    /* Der Umschalter zeigt sonst -30 % beim Halbjahr (583 statt 834) - im Jahresstart sind es 50 %. */
    document.querySelectorAll('.tf-spar').forEach(function (e) { e.textContent = '−' + J.halb.prozent + ' %'; });
    k.textContent = halb ? '6 Monate sichern' : 'Jahresstart sichern';
    k.className = 'knopf rot';
    if (!k.dataset.js) { k.dataset.js = '1'; k.removeAttribute('onclick'); k.onclick = function () { var h = !!(window.TARIF && window.TARIF.gewaehlt && window.TARIF.gewaehlt.id === 'premium_6m'); kaufen(h ? J.halb.id : J.monat.id, true, k); }; }
    setz('pKlein', 'Heute zahlst du ' + euro(t.preis) + ', deine Mitgliedschaft startet am ' + J.startText + '. Nächste Abbuchung am ' + t.naechste + '.');
    if (!document.getElementById('jsOpt2')) {
      var o = document.createElement('button');
      o.type = 'button'; o.id = 'jsOpt2';
      o.style.cssText = 'display:block;margin:10px auto 0;background:none;border:0;font:inherit;font-weight:700;font-size:14.5px;color:#1B9BC0;cursor:pointer;text-decoration:underline';
      o.textContent = TEST ? 'Lieber noch dieses Jahr? 3 Tage kostenlos testen' : 'Lieber sofort starten? 139 € im Monat, ab heute';
      o.onclick = function () { kaufen('premium_month', false, null); };
      var kl = document.getElementById('pKlein'); if (kl && kl.parentNode) kl.parentNode.insertBefore(o, kl.nextSibling);
    }
  }
  function umbau() { heroUmbau(); karteUmbau(); }

  function start() {
    bauen(); leiste(); heroHinweis(); umbau();
    setTimeout(function () { bauen(); leiste(); heroHinweis(); umbau(); }, 700);
    setTimeout(umbau, 2000);
    document.addEventListener('click', function () { setTimeout(umbau, 200); }, true);
    /* index.html schreibt die Klebeleiste spaeter selbst neu - nachziehen. */
    var n = 0, iv = setInterval(function () { leiste(); if (++n > 12) clearInterval(iv); }, 1500);
    if (location.hash === '#jsBox') setTimeout(function () {
      var b = document.getElementById('jsBox'); if (b) b.scrollIntoView({ block: 'start' });
    }, 300);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
