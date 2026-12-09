/* ============================================================
   vokabel-reise.js — Dein Wortweg (08.12.2026)
   Julia: „vokabeltrainer könnte auch sowas beinhalten … man sieht
   den progress dann“ — Ich lerne → Ich verstehe → Ich spreche.

   Ergänzt den Vokabeltrainer (vokabeltrainer.js), ersetzt nichts:
   - Band „Dein Wortweg“ über den Wortkästen, drei Stationen mit Zahlen
       Ich lerne    = Kasten Frisch + Wackelig
       Ich verstehe = Kasten Sitzt + Fest
       Ich spreche  = Wörter, die jemand im Satz laut gesagt hat
   - Übung „Laut sagen“: 5 Sätze aus geübten Wörtern, Lücke im Satz,
     den ganzen Satz laut sagen. Spracherkennung prüft das Wort.
     Ohne Spracherkennung (z. B. Firefox): ehrlich selbst prüfen.
   Gesagte Sätze zählen auch bei „Wörter heute gesprochen“ mit.
   Speicher: localStorage dow_vok_gesagt {id: 'YYYY-MM-DD'} (pro Gerät).
   ============================================================ */
(function () {
  'use strict';
  var LS = 'dow_vok_gesagt';
  function heute() { return new Date().toISOString().slice(0, 10); }
  function gesagt() { try { return JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { return {}; } }
  function merkGesagt(id) { var g = gesagt(); g[id] = heute(); try { localStorage.setItem(LS, JSON.stringify(g)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function zahl(n, e, m) { return n + ' ' + (n === 1 ? e : m); }
  function woerterZaehlen(text) {
    var n = String(text).split(/\s+/).filter(function (w) { return /\p{L}/u.test(w); }).length;
    try { var k = 'dow_woerter_' + heute(); localStorage.setItem(k, String((+localStorage.getItem(k) || 0) + n)); } catch (e) {}
  }
  function wortRe(w) {
    w = String(w || '').trim(); if (!w) return null;
    var stamm = w.replace(/(en|er|es|em|e|n|s)$/i, ''); if (stamm.length < 3) stamm = w;
    return new RegExp('(^|[\\s(„"\'])(' + stamm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[a-zäöüß]{0,4})(?=[\\s.,!?;:)"„\']|$)', 'i');
  }
  function kannHoeren() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }

  /* ---------------- Stil ---------------- */
  function stil() {
    if (document.getElementById('vrStil')) return;
    var s = document.createElement('style'); s.id = 'vrStil';
    s.textContent = ''
      + '.vr-band{border:2px solid #14181B;border-radius:18px;background:#fff;box-shadow:4px 4px 0 #14181B;padding:18px 18px 16px;margin:0 0 22px}'
      + '.vr-band h3{margin:0 0 2px;font-family:"Cabinet Grotesk",system-ui,sans-serif;font-weight:800;font-size:1.25rem;color:#14181B}'
      + '.vr-band>p{margin:0 0 14px;color:#4a5157;font-size:.92rem}'
      + '.vr-weg{display:grid;grid-template-columns:1fr auto 1fr auto 1fr;align-items:stretch;gap:6px}'
      + '.vr-st{border:2px solid #14181B;border-radius:14px;padding:12px 10px 10px;text-align:center;background:var(--sb);position:relative}'
      + '.vr-st .ic{font-size:1.5rem;line-height:1}'
      + '.vr-st b{display:block;font-family:"Cabinet Grotesk",system-ui,sans-serif;font-weight:800;font-size:1rem;margin-top:4px;color:#14181B}'
      + '.vr-st .n{display:block;font-family:"Cabinet Grotesk",system-ui,sans-serif;font-weight:800;font-size:2rem;line-height:1.1;color:var(--sf)}'
      + '.vr-st .w{display:block;font-size:.78rem;color:#4a5157}'
      + '.vr-pf{align-self:center;font-weight:800;font-size:1.3rem;color:#14181B}'
      + '.vr-leiste{height:10px;border:2px solid #14181B;border-radius:99px;overflow:hidden;display:flex;margin:14px 0 6px;background:#f3f1ea}'
      + '.vr-leiste i{display:block;height:100%}'
      + '.vr-fuss{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-top:10px}'
      + '.vr-fuss span{font-size:.85rem;color:#4a5157}'
      + '.vr-los{border:2px solid #14181B;border-radius:12px;background:#D42A21;color:#fff;font-weight:800;padding:10px 16px;box-shadow:3px 3px 0 #14181B;cursor:pointer;font-size:.95rem}'
      + '.vr-los:disabled{background:#ccc;color:#666;cursor:default;box-shadow:none}'
      + '@media(max-width:560px){.vr-weg{grid-template-columns:1fr;gap:4px}.vr-pf{transform:rotate(90deg);justify-self:center;font-size:1rem}.vr-st{display:grid;grid-template-columns:auto 1fr auto;align-items:center;text-align:left;gap:10px}.vr-st b{margin:0}.vr-st .w{grid-column:2}.vr-st .n{grid-row:1/3;grid-column:3}.vr-st .ic{grid-row:1/3}}'
      /* Übung */
      + '.vr-hg{position:fixed;inset:0;background:rgba(20,24,27,.55);z-index:9998;display:flex;align-items:center;justify-content:center;padding:14px}'
      + '.vr-box{background:#FBF8F1;border:2px solid #14181B;border-radius:20px;box-shadow:6px 6px 0 #14181B;width:100%;max-width:560px;max-height:94vh;overflow:auto;padding:18px}'
      + '.vr-kopf{display:flex;align-items:center;gap:10px;margin-bottom:12px}'
      + '.vr-kopf .bar{flex:1;height:10px;border:2px solid #14181B;border-radius:99px;overflow:hidden;background:#fff}'
      + '.vr-kopf .bar i{display:block;height:100%;background:#1B9BC0}'
      + '.vr-x{border:2px solid #14181B;background:#fff;border-radius:10px;width:36px;height:36px;font-size:1.2rem;cursor:pointer}'
      + '.vr-karte{background:#fff;border:2px solid #14181B;border-radius:16px;padding:16px;text-align:center}'
      + '.vr-karte .vt-bild{margin:0 auto 10px}'
      + '.vr-auf{font-size:.8rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#0E6D85}'
      + '.vr-bed{margin:6px 0 2px;color:#4a5157;font-size:.95rem}'
      + '.vr-satz{font-family:"Cabinet Grotesk",system-ui,sans-serif;font-weight:700;font-size:1.3rem;line-height:1.4;margin:12px 0;color:#14181B}'
      + '.vr-satz u{text-decoration:none;display:inline-block;min-width:90px;border-bottom:3px solid #E0A800;color:#E0A800}'
      + '.vr-satz mark{background:#FFE58A;padding:0 3px;border-radius:4px}'
      + '.vr-knoepfe{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}'
      + '.vr-b{border:2px solid #14181B;border-radius:12px;background:#fff;font-weight:700;padding:9px 14px;cursor:pointer;font-size:.92rem}'
      + '.vr-b.p{background:#1B9BC0;color:#fff;box-shadow:3px 3px 0 #14181B}'
      + '.vr-b.hoert{background:#D42A21;color:#fff}'
      + '.vr-gehoert{min-height:1.4em;margin-top:10px;color:#4a5157;font-style:italic}'
      + '.vr-erg{margin-top:10px;font-weight:800}.vr-erg.g{color:#0E6D85}.vr-erg.s{color:#D42A21}'
      + '.vr-ende{text-align:center}.vr-ende .gr{font-size:2.6rem}.vr-ende h2{font-family:"Cabinet Grotesk",system-ui,sans-serif;margin:6px 0}';
    document.head.appendChild(s);
  }

  /* ---------------- Daten ---------------- */
  function stand(alle) {
    var g = gesagt(), s = { lerne: 0, verstehe: 0, spreche: 0, geuebt: 0 };
    alle.forEach(function (v) {
      if (g[v.id]) s.spreche++;
      if (!v.geuebt) return;
      s.geuebt++;
      if (v.k >= 3) s.verstehe++; else s.lerne++;
    });
    return s;
  }
  function kandidaten(alle) {
    var g = gesagt();
    var k = alle.filter(function (v) { return v.geuebt && v.luecke && v.bsp; });
    // zuerst, was schon sitzt aber noch nie laut gesagt wurde
    k.sort(function (a, b) { return ((g[a.id] ? 1 : 0) - (g[b.id] ? 1 : 0)) || (b.k - a.k) || (Math.random() - .5); });
    return k;
  }

  /* ---------------- Band ---------------- */
  function bandHtml(alle) {
    var s = stand(alle), kand = kandidaten(alle);
    var basis = Math.max(1, s.geuebt);
    var pL = Math.round(s.lerne / basis * 100), pV = Math.round(s.verstehe / basis * 100);
    var st = function (ic, nm, n, w, sb, sf) {
      return '<div class="vr-st" style="--sb:' + sb + ';--sf:' + sf + '"><span class="ic">' + ic + '</span><b>' + nm + '</b>'
        + '<span class="n">' + n + '</span><span class="w">' + w + '</span></div>';
    };
    return '<section class="vr-band" id="vrBand" lang="de"><h3>Dein Wortweg</h3>'
      + '<p>Jedes Wort geht drei Schritte – vom ersten Kennenlernen bis du es selbst laut sagst.</p>'
      + '<div class="vr-weg">'
      + st('📖', 'Ich lerne', s.lerne, 'gerade im Kopf', '#FFF6D6', '#8A6500')
      + '<span class="vr-pf" aria-hidden="true">→</span>'
      + st('💡', 'Ich verstehe', s.verstehe, 'sitzt fest', '#E3F4FA', '#0E6D85')
      + '<span class="vr-pf" aria-hidden="true">→</span>'
      + st('🗣️', 'Ich spreche', s.spreche, 'laut im Satz gesagt', '#FDE4E2', '#D42A21')
      + '</div>'
      + (s.geuebt ? '<div class="vr-leiste" title="Deine geübten Wörter"><i style="width:' + pL + '%;background:#E0A800"></i><i style="width:' + pV + '%;background:#1B9BC0"></i></div>' : '')
      + '<div class="vr-fuss"><span>' + (kand.length
          ? 'Sag fünf Sätze laut – so wird aus Verstehen Sprechen.'
          : 'Sobald du die ersten Wörter geübt hast, kannst du sie hier laut sagen.') + '</span>'
      + '<button class="vr-los" type="button" onclick="__vrStart()"' + (kand.length ? '' : ' disabled') + '>🎤 Laut sagen</button></div>'
      + '</section>';
  }
  function einsetzen() {
    var ziel = document.getElementById('v-vokabeln'); if (!ziel) return;
    var vp = ziel.querySelector('.vp'); if (!vp) return;
    if (!window.vokReise) return;
    var alle = window.vokReise(); if (!alle) return;
    var html = bandHtml(alle);
    var alt = document.getElementById('vrBand');
    if (alt && alt.__html === html) return;
    stil();
    var tmp = document.createElement('div'); tmp.innerHTML = html;
    var neu = tmp.firstChild; neu.__html = html;
    if (alt) { alt.replaceWith(neu); return; }
    var kaesten = vp.querySelector('.vp-kaesten');
    var sek = kaesten && kaesten.closest('section');
    if (sek) sek.parentNode.insertBefore(neu, sek);
    else { var held = vp.querySelector('.vp-heute'); if (held && held.nextSibling) vp.insertBefore(neu, held.nextSibling); else vp.appendChild(neu); }
  }
  var plan = null;
  function bald() { if (plan) return; plan = setTimeout(function () { plan = null; try { einsetzen(); } catch (e) {} }, 120); }
  function beobachten() {
    var ziel = document.getElementById('v-vokabeln');
    if (!ziel) { setTimeout(beobachten, 800); return; }
    new MutationObserver(function (m) {
      for (var i = 0; i < m.length; i++) { var t = m[i].target; if (t && t.closest && t.closest('#vrBand')) return; }
      bald();
    }).observe(ziel, { childList: true, subtree: true });
    bald();
  }

  /* ---------------- Übung „Laut sagen“ ---------------- */
  var R = null; // { liste, pos, gut }
  var SR = null;
  function srStop() { try { if (SR) SR.stop(); } catch (e) {} SR = null; }
  function zu() { srStop(); var h = document.getElementById('vrHg'); if (h) h.remove(); R = null; setTimeout(einsetzen, 50); }
  window.__vrZu = zu;

  window.__vrStart = function () {
    if (!window.vokReise) return;
    var alle = window.vokReise() || [];
    var k = kandidaten(alle).slice(0, 5);
    if (!k.length) return;
    stil();
    R = { liste: k, pos: 0, gut: 0 };
    var hg = document.createElement('div'); hg.className = 'vr-hg'; hg.id = 'vrHg';
    hg.innerHTML = '<div class="vr-box" role="dialog" aria-label="Laut sagen" lang="de"><div class="vr-kopf"><div class="bar"><i id="vrBar"></i></div>'
      + '<button class="vr-x" type="button" onclick="__vrZu()" aria-label="Schließen">×</button></div><div id="vrInhalt"></div></div>';
    hg.addEventListener('click', function (e) { if (e.target === hg) zu(); });
    document.body.appendChild(hg);
    karte();
  };

  function satzMitLuecke(v, zeigen) {
    var re = wortRe(v.wort);
    var s = esc(v.bsp);
    if (!re) return s;
    return s.replace(re, function (all, vor, w) { return vor + (zeigen ? '<mark>' + w + '</mark>' : '<u>&nbsp;</u>'); });
  }
  function karte() {
    var v = R.liste[R.pos];
    document.getElementById('vrBar').style.width = Math.round(R.pos / R.liste.length * 100) + '%';
    var hilfe = [v.bedeutung, v.tr].filter(Boolean).map(esc).join(' · ');
    document.getElementById('vrInhalt').innerHTML = '<div class="vr-karte">'
      + '<div class="vr-auf">Satz ' + (R.pos + 1) + ' von ' + R.liste.length + ' · Laut sagen</div>'
      + (v.bild || '')
      + (hilfe ? '<p class="vr-bed">' + hilfe + '</p>' : '')
      + '<div class="vr-satz" id="vrSatz">' + satzMitLuecke(v, false) + '</div>'
      + '<p style="margin:0;color:#4a5157;font-size:.9rem">Sag den <b>ganzen Satz</b> laut – mit dem fehlenden Wort.</p>'
      + '<div class="vr-knoepfe">'
      + (kannHoeren() ? '<button class="vr-b p" id="vrMic" type="button" onclick="__vrHoeren()">🎤 Jetzt sprechen</button>' : '')
      + '<button class="vr-b" type="button" onclick="__vrLoesung()">Lösung zeigen</button></div>'
      + '<div class="vr-gehoert" id="vrGehoert"></div><div id="vrErg"></div></div>';
  }
  function anhoeren(v) { try { if (window.sagen) window.sagen(v.bsp); } catch (e) {} }
  window.__vrAnhoeren = function () { if (R) anhoeren(R.liste[R.pos]); };

  function ergebnis(ok, text) {
    var v = R.liste[R.pos];
    srStop();
    document.getElementById('vrSatz').innerHTML = satzMitLuecke(v, true);
    if (ok) { R.gut++; merkGesagt(v.id); woerterZaehlen(text || v.bsp); }
    var letzte = R.pos >= R.liste.length - 1;
    document.getElementById('vrErg').innerHTML = '<div class="vr-erg ' + (ok ? 'g' : 's') + '">'
      + (ok ? '✓ Richtig gesagt: „' + esc(v.wort) + '“' : 'Das Wort war „' + esc(v.wort) + '“. Hör dir den Satz an und sag ihn noch einmal.') + '</div>'
      + '<div class="vr-knoepfe"><button class="vr-b" type="button" onclick="__vrAnhoeren()">🔊 Satz anhören</button>'
      + (!ok && kannHoeren() ? '<button class="vr-b" type="button" onclick="__vrNochmal()">Nochmal sprechen</button>' : '')
      + '<button class="vr-b p" type="button" onclick="__vrWeiter()">' + (letzte ? 'Fertig' : 'Weiter →') + '</button></div>';
    var m = document.getElementById('vrMic'); if (m) m.remove();
  }
  window.__vrNochmal = function () { karte(); setTimeout(window.__vrHoeren, 50); };
  window.__vrLoesung = function () {
    var v = R.liste[R.pos];
    srStop();
    document.getElementById('vrSatz').innerHTML = satzMitLuecke(v, true);
    anhoeren(v);
    document.getElementById('vrErg').innerHTML = '<p style="margin:10px 0 0">Sag den Satz jetzt laut nach. Hat es geklappt?</p>'
      + '<div class="vr-knoepfe"><button class="vr-b p" type="button" onclick="__vrSelbst(1)">Ja, gesagt ✓</button>'
      + '<button class="vr-b" type="button" onclick="__vrSelbst(0)">Noch nicht</button></div>';
    var m = document.getElementById('vrMic'); if (m) m.remove();
  };
  window.__vrSelbst = function (ok) {
    var v = R.liste[R.pos];
    if (ok) { R.gut++; merkGesagt(v.id); woerterZaehlen(v.bsp); }
    window.__vrWeiter();
  };
  window.__vrHoeren = function () {
    var K = window.SpeechRecognition || window.webkitSpeechRecognition;
    var btn = document.getElementById('vrMic'), box = document.getElementById('vrGehoert');
    if (!K || !btn) return;
    if (SR) { srStop(); return; }
    var r; try { r = new K(); } catch (e) { return; }
    r.lang = 'de-DE'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 3;
    SR = r; btn.classList.add('hoert'); btn.textContent = 'Ich höre zu …';
    var v = R.liste[R.pos], re = wortRe(v.wort), fertig = false, letzt = '';
    r.onresult = function (ev) {
      var t = '', treffer = false;
      for (var i = 0; i < ev.results.length; i++) {
        t += ev.results[i][0].transcript;
        for (var a = 0; a < ev.results[i].length; a++) if (re && re.test(' ' + ev.results[i][a].transcript + ' ')) treffer = true;
      }
      letzt = t; if (box) box.textContent = '„' + t + '“';
      if (treffer && !fertig) { fertig = true; ergebnis(true, t); }
    };
    r.onerror = function (e) {
      if (fertig) return; fertig = true; SR = null;
      if (box) box.textContent = (e && e.error === 'not-allowed')
        ? 'Das Mikrofon ist gesperrt. Erlaube es im Browser oder nutze „Lösung zeigen“.'
        : 'Ich habe nichts gehört. Tipp nochmal auf „Jetzt sprechen“.';
      if (btn) { btn.classList.remove('hoert'); btn.textContent = '🎤 Jetzt sprechen'; }
    };
    r.onend = function () {
      SR = null;
      if (fertig) return;
      if (letzt) { fertig = true; ergebnis(false, letzt); return; }
      if (btn) { btn.classList.remove('hoert'); btn.textContent = '🎤 Jetzt sprechen'; }
    };
    try { r.start(); } catch (e) { SR = null; }
  };
  window.__vrWeiter = function () {
    if (!R) return;
    R.pos++;
    if (R.pos < R.liste.length) { karte(); return; }
    document.getElementById('vrBar').style.width = '100%';
    var n = R.gut;
    document.getElementById('vrInhalt').innerHTML = '<div class="vr-karte vr-ende">'
      + '<div class="gr">' + (n >= 4 ? '🏆' : n >= 2 ? '🎉' : '💪') + '</div>'
      + '<h2>' + (n ? zahl(n, 'Satz', 'Sätze') + ' laut gesagt' : 'Gut, dass du es versucht hast') + '</h2>'
      + '<p>' + (n ? 'Diese Wörter stehen jetzt bei „Ich spreche“. Sie zählen auch bei deinen gesprochenen Wörtern.' : 'Hör dir die Sätze an und probier es gleich noch einmal.') + '</p>'
      + '<div class="vr-knoepfe"><button class="vr-b p" type="button" onclick="__vrZu();setTimeout(__vrStart,80)">Noch 5 Sätze</button>'
      + '<button class="vr-b" type="button" onclick="__vrZu()">Für heute reicht\'s</button></div></div>';
  };

  window.VOKREISE = { neu: einsetzen };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', beobachten); else beobachten();
})();
