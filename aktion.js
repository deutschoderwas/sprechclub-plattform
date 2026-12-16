/* ============================================================
   aktion.js — die EINE Stelle fuer die Black Week

   Julia, 12.11.2026: "Wir muessen die Landingpage marketingtechnisch
   ready machen fuer Black Friday, es gibt 30% Rabatt auf den
   Monatspreis Premium" · "Bitte 99 € Rabattpreis" · "Wie bei unserem
   Fruehbucherrabatt, brauchen wir eine laufende Leiste, die darueber
   informiert und ein Pop Up Fenster".

   Was hier drinsteht:
     - wann die Aktion laeuft (Berliner Zeit)
     - was Premium dann kostet
     - die laufende Leiste oben
     - das Pop-up

   WARUM AN EINER STELLE: Beim letzten Mal stand dieselbe Rechnung in
   vier Dateien, und beim Abschalten wurde eine vergessen. Dann wirbt
   die Seite noch mit einem Preis, den die Kasse nicht mehr kennt.
   Hier steht sie einmal; api/_tueren.js haelt serverseitig dieselben
   Daten, weil der Browser nicht entscheiden darf, was etwas kostet.

   ABSCHALTEN muss niemand: Die Leiste und das Pop-up verschwinden am
   1. Dezember um 0 Uhr von selbst, und die Kasse nimmt ab derselben
   Sekunde wieder 139 €.
   ============================================================ */
