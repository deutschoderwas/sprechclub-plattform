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
  /* 09.12.2026 (Julia: „auch beim Lesen muss man das Niveau ändern
     können“): Wer oben ein Lese-Niveau wählt, bekommt Texte auf diesem
     Niveau – unabhängig vom Profil. Ohne Wahl gilt das Profil. */
  var NIVEAUS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  function leseNiveau() { try { var n = localStorage.getItem('dow_lesen_niveau'); return NIVEAUS.indexOf(n) >= 0 ? n : ''; } catch (e) { return ''; } }
  function profilNiveau() { try { return (window.ICH && window.ICH.niveau()) || (window.LZ && LZ.data && LZ.data.start_niveau) || 'B1'; } catch (e) { return 'B1'; } }
  function niveau() { var n = leseNiveau() || String(profilNiveau() || 'B1').slice(0, 2).toUpperCase(); return NIVEAUS.indexOf(n) >= 0 ? n : 'B1'; }
  function niveauWahl(aktiv, fn) {
    return '<div class="le-niv" role="group" aria-label="Niveau">' + NIVEAUS.map(function (n) {
      return '<button type="button" class="' + (n === aktiv ? 'an' : '') + '" onclick="LESEN.' + fn + '(\'' + n + '\')">' + n + '</button>';
    }).join('') + '</div>';
  }
  function niveauSetzen(n) { try { localStorage.setItem('dow_lesen_niveau', n); } catch (e) {} uebersicht(); }

  /* ---------- Wort für Wort (09.12.2026, Vorbild aus Julias Screenshot) ----------
     Jeder Satz steht in eigener Zeile. Tipp auf ein Wort: Der Satz wird
     markiert, das Wort eingerahmt, und DIREKT UNTER DEM SATZ steht, was
     es heißt (Grundform mit Artikel, Plural/Info, Übersetzung, Bedeutung,
     „+ Vokabeltrainer“, „Mehr“). Nichts verdeckt den Text. Rechts am Satz:
     ganzen Satz übersetzen / anhören. Nachgeschlagene Wörter bekommen
     einen Rahmen; oben zählt „Wörter · N“ mit. Alles pro Text gemerkt. */
  function wortKey(w) { return String(w || '').toLowerCase(); }
  function satzZeile(s, a, k) {
    var inner = String(s).split(/(\s+)/).map(function (t) {
      if (/^\s+$/.test(t)) return t;
      var m = t.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}][\p{L}\p{N}'’\-]*)([^\p{L}\p{N}]*)$/u);
      if (!m) return E(t);
      return E(m[1]) + '<span class="le-w" data-k="' + E(wortKey(m[2])) + '">' + E(m[2]) + '</span>' + E(m[3]);
    }).join('');
    return '<div class="le-s" data-satz="' + E(s) + '" id="leS' + a + '_' + k + '"><div class="le-s-txt">' + inner + '</div>'
      + '<div class="le-s-k"><button type="button" class="le-sk" data-was="ueb" aria-label="Satz übersetzen">🌐</button>'
      + '<button type="button" class="le-sk" data-was="hoer" aria-label="Satz anhören">▶</button></div></div>'
      + '<div class="le-info" id="leI' + a + '_' + k + '" hidden></div>';
  }
  function woerterZahl() { var n = Object.keys((AKT && AKT.woerter) || {}).length, z = document.getElementById('leWZ'); if (z) z.textContent = n; return n; }
  function gesehenMarkieren() {
    var g = (AKT && AKT.woerter) || {};
    document.querySelectorAll('#v-lesen .le-w').forEach(function (el) { el.classList.toggle('le-gesehen', !!g[el.getAttribute('data-k')]); });
    woerterZahl();
  }
  function wortMerkenImText(key, d) {
    var l = texte(), t = l.filter(function (x) { return x.id === AKT.id; })[0];
    AKT.woerter = AKT.woerter || {}; AKT.woerter[key] = d;
    if (t) { t.woerter = AKT.woerter; speichern(l); }
  }
  function infoHtml(d, neu) {
    var kopf = (d.artikel ? d.artikel + ' ' : '') + (d.grundform || d.wort);
    var haupt = d.uebersetzung || d.bedeutung || '';
    return '<div class="le-wi"><span class="le-wi-ic">Aa</span><b>' + E(kopf) + '</b>'
      + (d.info ? '<span class="le-wi-plu">' + E(d.info) + '</span>' : '')
      + (haupt ? '<span class="le-wi-ueb">' + E(haupt) + '</span>' : '')
      + (neu ? '<span class="le-wi-neu">Neu</span>' : '')
      + '<span class="le-wi-rechts"><button type="button" class="le-wi-b" data-was="sag" data-sag="' + E(kopf) + '" aria-label="Wort anhören">▶</button>'
      + '<button type="button" class="le-wi-b gelb" data-was="merk">+ Vokabeltrainer</button>'
      + '<button type="button" class="le-wi-b" data-was="mehr">Mehr ▾</button></span></div>'
      + '<div class="le-wi-mehr" hidden>'
      + (d.uebersetzung && d.bedeutung ? '<p><b>Auf Deutsch:</b> ' + E(d.bedeutung) + '</p>' : '')
      + (d.wortart ? '<p><b>Wortart:</b> ' + E(d.wortart) + '</p>' : '')
      + (d.beispiel ? '<p><b>Beispiel:</b> ' + E(d.beispiel) + (d.beispiel_l1 ? '<br><i>' + E(d.beispiel_l1) + '</i>' : '') + '</p>' : '')
      + (d.familie && d.familie.length ? '<p><b>Wortfamilie:</b> ' + d.familie.map(E).join(' · ') + '</p>' : '') + '</div>';
  }
  /* 15.12.2026 Julia: „wie verschwindet das Fenster??“ – ✕ oben rechts,
     nochmal aufs selbe Wort, Klick daneben oder Esc schließt es. */
  var ZU = '<button type="button" class="le-wi-zu" data-was="zu" aria-label="Schließen">✕</button>';
  function infoZu() {
    document.querySelectorAll('#v-lesen .le-info').forEach(function (x) { x.hidden = true; x.innerHTML = ''; x.removeAttribute('data-k'); });
    document.querySelectorAll('#v-lesen .le-s.an').forEach(function (x) { x.classList.remove('an'); });
    document.querySelectorAll('#v-lesen .le-w.auf').forEach(function (x) { x.classList.remove('auf'); });
  }
  function infoOffen() { return !!document.querySelector('#v-lesen .le-info:not([hidden])'); }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && infoOffen()) infoZu(); });
  function satzAktiv(zeile) {
    document.querySelectorAll('#v-lesen .le-s.an').forEach(function (x) { if (x !== zeile) x.classList.remove('an'); });
    document.querySelectorAll('#v-lesen .le-info').forEach(function (x) { if (x.previousElementSibling !== zeile) { x.hidden = true; x.innerHTML = ''; } });
    document.querySelectorAll('#v-lesen .le-w.auf').forEach(function (x) { x.classList.remove('auf'); });
    zeile.classList.add('an');
    return zeile.nextElementSibling;
  }
  function wortAntippen(w) {
    if (w.classList.contains('auf') && infoOffen()) return infoZu();
    var zeile = w.closest('.le-s'), info = satzAktiv(zeile), wort = w.textContent.trim(), key = w.getAttribute('data-k');
    w.classList.add('auf'); info.hidden = false; info.setAttribute('data-k', key);
    var schon = AKT.woerter && AKT.woerter[key];
    if (schon) { info.innerHTML = ZU + infoHtml(schon, false); info._d = schon; return; }
    info.innerHTML = ZU + '<div class="le-wi"><span class="le-wi-ic">Aa</span><b>' + E(wort) + '</b><span class="le-wi-ueb le-laed-t">wird nachgeschlagen …</span></div>';
    api({ art: 'wort', wort: wort, satz: zeile.getAttribute('data-satz'), l1: l1(), niveau: AKT.niveau || niveau() }).then(function (d) {
      if (!d || !d.ok) throw 0;
      d.satz = zeile.getAttribute('data-satz'); wortMerkenImText(key, d);
      if (info.getAttribute('data-k') !== key || info.hidden) return gesehenMarkieren();
      info.innerHTML = ZU + infoHtml(d, true); info._d = d; gesehenMarkieren();
    }).catch(function () {
      if (info.getAttribute('data-k') === key) info.innerHTML = ZU + '<div class="le-wi"><b>' + E(wort) + '</b><span class="le-wi-ueb">Kam gerade nicht an – tipp nochmal aufs Wort.</span></div>';
    });
  }
  function satzUebersetzen(zeile) {
    var info = satzAktiv(zeile), satz = zeile.getAttribute('data-satz');
    info.hidden = false; info.setAttribute('data-k', '');
    if (!l1()) { info.innerHTML = ZU + '<div class="le-wi"><span class="le-wi-ic">🌐</span><span class="le-wi-ueb">Wähl im Profil deine Muttersprache – dann übersetze ich dir jeden Satz.</span></div>'; return; }
    if (UEB['s:' + satz]) { info.innerHTML = ZU + '<div class="le-wi"><span class="le-wi-ic">🌐</span><span class="le-wi-satz">' + E(UEB['s:' + satz]) + '</span></div>'; return; }
    info.innerHTML = ZU + '<div class="le-wi"><span class="le-wi-ic">🌐</span><span class="le-wi-ueb le-laed-t">wird übersetzt …</span></div>';
    api({ art: 'uebersetzen', text: satz, l1: l1() }).then(function (j) {
      if (!j || !j.ok) throw 0; UEB['s:' + satz] = j.uebersetzung;
      if (!info.hidden && info.getAttribute('data-k') === '') info.innerHTML = ZU + '<div class="le-wi"><span class="le-wi-ic">🌐</span><span class="le-wi-satz">' + E(j.uebersetzung) + '</span></div>';
    }).catch(function () { info.innerHTML = ZU + '<div class="le-wi"><span class="le-wi-ueb">Die Übersetzung kam gerade nicht an.</span></div>'; });
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !AKT) return;
    if (e.target.closest('#v-lesen .le-wi-zu')) return infoZu();
    if (infoOffen() && !e.target.closest('#v-lesen .le-info, #v-lesen .le-w, #v-lesen .le-sk')) infoZu();
    var w = e.target.closest('#v-lesen .le-w');
    if (w) { e.preventDefault(); return wortAntippen(w); }
    var sk = e.target.closest('#v-lesen .le-sk');
    if (sk) {
      var zeile = sk.closest('.le-s');
      if (sk.getAttribute('data-was') === 'hoer') { if (window.sagen) window.sagen(zeile.getAttribute('data-satz')); return; }
      return satzUebersetzen(zeile);
    }
    var b = e.target.closest('#v-lesen .le-wi-b');
    if (b) {
      var info = b.closest('.le-info'), d = info && info._d, was = b.getAttribute('data-was');
      if (was === 'sag' && window.sagen) window.sagen(b.getAttribute('data-sag'));
      if (was === 'mehr') { var m = info.querySelector('.le-wi-mehr'); if (m) { m.hidden = !m.hidden; b.textContent = m.hidden ? 'Mehr ▾' : 'Weniger ▴'; } }
      if (was === 'merk' && d && !b.classList.contains('drin')) {
        if (typeof window.vokMerken !== 'function') { b.textContent = 'Vokabeltrainer nicht geladen'; return; }
        b.textContent = 'Wird gemerkt …';
        Promise.resolve(window.vokMerken({ wort: d.grundform || d.wort, artikel: d.artikel, bedeutung: d.uebersetzung || d.bedeutung,
          bsp: d.beispiel, niveau: AKT.niveau || niveau(), thema: 'Aus dem Lesen: ' + AKT.titel }))
          .then(function (ok) { if (ok === false) { b.textContent = '+ Vokabeltrainer'; return; } b.classList.add('drin'); b.textContent = '✓ Im Trainer'; });
      }
    }
  });
  /* ---------- Lernkarten aus den nachgeschlagenen Wörtern (09.12.2026) ----------
     Julia: „Die Wörter, die die Schüler markieren, landen in der Liste
     Wörter, und da entstehen Flashcards – in unserem Design, mit Bild.“
     Vorderseite: Bild + Wort + der Satz aus dem Text (Wort markiert).
     Rückseite: der/die/das + Grundform, Übersetzung, Bedeutung, Beispiel.
     Bild: geprüftes Foto aus wort-ki.js (über 1.500 Wörter), sonst das
     Bild des Textes. „Nochmal“ legt die Karte hinten wieder an. */
  var KA = null;
  function wortBild(d) {
    var m = window.WORT_KI || {}, g = String(d.grundform || d.wort || '').toLowerCase(), a = String(d.artikel || '').toLowerCase();
    var treffer = (a && m[a + ' ' + g]) || m[g] || m[String(d.wort || '').toLowerCase()];
    if (treffer || g.length < 4) return treffer || '';
    /* sonst: ein Bild, auf dem das Wort als ganzes Wort vorkommt (z. B. „der Termin ist am Montag.“) */
    var ks = Object.keys(m);
    for (var i = 0; i < ks.length; i++) if (ks[i].split(/[^a-zäöüß]+/).indexOf(g) >= 0) return m[ks[i]];
    return '';
  }
  function kartenListe(art) {
    var w = (AKT && AKT.woerter) || {}, keys = Object.keys(w);
    if (art === 'text') {
      var reihe = AKT.absaetze.join(' ').toLowerCase().split(/[^\p{L}\p{N}'’\-]+/u);
      keys.sort(function (x, y) { return reihe.indexOf(x) - reihe.indexOf(y); });
    } else { for (var i = keys.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var z = keys[i]; keys[i] = keys[j]; keys[j] = z; } }
    return keys.map(function (k) { return Object.assign({ key: k }, w[k]); });
  }
  function kartenAuf(art) {
    if (!AKT) return; stil();
    if (!Object.keys(AKT.woerter || {}).length) {
      var t = document.querySelector('.le-tipp'); if (t) { t.classList.add('le-wackel'); setTimeout(function () { t.classList.remove('le-wackel'); }, 600); }
      return;
    }
    mitVokBild(function () {
      KA = { art: art || 'text', liste: kartenListe(art || 'text'), i: 0, offen: false, gewusst: 0, runde: 0 };
      KA.gesamt = KA.liste.length;
      var d = document.getElementById('leKa'); if (!d) { d = document.createElement('div'); d.id = 'leKa'; document.body.appendChild(d); }
      d.className = 'le-ka-hg neu'; setTimeout(function () { d.classList.remove('neu'); }, 260); d.onclick = function (e) { if (e.target === d) kartenZu(); };
      document.addEventListener('keydown', kartenTaste); document.body.style.overflow = 'hidden';
      karteZeigen();
    });
  }
  function kartenZu() { var d = document.getElementById('leKa'); if (d) d.remove(); document.removeEventListener('keydown', kartenTaste); document.body.style.overflow = ''; KA = null; }
  function kartenTaste(e) {
    if (!KA) return;
    if (e.key === 'Escape') return kartenZu();
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); return KA.offen ? karteWeiter(true) : karteDrehen(); }
    if (KA.offen && e.key === '1') karteWeiter(false);
    if (KA.offen && e.key === '2') karteWeiter(true);
  }
  function satzMitWort(satz, wort) {
    var s = String(satz || ''), w = String(wort || '');
    var m = w && new RegExp('(?<![\\p{L}\\p{N}])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}\\p{N}])', 'iu').exec(s);
    if (!m) return E(s);
    return E(s.slice(0, m.index)) + '<mark>' + E(m[0]) + '</mark>' + E(s.slice(m.index + m[0].length));
  }
  function karteZeigen() {
    var d = document.getElementById('leKa'); if (!d || !KA) return;
    var kopf = '<div class="le-ka-box"><div class="le-ka-kopf"><h3>Deine Wörter</h3>'
      + '<div class="le-ka-art"><button class="' + (KA.art === 'text' ? 'an' : '') + '" onclick="LESEN.kartenAuf(\'text\')">Wie im Text</button>'
      + '<button class="' + (KA.art === 'mix' ? 'an' : '') + '" onclick="LESEN.kartenAuf(\'mix\')">Gemischt</button></div>'
      + '<button class="le-ka-x" onclick="LESEN.kartenZu()" aria-label="Schließen">✕</button></div>';
    if (KA.i >= KA.liste.length) {
      d.innerHTML = kopf + '<div class="le-ka-fertig"><div class="le-ka-konf">🎉</div><h4>Geschafft!</h4><p>Du hast alle ' + KA.gesamt + ' Wörter aus „' + E(AKT.titel) + '“ geübt.</p>'
        + '<div class="le-ka-knoepfe"><button class="le-btn hell" onclick="LESEN.kartenAuf(\'mix\')">Nochmal üben</button>'
        + '<button class="le-btn rot" onclick="LESEN.kartenZu()">Weiterlesen</button></div></div></div>';
      return;
    }
    var k = KA.liste[KA.i], bild = wortBild(k) || bildVon(AKT), foto = !!wortBild(k), kopfWort = (k.artikel ? k.artikel + ' ' : '') + (k.grundform || k.wort);
    var pz = Math.round(KA.i / KA.liste.length * 100);
    d.innerHTML = kopf
      + '<div class="le-ka-stand"><span>Karte ' + (KA.i + 1) + ' von ' + KA.liste.length + '</span><div class="le-ka-balken"><i style="width:' + pz + '%"></i></div></div>'
      + '<div class="le-ka-karte' + (KA.offen ? ' offen' : '') + '"><div class="le-ka-bild' + (foto ? '' : ' zeichnung') + '"><img src="' + E(bild) + '" alt="" onerror="this.src=\'bilder/lesen/allgemein.webp\'"></div>'
      + '<div class="le-ka-in"><div class="le-ka-wort">' + E(k.wort || k.grundform) + '</div>'
      + '<p class="le-ka-satz">' + satzMitWort(k.satz || '', String(k.wort || '').toLowerCase()) + '</p>'
      + (KA.offen ? '<div class="le-ka-rueck"><b>' + E(kopfWort) + '</b>' + (k.info ? '<span class="le-ka-info">' + E(k.info) + '</span>' : '')
        + (k.uebersetzung ? '<div class="le-ka-ueb">' + E(k.uebersetzung) + '</div>' : '')
        + (k.bedeutung ? '<p>' + E(k.bedeutung) + '</p>' : '')
        + (k.beispiel ? '<p class="le-ka-bsp">„' + E(k.beispiel) + '“</p>' : '') + '</div>' : '')
      + '<button class="le-ka-hoer" onclick="window.sagen&&sagen(\'' + E(kopfWort).replace(/'/g, '') + '\')">▶ Anhören</button></div></div>'
      + (KA.offen
        ? '<div class="le-ka-knoepfe zwei"><button class="le-ka-b nochmal" onclick="LESEN.karteWeiter(false)">↻ Nochmal <kbd>1</kbd></button>'
          + '<button class="le-ka-b gewusst" onclick="LESEN.karteWeiter(true)">✓ Gewusst <kbd>2</kbd></button></div>'
        : '<button class="le-ka-b zeigen" onclick="LESEN.karteDrehen()">Antwort zeigen <kbd>Leertaste</kbd></button>')
      + '</div>';
  }
  function karteDrehen() { if (!KA) return; KA.offen = true; karteZeigen(); }
  function karteWeiter(gewusst) {
    if (!KA) return; var k = KA.liste[KA.i];
    if (!gewusst) KA.liste.push(k); else KA.gewusst++;
    KA.i++; KA.offen = false; karteZeigen();
  }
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
      /* jedes Wort sichtbar antippbar (auch am Handy, ohne Maus-Hover) */
      '.le-abs{padding:10px 10px 10px!important}',
      '.le-s{display:flex;align-items:flex-start;gap:8px;border-radius:12px;padding:6px 8px;margin:2px 0;transition:background .15s}',
      '.le-s:hover{background:#FAF6EC}',
      '.le-s.an{background:#FFCE00;box-shadow:inset 0 0 0 1.5px #14181B}',
      '.le-s-txt{flex:1;min-width:0}',
      '.le-s-k{display:flex;gap:5px;opacity:.35;transition:opacity .15s;flex:none;padding-top:2px}',
      '.le-s:hover .le-s-k,.le-s.an .le-s-k{opacity:1}',
      '.le-sk{width:32px;height:32px;border-radius:50%;border:1.5px solid #14181B;background:#fff;font-size:13px;cursor:pointer;display:grid;place-items:center;padding:0}',
      '.le-sk:hover{background:#14181B;color:#fff}',
      '.le-w{cursor:pointer;border-radius:7px;padding:1px 2px;border-bottom:2px dotted rgba(27,155,192,.55);transition:background .12s}',
      '.le-w:hover{background:#E3F4F9}',
      '.le-w.le-gesehen{box-shadow:inset 0 0 0 1.5px #1B9BC0;background:#E3F4F9;border-bottom-color:transparent}',
      '.le-w.auf{background:#14181B;color:#fff;box-shadow:none;border-bottom-color:transparent}',
      '.le-info{position:relative;margin:4px 0 10px 8px;background:#FAF6EC;border:1.5px solid #14181B;border-radius:14px;padding:10px 48px 10px 14px;font-size:15.5px;line-height:1.45;animation:leRein .18s ease-out}',
      '@keyframes leRein{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}',
      '.le-wi{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
      '.le-wi-zu{position:absolute;top:8px;right:8px;width:30px;height:30px;padding:0;border-radius:50%;border:1.5px solid #14181B;background:#fff;color:#14181B;font:700 13px Inter,sans-serif;line-height:1;cursor:pointer}',
      '.le-wi-zu:hover{background:#FFCE00}',
      '.le-wi-ic{font-weight:900;color:#1B9BC0;font-size:14px}',
      '.le-wi>b{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:19px}',
      '.le-wi-plu{color:#5F6B76;font-size:14px}',
      '.le-wi-ueb{color:#14181B;font-weight:600}',
      '.le-wi-satz{color:#0E6D85;font-weight:600}',
      '.le-laed-t{color:#5F6B76;font-style:italic;font-weight:500}',
      '.le-wi-neu{background:#1B9BC0;color:#fff;border-radius:99px;padding:2px 10px;font-size:12.5px;font-weight:800}',
      '.le-wi-rechts{margin-left:auto;display:flex;gap:6px;flex-wrap:wrap}',
      '.le-wi-b{border:1.5px solid #14181B;background:#fff;border-radius:99px;padding:5px 11px;font:700 12.5px Inter,sans-serif;cursor:pointer}',
      '.le-wi-b.gelb{background:#FFCE00}',
      '.le-wi-b.drin{background:#14181B;color:#fff}',
      '.le-wi-mehr{margin-top:8px;padding-top:8px;border-top:1.5px dashed #E4DCCD;font-size:14.5px}',
      '.le-wi-mehr p{margin:4px 0}',
      '.le-wz{display:inline-flex;align-items:center;gap:6px;background:#14181B;color:#fff;border-radius:99px;padding:7px 15px;font-weight:800;font-size:14px;margin:0 0 10px;box-shadow:3px 3px 0 #FFCE00}',
      '.le-wz{border:none;cursor:pointer;font-family:Inter,sans-serif;transition:transform .15s}.le-wz:hover{transform:translate(-1px,-1px)}',
      '.le-wackel{animation:leWackel .5s}@keyframes leWackel{20%,60%{transform:translateX(-5px)}40%,80%{transform:translateX(5px)}}',
      '.le-ka-hg{position:fixed;inset:0;z-index:9999;background:rgba(20,24,27,.55);display:grid;place-items:center;padding:16px;overflow:auto}',
      '.le-ka-box{width:min(620px,100%);background:#FAF6EC;border:1.5px solid #14181B;box-shadow:6px 6px 0 #14181B;border-radius:26px;padding:20px 22px 22px}','.le-ka-hg.neu .le-ka-box{animation:leRein .2s ease-out}',
      '.le-ka-kopf{display:flex;align-items:center;gap:10px;margin-bottom:12px}',
      '.le-ka-kopf h3{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:26px;margin:0;flex:1}',
      '.le-ka-art{display:flex;border:1.5px solid #14181B;border-radius:99px;overflow:hidden;background:#fff}',
      '.le-ka-art button{border:none;background:#fff;font:700 13px Inter,sans-serif;padding:7px 12px;cursor:pointer}',
      '.le-ka-art button.an{background:#14181B;color:#fff}',
      '.le-ka-x{width:36px;height:36px;border-radius:50%;border:1.5px solid #14181B;background:#fff;cursor:pointer;font-size:15px}',
      '.le-ka-stand{display:flex;flex-direction:column;gap:6px;margin-bottom:14px;font-weight:800;font-size:14px;color:#5F6B76}',
      '.le-ka-balken{height:10px;border:1.5px solid #14181B;border-radius:99px;background:#fff;overflow:hidden}',
      '.le-ka-balken i{display:block;height:100%;background:#1B9BC0;transition:width .3s}',
      '.le-ka-karte{background:#fff;border:1.5px solid #14181B;box-shadow:4px 4px 0 #14181B;border-radius:22px;overflow:hidden;margin-bottom:16px}',
      '.le-ka-bild{height:200px;background:#FFF6CC;border-bottom:1.5px solid #14181B;display:grid;place-items:center;overflow:hidden}',
      '.le-ka-bild img{width:100%;height:100%;object-fit:cover}',
      '.le-ka-bild.zeichnung img{object-fit:contain;padding:10px}',
      '.le-ka-in{padding:18px 20px 16px;text-align:center}',
      '.le-ka-wort{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:clamp(34px,7vw,48px);line-height:1.05}',
      '.le-ka-satz{font-size:18px;line-height:1.5;margin:10px 0 4px;color:#14181B}',
      '.le-ka-satz mark{background:#FFCE00;border:1.5px solid #14181B;border-radius:8px;padding:0 5px;color:#14181B}',
      '.le-ka-rueck{margin-top:12px;padding-top:12px;border-top:1.5px dashed #E4DCCD;animation:leRein .2s ease-out}',
      '.le-ka-rueck b{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:22px}',
      '.le-ka-info{display:block;color:#5F6B76;font-size:14px;margin-top:2px}',
      '.le-ka-ueb{display:inline-block;margin:8px 0 2px;background:#E3F4F9;border:1.5px solid #1B9BC0;border-radius:99px;padding:4px 14px;font-weight:800;color:#0E6D85;font-size:17px}',
      '.le-ka-rueck p{margin:6px 0 0;font-size:15.5px}.le-ka-bsp{font-style:italic;color:#5F6B76}',
      '.le-ka-hoer{margin-top:12px;border:1.5px solid #14181B;background:#FAF6EC;border-radius:99px;padding:7px 16px;font:800 13.5px Inter,sans-serif;cursor:pointer}',
      '.le-ka-b{width:100%;border:1.5px solid #14181B;box-shadow:4px 4px 0 #14181B;border-radius:18px;padding:16px;font:900 18px Inter,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px}',
      '.le-ka-b:active{transform:translate(2px,2px);box-shadow:2px 2px 0 #14181B}',
      '.le-ka-b kbd{font:700 12px Inter,sans-serif;border:1.5px solid currentColor;border-radius:6px;padding:2px 7px;opacity:.75}',
      '.le-ka-b.zeigen{background:#14181B;color:#fff;box-shadow:4px 4px 0 #FFCE00}',
      '.le-ka-knoepfe{display:flex;gap:12px;justify-content:center;flex-wrap:wrap}',
      '.le-ka-knoepfe.zwei .le-ka-b{flex:1}',
      '.le-ka-b.nochmal{background:#fff}.le-ka-b.gewusst{background:#FFCE00}',
      '.le-ka-fertig{text-align:center;padding:24px 10px 8px}.le-ka-konf{font-size:56px}',
      '.le-ka-fertig h4{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:32px;margin:6px 0}',
      '.le-ka-fertig p{color:#5F6B76;margin:0 0 18px}',
      '@media(max-width:560px){.le-ka-bild{height:150px}.le-ka-kopf h3{font-size:21px}.le-ka-art button{padding:6px 9px;font-size:12px}}',
      '.le-thema{background:#fff;border:1.5px solid #14181B;box-shadow:4px 4px 0 #14181B;border-radius:20px;padding:16px 18px;margin:0 0 20px}',
      '.le-thema label b{display:block;font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:22px}',
      '.le-thema label span{font-size:14px;color:#5F6B76;font-weight:600}',
      '.le-thema-z{display:flex;gap:10px;margin-top:10px;flex-wrap:wrap}',
      '.le-thema-z input{flex:1;min-width:200px;border:1.5px solid #14181B;border-radius:99px;padding:12px 18px;font:600 16px Inter,sans-serif;background:#FAF6EC;outline:none}',
      '.le-thema-z input:focus{background:#fff;box-shadow:0 0 0 3px #FFCE00}',
      '.le-thema-st{margin:8px 0 0;font-size:13.5px;color:#5F6B76;min-height:1em}',
      '@media(max-width:760px){.le-s-k{opacity:1}.le-sk{width:30px;height:30px}.le-wi-rechts{margin-left:0;width:100%}}',
      '.le-tipp{color:#5F6B76;font-size:14px;margin:0 0 12px}.le-tipp b{color:#14181B}',
      '.le-niv{display:inline-flex;border:1.5px solid #14181B;border-radius:99px;overflow:hidden;background:#fff;flex:none}',
      '.le-niv button{border:none;border-right:1.5px solid #14181B;background:#fff;font:800 13.5px Inter,sans-serif;padding:8px 13px;cursor:pointer;color:#14181B}',
      '.le-niv button:last-child{border-right:none}',
      '.le-niv button.an{background:#14181B;color:#fff}',
      '.le-niv button.laed{background:#FFCE00}',
      '.le-niv button:disabled{cursor:wait}',
      '.le-nivbox{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;background:#fff;border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;border-radius:18px;padding:12px 16px;margin:0 0 20px}',
      '.le-nivbox b{display:block;font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:18px}',
      '.le-nivbox span{font-size:13px;color:#5F6B76;font-weight:600}',
      '.le-nivlabel{align-self:center;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#5F6B76;margin-left:4px}',
      '.le-nivstand{align-self:center;font-size:13px;font-weight:700;color:#14181B}',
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
      + '<button class="le-btn" onclick="LESEN.importAuf()">⤓ Text importieren</button></div>'
      + '<div class="le-nivbox"><div><b>Dein Lese-Niveau</b><span>Neue Texte werden auf diesem Niveau geschrieben.'
      + (leseNiveau() ? '' : ' (Aus deinem Profil.)') + '</span></div>' + niveauWahl(niveau(), 'niveauSetzen') + '</div>';
    h += '<form class="le-thema" onsubmit="LESEN.eigenesThema(this);return false">'
      + '<label for="leThemaIn"><b>Worüber willst du lesen?</b><span>Schreib ein Thema – die KI schreibt dir sofort einen Text auf ' + E(niveau()) + '.</span></label>'
      + '<div class="le-thema-z"><input id="leThemaIn" maxlength="120" autocomplete="off" placeholder="z. B. Fußball, Kochen in Italien, mein erster Arbeitstag …">'
      + '<button class="le-btn rot" type="submit">Text schreiben ✨</button></div><p class="le-thema-st" id="leThemaSt"></p></form>';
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
        + '<b>' + E(t.titel) + '</b><span>' + E(t.quelle || 'deutschoderwas') + (t.niveau ? ' · ' + E(t.niveau) : '') + (t.gelesen ? ' · ✓ gelesen' : '') + '</span></button>';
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

  /* Lernende geben selbst ein Thema ein – die KI schreibt sofort. */
  function eigenesThema(f) {
    var inp = f.querySelector('input'), st = document.getElementById('leThemaSt'), b = f.querySelector('button');
    var thema = String(inp.value || '').trim().slice(0, 120); if (thema.length < 2) { inp.focus(); return; }
    inp.disabled = b.disabled = true; b.textContent = 'Wird geschrieben …'; if (st) st.textContent = 'Einen Moment – dein Text über „' + thema + '“ entsteht (ca. 10 Sekunden).';
    api({ art: 'artikel', thema: thema, niveau: niveau(), interessen: thema }).then(function (j) {
      if (!j || !j.ok || !j.absaetze || !j.absaetze.length) throw 0;
      var t = { id: 'a' + Date.now(), titel: j.titel || thema, untertitel: j.untertitel, absaetze: j.absaetze, fragen: j.fragen || [],
        quelle: 'deutschoderwas', niveau: niveau(), em: '📖', thema: thema, interesse: thema, am: Date.now() };
      ablegen(t); oeffnen(t.id);
    }).catch(function () {
      inp.disabled = b.disabled = false; b.textContent = 'Text schreiben ✨'; if (st) st.textContent = 'Hat gerade nicht geklappt – tipp nochmal.';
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
      + '<button type="button" class="le-wz" onclick="LESEN.kartenAuf(\'text\')" title="Deine Wörter als Lernkarten">📚 Wörter · <b id="leWZ">' + Object.keys(t.woerter || {}).length + '</b></button>'
      + '<div class="le-meta"><span>' + min + ' Min. Lesezeit</span><span>' + woerter + ' Wörter</span>'
      + (t.niveau ? '<span>Niveau ' + E(t.niveau) + '</span>' : '') + '<span>' + E(t.quelle || 'deutschoderwas') + '</span></div></div></div>'
      + '<div id="leBW"></div>'
      + '<div class="le-werk"><button class="le-btn tk" onclick="LESEN.allesHoeren()">▶ Alles anhören</button>'
      + (l1() ? '<button class="le-btn hell" onclick="LESEN.alleUeb()">🌐 Alles übersetzen</button>' : '')
      + '<span class="le-nivlabel">Niveau</span>' + niveauWahl(t.niveau || '', 'umschreiben') + '<span class="le-nivstand" id="leVer"></span></div>'
      + '<p class="le-tipp">👆 Tipp auf <b>jedes Wort</b>: Die Bedeutung erscheint direkt unter dem Satz. 🌐 übersetzt den ganzen Satz, ▶ liest ihn vor.</p>'
      + t.absaetze.map(function (a, i) {
        return '<div class="le-abs" id="leA' + i + '">' + String(a).split(/(?<=[.!?…])\s+/).filter(Boolean).map(function (s, k) { return satzZeile(s, i, k); }).join('')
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
    gesehenMarkieren();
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
  /* Diesen Text auf ein anderes Niveau umschreiben (leichter ODER
     schwerer). Jede Fassung wird gemerkt: einmal geschrieben, danach
     sofort da. Alle Fassungen hängen am Grundtext (basis). */
  function umschreiben(n) {
    if (!AKT || NIVEAUS.indexOf(n) < 0 || AKT.niveau === n) return;
    var basis = AKT.basis || AKT.id, fertig = holen(basis + '~' + n);
    if (fertig) return oeffnen(fertig.id);
    var s = document.getElementById('leVer'), bs = document.querySelectorAll('.le-werk .le-niv button');
    bs.forEach(function (b) { b.disabled = true; if (b.textContent === n) b.classList.add('laed'); });
    if (s) s.textContent = 'Wird auf ' + n + ' umgeschrieben …';
    var quelle = holen(basis) || AKT;
    api({ art: 'vereinfachen', text: quelle.absaetze.join('\n\n').slice(0, 6000), niveau: n }).then(function (j) {
      if (!j || !j.ok || !j.absaetze || !j.absaetze.length) throw 0;
      var titel = String(quelle.titel || '').replace(/\s*\((einfach|A1|A2|B1|B2|C1)\)$/, '');
      var t = Object.assign({}, quelle, { id: basis + '~' + n, basis: basis, titel: titel, absaetze: j.absaetze, niveau: n,
        importiert: false, gelesen: false, woerter: {}, am: Date.now() });
      ablegen(t); oeffnen(t.id);
    }).catch(function () {
      bs.forEach(function (b) { b.disabled = false; b.classList.remove('laed'); });
      if (s) s.textContent = 'Hat nicht geklappt – nochmal tippen';
    });
  }
  function vereinfachen() { umschreiben(niveau()); }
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
    umschreiben: umschreiben, niveauSetzen: niveauSetzen, eigenesThema: eigenesThema, kartenAuf: kartenAuf, kartenZu: kartenZu, karteDrehen: karteDrehen, karteWeiter: karteWeiter,
    fertig: fertig, mitAmanda: mitAmanda, rf: rf, bq: bq, lu: lu, uebNeu: uebNeu };
})();
