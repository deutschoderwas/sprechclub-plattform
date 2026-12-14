/* ============================================================
   wortschatz-live.js — aktive Wörter im Live-Unterricht zählen

   Julia, 14.12.2026: „Wir müssen Aktive und Passive Wörter zählen
   individuell … alles, was du gesagt hast und LIVE Unterricht (da
   muss auch LIVE mitverfolgt werden)."

   Was passiert:
   - Nur für Schüler, nur am Computer (am Handy würde die Sprach-
     erkennung dem Video-Anruf das Mikro wegnehmen).
   - Die Spracherkennung des Browsers hört auf das eigene Mikro mit.
     Gezählt wird nur, wenn das Mikro im Unterricht AN ist – was man
     stumm vor sich hin murmelt, zählt nicht.
   - Gespeichert werden keine Sätze, nur die einzelnen Wörter
     (Tabelle wortschatz, art 'aktiv', quelle 'live'), gesammelt alle
     20 Sekunden.
   - Ein kleines Schild unten links zeigt, dass mitgezählt wird.
     Ein Klick darauf schaltet es für diese Stunde ab.
   - Klappt etwas nicht (kein Chrome/Edge/Safari, Mikro verweigert),
     hört es still auf. Der Unterricht läuft immer weiter.

   Nach außen:
     DowWortLive.start(mikroAn)   mikroAn: function → true/false
     DowWortLive.stop()
   ============================================================ */
(function () {
  'use strict';
  if (window.DowWortLive) return;

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var erk = null, laeuft = false, aus = false, pannen = 0;
  var mikroAn = function () { return false; };
  var stapel = [], uhr = null, schild = null;

  function handy() {
    try { return window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(pointer: fine)').matches; }
    catch (e) { return false; }
  }

  function senden() {
    if (!stapel.length || !window.sb || !window.sb.rpc) return;
    var text = stapel.join(' '); stapel = [];
    try {
      window.sb.rpc('wortschatz_merken', { p_text: text.slice(0, 5000), p_art: 'aktiv', p_quelle: 'live' })
        .then(function () {}, function () {});
    } catch (e) {}
  }

  function zeigeSchild() {
    if (schild || !document.body) return;
    schild = document.createElement('button');
    schild.type = 'button';
    schild.title = 'Deine gesprochenen Wörter werden für „Mein Bereich“ gezählt. Es werden keine Sätze gespeichert. Klick = für diese Stunde aus.';
    schild.textContent = '🎙️ Wörter zählen an';
    schild.style.cssText = 'position:fixed;left:10px;bottom:10px;z-index:9999;border:1px solid rgba(0,0,0,.15);'
      + 'background:rgba(255,255,255,.92);color:#5F6B76;font:600 11px/1 Inter,system-ui,sans-serif;'
      + 'padding:6px 9px;border-radius:999px;cursor:pointer;opacity:.85';
    schild.onclick = function () { aus = true; stop(); schild.textContent = '🎙️ Wörter zählen aus'; setTimeout(function () { if (schild) { schild.remove(); schild = null; } }, 2500); };
    document.body.appendChild(schild);
  }

  function neu() {
    if (!laeuft || aus) return;
    try { erk.start(); } catch (e) {}
  }

  function start(fn) {
    if (!SR || handy() || aus) return false;
    if (typeof fn === 'function') mikroAn = fn;
    if (laeuft) return true;
    laeuft = true;
    if (!erk) {
      erk = new SR();
      erk.lang = 'de-DE';
      erk.continuous = true;
      erk.interimResults = false;
      erk.onresult = function (ev) {
        for (var i = ev.resultIndex; i < ev.results.length; i++) {
          if (!ev.results[i].isFinal) continue;
          var t = String(ev.results[i][0].transcript || '').trim();
          var an = false; try { an = !!mikroAn(); } catch (e) {}
          if (t && an) stapel.push(t);
        }
        if (stapel.join(' ').length > 1500) senden();
      };
      erk.onerror = function (ev) {
        var f = ev && ev.error;
        if (f === 'not-allowed' || f === 'service-not-allowed' || f === 'audio-capture') { aus = true; stop(); return; }
        pannen++;
      };
      erk.onend = function () {
        if (!laeuft || aus) return;
        if (pannen > 20) { stop(); return; }
        setTimeout(neu, pannen > 3 ? 3000 : 300);   /* Chrome beendet nach Pausen von selbst */
      };
    }
    neu();
    if (!uhr) uhr = setInterval(senden, 20000);
    zeigeSchild();
    return true;
  }

  function stop() {
    laeuft = false;
    try { if (erk) erk.stop(); } catch (e) {}
    if (uhr) { clearInterval(uhr); uhr = null; }
    if (schild && !aus) { schild.remove(); schild = null; }
    senden();
  }

  window.addEventListener('pagehide', function () { if (laeuft) stop(); });
  window.DowWortLive = { start: start, stop: stop };
})();
