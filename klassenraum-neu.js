/* ============================================================
   klassenraum-neu.js – Begrüßung, Abschluss, Timer-Effekte (09.12.2026)
   Hängt sich nur an bestehende Funktionen (showFeedback) und Elemente
   (#timer-pill) an. Fehler hier dürfen den Unterricht nie stören:
   alles in try/catch.
   ============================================================ */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function vorname() { try { return String(window._meName || '').trim().split(/\s+/)[0] || ''; } catch (e) { return ''; } }
  var FARBEN = ['#14181B', '#D42A21', '#FFCE00', '#1B9BC0', '#0E6D85', '#E0A800'];

  function konfetti(n) {
    try {
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var box = document.createElement('div'); box.className = 'dn-konfetti';
      for (var i = 0; i < (n || 70); i++) {
        var p = document.createElement('i');
        p.style.left = Math.random() * 100 + '%';
        p.style.background = FARBEN[i % FARBEN.length];
        p.style.animationDelay = (Math.random() * .6) + 's';
        p.style.animationDuration = (2 + Math.random() * 1.5) + 's';
        box.appendChild(p);
      }
      document.body.appendChild(box);
      setTimeout(function () { box.remove(); }, 4500);
    } catch (e) {}
  }
  window.dnKonfetti = konfetti;

  /* 1) Begrüßung beim Reinkommen – einmal pro Stunde und Gerät */
  function hallo() {
    try {
      var p = new URLSearchParams(location.search), stunde = p.get('stunde') || '';
      var key = 'dn_hallo_' + stunde;
      if (stunde && sessionStorage.getItem(key)) return;
      if (stunde) sessionStorage.setItem(key, '1');
      var thema = p.get('titel') || '';
      var v = vorname();
      var el = document.createElement('div'); el.className = 'dn-hallo';
      el.innerHTML = '<div class="box"><div class="k">Live-Klassenzimmer</div>'
        + '<div class="t">' + (v ? 'Hallo, ' + esc(v) + '!' : 'Willkommen!') + '</div>'
        + '<div class="s">Schön, dass du da bist – los geht’s!</div>'
        + (thema ? '<div><span class="thema">' + esc(thema) + '</span></div>' : '') + '</div>';
      document.body.appendChild(el);
      setTimeout(function () { el.remove(); }, 3600);
    } catch (e) {}
  }
  /* Den Namen kennt die Seite erst nach dem Login – kurz warten (max. 4 s). */
  var versuche = 0;
  (function warte() {
    if (vorname() || versuche++ > 16) return hallo();
    setTimeout(warte, 250);
  })();

  /* 2) Abschluss: Danke-Karte über dem Mini-Feedback + Konfetti */
  try {
    var alt = window.showFeedback;
    if (typeof alt === 'function') {
      window.showFeedback = function () {
        try {
          var card = document.querySelector('#fb-overlay .fb-card');
          if (card && !card.querySelector('.dn-danke')) {
            var d = document.createElement('div'); d.className = 'dn-danke';
            var v = vorname();
            d.innerHTML = '<b>Danke fürs <span>Mitsprechen</span>' + (v ? ', ' + esc(v) : '') + '!</b>'
              + '<i>Jedes Wort zählt!</i><small>Deine Nachbereitung kommt gleich per Mail.</small>';
            card.insertBefore(d, card.firstChild);
          }
          konfetti(80);
        } catch (e) {}
        return alt.apply(this, arguments);
      };
    }
  } catch (e) {}

  /* 3) Redezeit-Timer: in den letzten 10 Sekunden ticken, am Ende Applaus */
  function timerBeobachten() {
    var t = document.getElementById('timer-pill');
    if (!t) return setTimeout(timerBeobachten, 1000);
    var warEnde = false;
    new MutationObserver(function () {
      try {
        var txt = t.textContent || '';
        var m = /(\d+):(\d{2})/.exec(txt) || /(\d+)\s*s/.exec(txt);
        var sek = m ? (m[2] !== undefined ? (+m[1] * 60 + +m[2]) : +m[1]) : null;
        t.classList.toggle('knapp', sek !== null && sek <= 10 && sek > 0 && !t.classList.contains('end'));
        var ende = t.classList.contains('end');
        if (ende && !warEnde && typeof window.floatReaction === 'function') {
          ['👏', '🎉', '👏', '⭐', '👏'].forEach(function (e, i) { setTimeout(function () { window.floatReaction(e); }, i * 180); });
        }
        warEnde = ende;
      } catch (e) {}
    }).observe(t, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', timerBeobachten); else timerBeobachten();
})();
