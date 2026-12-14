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

   Ergänzt am selben Tag (Julia: „sobald man spricht oder passiv
   zuhört"): Jeder erkannte Satz wird über Daily an alle im Raum
   geschickt. Bei den Schülern zählen diese Wörter als PASSIV gehört
   (quelle 'live-hoeren') – auch am Handy, denn dort muss nichts
   erkannt, nur empfangen werden. Die Lehrkraft erkennt mit, speichert
   für sich selbst aber nichts.

   Nach außen:
     DowWortLive.start(mikroAn, {lehrer, teilen})
         mikroAn: function → true/false
         lehrer:  true = eigene Wörter nicht speichern, nur teilen
         teilen:  function(text) – schickt den Satz an den Raum
     DowWortLive.gehoert(text)    ein Satz von jemand anderem
     DowWortLive.stop()
   ============================================================ */
(function () {
  'use strict';
  if (window.DowWortLive) return;

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var erk = null, laeuft = false, aus = false, pannen = 0;
  var mikroAn = function () { return false; };
  var stapel = [], uhr = null, schild = null;
  var opt = {}, gehoertStapel = [], gehoertUhr = null;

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

  /* Was die anderen sagen: passiv, gesammelt alle 20 Sekunden */
  function gehoertSenden() {
    if (gehoertUhr) { clearTimeout(gehoertUhr); gehoertUhr = null; }
    if (!gehoertStapel.length || !window.sb || !window.sb.rpc) return;
    var text = gehoertStapel.join(' '); gehoertStapel = [];
    try {
      window.sb.rpc('wortschatz_merken', { p_text: text.slice(0, 5000), p_art: 'passiv', p_quelle: 'live-hoeren' })
        .then(function () {}, function () {});
    } catch (e) {}
  }
  function gehoert(text) {
    text = String(text || '').trim(); if (!text) return;
    gehoertStapel.push(text.slice(0, 1500));
    if (gehoertStapel.join(' ').length > 1500) gehoertSenden();
    else if (!gehoertUhr) gehoertUhr = setTimeout(gehoertSenden, 20000);
  }

  function zeigeSchild() {
    if (schild || !document.body) return;
    schild = document.createElement('button');
    schild.type = 'button';
    schild.title = 'Deine gesprochenen Wörter werden für „Mein Bereich“ gezählt. Es werden keine Sätze gespeichert. Klick = für diese Stunde aus.';
    if (opt.lehrer) schild.title = 'Was du sagst, wird bei deinen Schülern als gehört gezählt. Nur Wörter, keine Sätze. Klick = für diese Stunde aus.';
    schild.textContent = opt.lehrer ? '🎙️ Wörter zählen für die Klasse an' : '🎙️ Wörter zählen an';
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

  function start(fn, o) {
    if (o) opt = o;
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
          if (!t || !an) continue;
          if (!opt.lehrer) stapel.push(t);
          if (typeof opt.teilen === 'function') { try { opt.teilen(t); } catch (e) {} }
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
    gehoertSenden();
  }

  window.addEventListener('pagehide', function () { if (laeuft) stop(); gehoertSenden(); });
  window.DowWortLive = { start: start, stop: stop, gehoert: gehoert };
})();
