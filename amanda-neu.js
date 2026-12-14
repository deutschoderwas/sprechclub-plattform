/* ============================================================
   amanda-neu.js — Mit Amanda sprechen, im neuen deutschoderwas-Design
   (08.12.2026, Julia: "so professionell wie möglich … schon als Text
   und so robust, nicht wie jetzt … Amanda nur Gesicht im Kreis")

   Wird nur im neuen Design geladen (?design=neu). amanda-stimme.js
   fragt nach window.AMNEU und überlässt uns dann zwei Dinge:
     AMNEU.geruest(thema)          -> HTML der Ansicht
     AMNEU.mitschrift(zeilen, el)  -> das Gespräch als Text
   Die Verbindung (Gemini/ElevenLabs), Uhr, Auswertung bleiben dort.

   Neu:
   - Amanda als Gesicht im Kreis, der Ring leuchtet, wenn sie spricht
   - das Gespräch als Text: Amandas Sätze einzeln, jeder anhörbar,
     jedes Wort antippbar (WortKarte)
   - deine Sätze werden geprüft: falsch durchgestrichen, richtig
     unterstrichen, „Warum?“ klappt die Regel auf
   - Wörter, die du heute gesprochen hast, oben als Zähler
   ============================================================ */
(function () {
  'use strict';
  if (window.AMNEU) return;

  function E(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function heute() { return new Date().toISOString().slice(0, 10); }
  function niveau() { try { return window.ICH ? window.ICH.niveau() : ''; } catch (e) { return ''; } }
  function einstellung(k, std) {
    try { var v = localStorage.getItem('dow_am_' + k); return v == null ? std : v === '1'; } catch (e) { return std; }
  }
  function setze(k, an) { try { localStorage.setItem('dow_am_' + k, an ? '1' : '0'); } catch (e) {} }

  /* ---------- Wörter zählen (erster Schritt: lokal pro Tag) ---------- */
  var GEZAEHLT = {};   // text -> schon gezählt
  function zaehlen(text) {
    if (GEZAEHLT[text]) return;
    GEZAEHLT[text] = 1;
    var n = String(text).split(/\s+/).filter(function (w) { return /\p{L}/u.test(w); }).length;
    try {
      var k = 'dow_woerter_' + heute();
      localStorage.setItem(k, String((+localStorage.getItem(k) || 0) + n));
    } catch (e) {}
    zaehlerZeigen();
  }
  function heuteGezaehlt() { try { return +localStorage.getItem('dow_woerter_' + heute()) || 0; } catch (e) { return 0; } }
  function zaehlerZeigen() {
    var z = document.getElementById('anWoerter'); if (z) z.textContent = heuteGezaehlt().toLocaleString('de-DE');
  }

  /* ---------- Korrektur eigener Sätze ---------- */
  var KORR = {};       // text -> {laed, richtig, teile, besser, warum}
  function token() { return window.sb.auth.getSession().then(function (r) { return r.data.session.access_token; }); }
  function pruefen(text, kontext) {
    if (KORR[text]) return;
    KORR[text] = { laed: true };
    token().then(function (t) {
      return fetch('/api/sprach-hilfe', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
        body: JSON.stringify({ art: 'satz', satz: text, kontext: kontext || '', niveau: niveau(), l1: l1() })
      });
    }).then(function (r) { return r.json(); }).then(function (j) {
      KORR[text] = (j && j.ok) ? j : { fehler: true };
      neuZeichnen();
    }).catch(function () { KORR[text] = { fehler: true }; neuZeichnen(); });
  }
  /* ---------- Übersetzung in die eigene Sprache (einstellbar) ---------- */
  function l1() {
    var l = window.DOW_L1 || null;
    if (!l) { try { l = localStorage.getItem('dow_l1'); } catch (e) {} }
    return (l && l !== 'de' && l !== 'andere') ? l : '';
  }
  function uebAn() { try { return localStorage.getItem('dow_uebers') !== '0'; } catch (e) { return true; } }
  var UEB = {}, ZEIGE_EINMAL = {};        // text -> {laed} | {t} | {fehler}
  function uebersetzen(text) {
    if (UEB[text] || !l1()) return;
    UEB[text] = { laed: true };
    token().then(function (t) {
      return fetch('/api/sprach-hilfe', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t },
        body: JSON.stringify({ art: 'uebersetzen', text: text, l1: l1() })
      });
    }).then(function (r) { return r.json(); }).then(function (j) {
      UEB[text] = (j && j.ok) ? { t: j.uebersetzung } : { fehler: true }; neuZeichnen();
    }).catch(function () { UEB[text] = { fehler: true }; neuZeichnen(); });
  }

  /* Den Satz mit Markierungen: alt durchgestrichen, neu unterstrichen */
  function markiert(text, k) {
    var h = E(text);
    (k.teile || []).forEach(function (t) {
      if (!t.alt) return;
      var a = E(t.alt), i = h.toLowerCase().indexOf(a.toLowerCase());
      if (i < 0) return;
      h = h.slice(0, i) + '<s class="an-alt">' + h.slice(i, i + a.length) + '</s> <u class="an-neu">' + E(t.neu) + '</u>' + h.slice(i + a.length);
    });
    return h;
  }

  /* ---------- Stil ---------- */
  function stil() {
    if (document.getElementById('anStil')) return;
    var s = document.createElement('style'); s.id = 'anStil';
    s.textContent = [
      '#v-amandasprechen{max-width:860px;margin:0 auto}',
      '.an-kopf{display:flex;align-items:center;gap:14px;background:#fff;border:1.5px solid #14181B;box-shadow:4px 4px 0 #14181B;border-radius:20px;padding:14px 16px;margin-bottom:16px}',
      '.an-zur{width:40px;height:40px;border-radius:50%;border:1.5px solid #14181B;background:#fff;cursor:pointer;font-size:18px;flex:none}',
      '.an-gesicht{position:relative;width:62px;height:62px;flex:none}',
      '.an-gesicht img{width:100%;height:100%;border-radius:50%;object-fit:cover;border:1.5px solid #14181B;background:#FFCE00;position:relative;z-index:1}',
      '.an-gesicht::before{content:"";position:absolute;inset:-6px;border-radius:50%;border:3px solid transparent;transition:border-color .2s,transform .1s}',
      '.as-buehne.spricht ~ * .an-gesicht::before, .an-ansicht.spricht .an-gesicht::before{border-color:#1B9BC0;transform:scale(calc(1 + var(--laut,0)*.18))}',
      '.an-ansicht.hoert .an-gesicht::before{border-color:#D42A21;animation:anPuls 1.6s ease-in-out infinite}',
      '@keyframes anPuls{0%,100%{opacity:1}50%{opacity:.35}}',
      '.an-name{flex:1;min-width:0}',
      '.an-name b{display:block;font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:22px;line-height:1.1}',
      '.an-name span{font-size:13.5px;color:#5F6B76;font-weight:600}',
      '.an-name .an-thema{display:inline-block;margin-top:4px;background:#FFF6CC;border:1px solid #14181B;border-radius:99px;padding:2px 9px;font-size:12px;color:#14181B}',
      '.an-chips{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:flex-end}',
      '.an-chip{display:flex;align-items:center;gap:8px;border:1.5px solid #14181B;border-radius:14px;padding:6px 12px;background:#FAF6EC}',
      '.an-chip b{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:18px}',
      '.an-chip span{font-size:11.5px;font-weight:700;color:#5F6B76;line-height:1.1}',
      '.an-set{width:40px;height:40px;border-radius:50%;border:1.5px solid #14181B;background:#fff;cursor:pointer;font-size:17px}',
      '.an-setbox{display:none;background:#fff;border:1.5px solid #14181B;box-shadow:4px 4px 0 #14181B;border-radius:16px;padding:6px 16px;margin:-6px 0 16px}',
      '.an-setbox.auf{display:block}',
      '.an-setbox label{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px dashed #E4DCCD;cursor:pointer}',
      '.an-setbox label:last-child{border-bottom:none}',
      '.an-setbox b{display:block;font-size:15px}.an-setbox small{color:#5F6B76;font-size:13px}',
      '.an-setbox input{width:44px;height:24px;accent-color:#1B9BC0;flex:none}',
      '.an-chat{display:flex;flex-direction:column;gap:12px;min-height:220px;max-height:58vh;overflow-y:auto;padding:4px 4px 8px;scroll-behavior:smooth}',
      '.an-leer{text-align:center;color:#5F6B76;padding:40px 20px;border:1.5px dashed #C9BFAE;border-radius:18px;background:#FFFDF7}',
      '.an-leer b{display:block;font-family:"Cabinet Grotesk",Inter,sans-serif;font-size:22px;color:#14181B;margin-bottom:6px}',
      '.an-m{max-width:88%;border:1.5px solid #14181B;border-radius:18px;padding:12px 14px;animation:anRein .25s ease both}',
      '@keyframes anRein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
      '.an-m.am{align-self:flex-start;background:#fff;box-shadow:3px 3px 0 #14181B;border-top-left-radius:6px}',
      '.an-m.du{align-self:flex-end;background:#1B9BC0;color:#fff;box-shadow:3px 3px 0 #0E6D85;border-top-right-radius:6px}',
      '.an-s{display:flex;align-items:flex-start;gap:8px;padding:3px 0;font-size:16.5px;line-height:1.5}',
      '.an-s>span{flex:1}',
      '.an-play{flex:none;width:28px;height:28px;border-radius:50%;border:1.5px solid #14181B;background:#FAF6EC;cursor:pointer;font-size:11px;margin-top:1px}',
      '.an-play:hover{background:#FFCE00}',
      '.an-m.du .an-txt{font-size:16.5px;line-height:1.5}',
      '.an-alt{opacity:.7;text-decoration-thickness:2px}',
      '.an-neu{text-decoration:none;background:#FFCE00;color:#14181B;border-radius:4px;padding:0 3px;font-weight:700}',
      '.an-kfuss{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:12.5px;font-weight:700}',
      '.an-kfuss .ok{background:rgba(255,255,255,.2);border-radius:99px;padding:3px 9px}',
      '.an-warum{border:1.5px solid #fff;background:transparent;color:#fff;border-radius:99px;padding:3px 10px;font-weight:800;font-size:12.5px;cursor:pointer}',
      '.an-regel{display:none;margin-top:8px;background:#fff;color:#14181B;border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.45}',
      '.an-regel.auf{display:block}.an-regel b{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#1B9BC0;margin-bottom:2px}',
      '.an-regel button{margin-top:8px;border:1.5px solid #14181B;background:#FAF6EC;border-radius:99px;padding:5px 11px;font-weight:700;font-size:12.5px;cursor:pointer}',
      '.an-pruef{opacity:.85;font-weight:600}',
      '.an-besser{margin-top:9px;background:#FFCE00;color:#14181B;border:1.5px solid #14181B;border-radius:12px;padding:8px 11px;font-size:15.5px;font-weight:700;line-height:1.4;animation:anRein .35s ease-out}',
      '.an-besser small{display:block;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;font-weight:800;opacity:.75;margin-bottom:1px}',
      '@keyframes anRein{from{opacity:0;transform:translateY(-4px) scale(.97)}to{opacity:1;transform:none}}',
      '.an-laeuft{opacity:.75}',
      '.an-ueb{margin:8px 0 0;padding-top:8px;border-top:1.5px dashed #E4DCCD;color:#0E6D85;font-size:14.5px;line-height:1.45}',
      '.an-ueb-k{margin-top:8px;border:1.5px solid #14181B;background:#FAF6EC;border-radius:99px;padding:4px 11px;font-weight:700;font-size:12.5px;cursor:pointer}',
      '.an-ueb-r{color:#0E6D85}',
      '.an-dock{position:sticky;bottom:10px;margin-top:14px;background:#fff;border:1.5px solid #14181B;box-shadow:4px 4px 0 #14181B;border-radius:22px;padding:14px;display:flex;flex-direction:column;align-items:center;gap:8px}',
      '.an-dock .as-zustand{margin:0;font-weight:700;font-size:14px;color:#14181B}',
      '.an-dock .as-uhr{margin:0;font-size:12.5px;color:#5F6B76;font-variant-numeric:tabular-nums}',
      '.an-dock .as-knoepfe{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;width:100%}',
      '.an-dock .as-los{flex:1;max-width:460px;display:flex;align-items:center;justify-content:center;gap:10px;background:#D42A21;color:#fff;border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;border-radius:99px;padding:16px 24px;font:800 17px Inter,sans-serif;cursor:pointer}',
      '.an-dock .as-los:disabled{background:#EDE7D9;color:#5F6B76}',
      '.an-dock .as-auf{background:#fff;color:#D42A21;border:1.5px solid #D42A21;border-radius:99px;padding:12px 22px;font:800 15px Inter,sans-serif;cursor:pointer}',
      '.an-dock .as-neben{background:#FAF6EC;color:#14181B;border:1.5px solid #14181B;border-radius:99px;padding:12px 18px;font:700 14px Inter,sans-serif;cursor:pointer}',
      '.an-dock .as-neben.an{background:#14181B;color:#fff}',
      '.an-wellen{display:flex;gap:4px;align-items:center;height:22px}',
      '.an-wellen i{width:4px;border-radius:2px;background:#1B9BC0;height:calc(6px + var(--laut,0)*16px*var(--f));transition:height .08s}',
      '.an-ansicht.aus .an-wellen,.an-ansicht.fehler .an-wellen{opacity:.25}',
      '#v-amandasprechen .as-archiv,#v-amandasprechen .as-auswertung{margin-top:18px}',
      '#v-amandasprechen .as-fuss{font-size:12.5px;color:#5F6B76;text-align:center;margin-top:16px}',
      '@media(max-width:640px){.an-kopf{flex-wrap:wrap}.an-chips{width:100%;justify-content:flex-start}.an-m{max-width:96%}.an-chat{max-height:none}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function geruest(thema) {
    stil();
    var wellen = '';
    [0.5, 0.8, 1, 0.7, 1, 0.6, 0.9, 0.5].forEach(function (f) { wellen += '<i style="--f:' + f + '"></i>'; });
    return ''
      + '<div class="an-ansicht aus" id="asBuehne">'
      + '<header class="an-kopf">'
      +   '<button class="an-zur" onclick="go(\'sprechen\')" aria-label="Zurück">←</button>'
      +   '<span class="an-gesicht"><img src="amanda-kopf.jpg" alt="Amanda"></span>'
      +   '<div class="an-name"><b>Amanda</b><span id="asZustand" class="as-zustand">Bereit, wenn du es bist.</span>'
      +     (thema ? '<br><span class="an-thema">Thema: ' + E(thema) + '</span>' : '') + '</div>'
      +   '<div class="an-chips"><div class="an-chip"><b id="anWoerter">' + heuteGezaehlt().toLocaleString('de-DE') + '</b><span>Wörter<br>heute gesprochen</span></div>'
      +   '<button class="an-set" onclick="AMNEU.setAuf()" aria-label="Einstellungen">⚙</button></div>'
      + '</header>'
      + '<div class="an-setbox" id="anSet">'
      +   '<label><span><b>Korrekturen automatisch zeigen</b><small>Deine Sätze werden geprüft, sobald du sie gesagt hast.</small></span>'
      +   '<input type="checkbox" ' + (einstellung('korr', true) ? 'checked' : '') + ' onchange="AMNEU.setze(\'korr\',this.checked)"></label>'
      +   '<label><span><b>Übersetzung in meine Sprache</b><small>Amandas Sätze, Wörter und Erklärungen zusätzlich in deiner Muttersprache.'
      +     (l1() || !uebAn() ? '' : ' (Wähle deine Sprache im Profil.)') + '</small></span>'
      +   '<input type="checkbox" ' + (uebAn() ? 'checked' : '') + ' onchange="AMNEU.uebSetzen(this.checked)"></label>'
      +   '<label><span><b>Wörter antippbar</b><small>Tipp auf ein Wort von Amanda: Bedeutung, Übersetzung, Beispiel.</small></span>'
      +   '<input type="checkbox" ' + (einstellung('wk', true) ? 'checked' : '') + ' onchange="AMNEU.setze(\'wk\',this.checked)"></label>'
      + '</div>'
      + '<div class="an-chat" id="asMit"></div>'
      + '<div class="an-dock">'
      +   '<div class="an-wellen" aria-hidden="true">' + wellen + '</div>'
      +   '<p class="as-uhr" id="asUhr"></p>'
      +   '<div class="as-knoepfe" id="asKnoepfe"></div>'
      + '</div>'
      + '</div>'
      + '<div class="as-auswertung" id="asAuswertung"></div>'
      + '<details class="as-archiv" id="asArchiv"><summary><b>Deine Mitschrift</b>'
      +   '<span> alles, was du mit Amanda besprochen hast</span></summary><div class="as-archiv-in" id="asArchivIn"></div></details>'
      + '<p class="as-fuss">Amanda spricht mit Julias Stimme. Alles, was gesagt wird, steht hier als Text – tipp auf ein Wort, um es zu verstehen.</p>';
  }

  var LETZTE = null, LETZTES_EL = null;
  function satzweise(t) {
    return String(t).split(/(?<=[.!?…])\s+/).filter(function (x) { return x.trim(); });
  }

  function mitschrift(zeilen, m) {
    LETZTE = zeilen; LETZTES_EL = m;
    if (!m) return;
    if (!zeilen || !zeilen.length) {
      m.innerHTML = '<div class="an-leer"><b>Sprich einfach los.</b>Amanda antwortet sofort. Alles erscheint hier als Text – '
        + 'tipp auf ein Wort, und du siehst, was es bedeutet.</div>';
      return;
    }
    var wk = einstellung('wk', true) && window.WortKarte, korr = einstellung('korr', true);
    var vorher = '';
    m.innerHTML = zeilen.map(function (z, i) {
      /* Zeile wächst noch (Gemini): nur zeigen – geprüft, gezählt und
         übersetzt wird erst der fertige Satz. */
      if (z.laeuft) {
        if (z.wer === 'am') vorher = z.text;
        return '<div class="an-m ' + (z.wer === 'am' ? 'am' : 'du') + ' an-laeuft"><div class="an-txt">' + E(z.text) + ' <span class="an-pruef">…</span></div></div>';
      }
      if (z.wer === 'am') {
        vorher = z.text;
        return '<div class="an-m am">' + satzweise(z.text).map(function (s) {
          return '<div class="an-s" data-satz="' + E(s) + '"><span>' + (wk ? window.WortKarte.text(s) : E(s)) + '</span>'
            + '<button class="an-play" type="button" aria-label="Satz anhören" data-sag="' + E(s) + '">▶</button></div>';
        }).join('') + uebBlock(z.text) + '</div>';
      }
      /* alt (14.12.2026): Zeilen aus dem letzten, wiederhergestellten
         Gespräch – die sind schon gezählt und geprüft. Nicht noch
         einmal zählen und nicht noch einmal Geld fürs Prüfen ausgeben. */
      var k = KORR[z.text];
      if (!z.alt) {
        zaehlen(z.text);
        if (korr && !k) pruefen(z.text, vorher);
      }
      var txt = E(z.text), fuss = '';
      if (korr && k) {
        if (k.laed) fuss = '<div class="an-kfuss an-pruef">wird geprüft …</div>';
        else if (k.richtig) fuss = '<div class="an-kfuss"><span class="ok">✓ richtig</span></div>';
        else if (!k.fehler) {
          txt = markiert(z.text, k);
          /* Live (09.12.2026): Der richtige Satz steht SOFORT sichtbar
             da – nicht erst hinter „Warum?“. Dort steht nur noch die Regel. */
          fuss = '<div class="an-besser"><small>✎ So sagt man es</small>' + E(k.besser) + '</div>'
            + '<div class="an-kfuss"><button class="an-warum" type="button" onclick="AMNEU.warum(' + i + ')">Warum?</button></div>'
            + '<div class="an-regel" id="anR' + i + '"><b>Die Regel</b>'
            + (k.warum ? '<span>' + E(k.warum) + '</span>' : '')
            + (k.warum_l1 && uebAn() ? '<br><span class="an-ueb-r">' + E(k.warum_l1) + '</span>' : '')
            + '<br><button type="button" onclick="AMNEU.fehlerMerken(' + i + ',this)">+ In den Fehler-Trainer</button></div>';
        }
      }
      return '<div class="an-m du"><div class="an-txt">' + txt + '</div>' + fuss + '</div>';
    }).join('');
    m.scrollTop = m.scrollHeight;
  }
  function uebBlock(text) {
    if (!l1()) return '';
    if (!uebAn() && !ZEIGE_EINMAL[text]) return '<button class="an-ueb-k" type="button" onclick="AMNEU.uebEinmal(this)" data-t="' + E(text) + '">🌐 Übersetzen</button>';
    var u = UEB[text];
    if (!u) { uebersetzen(text); u = UEB[text]; }
    if (!u) return '';
    if (u.laed) return '<p class="an-ueb an-pruef">Übersetzung kommt …</p>';
    if (u.t) return '<p class="an-ueb">' + E(u.t) + '</p>';
    return '';
  }
  function neuZeichnen() { if (LETZTE && LETZTES_EL && document.body.contains(LETZTES_EL)) mitschrift(LETZTE, LETZTES_EL); }

  document.addEventListener('click', function (e) {
    var p = e.target.closest && e.target.closest('.an-play');
    if (p && window.sagen) { window.sagen(p.getAttribute('data-sag')); }
  });

  window.AMNEU = {
    geruest: geruest,
    mitschrift: mitschrift,
    setAuf: function () { var s = document.getElementById('anSet'); if (s) s.classList.toggle('auf'); },
    setze: function (k, an) { setze(k, an); neuZeichnen(); },
    uebSetzen: function (an) { try { localStorage.setItem('dow_uebers', an ? '1' : '0'); } catch (e) {} neuZeichnen(); },
    uebEinmal: function (btn) { var t = btn.getAttribute('data-t');
      UEB[t] || uebersetzen(t); btn.outerHTML = '<p class="an-ueb an-pruef">Übersetzung kommt …</p>';
      ZEIGE_EINMAL[t] = 1; },
    warum: function (i) { var r = document.getElementById('anR' + i); if (r) r.classList.toggle('auf'); },
    fehlerMerken: function (i, btn) {
      var z = LETZTE && LETZTE[i], k = z && KORR[z.text];
      if (!k || !window.sb || btn.disabled) return;
      btn.disabled = true; btn.textContent = 'Wird gemerkt …';
      window.sb.from('fehler_trainer').insert({ corrected: k.besser, topic: null,
        note: 'Du hast gesagt: „' + z.text + '“' + (k.warum ? ' — ' + k.warum : '') })
        .then(function (r) { btn.textContent = (r && r.error) ? 'Hat nicht geklappt' : '✓ Im Fehler-Trainer'; });
    }
  };
  window.WK_QUELLE = 'Aus den Gesprächen mit Amanda';
})();
