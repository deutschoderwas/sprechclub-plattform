/* ============================================================
   bereich-weg.js — „Mein Bereich“: auf einen Blick sehen, wo man steht
   (Nachtschicht 08./09.12.2026)

   Julia: "Mein Bereich muss besser gemacht werden … man kann
   überhaupt nicht verstehen, wo man steht – irgendwie bildlich,
   übersichtlicher … Zeitstrahl oder so."

   Oben in „Mein Bereich“ stehen jetzt drei Bilder statt Listen:
     1. Dein Weg: die Niveau-Straße A1 → C2 mit „Du bist hier“,
        Start und Zielflagge, dazu Ziel-Datum und Tage bis dahin
     2. Deine Woche: Stunden im Sprechclub, gesprochene Wörter
        (7 Tage als Balken), gelesene Wörter
     3. Dein Zeitstrahl: was kommt (nächste Stunden, Ziel), Heute,
        was war (besuchte Stunden mit Thema, Meilensteine, Start)
   Darunter bleibt der bisherige Bereich (Reiter) unverändert.
   ============================================================ */
(function () {
  'use strict';
  if (window.BEREICHWEG) return;
  var NIV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var NAM = { A1: 'Anfang', A2: 'Grundlagen', B1: 'Selbstständig', B2: 'Sicher', C1: 'Fließend', C2: 'Fast wie Muttersprache' };
  function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function niv(x) { x = String(x || '').toUpperCase().slice(0, 2); return NIV.indexOf(x) >= 0 ? x : ''; }
  function tag(d) { return d.toISOString().slice(0, 10); }
  function ls(k) { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } }
  function datum(d, mitJahr) { return d.toLocaleDateString('de-DE', mitJahr ? { day: 'numeric', month: 'long', year: 'numeric' } : { weekday: 'short', day: 'numeric', month: 'long' }); }

  function daten() {
    var P = window.profile || {}, L = (window.LZ && LZ.data) || {};
    var jetzt = niv(P.stufe) || niv(P.level) || niv(L.start_niveau) || '';   // wie Geführter Kurs + Vokabeltrainer: stufe zuerst
    var start = niv(L.start_niveau) || jetzt;
    var ziel = niv(L.ziel_niveau) || niv(P.target_level) || '';
    var termin = L.termin ? new Date(L.termin) : null;
    var b = (window.bookings || []).filter(function (x) { return x.status === 'booked' && x.starts_at; });
    var now = Date.now();
    var ende = function (x) { return new Date(x.starts_at).getTime() + (x.duration_min || 60) * 60000; };
    var past = b.filter(function (x) { return ende(x) < now; }).sort(function (a, c) { return new Date(c.starts_at) - new Date(a.starts_at); });
    var kommt = b.filter(function (x) { return ende(x) >= now; }).sort(function (a, c) { return new Date(a.starts_at) - new Date(c.starts_at); });
    return { jetzt: jetzt, start: start, ziel: ziel, termin: termin, past: past, kommt: kommt, seit: window.user && window.user.created_at ? new Date(window.user.created_at) : null };
  }

  function stil() {
    if (document.getElementById('mwStil')) return;
    var s = document.createElement('style'); s.id = 'mwStil';
    s.textContent = [
      '#mwBox{display:grid;gap:18px;margin:0 0 22px}',
      '.mw-karte{background:#fff;border:1.5px solid #14181B;box-shadow:4px 4px 0 #14181B;border-radius:20px;padding:20px 22px}',
      '.mw-k{font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#1B9BC0;display:flex;align-items:center;gap:8px;margin:0 0 6px}',
      '.mw-k::before{content:"";width:20px;height:2px;background:#1B9BC0}',
      '.mw-h{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:clamp(24px,3.4vw,32px);line-height:1.1;margin:0 0 4px}',
      '.mw-h em{font-style:normal;color:#1B9BC0}',
      '.mw-p{color:#39424B;margin:0;font-size:15px}',
      /* Straße */
      '.mw-strasse{position:relative;margin:26px 4px 6px;height:118px}',
      '.mw-linie{position:absolute;left:4%;right:4%;top:62px;height:10px;border-radius:99px;background:#EDE7D9;border:1.5px solid #14181B}',
      '.mw-fuell{position:absolute;left:4%;top:62px;height:10px;border-radius:99px;background:repeating-linear-gradient(45deg,#1B9BC0 0 10px,#22AED6 10px 20px);border:1.5px solid #14181B;animation:mwFuell 1.2s cubic-bezier(.16,1,.3,1) both}',
      '@keyframes mwFuell{from{width:0}}',
      '.mw-st{position:absolute;top:52px;transform:translateX(-50%);text-align:center;width:70px}',
      '.mw-st i{display:block;width:30px;height:30px;margin:0 auto;border-radius:50%;background:#fff;border:1.5px solid #14181B;box-shadow:2px 2px 0 #14181B;font-style:normal;font-weight:900;font-size:11px;line-height:27px;font-family:"Cabinet Grotesk",Inter,sans-serif}',
      '.mw-st.geschafft i{background:#1B9BC0;color:#fff}',
      '.mw-st.hier i{background:#D42A21;color:#fff;transform:scale(1.25)}',
      '.mw-st.ziel i{background:#FFCE00}',
      '.mw-st small{display:block;font-size:11px;font-weight:700;color:#5F6B76;margin-top:8px;line-height:1.15}',
      '.mw-pin{position:absolute;top:0;transform:translateX(-50%);background:#D42A21;color:#fff;border:1.5px solid #14181B;box-shadow:2px 2px 0 #14181B;border-radius:12px;padding:5px 10px;font-weight:800;font-size:12.5px;white-space:nowrap;animation:mwHuepf 2.4s ease-in-out infinite}',
      '.mw-pin::after{content:"";position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);border:7px solid transparent;border-top-color:#14181B}',
      '@keyframes mwHuepf{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,-5px)}}',
      '.mw-flag{position:absolute;top:14px;transform:translateX(-30%);font-size:26px}',
      '.mw-weg-fuss{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}',
      '.mw-chip{border:1.5px solid #14181B;border-radius:99px;padding:6px 12px;font-weight:700;font-size:13px;background:#FAF6EC}',
      '.mw-chip b{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900}',
      '.mw-btn{border:1.5px solid #14181B;box-shadow:2px 2px 0 #14181B;border-radius:99px;padding:7px 14px;font:800 13px Inter,sans-serif;background:#fff;cursor:pointer;color:#14181B}',
      '.mw-btn.rot{background:#D42A21;color:#fff}',
      /* Woche */
      '.mw-woche{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:12px}',
      '.mw-w{border:1.5px solid #14181B;border-radius:16px;padding:14px 16px;background:#FAF6EC}',
      '.mw-w b{display:block;font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:34px;line-height:1}',
      '.mw-w span{font-size:13px;font-weight:700;color:#39424B}',
      '.mw-balken{display:flex;align-items:flex-end;gap:5px;height:46px;margin-top:10px}',
      '.mw-balken div{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;height:100%;justify-content:flex-end}',
      '.mw-balken i{display:block;width:100%;border-radius:4px 4px 0 0;background:#1B9BC0;min-height:3px;animation:mwWachs .8s cubic-bezier(.16,1,.3,1) both}',
      '.mw-balken i.heute{background:#D42A21}',
      '.mw-balken small{font-size:9.5px;font-weight:700;color:#5F6B76}',
      '@keyframes mwWachs{from{transform:scaleY(0);transform-origin:bottom}}',
      /* Zeitstrahl */
      '.mw-zeit{position:relative;margin:14px 0 0;padding-left:30px}',
      '.mw-zeit::before{content:"";position:absolute;left:10px;top:6px;bottom:6px;width:3px;border-radius:2px;background:#14181B}',
      '.mw-e{position:relative;padding:8px 0 14px}',
      '.mw-e::before{content:"";position:absolute;left:-27px;top:11px;width:15px;height:15px;border-radius:50%;background:#fff;border:2.5px solid #14181B}',
      '.mw-e.kommt::before{background:#FAF6EC;border-style:dashed}',
      '.mw-e.meilen::before{background:#FFCE00}',
      '.mw-e.ziel::before{background:#1B9BC0}',
      '.mw-e.heute::before{background:#D42A21;width:19px;height:19px;left:-29px;top:9px}',
      '.mw-e .d{font-size:12px;font-weight:800;color:#5F6B76;text-transform:uppercase;letter-spacing:.04em}',
      '.mw-e .t{font-weight:700;font-size:15.5px;color:#14181B}',
      '.mw-e .t em{font-style:normal;color:#5F6B76;font-weight:600}',
      '.mw-e.heute .t{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:20px;color:#D42A21}',
      '.mw-mehr{margin-left:-30px}',
      '@media(max-width:640px){.mw-woche{grid-template-columns:1fr}.mw-st{width:46px}.mw-st small{display:none}.mw-karte{padding:16px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function strasse(d) {
    var pos = function (n) { var i = NIV.indexOf(n); return 4 + (i < 0 ? 0 : i) * (92 / 5); };
    var hi = NIV.indexOf(d.jetzt), zi = NIV.indexOf(d.ziel);
    var h = '<div class="mw-strasse"><div class="mw-linie"></div>';
    if (hi >= 0) h += '<div class="mw-fuell" style="width:' + (pos(d.jetzt) - 4) + '%"></div>';
    NIV.forEach(function (n, i) {
      var k = i < hi ? 'geschafft' : (i === hi ? 'hier' : (i === zi ? 'ziel' : ''));
      h += '<div class="mw-st ' + k + '" style="left:' + pos(n) + '%"><i>' + n + '</i><small>' + NAM[n] + '</small></div>';
    });
    if (hi >= 0) h += '<div class="mw-pin" style="left:' + pos(d.jetzt) + '%">Du bist hier</div>';
    if (zi >= 0 && zi !== hi) h += '<div class="mw-flag" style="left:' + pos(d.ziel) + '%">🏁</div>';
    return h + '</div>';
  }

  function woche(d) {
    var heute = new Date(), tage = [], max = 1;
    for (var i = 6; i >= 0; i--) {
      var x = new Date(heute.getTime() - i * 86400000), k = tag(x);
      var w = ls('dow_woerter_' + k); if (w > max) max = w;
      tage.push({ k: k, w: w, l: x.toLocaleDateString('de-DE', { weekday: 'short' }).slice(0, 2), heute: i === 0 });
    }
    var summe = tage.reduce(function (a, t) { return a + t.w; }, 0);
    var gelesen = tage.reduce(function (a, t) { return a + ls('dow_gelesen_' + t.k); }, 0);
    var montag = new Date(heute); montag.setHours(0, 0, 0, 0); montag.setDate(montag.getDate() - ((montag.getDay() + 6) % 7));
    var std = d.past.filter(function (b) { return new Date(b.starts_at) >= montag; }).length;
    /* Julia: "weniger ist mehr – wir zeigen nur, was wir haben" */
    var k = [];
    k.push('<div class="mw-w"><b>' + std + '</b><span>' + (std === 1 ? 'Stunde' : 'Stunden') + ' im Sprechclub diese Woche</span></div>');
    if (summe) k.push('<div class="mw-w"><b>' + summe.toLocaleString('de-DE') + '</b><span>Wörter mit Amanda gesprochen</span>'
      + '<div class="mw-balken">' + tage.map(function (t) {
          return '<div><i class="' + (t.heute ? 'heute' : '') + '" style="height:' + Math.round(t.w / max * 100) + '%"></i><small>' + t.l + '</small></div>';
        }).join('') + '</div></div>');
    if (gelesen) k.push('<div class="mw-w"><b>' + gelesen.toLocaleString('de-DE') + '</b><span>Wörter gelesen</span></div>');
    return '<div class="mw-woche" style="grid-template-columns:repeat(' + k.length + ',1fr)">' + k.join('') + '</div>';
  }

  function zeitstrahl(d) {
    var e = [];
    if (d.ziel && d.termin) e.push({ c: 'ziel', d: datum(d.termin, true), t: '🏁 Dein Ziel: ' + d.ziel + ' erreichen' });
    d.kommt.slice(0, 3).reverse().forEach(function (b) {
      e.push({ c: 'kommt', d: datum(new Date(b.starts_at)) + ' · ' + new Date(b.starts_at).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
        t: 'Sprechclub: ' + (b.title || b.topic || 'Stunde') });
    });
    e.push({ c: 'heute', d: datum(new Date()), t: 'Heute' + (d.jetzt ? ' – du bist bei ' + d.jetzt : '') });
    var n = d.past.length;
    var meilen = { 1: 'Deine erste Stunde im Sprechclub 🎉', 5: '5 Stunden geschafft 🔥', 10: '10 Stunden – richtig dabei ⭐', 20: '20 Stunden – Sprechprofi 🏅', 50: '50 Stunden – Marathon 💎', 100: '100 Stunden 🏆' };
    d.past.slice(0, 8).forEach(function (b, i) {
      var nr = n - i;
      if (meilen[nr]) e.push({ c: 'meilen', d: datum(new Date(b.starts_at)), t: meilen[nr] });
      e.push({ c: '', d: datum(new Date(b.starts_at)), t: 'Sprechclub: ' + (b.title || b.topic || 'Stunde') + (b.level ? ' <em>· ' + E(b.level) + '</em>' : '') });
    });
    if (n > 8) e.push({ c: '', d: '', t: '<em>… und ' + (n - 8) + ' Stunden davor</em>' });
    if (d.seit) e.push({ c: 'meilen', d: datum(d.seit, true), t: 'Du bist dem deutschoderwas club beigetreten 💛' });
    return '<div class="mw-zeit">' + e.map(function (x) {
      return '<div class="mw-e ' + x.c + '">' + (x.d ? '<div class="d">' + E(x.d) + '</div>' : '') + '<div class="t">' + (x.t.indexOf('<em>') >= 0 ? x.t : E(x.t)) + '</div></div>';
    }).join('') + '</div>';
  }

  function zeichnen() {
    var v = document.getElementById('v-fortschritt'); if (!v) return;
    stil();
    var d = daten();
    var tage = d.termin ? Math.max(0, Math.ceil((d.termin - new Date()) / 86400000)) : null;
    var titel = d.jetzt
      ? 'Du bist bei <em>' + d.jetzt + '</em>' + (d.ziel && d.ziel !== d.jetzt ? (['A1','A2','B1','B2','C1','C2'].indexOf(d.ziel) < ['A1','A2','B1','B2','C1','C2'].indexOf(d.jetzt) ? ' – dein Ziel <em>' + d.ziel + '</em> hast du schon geschafft' : ' – dein Ziel ist <em>' + d.ziel + '</em>') : '') + '.'
      : 'Wo stehst du gerade?';
    var h = '<section class="mw-karte"><p class="mw-k">Dein Weg</p><h2 class="mw-h">' + titel + '</h2>'
      + '<p class="mw-p">' + (d.jetzt ? NAM[d.jetzt] + (d.ziel && d.ziel !== d.jetzt ? ' → ' + NAM[d.ziel] : '') : 'Trag dein Niveau unten ein oder mach den Niveau-Test – dann zeigen wir dir deinen Weg.') + '</p>'
      + strasse(d)
      + '<div class="mw-weg-fuss">'
      + (tage !== null ? '<span class="mw-chip">Noch <b>' + tage + '</b> Tage bis zum ' + datum(d.termin, true) + '</span>' : '')
      + '<span class="mw-chip"><b>' + d.past.length + '</b> Stunden im Sprechclub</span>'
      + '<button class="mw-btn" onclick="location.href=\'niveau-test-club.html\'">Niveau-Test machen</button>'
      + (window.LZ ? '<button class="mw-btn" onclick="LZ.starten(true)">Ziel ändern</button>' : '')
      + '</div></section>'
      + '<section class="mw-karte"><p class="mw-k">Deine Woche</p><h2 class="mw-h">Das hast du diese Woche geschafft</h2>' + woche(d) + '</section>'
      + '<section class="mw-karte"><p class="mw-k">Dein Zeitstrahl</p><h2 class="mw-h">Was kommt – und was du schon geschafft hast</h2>' + zeitstrahl(d) + '</section>';
    var box = document.getElementById('mwBox');
    if (!box) { box = document.createElement('div'); box.id = 'mwBox'; }
    box.innerHTML = h;
    if (v.firstChild !== box) v.insertBefore(box, v.firstChild);
  }

  /* Der alte Bereich zeichnet sich teils neu – dann wieder nach oben setzen */
  var obs = null;
  function beobachten() {
    var v = document.getElementById('v-fortschritt'); if (!v || obs) return;
    obs = new MutationObserver(function () { if (!document.getElementById('mwBox') || v.firstChild.id !== 'mwBox') { obs.disconnect(); zeichnen(); obs.observe(v, { childList: true }); } });
    obs.observe(v, { childList: true });
  }
  function wennDa() {
    if ((location.hash || '').replace('#', '') !== 'fortschritt') return;
    setTimeout(function () { zeichnen(); beobachten(); }, 200);
  }
  window.addEventListener('hashchange', wennDa);
  window.addEventListener('load', function () { setTimeout(wennDa, 600); });
  setTimeout(wennDa, 1200);
  window.BEREICHWEG = { zeichnen: zeichnen };
})();
