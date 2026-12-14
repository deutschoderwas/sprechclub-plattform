/* ============================================================
   wort-zaehler.js — der Wortschatz zählt LIVE mit

   Julia, 14.12.2026: „Ich möchte, dass die Wörter hier vorne LIVE
   gezählt werden, sobald man spricht oder passiv zuhört."

   1) ZUHÖREN: Alles, was die Plattform auf Deutsch vorliest
      (speechSynthesis: Lektionen, Hörtexte, Vokabeln, Übungen), zählt
      als passiv gehört (Tabelle wortschatz, quelle 'hoeren'). Jedes
      Wort wird pro Seite nur einmal geschickt, gesammelt alle 15 s.
      Was Amanda sagt und was an der Tafel steht, zählt die Datenbank
      selbst (Trigger auf amanda_mitschrift). Den Live-Unterricht zählt
      wortschatz-live.js.

   2) ANZEIGE: Auf der Startseite steht unter der Begrüßung ein
      Zähler „aktiv · passiv“. Er hängt per Supabase Realtime an der
      Tabelle wortschatz: kommt irgendwo (auch in einem anderen Tab
      oder auf dem Handy) ein neues Wort dazu, zählt die Zahl sofort
      hoch.

   Nach außen:
     DowWortZaehler.einhaengen()        sucht #wzLive und füllt es
     DowWortZaehler.merken(text, art, quelle)
   ============================================================ */