(function () {
  'use strict';

  var A = {
    /* Montag 23.11. 0 Uhr bis Montag 1.12. 0 Uhr Berliner Zeit —
       also die ganze Black Week inklusive Cyber Monday.

       Julia, 20.11.2026: "oeffnen die Tueren schon ab dem 23.11 also
       Montag du kannst schon mal die laufende Leiste einblenden".
       Vorher war der Start der 24.11. */
    von:   Date.parse('2026-11-23T00:00:00+01:00'),
    bis:   Date.parse('2026-12-01T00:00:00+01:00'),
    /* Der Vorlauf: die Leiste laeuft schon, bevor die Tueren aufgehen.
       Sie kuendigt an und verkauft noch nichts - Preise, Kasse und
       Pop-up haengen weiter allein an von/bis. */
    vorlauf: Date.parse('2026-11-20T00:00:00+01:00'),
    preis: 97,      // Aktionspreis Premium im Monat
    alt:   139,     // regulaerer Preis seit 3.11.2026
    name:  'Black Week'
  };
  A.spart = A.alt - A.preis;                                   // 42 €
  /* Julia wollte zuerst 99 €. Das waeren 28,8 % gewesen - mit "30 %"
     zu werben, waere dann falsch und angreifbar. Bei 97 € sind es
     30,2 %: Die Aussage stimmt und ist sogar leicht untertrieben. */
  A.prozent = Math.floor((A.spart / A.alt) * 100);             // 30
  /* Vorschau fuer Julia (So 29.11.): mit ?vorschau=0112 an der Adresse
     sieht jede Seite so aus wie ab dem 1. Dezember. Nur die Anzeige -
     die Kasse entscheidet weiter selbst nach der echten Uhr. */
  var VORSCHAU = /[?&]vorschau=0112\b/.test(location.search);
  A.laeuft = function (jetzt) {
    if (VORSCHAU) return false;
    var t = jetzt || Date.now();
    return t >= A.von && t < A.bis;
  };
  /* Nur die Leiste, noch kein Angebot. */
  A.vorlaufLaeuft = function (jetzt) {
    if (VORSCHAU) return false;
    var t = jetzt || Date.now();
    return t >= A.vorlauf && t < A.von;
  };
  window.AKTION = A;

  /* ------------------------------------------------------------
     AB 1.12.2026: Sprechclub dauerhaft offen, 3 Tage kostenlos.
     Julia, 26.11.2026: "ab dem 01.12 den Sprechclub fuer 139 Euro
     wieder anbieten, definitiv offen lassen, aber dafuer 3 Tage
     kostenlos (nach 3 Tagen wird automatisch abgebucht). Das muss
     ganz klar vermerkt werden." - Halbjahr ebenso (21:41).
     Serverseitig dieselben Daten in api/_tueren.js.
     ------------------------------------------------------------ */
  var O = {
    ab: Date.parse('2026-12-10T00:00:00+01:00'),   /* Julia 30.11.: erst ab 10.12. */
    tage: 3,
    preis: 139,
    vorschau: VORSCHAU,
    knopf: '3 Tage kostenlos testen',
    /* Ueberall derselbe Satz direkt unter dem Knopf. */
    text: 'Danach 139 € im Monat. Wird nach 3 Tagen automatisch abgebucht. Vorher jederzeit kündbar.',
    /* Halbjahr ab 1.12.: 30 % weniger, 583 statt 834 (Julia 21:43). */
    preis6m: 583,
    alt6m: 834,
    text6m: 'Danach 583 € für 6 Monate. Wird nach 3 Tagen automatisch abgebucht. Vorher jederzeit kündbar.'
  };
  O.offen = function (jetzt) { return VORSCHAU || (jetzt || Date.now()) >= O.ab; };
  /* Julia 12.12.: Testphase nur bis einschliesslich 27.12. Ab 28.12. bleiben
     die Tueren offen, aber ohne kostenlose Phase (Kasse: api/_tueren.js
     TESTZEIT_BIS). Vorschau des Zustands danach: ?nachtest=1 */
  O.bis = Date.parse('2026-12-28T00:00:00+01:00');
  var NACHTEST = /[?&]nachtest=1/.test(location.search);
  O.test = function (jetzt) { return !NACHTEST && O.offen(jetzt) && (jetzt || Date.now()) < O.bis; };
  if (O.offen() && !O.test()) {
    O.tage = 0;
    O.knopf = 'Jetzt Mitglied werden';
    O.text = '139 € im Monat. Monatlich kündbar.';
    O.text6m = '583 € für 6 Monate. Verlängert sich automatisch, jederzeit kündbar.';
    /* Frage „Wie funktionieren die 3 Tage kostenlos?“ (preise.html) ausblenden */
    document.addEventListener('DOMContentLoaded', function () {
      var q = document.getElementById('faqTest'); if (q && q.closest) { var d = q.closest('details'); if (d) d.style.display = 'none'; }
    });
  }
  /* Fuer window.TUEREN_AUF: ein Zeitpunkt, ab dem die Tueren offen sind. */
  O.aufAb = function () { return VORSCHAU ? 1 : O.ab; };
  window.OFFEN = O;
  /* In der Vorschau darf niemand versehentlich zahlen: vor dem 1.12.
     wuerde die Kasse noch den Black-Week-Preis ohne Testzeit nehmen. */
  if (VORSCHAU && window.fetch && !window.fetch.vorschauSperre) {
    var echtFetch = window.fetch;
    window.fetch = function (u) {
      if (String(u || '').indexOf('create-checkout') >= 0) {
        try { alert('Vorschau: So sieht es ab dem 1. Dezember aus. Bezahlen geht in der Vorschau nicht.'); } catch (e) {}
        return Promise.resolve(new Response(JSON.stringify({ error: 'vorschau' }), { status: 200, headers: { 'Content-Type': 'application/json' } }));
      }
      return echtFetch.apply(this, arguments);
    };
    window.fetch.vorschauSperre = true;
  }

  /* Der Rabatt in der Form, die die Seiten schon kennen: dort steht
     ueberall "var PREIS = 139, RABATT = 0" - RABATT ist der
     Aktionspreis oder 0. */
  A.rabatt = function () { return A.laeuft() ? A.preis : 0; };
  A.preisJetzt = function () { return A.laeuft() ? A.preis : A.alt; };

  /* ------------------------------------------------------------
     JAHRESSTART 2027 (Julia, 16.12.2026): „Neues Jahr, neues Glück mit
     der Deutschen Sprache. Für den Jahresstart gebe ich euch 30% Rabatt
     und wir starten ab dem 02.01 den Unterricht im Club.“
     Zwei Optionen: 1. jetzt Mitglied werden, -30 % (Monat) bzw. -50 %
     (6 Monate), dauerhaft, Start und Laufzeit ab 02.01.2027.
     2. Sofort starten: 3 Tage kostenlos, danach regulärer Preis.
     Buchbar 17.12.2026 bis 01.01.2027 23:59. Kasse: api/_tueren.js
     (JAHRESSTART_*), Box + Kauf: jahresstart.js.
     Vorschau vor dem 17.12.: ?jahresstart=1 (nur Anzeige, die Kasse
     entscheidet nach der echten Uhr).
     ------------------------------------------------------------ */
  var JVOR = /[?&]jahresstart=1\b/.test(location.search);
  var J = {
    von: Date.parse('2026-12-16T00:00:00+01:00'),   /* Julia 16.12.: „ab JETZT“ */
    bis: Date.parse('2027-01-02T00:00:00+01:00'),
    startText: '02.01.2027',
    monat: { id: 'premium_month', alt: 139, preis: 97, prozent: 30, naechste: '02.02.2027' },
    halb:  { id: 'premium_6m', alt: 834, preis: 417, prozent: 50, naechste: '02.07.2027' }
  };
  J.laeuft = function (jetzt) { var t = jetzt || Date.now(); return JVOR || (t >= J.von && t < J.bis); };
  window.JAHRESSTART = J;

  /* Jahresstart-Zeile ganz oben. Julia 16.12.: erst „mach die laufende
     Leiste weg, das ist zu viel“, dann „schon hier oben eine Zeile, dass
     wir jetzt 30 % Rabatt anbieten“ - also statisch, im Stil der Linkseite
     (gelb, dunkle Schrift, -30 % rot). */
  (function jahresZeile() {
    if (!J.laeuft() || A.laeuft()) return;
    function bau() {
      if (document.getElementById('offen-leiste')) return;
      var st = document.createElement('style');
      st.textContent = '#offen-leiste{display:block;position:sticky;top:0;z-index:60;background:#FFCE00;color:#14181B;text-align:center;text-decoration:none;'
        + 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:15px;font-weight:600;line-height:1.3;padding:10px 14px;border-bottom:2px solid #14181B}'
        + '#offen-leiste .oz-rot{color:#D42A21;font-weight:800}'
        + '#offen-leiste .oz-los{font-weight:800;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px;white-space:nowrap}'
        + '#offen-leiste:hover .oz-los{color:#D42A21}'
        + '#offen-leiste .oz-kurz{display:none}'
        + '@media(max-width:640px){#offen-leiste{font-size:14px;padding:9px 10px}#offen-leiste .oz-lang{display:none}#offen-leiste .oz-kurz{display:inline}}';
      document.head.appendChild(st);
      var a = document.createElement('a');
      a.id = 'offen-leiste';
      a.href = '/preise.html';
      a.setAttribute('aria-label', 'Jahresstart: 30 Prozent Rabatt bis zum 31. Dezember, Start ab dem 2. Januar 2027. Jetzt Platz sichern.');
      /* Julia 16.12. (Marketing): Endspurt ab 29.12. - "Nur noch 3 Tage". */
      var rest = Math.ceil((Date.parse('2027-01-01T00:00:00+01:00') - Date.now()) / 86400000);
      /* 29.-31.12.: Nur noch 3/2 Tage, Letzter Tag. 01.01. (Kulanztag, buchbar bis 23:59): Nur noch heute. */
      var spurt = rest <= 0 ? 'Nur noch heute: ' : (rest === 1 ? 'Letzter Tag: ' : (rest <= 3 ? 'Nur noch ' + rest + ' Tage: ' : ''));
      a.innerHTML = (spurt ? '<b>' + spurt + '</b>' : '') + '<span class="oz-rot">−30 % Rabatt</span>'
        + (rest <= 0 ? '' : (spurt ? '<span class="oz-lang"> bis zum 31.12.</span>' : ' bis zum 31.12.'))
        + '<span class="oz-lang"> · Start ab dem 02.01.2027</span> · <span class="oz-los">Jetzt Platz sichern →</span>';
      a.addEventListener('click', function (e) {
        if (/preise/.test(location.pathname)) {
          var k = document.querySelector('.k--sprech');
          if (k) { e.preventDefault(); k.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        }
      });
      document.body.insertBefore(a, document.body.firstChild);
      /* Julia 16.12.: „Zeile bleibt auch wenn man scrollt“ - die Zeile klebt
         oben, eine klebende Navigation rutscht darunter, Anker landen frei. */
      var fest = document.createElement('style'); fest.id = 'oz-fest';
      fest.textContent = 'nav.nav{top:var(--ozH,0px) !important}'
        + 'html{scroll-padding-top:calc(var(--ozH,0px) + var(--ozNav,0px) + 12px)}';
      document.head.appendChild(fest);
      var masse = function () {
        var root = document.documentElement;
        root.style.setProperty('--ozH', a.offsetHeight + 'px');
        var n = document.querySelector('nav.nav');
        var klebt = n && /sticky|fixed/.test(getComputedStyle(n).position);
        root.style.setProperty('--ozNav', (klebt ? n.offsetHeight : 0) + 'px');
      };
      masse();
      window.addEventListener('resize', masse);
      window.addEventListener('load', masse);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bau); else bau();
  })();

  /* ---------- Laufende Leiste „Die Türen sind offen“ (ab 10.12.2026) ----------
     Julia, 09.12.2026: „rollende Leiste wie immer … werbetechnisch sichtbar
     machen, dass man 3 Tage kostenlos testen kann (bitte ganz wichtig
     vermerken, dass man kündigen muss, sonst wird ein Monatsabo daraus)“.
     10.12. Julia: Kündigungs-Hinweis raus – nur „Türen wieder geöffnet, 3 Tage kostenlos testen, jetzt anmelden, begrenzte Plätze“.
     Kein Countdown: die Anmeldung bleibt offen (Julia 16:33) – ein „noch X
     Tage“ wäre dann nicht wahr (irreführende Werbung). Läuft auf allen Seiten,
     die aktion.js laden; im Schülerbereich nicht. */
  (function offenLeiste() {
    if (!O.test() || A.laeuft() || J.laeuft()) return;   /* nur waehrend der Testphase (bis 27.12.); im Jahresstart laeuft die Jahresstart-Leiste */
    function bau() {
      if (document.getElementById('offen-leiste')) return;
      try { if (sessionStorage.getItem('dow_offen_leiste_zu') === '1') return; } catch (e) {}
      var st = document.createElement('style');
      st.textContent = '#offen-leiste{position:relative;z-index:60;background:#14181B;color:#fff;overflow:hidden;cursor:pointer;'
        + 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14.5px;line-height:1.2;border-bottom:3px solid #FFCE00}'
        + '#offen-leiste .ol-lauf{display:flex;width:max-content;animation:ol-scroll 42s linear infinite}'
        + '#offen-leiste:hover .ol-lauf{animation-play-state:paused}'
        + '#offen-leiste .ol-teil{display:flex;flex:0 0 auto;padding:11px 0}'
        + '#offen-leiste b{color:#FFCE00;font-weight:800}'
        + '#offen-leiste .ol-wichtig{background:#D42A21;color:#fff;border-radius:6px;padding:3px 8px;font-weight:800}'
        + '#offen-leiste .ol-pkt{padding:0 22px;white-space:nowrap;display:inline-flex;gap:8px;align-items:center}'
        + '#offen-leiste .ol-zu{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:#14181B;border:0;color:#fff;opacity:.7;font-size:19px;line-height:1;cursor:pointer;padding:6px 10px}'
        + '@keyframes ol-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}'
        + '@media (prefers-reduced-motion:reduce){#offen-leiste .ol-lauf{animation:none;flex-wrap:wrap;width:100%;justify-content:center}#offen-leiste .ol-teil:nth-child(2){display:none}}';
      document.head.appendChild(st);
      var p = [
        '<b>Die Türen sind wieder geöffnet!</b>',
        'Du kannst sogar <b>3 Tage kostenlos testen</b>',
        '<b>Jetzt anmelden</b> – begrenzte Plätze'
      ];
      var teil = '<span class="ol-teil">' + p.map(function (x) { return '<span class="ol-pkt">' + x + '</span>'; })
        .join('<span class="ol-pkt" aria-hidden="true">·</span>') + '<span class="ol-pkt" aria-hidden="true">·</span></span>';
      var bar = document.createElement('div');
      bar.id = 'offen-leiste';
      bar.setAttribute('role', 'button'); bar.setAttribute('tabindex', '0');
      bar.setAttribute('aria-label', 'Die Türen sind wieder geöffnet. Du kannst sogar 3 Tage kostenlos testen. Jetzt anmelden, begrenzte Plätze.');
      bar.innerHTML = '<div class="ol-lauf">' + teil + teil + '</div><button class="ol-zu" type="button" aria-label="Hinweis schließen">&times;</button>';
      bar.querySelector('.ol-zu').onclick = function (e) { e.stopPropagation(); bar.remove(); try { sessionStorage.setItem('dow_offen_leiste_zu', '1'); } catch (e2) {} };
      var hin = function () {
        try { if (typeof window.openPreise === 'function') return window.openPreise(); if (typeof window.zuPreisen === 'function') return window.zuPreisen(); } catch (e) {}
        location.href = '/preise';
      };
      bar.addEventListener('click', hin);
      bar.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hin(); } });
      document.body.insertBefore(bar, document.body.firstChild);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bau); else bau();
  })();

  if (!A.laeuft() && !A.vorlaufLaeuft()) return;

  /* ---------- Die Preise auf den Seiten ----------

     Auf index.html, club.html, preise.html und sprechclub.html steht
     139 € an insgesamt einem knappen Dutzend Stellen, jede von einer
     anderen Funktion gezeichnet. Sie alle einzeln umzubauen hiesse,
     vier gewachsene Seiten anzufassen und am 1. Dezember wieder
     zurueck - und genau dabei wird eine vergessen. Dann wirbt die
     Leiste mit 97 € und drei Zeilen tiefer steht 139 €.

     Darum hier: eine Stelle, die die bekannten Preisfelder nachtraegt,
     wenn es sie auf dieser Seite gibt. Was es nicht gibt, wird
     uebersprungen. Am 1. Dezember laeuft diese Funktion gar nicht erst,
     und jede Seite zeigt wieder ihren eigenen Preis. */
  function setzeText(el, text) {
    if (!el) return;
    /* Manche Preisfelder haben ein Kind (z. B. "<small>/ Monat</small>").
       Dann nur den Text davor ersetzen, sonst faellt das Kind weg. */
    var kind = el.firstChild;
    if (kind && kind.nodeType === 3) kind.nodeValue = text;
    else el.textContent = text;
  }
  function zeig(el, an) { if (el) el.style.display = an ? '' : 'none'; }

  /* Zu den Preisen. Auf der Startseite gibt es dafuer ein Fenster,
     sonst die Preisseite. */
  function zuDenPreisen() {
    try {
      if (typeof window.openPreise === 'function') return window.openPreise();
      if (typeof window.zuPreisen === 'function') return window.zuPreisen();
    } catch (e) {}
    location.href = '/preise';
  }

  /* Macht ein Element anklickbar - einmal, und mit Tastatur. */
  function klickbar(el, beschriftung) {
    if (!el || el.dataset.aktKlick) return;
    el.dataset.aktKlick = '1';
    el.style.cursor = 'pointer';
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    if (beschriftung) el.setAttribute('aria-label', beschriftung);
    el.addEventListener('click', zuDenPreisen);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zuDenPreisen(); }
    });
  }
  function $(id) { return document.getElementById(id); }

  function preiseSetzen() {
    if (!A.laeuft()) return;
    var p = A.preis + ' \u20ac', alt = A.alt + ' \u20ac';

    setzeText($('pZahl'), p);          // preise.html, club.html, sprechclub.html
    setzeText($('ekNeu'), p);          // index.html, Mitgliedschaftskarte
    setzeText($('hKnopfPreis'), p + ' im Monat');   // club.html, Hero-Knopf
    setzeText($('hChip'), A.prozent + ' % Black Week \u00b7 ' + p + ' im Monat');
    zeig($('hChip'), true);

    /* Streichpreis NUR dort, wo die Seite ihn nicht selbst zeichnet.

       Hier stand erst ein eigener Satz fuer #pAlt. Das war falsch:
       preise.html und sprechclub.html fuellen pAlt selbst, sobald
       RABATT gesetzt ist, und ihr CSS streicht das ganze Element durch.
       Mein Satz "statt 139 € im Monat" bekam dadurch einen roten Strich
       quer ueber alle Woerter. Gesehen habe ich das erst auf dem
       eigenen Bildschirmfoto - im Code sah es richtig aus.

       Also: pAlt, pSpar, pFahne und pHinweis gehoeren den Seiten. Hier
       bleibt nur, was keine Seite selbst rechnet. */
    var ekAlt = $('ekAlt');
    if (ekAlt) { ekAlt.textContent = alt; zeig(ekAlt, true); }

    /* Das Abzeichen oben auf der Preiskarte. Die Seite schreibt dort
       "Sprechclub laeuft" - richtig, aber in der Aktionswoche steht an
       der auffaelligsten Stelle der Karte dann nichts vom Rabatt.
       Nur der Text, nicht die Sichtbarkeit: ob die Fahne gezeigt wird,
       entscheidet weiter die Seite. */
    var fahne = $('pFahne');
    if (fahne) fahne.textContent = A.name + ' \u00b7 \u2212' + A.prozent + ' %';

    /* Die Klebeleiste unten auf der Startseite. Sie sagt sonst
       "die Anmeldung ist gerade geschlossen" - waehrend der Aktion ist
       das schlicht falsch, und zwar an der Stelle, die beim Scrollen
       immer mitlaeuft. */
    setzeText($('kbxTitel'), '\uD83D\uDC51 Sprechclub \u00b7 ' + A.name);
    setzeText($('kbxText'), A.prozent + ' % Rabatt \u00b7 ' + p + ' statt ' + alt + ' im Monat');
    setzeText($('raPreis'), p);

    /* Das Etikett daneben sagt sonst "Sprechclub · Fruehbucher" - das
       war die Oktober-Aktion und steht sonst mitten im Hero ueber dem
       Black-Week-Preis. Das data-i18n muss weg, sonst schreibt die
       Uebersetzung beim Sprachwechsel den alten Text zurueck.
       "Black Week" braucht keine Uebersetzung. */
    var lbl = $('raLabel');
    if (lbl && !lbl.dataset.aktion) {
      lbl.dataset.aktion = '1';
      lbl.removeAttribute('data-i18n');
      lbl.textContent = '\uD83D\uDC51 ' + A.name + ' \u00b7 \u2212' + A.prozent + ' %';
    }

    /* Und der Knopf daneben. Eine Leiste, die "30 % Rabatt" sagt und
       dann auf die Warteliste fuehrt, waere die teuerste Art, eine
       Aktion zu verschenken. */
    /* Das Preisschild im Hero - "Black Week - 30 %" und darunter der
       Preis. Julia, 23.11.2026: "auf den Black Week -30 % ganz am
       Anfang unter 'Deutsch sprechen lernt man nur durch Sprechen'
       auch anklickbar machen und man kommt direkt zu den Preisen."
       Es sieht aus wie ein Angebot, also muss es sich auch wie eines
       anfassen lassen. */
    var schild = $('raLabel') && $('raLabel').closest ? $('raLabel').closest('.rangebot') : null;
    klickbar(schild, 'Zu den Preisen');

    var kn = $('kbxKnopf');
    if (kn && !kn.dataset.aktion) {
      kn.dataset.aktion = '1';
      kn.textContent = 'F\u00fcr ' + p + ' dabei sein';
      kn.setAttribute('onclick', '');
      kn.onclick = function () {
        try {
          if (typeof window.premiumKaufen === 'function') return window.premiumKaufen();
          if (typeof window.buyPass === 'function') return window.buyPass('premium_month');
        } catch (e) {}
        location.href = '/preise';
      };
    }
  }

  /* Die Seiten zeichnen ihre Preise selbst, teils erst spaet. Darum
     mehrmals nachsetzen statt einmal zu hoffen. */
  function nachsetzen() {
    preiseSetzen();
    setTimeout(preiseSetzen, 300);
    setTimeout(preiseSetzen, 1500);
  }
  A.preiseSetzen = preiseSetzen;

  /* ---------- Die laufende Leiste ---------- */
  var CSS = ''
    + '#akt-leiste{position:relative;z-index:60;background:#1A1A1A;color:#fff;overflow:hidden;'
    + 'font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14.5px;line-height:1.2}'
    + '#akt-leiste .akt-lauf{display:flex;width:max-content;animation:akt-scroll 38s linear infinite}'
    + '#akt-leiste .akt-teil{display:flex;flex:0 0 auto;padding:11px 0}'
    + '#akt-leiste b{color:#FFCE00;font-weight:700}'
    + '#akt-leiste .akt-pkt{padding:0 26px;white-space:nowrap;display:inline-flex;gap:8px;align-items:center}'
    + '#akt-leiste .akt-zu{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:transparent;'
    + 'border:0;color:#fff;opacity:.55;font-size:19px;line-height:1;cursor:pointer;padding:6px 10px}'
    + '#akt-leiste .akt-zu:hover{opacity:1}'
    /* Die ganze Leiste ist anklickbar. Julia, 23.11.2026: "die Leiste
       die oben laeuft, da kann man draufklicken sowohl mobil als auch
       desktop und direkt zu den Preisen gelangen, wichtig." Sie wirbt
       mit einem Preis - dann muss sie auch dorthin fuehren. Das
       Kreuzchen zum Schliessen behaelt seinen eigenen Klick. */
    + '#akt-leiste{cursor:pointer}'
    + '#akt-leiste:hover .akt-pkt{opacity:.92}'
    + '#akt-leiste:focus-visible{outline:3px solid #FFCE00;outline-offset:-3px}'
    + '@keyframes akt-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}'
    + '@media (prefers-reduced-motion:reduce){#akt-leiste .akt-lauf{animation:none;justify-content:center;width:100%}'
    + '#akt-leiste .akt-teil:nth-child(2){display:none}}';

  function rest() {
    var ms = A.bis - Date.now();
    if (ms <= 0) return '';
    var tage = Math.floor(ms / 86400000);
    var std  = Math.floor((ms % 86400000) / 3600000);
    if (tage > 0) return 'nur noch ' + tage + (tage === 1 ? ' Tag' : ' Tage');
    if (std > 0)  return 'nur noch ' + std + (std === 1 ? ' Stunde' : ' Stunden');
    return 'letzte Stunde';
  }

  /* Im Vorlauf zaehlt die Leiste nicht herunter, sondern hin: nicht
     "nur noch", sondern "es geht los". */
  function bisAuf() {
    var ms = A.von - Date.now();
    if (ms <= 0) return '';
    var tage = Math.floor(ms / 86400000);
    var std  = Math.floor((ms % 86400000) / 3600000);
    if (tage > 1)   return 'in ' + tage + ' Tagen geht es los';
    if (tage === 1) return 'morgen geht es los';
    if (std > 1)    return 'in ' + std + ' Stunden geht es los';
    return 'heute Nacht geht es los';
  }

  function teil() {
    var p = (A.laeuft() ? [
      '🖤 <b>' + A.name + '</b> im Sprechclub',
      /* Julia, 23.11.2026: "Wir muessen in der Leiste ueberall
         Sprechclub hinschreiben und nicht Premium, weil es sonst
         Verwirrung gibt" - auf der Preisseite heisst der Tarif
         Sprechclub, "Premium" kennt nur der Code. */
      '<b>' + A.prozent + ' % Rabatt</b> auf den Sprechclub',
      'nur <b>' + A.preis + ' € statt ' + A.alt + ' €</b> im Monat',
      'du sparst <b>' + A.spart + ' € jeden Monat</b>',
      'der Preis bleibt dir <b>dauerhaft</b>',
      rest()
    ] : [
      '🖤 <b>' + A.name + '</b> im Sprechclub',
      'die T\u00fcren gehen auf: <b>Montag, 23. November</b>',
      '<b>' + A.prozent + ' % Rabatt</b> auf den Sprechclub',
      '<b>' + A.preis + ' € statt ' + A.alt + ' €</b> im Monat',
      'der Preis bleibt dir <b>dauerhaft</b>',
      bisAuf()
    ]).filter(Boolean);
    return '<span class="akt-teil">' + p.map(function (s) {
      return '<span class="akt-pkt">' + s + '</span>';
    }).join('<span class="akt-pkt" aria-hidden="true">·</span>') + '</span>';
  }

  function leisteBauen() {
    if (document.getElementById('akt-leiste')) return;
    try { if (sessionStorage.getItem('dow_akt_leiste_zu') === '1') return; } catch (e) {}

    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);

    var bar = document.createElement('div');
    bar.id = 'akt-leiste';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', A.laeuft()
      ? A.name + ': Sprechclub ' + A.preis + ' Euro statt ' + A.alt + ' Euro im Monat'
      : A.name + ' ab Montag, 23. November: Sprechclub ' + A.preis + ' Euro statt ' + A.alt + ' Euro im Monat');
    /* Zweimal derselbe Block: so laeuft der Text nahtlos weiter,
       statt am Ende eine Luecke zu zeigen. */
    bar.innerHTML = '<div class="akt-lauf">' + teil() + teil() + '</div>'
      + '<button class="akt-zu" type="button" aria-label="Hinweis schliessen">&times;</button>';
    bar.querySelector('.akt-zu').onclick = function (e) {
      e.stopPropagation();          /* nicht auch noch zu den Preisen */
      bar.remove();
      try { sessionStorage.setItem('dow_akt_leiste_zu', '1'); } catch (e2) {}
    };

    bar.addEventListener('click', zuDenPreisen);
    bar.setAttribute('role', 'button');
    bar.setAttribute('tabindex', '0');
    bar.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); zuDenPreisen(); }
    });
    document.body.insertBefore(bar, document.body.firstChild);

    /* Regelmaessig auffrischen, damit die Zeitangabe stimmt, wenn
       jemand die Seite lange offen liegen laesst. Alle fuenf Minuten
       statt stuendlich, weil die Leiste um Mitternacht vom "es geht
       los" auf das laufende Angebot umschaltet - und dann muessen auch
       die Preise auf der Seite nachgezogen werden. */
    var warVorlauf = !A.laeuft();
    setInterval(function () {
      if (!A.laeuft() && !A.vorlaufLaeuft()) { bar.remove(); return; }
      var l = bar.querySelector('.akt-lauf');
      if (l) l.innerHTML = teil() + teil();
      if (warVorlauf && A.laeuft()) {
        warVorlauf = false;
        /* Mitternacht. Die Tueren gehen auf - auch in einem Fenster,
           das seit gestern Abend offen liegt. Beide Riegel stehen dort
           noch auf "zu", und sie werden erst beim Klick gelesen, also
           reicht es, sie hier umzulegen. Liegt die Seite im
           Hintergrund, laden wir sie lieber ganz neu: dann stimmt
           auch alles andere, was beim Laden entschieden wurde. */
        try {
          window.PREMIUM_PAUSIERT = false;
          window.TUEREN_AUF = A.von;
        } catch (e) {}
        nachsetzen();
        if (document.visibilityState === 'hidden') {
          try { location.reload(); } catch (e) {}
        }
      }
    }, 300000);
  }

  function start() { leisteBauen(); nachsetzen(); }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
