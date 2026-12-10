/* ============================================================
   stimme-ueberall.js — Julias Stimme auf JEDER Seite

   09.12.2026, Julia: „Wir müssen auch etwas mit der Stimme machen,
   und zwar ÜBERALL auf der Plattform, egal wo eine Stimme benutzt
   wird. Die Stimme bin nicht ich – wir brauchen eine sehr
   realistische Stimme von mir.“

   WARUM ES DIESE DATEI GIBT
   Rund 250 Lektionsseiten sprechen mit der Vorlese-Stimme des
   Geräts (speechSynthesis) – das klingt nach Navi, nicht nach Julia.
   Statt 250 Dateien einzeln umzubauen, hängt sich diese Datei in
   speechSynthesis.speak() ein: Deutscher Text geht an /api/tts
   (Julias ElevenLabs-Stimme, ELEVEN_VOICE_JULIA in Vercel), wird
   dort einmal erzeugt und danach aus dem Cache abgespielt.
   Klappt das nicht (offline, Fehler, Limit), spricht wie bisher die
   Gerätestimme. Nichts geht kaputt.

   Die Seiten müssen nichts ändern. Die Datei wird geladen von:
   lektion-konto.js (lädt sie nach) und direkt per <script> auf den
   übrigen Seiten mit Vorlese-Funktion.

   Abschalten für eine Seite: window.DOW_GERAETESTIMME = true
   ============================================================ */
(function () {
  'use strict';
  /* 10.12.2026 Oskar: AUS, bis Julias Profi-Klon fertig ist. Die Datei war
     versehentlich schon live – mit der alten Stimme würde /api/tts tausende
     Sätze erzeugen und das ElevenLabs-Guthaben verbrauchen (Cache hängt an
     der Voice ID). Wenn der Klon da ist: AN = true und pushen. */
  var AN = false;
  if (!AN) return;
  if (window.__dowStimmeUeberall) return; window.__dowStimmeUeberall = true;
  var ss = window.speechSynthesis;
  if (!ss || !window.fetch || !window.Audio) return;
  /* /api/tts antwortet nur auf unseren eigenen Adressen */
  if (!/deutschoderwas|localhost|127\.0\.0\.1|vercel\.app/i.test(location.hostname)) return;

  var origSpeak = ss.speak.bind(ss), origCancel = ss.cancel.bind(ss);
  var URLS = {};          // Text|langsam -> mp3-Adresse (für diese Sitzung)
  var spielt = null;      // das gerade laufende Audio
  var nr = 0;             // jede neue Ausgabe bricht die vorige ab

  function feuern(u, typ) {
    try { var f = u['on' + typ]; if (typeof f === 'function') f.call(u, { type: typ, utterance: u }); } catch (e) {}
  }
  function stopp() { if (spielt) { try { spielt.pause(); } catch (e) {} spielt = null; } }

  function rolleVon(u) {
    /* Seiten können u.dowRolle setzen (z. B. 'mann' im Dialog), sonst spricht Julia */
    return u.dowRolle || 'julia';
  }

  function holen(text, langsam, rolle) {
    var k = text + '|' + (langsam ? 1 : 0) + '|' + rolle;
    if (URLS[k]) return Promise.resolve(URLS[k]);
    return fetch('/api/tts', { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ text: text, rolle: rolle, langsam: langsam }) })
      .then(function (r) { if (!r.ok) throw new Error('tts ' + r.status); return r.json(); })
      .then(function (j) { if (!j || !j.url) throw new Error('keine url'); URLS[k] = j.url; return j.url; });
  }

  ss.speak = function (u) {
    var text = String((u && u.text) || '').replace(/\s+/g, ' ').trim();
    var sprache = String((u && u.lang) || 'de-DE').toLowerCase();
    if (window.DOW_GERAETESTIMME || !text || sprache.indexOf('de') !== 0 || text.length > 800) return origSpeak(u);
    var meine = ++nr; stopp();
    holen(text, (u.rate || 1) < 0.9, rolleVon(u)).then(function (url) {
      if (meine !== nr) return;
      var a = new Audio(url); spielt = a;
      if (u.volume != null && u.volume < 1) a.volume = Math.max(0, u.volume);
      a.onplay = function () { feuern(u, 'start'); };
      a.onended = function () { if (spielt === a) spielt = null; feuern(u, 'end'); };
      a.onerror = function () { if (spielt === a) spielt = null; if (meine === nr) origSpeak(u); };
      var p = a.play(); if (p && p.catch) p.catch(function () { if (meine === nr) { spielt = null; origSpeak(u); } });
    }).catch(function () { if (meine === nr) origSpeak(u); });
  };

  ss.cancel = function () { nr++; stopp(); return origCancel(); };

  /* Für Seiten, die prüfen, ob gerade gesprochen wird */
  try {
    var desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(ss), 'speaking');
    if (desc && desc.get) Object.defineProperty(ss, 'speaking', { configurable: true,
      get: function () { return !!(spielt && !spielt.paused) || desc.get.call(ss); } });
  } catch (e) {}
})();