(function () {
  'use strict';
  if (window.DowWortZaehler) return;

  function client() { return window.sb && window.sb.rpc ? window.sb : null; }

  /* ---------- 1. Zuhören: Vorlese-Stimme mitzählen ---------- */
  var gehoert = {}, stapel = [], uhr = null;

  function woerter(text) {
    return String(text || '').toLowerCase().match(/[a-zäöüß]{2,40}/g) || [];
  }
  function sammeln(text) {
    var neu = woerter(text).filter(function (w) { if (gehoert[w]) return false; gehoert[w] = 1; return true; });
    if (!neu.length) return;
    stapel = stapel.concat(neu);
    if (!uhr) uhr = setTimeout(abschicken, 15000);
    if (stapel.length > 400) abschicken();
  }
  function abschicken() {
    if (uhr) { clearTimeout(uhr); uhr = null; }
    if (!stapel.length) return;
    var c = client(); if (!c) { uhr = setTimeout(abschicken, 15000); return; }
    var text = stapel.join(' '); stapel = [];
    merken(text, 'passiv', 'hoeren');
  }
  function merken(text, art, quelle) {
    var c = client(); if (!c || !text) return;
    try { c.rpc('wortschatz_merken', { p_text: String(text).slice(0, 5000), p_art: art, p_quelle: quelle }).then(function () {}, function () {}); } catch (e) {}
  }
  window.addEventListener('pagehide', abschicken);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') abschicken(); });

  /* speechSynthesis.speak umhüllen. stimme-ueberall.js ersetzt speak
     später vielleicht noch einmal – deshalb ein Setter, der auch jede
     spätere Fassung wieder umhüllt. */
  (function () {
    var ss = window.speechSynthesis; if (!ss) return;
    function huelle(f) {
      if (!f || f.__wz) return f;
      var h = function (u) {
        try {
          var sp = String((u && u.lang) || 'de').toLowerCase();
          if (sp.indexOf('de') === 0 && u && u.text) sammeln(u.text);
        } catch (e) {}
        return f.apply(ss, arguments);
      };
      h.__wz = true; return h;
    }
    try {
      var jetzt = huelle(ss.speak);
      Object.defineProperty(ss, 'speak', { configurable: true,
        get: function () { return jetzt; },
        set: function (f) { jetzt = huelle(f); } });
    } catch (e) {}
  })();

  /* ---------- 2. Der Live-Zähler auf der Startseite ---------- */
  var stand = null, kanal = null, holenUhr = null, uid = null;

  function stil() {
    if (document.getElementById('wzStil')) return;
    var s = document.createElement('style'); s.id = 'wzStil';
    s.textContent =
      '.wz{display:inline-flex;align-items:center;gap:14px;margin-top:12px;padding:8px 14px 8px 12px;'
      + 'background:#fff;border:1px solid #E3E8EA;border-radius:12px;font-size:13px;color:#5A6B72;line-height:1.2}'
      + '.wz .live{display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;letter-spacing:.08em;'
      +   'text-transform:uppercase;color:#0E6D85}'
      + '.wz .live i{width:7px;height:7px;border-radius:50%;background:#B8C4C8;display:block}'
      + '.wz.an .live i{background:#1FA67A;box-shadow:0 0 0 0 rgba(31,166,122,.45);animation:wzPuls 2.4s ease-out infinite}'
      + '@keyframes wzPuls{0%{box-shadow:0 0 0 0 rgba(31,166,122,.45)}70%{box-shadow:0 0 0 7px rgba(31,166,122,0)}100%{box-shadow:0 0 0 0 rgba(31,166,122,0)}}'
      + '.wz .tr{width:1px;height:18px;background:#E3E8EA}'
      + '.wz .zl{display:inline-flex;align-items:baseline;gap:5px;position:relative;cursor:default}'
      + '.wz b{font-family:"Space Grotesk",system-ui,sans-serif;font-size:17px;font-weight:700;color:#14181B;'
      +   'font-variant-numeric:tabular-nums;letter-spacing:-.01em}'
      + '.wz .plus{position:absolute;left:100%;top:-10px;margin-left:2px;font-size:11px;font-weight:700;color:#1FA67A;'
      +   'opacity:0;transform:translateY(4px);transition:opacity .25s,transform .25s;pointer-events:none;white-space:nowrap}'
      + '.wz .plus.zeig{opacity:1;transform:translateY(0)}'
      + '.wz button{border:0;background:none;padding:0;font:inherit;font-size:12.5px;font-weight:600;color:#0E6D85;cursor:pointer}'
      + '.wz button:hover{text-decoration:underline;text-underline-offset:3px}'
      + '@media(max-width:560px){.wz{gap:10px;padding:7px 11px;flex-wrap:wrap}.wz .mehr{display:none}}'
      + '@media (prefers-reduced-motion: reduce){.wz.an .live i{animation:none}.wz .plus{transition:none}}';
    document.head.appendChild(s);
  }

  function zahl(n) { return Number(n || 0).toLocaleString('de-DE'); }

  function zeichnen(box) {
    box.innerHTML = '<div class="wz" role="status" aria-live="polite" title="Dein Wortschatz zählt live mit: was du sagst oder schreibst (aktiv) und was du hörst, liest oder lernst (passiv).">'
      + '<span class="live"><i></i>Live</span>'
      + '<span class="zl" data-art="aktiv"><b>–</b> aktiv<span class="plus"></span></span>'
      + '<span class="tr"></span>'
      + '<span class="zl" data-art="passiv"><b>–</b> passiv<span class="plus"></span></span>'
      + '<button type="button" class="mehr" onclick="go(\'fortschritt\')">Wortschatz ansehen →</button>'
      + '</div>';
    if (stand) setzen(stand, null);
    if (kanal) box.querySelector('.wz').classList.add('an');
  }

  /* Zahl von alt nach neu hochzählen lassen, dazu ein kurzes „+3“. */
  function hochzaehlen(el, von, bis) {
    if (!el) return;
    var t0 = null, dauer = Math.min(900, 250 + (bis - von) * 40);
    function schritt(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dauer), e = 1 - Math.pow(1 - p, 3);
      el.textContent = zahl(Math.round(von + (bis - von) * e));
      if (p < 1) requestAnimationFrame(schritt);
    }
    if (window.requestAnimationFrame && bis > von) requestAnimationFrame(schritt); else el.textContent = zahl(bis);
  }
  function setzen(neu, alt) {
    ['aktiv', 'passiv'].forEach(function (art) {
      var zl = document.querySelector('#wzLive .zl[data-art="' + art + '"]'); if (!zl) return;
      var b = zl.querySelector('b'), plus = zl.querySelector('.plus');
      var n = Number(neu[art] || 0), a = alt ? Number(alt[art] || 0) : n;
      if (alt && n > a) {
        hochzaehlen(b, a, n);
        plus.textContent = '+' + zahl(n - a);
        plus.classList.add('zeig');
        clearTimeout(plus.__u); plus.__u = setTimeout(function () { plus.classList.remove('zeig'); }, 2200);
      } else b.textContent = zahl(n);
    });
  }

  function holen() {
    var c = client(); if (!c) return;
    c.rpc('wortschatz_zahlen').then(function (r) {
      var z = r && r.data && (Array.isArray(r.data) ? r.data[0] : r.data);
      if (!z) return;
      var alt = stand; stand = { aktiv: Number(z.aktiv || 0), passiv: Number(z.passiv || 0) };
      setzen(stand, alt);
    }, function () {});
  }
  function baldHolen() { clearTimeout(holenUhr); holenUhr = setTimeout(holen, 700); }

  function lauschen() {
    var c = client(); if (!c || kanal || !c.channel) return;
    var weiter = function (id) {
      if (!id || kanal) return; uid = id;
      try {
        kanal = c.channel('wortzaehler-' + id)
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'wortschatz', filter: 'user_id=eq.' + id }, baldHolen)
          .subscribe(function (st) {
            var w = document.querySelector('#wzLive .wz');
            if (w) w.classList.toggle('an', st === 'SUBSCRIBED');
          });
      } catch (e) { kanal = null; }
    };
    var u = window.user && window.user.id;
    if (u) weiter(u);
    else if (c.auth && c.auth.getUser) c.auth.getUser().then(function (r) { weiter(r && r.data && r.data.user && r.data.user.id); }, function () {});
  }

  function einhaengen() {
    var box = document.getElementById('wzLive'); if (!box) return;
    stil(); zeichnen(box); holen(); lauschen();
  }

  /* Zurück im Tab: einmal frisch holen (falls Realtime kurz weg war). */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && document.getElementById('wzLive')) holen();
  });

  window.DowWortZaehler = { einhaengen: einhaengen, merken: merken, neuLaden: holen };
  /* Falls die Startseite schon gezeichnet war, bevor diese Datei kam */
  setTimeout(function () { var b = document.getElementById('wzLive'); if (b && !b.firstChild) einhaengen(); }, 0);
})();
