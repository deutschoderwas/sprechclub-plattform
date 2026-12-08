/* ============================================================
   lesen.js — Lesen im neuen deutschoderwas-Design (08.12.2026)

   Julia: "beim Lesen bitte Artikel hinzufügen … interaktiv. So wie
   bei Teacher AI: auf jedes Wort klicken, es wird in deine Sprache
   übersetzt und erklärt, direkt LIVE" + "direkt aus dem Internet".

   - Ideen für dich: Texte nach Interessen (Start-Gespräch) und Niveau,
     auf Knopfdruck neu geschrieben
   - Text importieren: Text einfügen ODER Link zu einer Webseite
   - Leser: jedes Wort antippbar (WortKarte), Absatz anhören,
     Absatz übersetzen, auf mein Niveau vereinfachen,
     Fragen zum Text, danach mit Amanda darüber sprechen
   - Deine Texte: bleiben auf dem Gerät gespeichert (Stufe 1;
     später in der Datenbank, damit sie überall da sind)
   ============================================================ */
(function () {
  'use strict';
  if (window.LESEN) return;

  function E(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function niveau() { try { return (window.ICH && window.ICH.niveau()) || (window.LZ && LZ.data && LZ.data.start_niveau) || 'B1'; } catch (e) { return 'B1'; } }
  function l1() { var l = window.DOW_L1 || null; if (!l) { try { l = localStorage.getItem('dow_l1'); } catch (e) {} } return (l && l !== 'de' && l !== 'andere') ? l : ''; }
  function uebAn() { try { return localStorage.getItem('dow_uebers') !== '0'; } catch (e) { return true; } }
  function token() { return window.sb.auth.getSession().then(function (r) { return r.data.session.access_token; }); }
  function api(body) {
    return token().then(function (t) {
      return fetch('/api/sprach-hilfe', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) });
    }).then(function (r) { return r.json(); });
  }

  /* ---------- Speicher ---------- */
  function texte() { try { return JSON.parse(localStorage.getItem('dow_lesen') || '[]') || []; } catch (e) { return []; } }
  function speichern(l) { try { localStorage.setItem('dow_lesen', JSON.stringify(l.slice(0, 40))); } catch (e) {} }
  function ablegen(t) { var l = texte().filter(function (x) { return x.id !== t.id; }); l.unshift(t); speichern(l); }
  function holen(id) { return texte().filter(function (x) { return x.id === id; })[0]; }

  /* ---------- Ideen ---------- */
  var EMO = { 'Reisen': '✈️', 'Arbeit & Karriere': '💼', 'Familie & Kinder': '👨‍👩‍👧', 'Kochen & Essen': '🍝', 'Gesundheit': '🩺', 'Sport': '⚽',
    'Kultur & Geschichte': '🏛️', 'Filme & Serien': '🎬', 'Musik': '🎵', 'Nachrichten & Politik': '📰', 'Technik': '💻', 'Natur & Umwelt': '🌿',
    'Geld & Wohnen': '🏠', 'Psychologie': '🧠', 'Mode & Beauty': '👗', 'Tiere': '🐾' };
  var VORSCHLAEGE = {
    'Reisen': ['Mit dem Deutschlandticket durchs Land', 'Die schönsten Weihnachtsmärkte'],
    'Arbeit & Karriere': ['Der erste Tag im neuen Job', 'Smalltalk mit Kollegen'],
    'Familie & Kinder': ['Kita, Schule, Elternabend – so läuft das', 'Familienfeste in Deutschland'],
    'Kochen & Essen': ['Warum Deutsche so gern Brot essen', 'Kaffee und Kuchen am Sonntag'],
    'Gesundheit': ['Beim Hausarzt – so klappt der Termin', 'Spazierengehen: Deutschlands Lieblingssport'],
    'Sport': ['Fußball im Verein', 'Warum so viele Deutsche Fahrrad fahren'],
    'Kultur & Geschichte': ['Die Berliner Mauer in einfachen Worten', 'Was ist eigentlich Feierabend?'],
    'Filme & Serien': ['Der Tatort – ein Sonntagsritual', 'Deutsche Filme, die man kennen sollte'],
    'Musik': ['Schlager – warum alle mitsingen', 'Musik lernen mit deutschen Liedern'],
    'Nachrichten & Politik': ['Wie funktioniert eine Wahl in Deutschland?', 'Mülltrennung – die Regeln'],
    'Technik': ['Bargeld oder Karte?', 'Das Handy im Alltag'],
    'Natur & Umwelt': ['Die Alpen im Winter', 'Mülltrennung – die Regeln'],
    'Geld & Wohnen': ['Die Wohnungssuche in der Stadt', 'Was gehört in die Nebenkosten?'],
    'Psychologie': ['Warum Pünktlichkeit so wichtig ist', 'Glücklich im Alltag'],
    'Mode & Beauty': ['Was trägt man im deutschen Winter?', 'Second Hand ist in'],
    'Tiere': ['Hunde in der Stadt', 'Tierheim statt Kauf']
  };
  function ideen() {
    var inter = (window.LZ && LZ.data && LZ.data.interessen) || [];
    if (!inter.length) inter = ['Reisen', 'Kochen & Essen', 'Arbeit & Karriere', 'Kultur & Geschichte'];
    var out = [], tag = new Date().getDate();
    inter.forEach(function (i, n) {
      var v = VORSCHLAEGE[i]; if (!v) return;
      out.push({ thema: v[(tag + n) % v.length], interesse: i });
    });
    return out.slice(0, 4);
  }

  /* ---------- Stil ---------- */
  function stil() {
    if (document.getElementById('leStil')) return;
    var s = document.createElement('style'); s.id = 'leStil';
    s.textContent = [
      '#v-lesen{max-width:1000px;margin:0 auto}',
      '.le-kopf{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap;margin:6px 0 22px}',
      '.le-k{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#1B9BC0;display:flex;align-items:center;gap:8px}',
      '.le-k::before{content:"";width:22px;height:2px;background:#1B9BC0}',
      '.le-h1{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:clamp(34px,5vw,48px);letter-spacing:-.02em;margin:4px 0 0;line-height:1}',
      '.le-btn{border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;border-radius:99px;padding:12px 20px;font:800 15px Inter,sans-serif;cursor:pointer;background:#14181B;color:#fff;transition:transform .15s,box-shadow .15s}',
      '.le-btn:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 #14181B}',
      '.le-btn.rot{background:#D42A21}.le-btn.hell{background:#fff;color:#14181B}.le-btn.tk{background:#1B9BC0}',
      '.le-btn:disabled{opacity:.6;cursor:wait}',
      '.le-hero{display:grid;grid-template-columns:1.1fr 1fr;background:#fff;border:1.5px solid #14181B;box-shadow:5px 5px 0 #14181B;border-radius:22px;overflow:hidden;margin-bottom:30px;cursor:pointer}',
      '.le-hero-bild{min-height:220px;display:grid;place-items:center;font-size:96px;background:#1B9BC0;background-image:radial-gradient(rgba(255,255,255,.28) 1.4px,transparent 1.5px);background-size:16px 16px;border-right:1.5px solid #14181B}',
      '.le-hero-in{padding:28px 30px;display:flex;flex-direction:column;justify-content:center}',
      '.le-hero-in small{font-weight:800;color:#5F6B76;font-size:13px}',
      '.le-hero-in h2{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:32px;line-height:1.08;margin:8px 0 10px}',
      '.le-hero-in p{color:#39424B;margin:0 0 18px}',
      '.le-h2{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:24px;margin:8px 0 14px}',
      '.le-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:16px;margin-bottom:34px}',
      '.le-karte{text-align:left;background:#fff;border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;border-radius:18px;padding:18px;cursor:pointer;font-family:inherit;color:#14181B;transition:transform .15s,box-shadow .15s;display:flex;flex-direction:column;gap:8px;min-height:150px}',
      '.le-karte:hover{transform:translate(-2px,-2px);box-shadow:5px 5px 0 #14181B}',
      '.le-karte .em{font-size:34px;line-height:1}',
      '.le-karte b{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:19px;line-height:1.15}',
      '.le-karte span{font-size:13px;color:#5F6B76;font-weight:600}',
      '.le-karte .tag{align-self:flex-start;background:#FFF6CC;border:1px solid #14181B;border-radius:99px;padding:2px 9px;font-size:11.5px;color:#14181B;font-weight:800}',
      '.le-karte.laed{opacity:.6;pointer-events:none}',
      '.le-leer{border:1.5px dashed #C9BFAE;border-radius:18px;padding:24px;text-align:center;color:#5F6B76;background:#FFFDF7}',
      /* Import */
      '.le-hg{position:fixed;inset:0;z-index:9500;background:rgba(20,24,27,.55);display:flex;align-items:center;justify-content:center;padding:16px}',
      '.le-dlg{width:100%;max-width:560px;background:#FAF6EC;border:1.5px solid #14181B;box-shadow:6px 6px 0 #1B9BC0;border-radius:22px;padding:26px 24px;position:relative}',
      '.le-dlg h3{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:28px;margin:4px 0 6px}',
      '.le-dlg p{color:#39424B;margin:0 0 14px}',
      '.le-tabs{display:flex;gap:6px;margin-bottom:12px}',
      '.le-tabs button{flex:1;border:1.5px solid #14181B;border-radius:99px;padding:9px;font-weight:800;cursor:pointer;background:#fff}',
      '.le-tabs button.on{background:#14181B;color:#fff}',
      '.le-dlg input,.le-dlg textarea{width:100%;box-sizing:border-box;border:1.5px solid #14181B;border-radius:12px;padding:12px 14px;font:15px Inter,sans-serif;background:#fff;margin-bottom:12px}',
      '.le-dlg textarea{min-height:170px;resize:vertical}',
      '.le-x{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:1.5px solid #14181B;background:#fff;cursor:pointer}',
      '.le-fehler{color:#D42A21;font-weight:700;font-size:14px;min-height:4px;margin-bottom:8px}',
      /* Leser */
      '.le-leser{max-width:760px;margin:0 auto}',
      '.le-zur{border:none;background:none;font-weight:800;cursor:pointer;padding:6px 0;margin-bottom:10px;color:#14181B}',
      '.le-titel{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:clamp(30px,4.6vw,44px);line-height:1.05;letter-spacing:-.015em;margin:4px 0 8px}',
      '.le-meta{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}',
      '.le-meta span{background:#fff;border:1.5px solid #14181B;border-radius:99px;padding:3px 11px;font-size:12.5px;font-weight:800}',
      '.le-werk{position:sticky;top:8px;z-index:5;display:flex;gap:8px;flex-wrap:wrap;background:#FAF6EC;padding:8px 0 12px}',
      '.le-werk .le-btn{padding:9px 15px;font-size:13.5px}',
      '.le-abs{position:relative;background:#fff;border:1.5px solid #14181B;border-radius:16px;padding:16px 18px 12px;margin-bottom:14px;font-size:18.5px;line-height:1.7}',
      '.le-abs-fuss{display:flex;gap:6px;margin-top:6px}',
      '.le-mini{border:1.5px solid #14181B;background:#FAF6EC;border-radius:99px;padding:4px 11px;font-weight:700;font-size:12.5px;cursor:pointer}',
      '.le-ueb{margin-top:8px;padding-top:8px;border-top:1.5px dashed #E4DCCD;color:#0E6D85;font-size:15.5px;line-height:1.55}',
      '.le-fragen{background:#FFF6CC;border:1.5px solid #14181B;border-radius:18px;padding:18px 20px;margin:20px 0}',
      '.le-fragen b{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:20px}',
      '.le-fragen ol{margin:8px 0 0;padding-left:20px;line-height:1.6}',
      '.le-ende{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0 40px}',
      '.le-laed{display:flex;gap:6px;justify-content:center;padding:40px}.le-laed i{width:11px;height:11px;border-radius:50%;background:#1B9BC0;animation:wkPunkt 1s infinite ease-in-out}',
      '.le-laed i:nth-child(2){animation-delay:.15s}.le-laed i:nth-child(3){animation-delay:.3s}',
      '@keyframes wkPunkt{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-4px)}}',
      '@media(max-width:760px){.le-hero{grid-template-columns:1fr}.le-hero-bild{min-height:140px;font-size:64px;border-right:none;border-bottom:1.5px solid #14181B}.le-abs{font-size:17px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function ziel() { return document.getElementById('v-lesen'); }

  /* ---------- Übersicht ---------- */
  function uebersicht() {
    var v = ziel(); if (!v) return; stil(); if (window.WortKarte) WortKarte.zu();
    var l = texte(), letzt = l.filter(function (t) { return !t.gelesen; })[0] || l[0];
    var h = '<div class="le-kopf"><div><p class="le-k">Lesen</p><h1 class="le-h1">Lesen, Wort für Wort</h1></div>'
      + '<button class="le-btn" onclick="LESEN.importAuf()">⤓ Text importieren</button></div>';
    if (letzt) {
      h += '<div class="le-hero" onclick="LESEN.oeffnen(\'' + E(letzt.id) + '\')"><div class="le-hero-bild">' + (letzt.em || '📖') + '</div>'
        + '<div class="le-hero-in"><small>' + (letzt.gelesen ? 'Nochmal lesen' : 'Weiterlesen') + ' · ' + E(letzt.niveau || niveau()) + '</small>'
        + '<h2>' + E(letzt.titel) + '</h2>' + (letzt.untertitel ? '<p>' + E(letzt.untertitel) + '</p>' : '')
        + '<div><button class="le-btn rot" type="button">Lesen →</button></div></div></div>';
    }
    h += '<h2 class="le-h2">Ideen für dich</h2><div class="le-grid">' + ideen().map(function (x, i) {
      return '<button class="le-karte" id="leIdee' + i + '" onclick="LESEN.schreiben(' + i + ')"><span class="em">' + (EMO[x.interesse] || '📖') + '</span>'
        + '<b>' + E(x.thema) + '</b><span>' + E(x.interesse) + '</span><span class="tag">Niveau ' + E(niveau()) + '</span></button>';
    }).join('') + '</div>';
    h += '<h2 class="le-h2">Deine Texte</h2>';
    h += l.length ? '<div class="le-grid">' + l.map(function (t) {
      return '<button class="le-karte" onclick="LESEN.oeffnen(\'' + E(t.id) + '\')"><span class="em">' + (t.em || '📖') + '</span>'
        + '<b>' + E(t.titel) + '</b><span>' + E(t.quelle || 'deutschoderwas') + (t.gelesen ? ' · ✓ gelesen' : '') + '</span></button>';
    }).join('') + '</div>' : '<div class="le-leer">Noch keine Texte. Wähl oben eine Idee – oder importiere einen Text oder einen Link.</div>';
    v.innerHTML = h;
    AKT_IDEEN = ideen();
  }
  var AKT_IDEEN = [];

  function schreiben(i) {
    var x = AKT_IDEEN[i]; if (!x) return;
    var k = document.getElementById('leIdee' + i); if (k) { k.classList.add('laed'); k.querySelector('b').textContent = 'Wird geschrieben …'; }
    api({ art: 'artikel', thema: x.thema, niveau: niveau(), interessen: x.interesse }).then(function (j) {
      if (!j || !j.ok || !j.absaetze || !j.absaetze.length) throw 0;
      var t = { id: 'a' + Date.now(), titel: j.titel || x.thema, untertitel: j.untertitel, absaetze: j.absaetze, fragen: j.fragen || [],
        quelle: 'deutschoderwas', niveau: niveau(), em: EMO[x.interesse] || '📖', am: Date.now() };
      ablegen(t); oeffnen(t.id);
    }).catch(function () {
      if (k) { k.classList.remove('laed'); k.querySelector('b').textContent = 'Hat nicht geklappt – nochmal tippen'; }
    });
  }

  /* ---------- Import ---------- */
  var IMP = 'link';
  function importAuf() {
    stil(); zu();
    var d = document.createElement('div'); d.className = 'le-hg'; d.id = 'leHg';
    d.onclick = function (e) { if (e.target === d) zu(); };
    d.innerHTML = '<div class="le-dlg"><button class="le-x" onclick="LESEN.zu()" aria-label="Schließen">✕</button>'
      + '<p class="le-k">Text importieren</p><h3>Lies, was dich interessiert</h3>'
      + '<p>Füge einen Link zu einem deutschen Artikel ein – oder kopiere den Text direkt hier hinein.</p>'
      + '<div class="le-tabs"><button id="leTL" class="on" onclick="LESEN.tab(\'link\')">🔗 Link</button><button id="leTT" onclick="LESEN.tab(\'text\')">📝 Text</button></div>'
      + '<div id="leImpIn"></div><div class="le-fehler" id="leF"></div>'
      + '<button class="le-btn rot" id="leImpK" onclick="LESEN.importieren()">Zum Lesen öffnen</button></div>';
    document.body.appendChild(d); tab('link');
  }
  function tab(t) {
    IMP = t;
    var a = document.getElementById('leTL'), b = document.getElementById('leTT'); if (!a) return;
    a.classList.toggle('on', t === 'link'); b.classList.toggle('on', t === 'text');
    document.getElementById('leImpIn').innerHTML = t === 'link'
      ? '<input id="leUrl" type="url" placeholder="https://www.… (deutscher Artikel)">'
      : '<input id="leTitel" placeholder="Titel (optional)"><textarea id="leText" placeholder="Text hier einfügen …"></textarea>';
  }
  function zu() { var d = document.getElementById('leHg'); if (d) d.remove(); }
  function importieren() {
    var f = document.getElementById('leF'), k = document.getElementById('leImpK'); f.textContent = '';
    if (IMP === 'text') {
      var tx = (document.getElementById('leText').value || '').trim();
      if (tx.split(/\s+/).length < 5) { f.textContent = 'Bitte füge einen etwas längeren Text ein.'; return; }
      var abs = tx.split(/\n\s*\n|\n/).map(function (x) { return x.trim(); }).filter(Boolean);
      var t = { id: 'i' + Date.now(), titel: (document.getElementById('leTitel').value || '').trim() || abs[0].split(' ').slice(0, 7).join(' ') + ' …',
        absaetze: abs, quelle: 'eigener Text', niveau: '', em: '📝', importiert: true, am: Date.now() };
      ablegen(t); zu(); oeffnen(t.id); return;
    }
    var url = (document.getElementById('leUrl').value || '').trim();
    if (!/^https?:\/\//i.test(url)) { f.textContent = 'Bitte einen vollständigen Link einfügen (mit https://).'; return; }
    k.disabled = true; k.textContent = 'Text wird geholt …';
    api({ art: 'link', url: url }).then(function (j) {
      if (!j || !j.ok) throw new Error((j && j.error) || 'x');
      var t = { id: 'l' + Date.now(), titel: j.titel, absaetze: j.absaetze, quelle: j.quelle, url: url, niveau: '', em: '🔗', importiert: true, am: Date.now() };
      ablegen(t); zu(); oeffnen(t.id);
    }).catch(function (e) {
      k.disabled = false; k.textContent = 'Zum Lesen öffnen';
      f.textContent = /kein_text/.test(e.message) ? 'Auf dieser Seite haben wir keinen Text gefunden. Kopiere den Text lieber direkt hinein.'
        : 'Diese Seite lässt sich nicht öffnen. Kopiere den Text lieber direkt hinein.';
    });
  }

  /* ---------- Leser ---------- */
  var AKT = null, UEB = {};
  function saetze(abs) {
    return String(abs).split(/(?<=[.!?…])\s+/).map(function (s) {
      return '<span data-satz="' + E(s) + '">' + (window.WortKarte ? WortKarte.text(s) : E(s)) + '</span>';
    }).join(' ');
  }
  function oeffnen(id) {
    var t = holen(id); if (!t) return uebersicht();
    AKT = t; stil(); zu(); if (window.WortKarte) WortKarte.zu(); window.WK_QUELLE = 'Aus dem Lesen: ' + t.titel;
    if (location.hash !== '#lesen') { try { history.replaceState(null, '', '#lesen'); } catch (e) {} }
    var v = ziel(); if (!v) return;
    var woerter = t.absaetze.join(' ').split(/\s+/).length, min = Math.max(1, Math.round(woerter / 130));
    var h = '<div class="le-leser"><button class="le-zur" onclick="LESEN.uebersicht()">← Alle Texte</button>'
      + '<h1 class="le-titel">' + E(t.titel) + '</h1>'
      + '<div class="le-meta"><span>' + min + ' Min. Lesezeit</span><span>' + woerter + ' Wörter</span>'
      + (t.niveau ? '<span>Niveau ' + E(t.niveau) + '</span>' : '') + '<span>' + E(t.quelle || 'deutschoderwas') + '</span></div>'
      + '<div class="le-werk"><button class="le-btn tk" onclick="LESEN.allesHoeren()">▶ Alles anhören</button>'
      + (t.importiert ? '<button class="le-btn hell" id="leVer" onclick="LESEN.vereinfachen()">Auf mein Niveau (' + E(niveau()) + ') vereinfachen</button>' : '')
      + (l1() ? '<button class="le-btn hell" onclick="LESEN.alleUeb()">🌐 Alles übersetzen</button>' : '') + '</div>'
      + '<p style="color:#5F6B76;font-size:14px;margin:0 0 12px">Tipp auf ein Wort: Bedeutung, Übersetzung, Beispiel – und ab in deinen Vokabeltrainer.</p>'
      + t.absaetze.map(function (a, i) {
        return '<div class="le-abs" id="leA' + i + '">' + saetze(a)
          + '<div class="le-abs-fuss"><button class="le-mini" onclick="LESEN.hoeren(' + i + ')">▶ Anhören</button>'
          + (l1() ? '<button class="le-mini" onclick="LESEN.ueb(' + i + ')">🌐 Übersetzen</button>' : '') + '</div>'
          + '<div id="leU' + i + '"></div></div>';
      }).join('')
      + (t.fragen && t.fragen.length ? '<div class="le-fragen"><b>Hast du alles verstanden?</b><ol>'
          + t.fragen.map(function (f) { return '<li>' + E(f) + '</li>'; }).join('') + '</ol></div>' : '')
      + '<div class="le-ende"><button class="le-btn rot" onclick="LESEN.mitAmanda()">🎙 Mit Amanda darüber sprechen</button>'
      + '<button class="le-btn hell" onclick="LESEN.fertig()">' + (t.gelesen ? '✓ Gelesen' : '✓ Fertig gelesen') + '</button></div></div>';
    v.innerHTML = h; window.scrollTo({ top: 0, behavior: 'instant' });
  }
  function hoeren(i) { if (window.sagen && AKT) window.sagen(AKT.absaetze[i]); }
  function allesHoeren() { if (window.sagen && AKT) window.sagen(AKT.absaetze.join(' ')); }
  function ueb(i) {
    var z = document.getElementById('leU' + i); if (!z || !AKT) return;
    var key = AKT.id + ':' + i;
    if (UEB[key]) { z.innerHTML = z.innerHTML ? '' : '<div class="le-ueb">' + E(UEB[key]) + '</div>'; return; }
    z.innerHTML = '<div class="le-ueb">Übersetzung kommt …</div>';
    api({ art: 'uebersetzen', text: AKT.absaetze[i], l1: l1() }).then(function (j) {
      if (!j || !j.ok) throw 0; UEB[key] = j.uebersetzung; z.innerHTML = '<div class="le-ueb">' + E(j.uebersetzung) + '</div>';
    }).catch(function () { z.innerHTML = '<div class="le-ueb">Die Übersetzung kam nicht an. Tipp nochmal.</div>'; });
  }
  function alleUeb() { if (AKT) AKT.absaetze.forEach(function (a, i) { var z = document.getElementById('leU' + i); if (z && !z.innerHTML) ueb(i); }); }
  function vereinfachen() {
    var b = document.getElementById('leVer'); if (!AKT || !b) return;
    b.disabled = true; b.textContent = 'Wird vereinfacht …';
    api({ art: 'vereinfachen', text: AKT.absaetze.join('\n\n').slice(0, 6000), niveau: niveau() }).then(function (j) {
      if (!j || !j.ok || !j.absaetze.length) throw 0;
      var t = Object.assign({}, AKT, { id: AKT.id + 'v', titel: AKT.titel + ' (einfach)', absaetze: j.absaetze, niveau: niveau(), importiert: false });
      ablegen(t); oeffnen(t.id);
    }).catch(function () { b.disabled = false; b.textContent = 'Hat nicht geklappt – nochmal'; });
  }
  function fertig() {
    if (!AKT) return;
    var l = texte().map(function (x) { if (x.id === AKT.id) x.gelesen = true; return x; }); speichern(l);
    try { var k = 'dow_gelesen_' + new Date().toISOString().slice(0, 10);
      localStorage.setItem(k, String((+localStorage.getItem(k) || 0) + AKT.absaetze.join(' ').split(/\s+/).length)); } catch (e) {}
    AKT.gelesen = true; oeffnen(AKT.id);
  }
  function mitAmanda() {
    if (!AKT) return;
    window.AM_THEMA = AKT.titel; window.AM_THEMA_ANZEIGE = AKT.titel;
    if (typeof window.go === 'function') window.go('amandasprechen');
  }

  /* ---------- Einhängen ---------- */
  function wennLesen() { if ((location.hash || '').replace('#', '') === 'lesen' && ziel() && !ziel().querySelector('.le-kopf,.le-leser')) uebersicht(); }
  window.addEventListener('hashchange', wennLesen);
  window.addEventListener('load', function () { setTimeout(wennLesen, 300); });
  setTimeout(wennLesen, 800);

  window.LESEN = { uebersicht: uebersicht, schreiben: schreiben, importAuf: importAuf, tab: tab, zu: zu, importieren: importieren,
    oeffnen: oeffnen, hoeren: hoeren, allesHoeren: allesHoeren, ueb: ueb, alleUeb: alleUeb, vereinfachen: vereinfachen,
    fertig: fertig, mitAmanda: mitAmanda };
})();
