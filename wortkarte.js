/* ============================================================
   wortkarte.js — auf ein Wort tippen, alles darüber sehen
   (08.12.2026, Julia: "Wörter erkennen, Übersetzungen machen")

   Ein Baustein für überall: Amanda, Lesen, Sehen, Lektionen.
     WortKarte.text(satz)           -> HTML, jedes Wort anklickbar
     WortKarte.oeffnen(wort, satz, ankerElement)
   Klick auf ein Wort mit class="wk-w" öffnet die Karte von selbst.

   Inhalt: Wort mit Artikel, Anhören, Wortart, Grammatik-Info,
   Bedeutung auf einfachem Deutsch, darunter die Übersetzung in
   die Muttersprache (Deutsch bleibt vorn), Beispiel, Wortfamilie,
   Merken -> Vokabeltrainer.
   Jede Antwort wird im Browser gemerkt (gleiches Wort im gleichen
   Satz kostet nur einmal).
   ============================================================ */
(function () {
  'use strict';
  if (window.WortKarte) return;

  var SPEICHER = {};
  try { SPEICHER = JSON.parse(localStorage.getItem('dow_wk') || '{}') || {}; } catch (e) {}
  function merkeSpeicher() {
    try {
      var k = Object.keys(SPEICHER);
      if (k.length > 400) k.slice(0, k.length - 400).forEach(function (x) { delete SPEICHER[x]; });
      localStorage.setItem('dow_wk', JSON.stringify(SPEICHER));
    } catch (e) {}
  }
  function E(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  /* Julia, 14.12.2026: "eine Erklärung UND eine Übersetzung in die
     Sprache des Schülers". Ohne hinterlegte Muttersprache (z. B. die
     Lehrerin am Beamer) kam bisher keine Übersetzung. Jetzt hat die
     Karte unten eine Sprachwahl; die Wahl gilt nur für die Wortkarte. */
  var SPRACHEN = [['en','Englisch'],['ru','Russisch'],['uk','Ukrainisch'],['tr','Türkisch'],['ar','Arabisch'],
    ['fa','Persisch'],['es','Spanisch'],['pt','Portugiesisch'],['it','Italienisch'],['fr','Französisch'],
    ['pl','Polnisch'],['ro','Rumänisch'],['bg','Bulgarisch'],['hr','Kroatisch'],['sq','Albanisch'],
    ['cs','Tschechisch'],['hu','Ungarisch'],['el','Griechisch'],['ku','Kurdisch'],['hi','Hindi'],
    ['fil','Filipino'],['vi','Vietnamesisch'],['zh','Chinesisch']];
  function wahl() { try { return localStorage.getItem('dow_wk_sprache') || ''; } catch (e) { return ''; } }
  function l1() {
    var w = wahl();
    if (w === 'aus') return '';
    if (w) return w;
    var l = window.DOW_L1 || null;
    if (!l) { try { l = localStorage.getItem('dow_l1'); } catch (e) {} }
    var an = true; try { an = localStorage.getItem('dow_uebers') !== '0'; } catch (e) {}
    return (an && l && l !== 'de' && l !== 'andere') ? l : '';
  }
  window.dowL1 = l1;
  function niveau() { try { return window.ICH ? window.ICH.niveau() : ''; } catch (e) { return ''; } }

  function stil() {
    if (document.getElementById('wkStil')) return;
    var s = document.createElement('style'); s.id = 'wkStil';
    s.textContent = [
      '.wk-w{cursor:pointer;border-radius:4px;transition:background .12s,box-shadow .12s}',
      '.wk-w:hover{background:rgba(27,155,192,.16)}',
      '.wk-w.wk-an{background:#FFCE00;box-shadow:0 0 0 2px #FFCE00}',
      '.wk{position:fixed;z-index:9800;width:min(360px,calc(100vw - 24px));background:#fff;color:#14181B;border:1.5px solid #14181B;box-shadow:5px 5px 0 #14181B;border-radius:18px;padding:18px 18px 14px;font-family:Inter,system-ui,sans-serif;animation:wkRein .18s ease}',
      '@keyframes wkRein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
      '.wk-x{position:absolute;top:10px;right:10px;width:30px;height:30px;border-radius:50%;border:1.5px solid #14181B;background:#fff;cursor:pointer;font-size:14px;line-height:1}',
      '.wk-kopf{display:flex;align-items:center;gap:12px;padding-right:34px}',
      '.wk-wort{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:28px;line-height:1.05;letter-spacing:-.01em}',
      '.wk-wort small{display:block;font-family:Inter,sans-serif;font-weight:600;font-size:12.5px;color:#5F6B76;letter-spacing:0;margin-top:3px}',
      '.wk-hoer{flex:none;width:44px;height:44px;border-radius:50%;background:#1B9BC0;color:#fff;border:1.5px solid #14181B;box-shadow:2px 2px 0 #14181B;cursor:pointer;font-size:16px;display:grid;place-items:center}',
      '.wk-tags{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 4px}',
      '.wk-tag{font-size:11.5px;font-weight:800;letter-spacing:.04em;padding:4px 10px;border-radius:99px;border:1.5px solid #14181B}',
      '.wk-tag.art{background:#14181B;color:#fff;text-transform:uppercase}',
      '.wk-tag.der{background:#E3F0FF}.wk-tag.die{background:#FFE3E1}.wk-tag.das{background:#E3F7E8}',
      '.wk-bed{font-size:15.5px;font-weight:600;margin:10px 0 2px;line-height:1.4}',
      '.wk-ueb{font-size:14px;color:#0E6D85;font-weight:600;margin:2px 0 0}',
      '.wk-ab{border-top:1.5px dashed #E4DCCD;margin-top:12px;padding-top:10px}',
      '.wk-k{font-size:10.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#1B9BC0;margin-bottom:4px}',
      '.wk-bsp{font-size:14.5px;line-height:1.45}.wk-bsp i{display:block;font-style:normal;color:#5F6B76;font-size:13px;margin-top:2px}',
      '.wk-fam{display:flex;flex-wrap:wrap;gap:6px}.wk-fam span{background:#FAF6EC;border:1px solid #E4DCCD;border-radius:8px;padding:3px 8px;font-size:13px;font-weight:600}',
      '.wk-fuss{display:flex;align-items:center;gap:8px;margin-top:12px}',
      '.wk-merk{border:1.5px solid #14181B;background:#D42A21;color:#fff;font-weight:800;font-size:13.5px;border-radius:99px;padding:8px 14px;cursor:pointer;box-shadow:2px 2px 0 #14181B}',
      '.wk-merk.drin{background:#fff;color:#0E6D85;box-shadow:none;cursor:default}',
      '.wk-laed{display:flex;gap:6px;padding:18px 0 8px}.wk-laed i{width:9px;height:9px;border-radius:50%;background:#1B9BC0;animation:wkPunkt 1s infinite ease-in-out}',
      '.wk-laed i:nth-child(2){animation-delay:.15s}.wk-laed i:nth-child(3){animation-delay:.3s}',
      '@keyframes wkPunkt{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-4px)}}',
      '.wk-spr{display:flex;align-items:center;gap:6px;margin-left:auto;font-size:12px;font-weight:700;color:#5F6B76}',
      '.wk-spr select{font:inherit;font-weight:700;color:#14181B;border:1.5px solid #14181B;border-radius:99px;padding:5px 8px;background:#fff;cursor:pointer;max-width:130px}',
      '.wk-ueb{background:#E4F6FB;border-radius:10px;padding:6px 10px;margin-top:6px}',
      '.wk-fehler{color:#D42A21;font-size:14px;font-weight:600;padding:8px 0}',
      '@media(max-width:560px){.wk{left:12px !important;right:12px;bottom:12px;top:auto !important;width:auto}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* Text -> anklickbare Wörter (Satzzeichen bleiben stehen) */
  function text(satz) {
    return String(satz || '').split(/(\s+)/).map(function (t) {
      if (/^\s+$/.test(t)) return t;
      var m = t.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}][\p{L}\p{N}'’\-]*)([^\p{L}\p{N}]*)$/u);
      if (!m) return E(t);
      return E(m[1]) + '<span class="wk-w">' + E(m[2]) + '</span>' + E(m[3]);
    }).join('');
  }

  var offen = null, aktivEl = null;
  function zu() {
    if (offen) { offen.remove(); offen = null; }
    if (aktivEl) { aktivEl.classList.remove('wk-an'); aktivEl = null; }
  }

  function setzen(box, anker) {
    if (window.innerWidth <= 560) return;
    var r = anker ? anker.getBoundingClientRect() : { left: window.innerWidth / 2, bottom: 120, top: 100 };
    var w = box.offsetWidth, h = box.offsetHeight;
    var x = Math.min(Math.max(12, r.left - 20), window.innerWidth - w - 12);
    var y = r.bottom + 10;
    if (y + h > window.innerHeight - 12) y = Math.max(12, r.top - h - 10);
    box.style.left = x + 'px'; box.style.top = y + 'px';
  }

  function token() {
    try { return window.sb.auth.getSession().then(function (r) { return r.data.session.access_token; }); }
    catch (e) { return Promise.reject(e); }
  }
  function holen(wort, satz) {
    var key = (wort + '|' + satz + '|' + l1()).toLowerCase();
    if (SPEICHER[key]) return Promise.resolve(SPEICHER[key]);
    return token().then(function (t) {
      return fetch('/api/sprach-hilfe', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
        body: JSON.stringify({ art: 'wort', wort: wort, satz: satz, l1: l1(), niveau: niveau() })
      });
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) throw new Error((j && j.error) || 'fehler');
      SPEICHER[key] = j; merkeSpeicher(); return j;
    });
  }

  function inhalt(d) {
    var titel = (d.artikel ? d.artikel + ' ' : '') + (d.grundform || d.wort);
    var zeigeWort = d.grundform && d.grundform.toLowerCase() !== String(d.wort).toLowerCase();
    var a = (d.artikel || '').toLowerCase();
    return '<div class="wk-kopf"><div class="wk-wort">' + E(titel)
      + (zeigeWort ? '<small>im Text: ' + E(d.wort) + '</small>' : '') + '</div>'
      + '<button class="wk-hoer" type="button" aria-label="Anhören" data-sag="' + E(titel) + '">▶</button></div>'
      + '<div class="wk-tags">' + (d.wortart ? '<span class="wk-tag art">' + E(d.wortart) + '</span>' : '')
      + (d.info ? '<span class="wk-tag">' + E(d.info) + '</span>' : '') + '</div>'
      + (d.bedeutung ? '<p class="wk-bed">' + E(d.bedeutung) + '</p>' : '')
      + (d.uebersetzung ? '<p class="wk-ueb">' + E(d.uebersetzung) + '</p>' : '')
      + (d.beispiel ? '<div class="wk-ab"><div class="wk-k">Beispiel</div><p class="wk-bsp">' + E(d.beispiel)
         + (d.beispiel_l1 ? '<i>' + E(d.beispiel_l1) + '</i>' : '') + '</p></div>' : '')
      + (d.familie && d.familie.length ? '<div class="wk-ab"><div class="wk-k">Wortfamilie</div><div class="wk-fam">'
         + d.familie.map(function (f) { return '<span>' + E(f) + '</span>'; }).join('') + '</div></div>' : '')
      + '<div class="wk-fuss"><button class="wk-merk" type="button">+ In meinen Vokabeltrainer</button>'
      + '<label class="wk-spr" title="Übersetzung">🌐 <select aria-label="Sprache der Übersetzung">'
      + '<option value="aus"' + (l1() ? '' : ' selected') + '>Keine Übersetzung</option>'
      + SPRACHEN.map(function (s) { return '<option value="' + s[0] + '"' + (l1() === s[0] ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('')
      + '</select></label></div>';
  }

  /* Julia, 14.12.2026: aktive und passive Wörter zählen. Ein angetipptes
     Wort zählt als passiv („nachgeschlagen“). Die Grundform wird
     gespeichert (Menschen → Mensch), jedes Wort nur einmal je Sitzung.
     Zählt nur bei angemeldeten Schülern, nie blockierend. */
  var GEZAEHLT = {};
  function alsPassivZaehlen(d, wort) {
    try {
      var w = String((d && d.grundform) || wort || '').trim();
      if (!w || GEZAEHLT[w.toLowerCase()] || !window.sb || !window.sb.rpc) return;
      GEZAEHLT[w.toLowerCase()] = 1;
      window.sb.rpc('wortschatz_merken', { p_text: w, p_art: 'passiv', p_quelle: 'wortkarte' })
        .then(function () {}, function () {});
    } catch (e) {}
  }

  function oeffnen(wort, satz, anker) {
    stil(); zu();
    aktivEl = anker || null; if (aktivEl) aktivEl.classList.add('wk-an');
    var box = document.createElement('div'); box.className = 'wk'; box.setAttribute('role', 'dialog');
    box.innerHTML = '<button class="wk-x" type="button" aria-label="Schließen">✕</button>'
      + '<div class="wk-wort">' + E(wort) + '</div><div class="wk-laed"><i></i><i></i><i></i></div>';
    document.body.appendChild(box); offen = box; setzen(box, anker);
    box.querySelector('.wk-x').onclick = zu;
    holen(wort, satz).then(function (d) {
      alsPassivZaehlen(d, wort);
      if (offen !== box) return;
      box.innerHTML = '<button class="wk-x" type="button" aria-label="Schließen">✕</button>' + inhalt(d);
      box.querySelector('.wk-x').onclick = zu;
      var h = box.querySelector('.wk-hoer');
      if (h) h.onclick = function () { if (window.sagen) window.sagen(h.getAttribute('data-sag')); };
      var sel = box.querySelector('.wk-spr select');
      if (sel) {
        sel.onclick = function (ev) { ev.stopPropagation(); };
        sel.onchange = function () {
          try { localStorage.setItem('dow_wk_sprache', sel.value); } catch (e) {}
          oeffnen(wort, satz, anker);
        };
      }
      var m = box.querySelector('.wk-merk');
      if (m) m.onclick = function () {
        if (m.classList.contains('drin') || typeof window.vokMerken !== 'function') return;
        m.textContent = 'Wird gemerkt …';
        Promise.resolve(window.vokMerken({ wort: d.grundform || d.wort, artikel: d.artikel, bedeutung: d.bedeutung,
          bsp: d.beispiel, niveau: niveau() || 'B1', thema: window.WK_QUELLE || 'Aus der Wort-Karte' }))
          .then(function (ok) {
            if (ok === false) { m.textContent = '+ In meinen Vokabeltrainer'; return; }
            m.classList.add('drin'); m.textContent = '✓ Im Vokabeltrainer';
          });
      };
      setzen(box, anker);
    }).catch(function () {
      if (offen !== box) return;
      box.innerHTML = '<button class="wk-x" type="button" aria-label="Schließen">✕</button><div class="wk-wort">' + E(wort)
        + '</div><p class="wk-fehler">Die Erklärung kam gerade nicht an. Tipp noch einmal auf das Wort.</p>';
      box.querySelector('.wk-x').onclick = zu;
    });
  }

  document.addEventListener('click', function (e) {
    var w = e.target.closest && e.target.closest('.wk-w');
    if (w) {
      e.preventDefault(); e.stopPropagation();
      var satzEl = w.closest('[data-satz]');
      var satz = satzEl ? satzEl.getAttribute('data-satz') : (w.parentNode ? w.parentNode.textContent : '');
      oeffnen(w.textContent, satz, w);
      return;
    }
    if (offen && !offen.contains(e.target)) zu();
  }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') zu(); });

  window.WortKarte = { text: text, oeffnen: oeffnen, zu: zu };
})();
