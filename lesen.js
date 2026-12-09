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
  /* 09.12.2026 Julia: „Bild zum Text, schön worum es geht, Übungen –
     alles anschaulich, dass das Auge lernen will“. Titelbild aus
     bilder/lesen (gleicher Zeichenstil), Wörter mit echtem Foto aus vok-bild. */
  var BILD_NACH_INTERESSE = { 'Reisen': 'reise', 'Arbeit & Karriere': 'buero', 'Familie & Kinder': 'familie', 'Kochen & Essen': 'cafe',
    'Gesundheit': 'praxis', 'Sport': 'sport', 'Kultur & Geschichte': 'bibliothek', 'Filme & Serien': 'kino', 'Musik': 'musik',
    'Nachrichten & Politik': 'zettel', 'Technik': 'handy', 'Natur & Umwelt': 'fahrrad', 'Geld & Wohnen': 'wohnung',
    'Psychologie': 'yoga', 'Mode & Beauty': 'friseur', 'Tiere': 'tier' };
  var BILD_WORT = [[/brot|bäcker/i, 'baeckerei'], [/kaffee|kuchen|café|cafe/i, 'cafe'], [/bahn|zug|ticket/i, 'bahn'], [/fahrrad/i, 'fahrrad'],
    [/wohnung|miete|nebenkosten|umzug/i, 'wohnung'], [/arzt|praxis/i, 'praxis'], [/schule|kita|elternabend/i, 'schule'], [/müll/i, 'muell'],
    [/handy|smartphone/i, 'handy'], [/hund|katze|tier/i, 'tier'], [/kino|film|tatort|serie/i, 'kino'], [/musik|lied|schlager/i, 'musik'],
    [/job|arbeit|kolleg|büro|feierabend/i, 'buero'], [/familie|eltern|kinder/i, 'familie'], [/supermarkt|einkauf/i, 'supermarkt'],
    [/fußball|sport|verein/i, 'sport'], [/reise|urlaub|weihnachtsm|alpen/i, 'reise'], [/bibliothek|buch|lesen/i, 'bibliothek']];
  function bildVon(t) {
    var n = (t && t.bild) || '';
    if (!n) { var q = ((t && t.titel) || '') + ' ' + ((t && t.thema) || ''); for (var i = 0; i < BILD_WORT.length; i++) if (BILD_WORT[i][0].test(q)) { n = BILD_WORT[i][1]; break; } }
    if (!n) n = BILD_NACH_INTERESSE[t && t.interesse] || 'allgemein';
    return 'bilder/lesen/' + n + '.webp';
  }
  function bildImg(t, kl) { return '<img class="' + kl + '" src="' + bildVon(t) + '" alt="" loading="lazy" onerror="this.src=\'bilder/lesen/allgemein.webp\'">'; }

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
      /* 09.12. bunt: Bilder + Übungen */
      '.le-hero-bild{background:#F6EBD6 !important;background-image:none !important}.le-hb{width:100%;height:100%;max-height:300px;object-fit:contain;display:block}',
      '.le-kb{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px;border:1.5px solid #14181B;background:#F6EBD6;margin-bottom:4px}',
      '.le-kopfbild{display:grid;grid-template-columns:220px 1fr;gap:0;background:#fff;border:1.5px solid #14181B;box-shadow:5px 5px 0 #14181B;border-radius:22px;overflow:hidden;margin:4px 0 22px}',
      '.le-kbild{width:100%;height:100%;min-height:200px;object-fit:cover;background:#F6EBD6;border-right:1.5px solid #14181B}',
      '.le-kopf-in{padding:22px 24px}.le-kopf-in .le-titel{margin-top:2px}.le-unter{color:#39424B;font-size:17px;margin:0 0 12px}',
      '.le-bw-kopf{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:4px 0 10px}.le-bw-kopf b{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:20px}.le-bw-kopf span{color:#5F6B76;font-size:13.5px}',
      '.le-bw{display:flex;gap:12px;overflow-x:auto;padding:2px 4px 10px;margin-bottom:12px}',
      '.le-bw button{flex:0 0 118px;background:#fff;border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;border-radius:16px;padding:8px;cursor:pointer;font:800 14px Inter,sans-serif;color:#14181B;transition:transform .15s}',
      '.le-bw button:hover{transform:translateY(-3px) rotate(-1deg)}.le-bw img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px;display:block;margin-bottom:6px}',
      '.le-ueb-box{background:#fff;border:1.5px solid #14181B;box-shadow:4px 4px 0 #1B9BC0;border-radius:20px;padding:20px 20px 16px;margin:22px 0}',
      '.le-ueb-box h3,.le-amanda h3{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:24px;margin:2px 0 14px}',
      '.le-rf{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 14px;border:1.5px solid #E4DCCD;border-radius:14px;margin-bottom:10px;font-size:16.5px;transition:background .2s}',
      '.le-rf div{display:flex;gap:6px;flex-shrink:0}',
      '.le-rf button,.le-bq button,.le-lu button{border:1.5px solid #14181B;background:#FAF6EC;border-radius:99px;padding:7px 14px;font:800 14px Inter,sans-serif;cursor:pointer;color:#14181B;transition:transform .12s}',
      '.le-rf button:hover,.le-bq button:hover,.le-lu button:hover{transform:translateY(-2px)}',
      '#leUeb button.gut{background:#2FA36B !important;color:#fff;border-color:#14181B;animation:leHopp .4s}',
      '#leUeb button.schlecht{background:#FDECEA !important;color:#D42A21;text-decoration:line-through}',
      '#leUeb button:disabled{cursor:default;transform:none}',
      '.le-rf.fertig{background:#EAF7F0;border-color:#2FA36B}.le-rf.daneben{background:#FFF6CC;border-color:#E3A21A}',
      '.le-bq-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}',
      '.le-bq{border:1.5px solid #E4DCCD;border-radius:16px;padding:10px;text-align:center}.le-bq.fertig{border-color:#2FA36B;background:#EAF7F0}',
      '.le-bq img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;margin-bottom:10px}.le-bq div{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}',
      '.le-lu{padding:12px 14px;border:1.5px solid #E4DCCD;border-radius:14px;margin-bottom:10px}.le-lu.fertig{border-color:#2FA36B;background:#EAF7F0}',
      '.le-lu p{font-size:17px;line-height:1.6;margin:0 0 10px}.le-lu div{display:flex;flex-wrap:wrap;gap:6px}',
      '.gap{display:inline-block;min-width:70px;border-bottom:2.5px solid #1B9BC0;text-align:center;font-weight:800;color:#0E6D85}.gap.voll{color:#1F7A4D;border-color:#2FA36B;animation:leHopp .4s}',
      '.le-stand{text-align:center;font-weight:800;font-size:16px;margin:4px 0 18px;min-height:22px}',
      '.le-amanda{display:grid;grid-template-columns:150px 1fr;gap:20px;align-items:center;background:#E3F3F8;border:1.5px solid #14181B;box-shadow:5px 5px 0 #14181B;border-radius:22px;padding:20px 22px;margin:26px 0 14px}',
      '.le-amanda img{width:100%;max-height:210px;object-fit:contain;border-radius:16px}.le-amanda ul{margin:0 0 14px;padding-left:20px;line-height:1.6;font-size:16px}',
      '@keyframes leHopp{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1)}}',
      '@media(max-width:760px){.le-kopfbild,.le-amanda{grid-template-columns:1fr}.le-kbild{min-height:160px;max-height:200px;border-right:none;border-bottom:1.5px solid #14181B}.le-amanda img{max-width:120px}.le-rf{flex-direction:column;align-items:flex-start}}',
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
      h += '<div class="le-hero" onclick="LESEN.oeffnen(\'' + E(letzt.id) + '\')"><div class="le-hero-bild">' + bildImg(letzt, 'le-hb') + '</div>'
        + '<div class="le-hero-in"><small>' + (letzt.gelesen ? 'Nochmal lesen' : 'Weiterlesen') + ' · ' + E(letzt.niveau || niveau()) + '</small>'
        + '<h2>' + E(letzt.titel) + '</h2>' + (letzt.untertitel ? '<p>' + E(letzt.untertitel) + '</p>' : '')
        + '<div><button class="le-btn rot" type="button">Lesen →</button></div></div></div>';
    }
    h += '<h2 class="le-h2">Ideen für dich</h2><div class="le-grid">' + ideen().map(function (x, i) {
      return '<button class="le-karte" id="leIdee' + i + '" onclick="LESEN.schreiben(' + i + ')">' + bildImg(x, 'le-kb')
        + '<b>' + E(x.thema) + '</b><span>' + E(x.interesse) + '</span><span class="tag">Niveau ' + E(niveau()) + '</span></button>';
    }).join('') + '</div>';
    h += '<h2 class="le-h2">Deine Texte</h2>';
    h += l.length ? '<div class="le-grid">' + l.map(function (t) {
      return '<button class="le-karte" onclick="LESEN.oeffnen(\'' + E(t.id) + '\')">' + bildImg(t, 'le-kb')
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
        quelle: 'deutschoderwas', niveau: niveau(), em: EMO[x.interesse] || '📖', thema: x.thema, interesse: x.interesse, am: Date.now() };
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
      + '<div class="le-kopfbild">' + bildImg(t, 'le-kbild') + '<div class="le-kopf-in"><p class="le-k">' + E(t.interesse || 'Lesen') + '</p>'
      + '<h1 class="le-titel">' + E(t.titel) + '</h1>' + (t.untertitel ? '<p class="le-unter">' + E(t.untertitel) + '</p>' : '')
      + '<div class="le-meta"><span>' + min + ' Min. Lesezeit</span><span>' + woerter + ' Wörter</span>'
      + (t.niveau ? '<span>Niveau ' + E(t.niveau) + '</span>' : '') + '<span>' + E(t.quelle || 'deutschoderwas') + '</span></div></div></div>'
      + '<div id="leBW"></div>'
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
      + '<div id="leUeb"></div>'
      + '<div class="le-amanda"><img src="amanda/a-kaffee.webp" alt="" onerror="this.remove()"><div><p class="le-k">Jetzt sprechen</p>'
      + '<h3>Erzähl Amanda davon</h3><div id="leGespr">' + gespraechHtml(t) + '</div>'
      + '<button class="le-btn rot" onclick="LESEN.mitAmanda()">🎙 Mit Amanda darüber sprechen</button></div></div>'
      + '<div class="le-ende"><button class="le-btn hell" onclick="LESEN.fertig()">' + (t.gelesen ? '✓ Gelesen' : '✓ Fertig gelesen') + '</button></div></div>';
    v.innerHTML = h; window.scrollTo({ top: 0, behavior: 'instant' });
    bildWoerter(t); uebungen(t);
  }
  function gespraechHtml(t) {
    var g = (t.ueb && t.ueb.gespraech && t.ueb.gespraech.length) ? t.ueb.gespraech : (t.fragen || []);
    return g.length ? '<ul>' + g.map(function (f) { return '<li>' + E(f) + '</li>'; }).join('') + '</ul>' : '<p>Was hast du verstanden? Was denkst du darüber?</p>';
  }
  /* Nomen aus dem Text, für die es ein geprüftes Bild gibt (wort-ki.js:
     nur Schlüssel mit der/die/das = Nomen, ein einzelnes Wort). */
  var NOMEN = null;
  function nomenListe() {
    if (NOMEN) return NOMEN; var m = window.WORT_KI; if (!m) return null; NOMEN = {};
    Object.keys(m).forEach(function (k) { var r = k.match(/^(der|die|das) ([a-zäöüß]{3,})$/); if (r && !NOMEN[r[2]]) NOMEN[r[2]] = { art: r[1], bild: m[k] }; });
    return NOMEN;
  }
  function fotoWoerter(t) {
    var m = nomenListe(); if (!m) return [];
    var gesehen = {}, out = [];
    t.absaetze.join(' ').split(/[^A-Za-zÄÖÜäöüß]+/).forEach(function (w) {
      if (w.length < 3 || w[0] === w[0].toLowerCase()) return;
      var n = w.toLowerCase(), kand = [n, n.replace(/(en|er|n|e|s)$/, ''), n.replace(/e?n$/, ''), n.replace(/ä/, 'a').replace(/e$/, '')];
      for (var i = 0; i < kand.length; i++) { var k = kand[i];
        if (m[k] && !gesehen[k]) { gesehen[k] = 1; out.push({ wort: k.charAt(0).toUpperCase() + k.slice(1), art: m[k].art, bild: m[k].bild }); break; } }
    });
    return out.slice(0, 8);
  }
  function mitVokBild(fn) {
    if (window.WORT_KI) return fn();
    var s = document.getElementById('wortKiIdx');
    if (!s) { s = document.createElement('script'); s.id = 'wortKiIdx'; s.src = 'wort-ki.js?v=1'; document.head.appendChild(s); }
    s.addEventListener('load', fn);
  }
  var FOTOS = [];
  function bildWoerter(t) {
    mitVokBild(function () {
      if (!AKT || AKT.id !== t.id) return;
      FOTOS = fotoWoerter(t); var z = document.getElementById('leBW'); if (!z || !FOTOS.length) return;
      z.innerHTML = '<div class="le-bw-kopf"><b>Wörter im Text</b><span>Schau sie dir an, bevor du liest – tipp zum Anhören</span></div><div class="le-bw">'
        + FOTOS.map(function (f) { return '<button onclick="window.sagen&&sagen(\'' + E(f.art + ' ' + f.wort).replace(/'/g, '') + '\')"><img src="' + f.bild + '" alt="" loading="lazy" onerror="this.parentNode.remove()"><span><i>' + E(f.art) + '</i> ' + E(f.wort) + '</span></button>'; }).join('')
        + '</div>';
      zeigeUeb(t);
    });
  }
  function mischen(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function uebungen(t) {
    var z = document.getElementById('leUeb'); if (!z) return;
    if (t.ueb) return zeigeUeb(t);
    z.innerHTML = '<div class="le-ueb-box"><p class="le-k">Übungen</p><h3>Deine Übungen werden vorbereitet …</h3><div class="le-laed"><i></i><i></i><i></i></div></div>';
    api({ art: 'textuebungen', text: t.absaetze.join('\n\n').slice(0, 5000), niveau: t.niveau || niveau() }).then(function (j) {
      if (!j || !j.ok) throw 0;
      t.ueb = { richtig_falsch: j.richtig_falsch || [], luecken: j.luecken || [], gespraech: j.gespraech || [] };
      if (j.bild && !t.bild) t.bild = j.bild;
      ablegen(t); if (AKT && AKT.id === t.id) { AKT = t; zeigeUeb(t);
        var g = document.getElementById('leGespr'); if (g) g.innerHTML = gespraechHtml(t);
        if (j.bild) { var kb = document.querySelector('.le-kbild'); if (kb) kb.src = bildVon(t); } }
    }).catch(function () {
      z.innerHTML = '<div class="le-ueb-box"><p class="le-k">Übungen</p><h3>Die Übungen kamen nicht an.</h3><button class="le-btn" onclick="LESEN.uebNeu()">Nochmal versuchen</button></div>';
    });
  }
  var PUNKTE = { ok: 0, alle: 0 };
  function zeigeUeb(t) {
    var z = document.getElementById('leUeb'); if (!z || !t.ueb) return;
    var u = t.ueb, nr = 0, h = '';
    PUNKTE = { ok: 0, alle: 0 };
    if (u.richtig_falsch.length) {
      nr++; h += '<div class="le-ueb-box"><p class="le-k">Übung ' + nr + '</p><h3>Richtig oder falsch?</h3>'
        + u.richtig_falsch.map(function (r, i) {
          return '<div class="le-rf" id="leRF' + i + '"><span>' + E(r.satz) + '</span><div><button class="ja" onclick="LESEN.rf(' + i + ',true)">✓ richtig</button><button class="nein" onclick="LESEN.rf(' + i + ',false)">✗ falsch</button></div></div>';
        }).join('') + '</div>';
    }
    if (FOTOS.length >= 3) {
      nr++; var runden = mischen(FOTOS).slice(0, 3);
      h += '<div class="le-ueb-box"><p class="le-k">Übung ' + nr + '</p><h3>Welches Wort passt zum Bild?</h3><div class="le-bq-grid">'
        + runden.map(function (f, i) {
          var opt = mischen([f.wort].concat(mischen(FOTOS.filter(function (x) { return x.wort !== f.wort; })).slice(0, 2).map(function (x) { return x.wort; })));
          return '<div class="le-bq" id="leBQ' + i + '"><img src="' + f.bild + '" alt=""><div>' + opt.map(function (o) {
            return '<button onclick="LESEN.bq(' + i + ',this,' + (o === f.wort) + ')">' + E(o) + '</button>'; }).join('') + '</div></div>';
        }).join('') + '</div></div>';
    }
    if (u.luecken.length) {
      nr++; h += '<div class="le-ueb-box"><p class="le-k">Übung ' + nr + '</p><h3>Was fehlt?</h3>'
        + u.luecken.map(function (l, i) {
          var opt = mischen([l.loesung].concat(l.falsch));
          return '<div class="le-lu" id="leLU' + i + '"><p>' + E(l.satz).replace('___', '<span class="gap">&nbsp;?&nbsp;</span>') + '</p><div>'
            + opt.map(function (o) { return '<button onclick="LESEN.lu(' + i + ',this,' + (o === l.loesung) + ')">' + E(o) + '</button>'; }).join('') + '</div></div>';
        }).join('') + '</div>';
    }
    if (nr) h += '<div class="le-stand" id="leStand"></div>';
    z.innerHTML = h;
  }
  function stand() {
    var s = document.getElementById('leStand'); if (!s) return;
    s.innerHTML = PUNKTE.ok + ' richtig · weiter so!';
    if (PUNKTE.alle && !document.querySelector('#leUeb button:not([disabled])')) s.innerHTML = '🎉 Geschafft: ' + PUNKTE.ok + ' von ' + PUNKTE.alle + ' beim ersten Versuch richtig. Jetzt erzähl Amanda davon!';
  }
  function antwort(box, btn, ok) {
    if (!box || box.dataset.fertig) return;
    if (!box.dataset.versucht) { PUNKTE.alle++; if (ok) PUNKTE.ok++; box.dataset.versucht = 1; }
    if (ok) { btn.classList.add('gut'); box.dataset.fertig = 1; box.classList.add('fertig');
      Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) { b.disabled = true; }); }
    else { btn.classList.add('schlecht'); btn.disabled = true; }
    stand();
  }
  function rf(i, wahl) {
    var box = document.getElementById('leRF' + i), r = AKT && AKT.ueb && AKT.ueb.richtig_falsch[i]; if (!box || !r) return;
    var ok = (wahl === r.richtig), btn = box.querySelector(wahl ? '.ja' : '.nein');
    if (!ok) { box.dataset.fertig = ''; antwort(box, btn, false); var other = box.querySelector(wahl ? '.nein' : '.ja'); antwort(box, other, true); box.classList.add('daneben'); return; }
    antwort(box, btn, true);
  }
  function bq(i, btn, ok) { antwort(document.getElementById('leBQ' + i), btn, ok); }
  function lu(i, btn, ok) {
    var box = document.getElementById('leLU' + i); antwort(box, btn, ok);
    if (ok) { var g = box.querySelector('.gap'); if (g) { g.textContent = btn.textContent; g.classList.add('voll'); } }
  }
  function uebNeu() { if (AKT) { delete AKT.ueb; uebungen(AKT); } }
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
    fertig: fertig, mitAmanda: mitAmanda, rf: rf, bq: bq, lu: lu, uebNeu: uebNeu };
})();
