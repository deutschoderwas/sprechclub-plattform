/* ============================================================
   sehen.js — Sehen: Julias YouTube-Videos in der Plattform (08.12.2026)

   Julia: "Für Sehen stelle ich mir sowas vor direkt vom YouTube".
   - Julias neueste Videos (Kanal @deutschoderwas, automatisch)
   - eigenen YouTube-Link einfügen
   - Video-Seite: Player, Mitschrift zum Mitlesen (wenn es Untertitel
     gibt) mit antippbaren Wörtern, „Mit Amanda darüber sprechen“
   Ehrlich: YouTube gibt Untertitel nicht immer heraus. Dann steht
   da, dass es (noch) keine Mitschrift gibt – nichts Erfundenes.
   ============================================================ */
(function () {
  'use strict';
  if (window.SEHEN) return;
  function E(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function token() { return window.sb.auth.getSession().then(function (r) { return r.data.session.access_token; }); }
  function api(body) {
    return token().then(function (t) {
      return fetch('/api/sprach-hilfe', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) });
    }).then(function (r) { return r.json(); });
  }
  function ziel() { return document.getElementById('v-sehen'); }
  function idAus(url) {
    var m = String(url || '').match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(url) ? url : '');
  }
  function datum(iso) { try { return new Date(iso).toLocaleDateString('de-DE', { day: 'numeric', month: 'long' }); } catch (e) { return ''; } }
  function kurzTitel(t) { return String(t || '').replace(/\s*#\w+/g, '').trim(); }

  function stil() {
    if (document.getElementById('seStil')) return;
    var s = document.createElement('style'); s.id = 'seStil';
    s.textContent = [
      '#v-sehen{max-width:1000px;margin:0 auto}',
      '.se-kopf{margin:6px 0 18px}',
      '.se-k{font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#D42A21;display:flex;align-items:center;gap:8px}',
      '.se-k::before{content:"";width:22px;height:2px;background:#D42A21}',
      '.se-h1{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:clamp(34px,5vw,48px);letter-spacing:-.02em;margin:4px 0 6px;line-height:1}',
      '.se-p{color:#39424B;margin:0}',
      '.se-add{background:#fff;border:1.5px solid #14181B;box-shadow:4px 4px 0 #14181B;border-radius:20px;padding:18px 20px;margin:18px 0 26px}',
      '.se-add b{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:20px}',
      '.se-row{display:flex;gap:10px;margin-top:10px;flex-wrap:wrap}',
      '.se-row input{flex:1;min-width:220px;border:1.5px solid #14181B;border-radius:99px;padding:12px 16px;font:15px Inter,sans-serif}',
      '.se-btn{border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;border-radius:99px;padding:12px 20px;font:800 15px Inter,sans-serif;cursor:pointer;background:#14181B;color:#fff}',
      '.se-btn.rot{background:#D42A21}.se-btn.hell{background:#fff;color:#14181B}',
      '.se-tipp{display:flex;gap:6px;margin-top:14px}',
      '.se-tipp div{flex:1;font-size:11.5px;font-weight:700;color:#5F6B76}',
      '.se-tipp div::before{content:"";display:block;height:6px;border-radius:3px;margin-bottom:5px;background:var(--f)}',
      '.se-h2{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:24px;margin:6px 0 14px}',
      '.se-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;margin-bottom:30px}',
      '.se-grid.kurz{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}.se-grid.kurz .bild{aspect-ratio:9/12}',
      '.se-v{text-align:left;background:#fff;border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;border-radius:16px;overflow:hidden;cursor:pointer;padding:0;font-family:inherit;color:#14181B;transition:transform .15s,box-shadow .15s}',
      '.se-v:hover{transform:translate(-2px,-2px);box-shadow:5px 5px 0 #14181B}',
      '.se-v .bild{position:relative;aspect-ratio:16/9;background:#14181B center/cover;border-bottom:1.5px solid #14181B}',
      '.se-v .bild::after{content:"▶";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:46px;height:46px;border-radius:50%;background:#D42A21;color:#fff;border:1.5px solid #14181B;display:grid;place-items:center;font-size:16px}',
      '.se-v .in{padding:12px 14px}',
      '.se-v b{display:block;font-size:15px;line-height:1.3}',
      '.se-v span{font-size:12.5px;color:#5F6B76;font-weight:600}',
      '.se-laed{display:flex;gap:6px;justify-content:center;padding:30px}.se-laed i{width:11px;height:11px;border-radius:50%;background:#D42A21;animation:sePunkt 1s infinite ease-in-out}',
      '.se-laed i:nth-child(2){animation-delay:.15s}.se-laed i:nth-child(3){animation-delay:.3s}',
      '@keyframes sePunkt{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-4px)}}',
      '.se-player{position:relative;aspect-ratio:16/9;border:1.5px solid #14181B;box-shadow:5px 5px 0 #14181B;border-radius:18px;overflow:hidden;background:#000;margin:10px 0 18px}',
      '.se-player.hoch{aspect-ratio:9/16;max-width:380px;margin-left:auto;margin-right:auto}',
      '.se-player iframe{position:absolute;inset:0;width:100%;height:100%;border:0}',
      '.se-zur{border:none;background:none;font-weight:800;cursor:pointer;padding:6px 0;color:#14181B}',
      '.se-titel{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:clamp(26px,4vw,38px);line-height:1.08;margin:6px 0 4px}',
      '.se-mit{background:#fff;border:1.5px solid #14181B;border-radius:18px;padding:16px 18px;max-height:420px;overflow-y:auto;font-size:17px;line-height:1.7}',
      '.se-mit .z{display:flex;gap:10px}.se-mit .z small{flex:none;width:40px;color:#5F6B76;font-variant-numeric:tabular-nums;font-size:12px;padding-top:5px;cursor:pointer}',
      '.se-mit{position:relative;scroll-behavior:smooth}',
      '.se-mit .z{padding:3px 8px;margin:0 -8px;border-radius:10px;transition:background .2s}',
      '.se-mit .z.an{background:#FFF6CC}',
      '.se-mit .wk-w.jetzt{background:#FFCE00;box-shadow:0 0 0 2px #FFCE00;color:#14181B}',
      '.se-mitkopf{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 10px;font-size:13px;color:#5F6B76;font-weight:600}',
      '.se-live{display:inline-flex;align-items:center;gap:6px;background:#14181B;color:#fff;border-radius:99px;padding:4px 11px;font-weight:800;font-size:12px;letter-spacing:.04em;text-transform:uppercase}',
      '.se-live i{width:8px;height:8px;border-radius:50%;background:#D42A21;animation:sePunkt 1.4s infinite ease-in-out}',
      '.se-macht{text-align:center}.se-macht .se-laed{padding:6px 0 12px}',
      '.se-up{background:#FFFDF7;border:1.5px dashed #14181B;border-radius:18px;padding:18px 20px}',
      '.se-up b{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:19px}',
      '.se-up p{color:#39424B;margin:6px 0 14px;font-size:14.5px}',
      '.se-upknopf{display:inline-block}',
      '.se-upstand{margin-top:12px;font-weight:700;font-size:14px;color:#14181B}',
      '.se-upfehl{color:#D42A21 !important;font-weight:700}',
      '.se-leer{border:1.5px dashed #C9BFAE;border-radius:16px;padding:18px;color:#5F6B76;background:#FFFDF7}',
      '.se-ende{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 40px}'
    ].join('\n');
    document.head.appendChild(s);
  }

  var VIDEOS = null;
  function uebersicht() {
    var v = ziel(); if (!v) return; stil(); if (window.WortKarte) WortKarte.zu();
    v.innerHTML = '<div class="se-kopf"><p class="se-k">Sehen</p><h1 class="se-h1">Schau Videos – und versteh jedes Wort</h1>'
      + '<p class="se-p">Julias Videos und alles, was du auf YouTube auf Deutsch findest. Tipp auf ein Wort in der Mitschrift, um es zu verstehen.</p></div>'
      + '<div class="se-add"><b>Eigenes Video hinzufügen</b><div class="se-row"><input id="seLink" placeholder="YouTube-Link einfügen" onkeydown="if(event.key===\'Enter\')SEHEN.link()">'
      + '<button class="se-btn rot" onclick="SEHEN.link()">+ Ansehen</button></div>'
      + '<div class="se-tipp"><div style="--f:#D42A21">zu schwer · unter 70 %</div><div style="--f:#E0A800">eine Herausforderung · 70–79 %</div>'
      + '<div style="--f:#1B9BC0">genau richtig · 80–89 %</div><div style="--f:#0E6D85">leicht · ab 90 %</div></div>'
      + '<p class="se-p" style="font-size:13px;margin-top:8px">Tipp: Wähl Videos, von denen du ungefähr 80 % verstehst. Den Rest erklärt dir der Zusammenhang – so lernst du am schnellsten.</p></div>'
      + '<h2 class="se-h2">Julias Videos</h2><div class="se-grid" id="seGrid"><div class="se-laed"><i></i><i></i><i></i></div></div>'
      + '<h2 class="se-h2">Kurz & knackig</h2><div class="se-grid kurz" id="seKurz"></div>';
    var karte = function (x) {
      return '<button class="se-v" onclick="SEHEN.oeffnen(\'' + E(x.id) + '\')"><div class="bild" style="background-image:url(https://i.ytimg.com/vi/' + E(x.id) + '/hqdefault.jpg)"></div>'
        + '<div class="in"><b>' + E(kurzTitel(x.titel)) + '</b><span>' + E(datum(x.am)) + (x.kurz ? ' · Short' : '') + '</span></div></button>';
    };
    var zeigen = function (d) {
      var g = document.getElementById('seGrid'), k = document.getElementById('seKurz'); if (!g) return;
      var lang = (d && d.lang) || [], kurz = ((d && d.kurz) || []).map(function (x) { x.kurz = true; return x; });
      g.innerHTML = lang.length ? lang.map(karte).join('') : '<div class="se-leer">Die Videos lassen sich gerade nicht laden. Füge oben einen YouTube-Link ein.</div>';
      if (k) k.innerHTML = kurz.slice(0, 8).map(karte).join('');
    };
    if (VIDEOS) return zeigen(VIDEOS);
    api({ art: 'videos' }).then(function (j) { VIDEOS = (j && j.ok) ? j : null; zeigen(VIDEOS); })
      .catch(function () { zeigen(null); });
  }

  function link() {
    var i = document.getElementById('seLink'), id = idAus(i && i.value);
    if (!id) { if (i) { i.value = ''; i.placeholder = 'Das ist kein YouTube-Link – bitte nochmal'; } return; }
    oeffnen(id);
  }

  var AKT = null;
  function oeffnen(id) {
    var v = ziel(); if (!v) return; stil(); if (window.WortKarte) WortKarte.zu();
    var info = ((VIDEOS && VIDEOS.videos) || []).filter(function (x) { return x.id === id; })[0] || { id: id, titel: '' };
    AKT = { id: id, titel: kurzTitel(info.titel) };
    var hoch = !!info.kurz || /#shorts/i.test(info.titel || '');
    v.innerHTML = '<button class="se-zur" onclick="SEHEN.uebersicht()">← Alle Videos</button>'
      + '<h1 class="se-titel" id="seTitel">' + E(AKT.titel || 'Video') + '</h1>'
      + '<div class="se-player' + (hoch ? ' hoch' : '') + '"><iframe id="seFrame" src="https://www.youtube-nocookie.com/embed/' + E(id) + '?rel=0&cc_lang_pref=de&hl=de&enablejsapi=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video"></iframe></div>'
      + '<h2 class="se-h2">Mitschrift zum Mitlesen</h2><div id="seMit"><div class="se-laed"><i></i><i></i><i></i></div></div>'
      + '<div class="se-ende"><button class="se-btn rot" onclick="SEHEN.mitAmanda()">🎙 Mit Amanda über das Video sprechen</button>'
      + '<a class="se-btn hell" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + E(id) + '">Auf YouTube öffnen</a></div>';
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.WK_QUELLE = 'Aus einem Video';
    spielerAn();
    mitschriftHolen(id, 0);
  }

  /* ---------- LIVE-Mitschrift (09.12.2026) ----------
     Julia: „wie Teacher AI – LIVE Mitschrift, und wenn man auf das
     Wort klickt, erscheint die Bedeutung“. Die Mitschrift kommt jetzt
     von uns selbst (api art 'mitschrift', jedes Wort mit Zeit). Das
     Wort, das gerade gesprochen wird, leuchtet; der Text läuft mit.
     Tipp auf ein Wort: Video hält an, die Wort-Karte geht auf. */
  var SP = null, UHR = null, WORTE = [], ZEILEN_EL = [], JETZT = -1, JETZT_Z = -1, HAND_SCROLL = 0;

  function mitschriftHolen(id, versuch) {
    var m = document.getElementById('seMit'); if (!m || !AKT || AKT.id !== id) return;
    if (versuch) m.innerHTML = '<div class="se-leer se-macht"><div class="se-laed"><i></i><i></i><i></i></div>'
      + '<b>Die Mitschrift wird gerade erstellt.</b><br>Das passiert nur einmal pro Video und dauert meist nur ein paar Sekunden, bei langen Videos bis zu einer Minute. Du kannst schon schauen.</div>';
    api({ art: 'mitschrift', id: id, titel: AKT.titel || '' }).then(function (j) {
      if (!AKT || AKT.id !== id) return;
      if (j && j.ok && j.laeuft && versuch < 40) { setTimeout(function () { mitschriftHolen(id, versuch + 1); }, 6000); return; }
      zeigeMitschrift(j);
    }).catch(function () {
      var mm = document.getElementById('seMit');
      if (mm) mm.innerHTML = '<div class="se-leer">Die Mitschrift lässt sich gerade nicht laden.</div>';
    });
  }

  function wortHtml(w, s) {
    var m = String(w).match(/^([^\p{L}\d]*)(.*?)([^\p{L}\d]*)$/u) || ['', '', w, ''];
    if (!m[2]) return E(w);
    return E(m[1]) + '<span class="wk-w" data-s="' + s + '">' + E(m[2]) + '</span>' + E(m[3]);
  }
  function mmss(t) { t = Math.floor(t); return Math.floor(t / 60) + ':' + ('0' + (t % 60)).slice(-2); }

  function zeigeMitschrift(j) {
    var m = document.getElementById('seMit'); if (!m) return;
    if (j && j.titel && AKT && !AKT.titel) { AKT.titel = j.titel; var t = document.getElementById('seTitel'); if (t) t.textContent = j.titel; }
    WORTE = []; ZEILEN_EL = []; JETZT = -1; JETZT_Z = -1;
    /* Noch keine Mitschrift: Das Team sieht den Upload, alle anderen
       einen freundlichen Hinweis. */
    /* 13.12.2026 Julia: „mach Video hochladen weg“ – kein Upload mehr, auch nicht fürs Team */
    if (false && j && j.ok && (j.fehlt || j.fehler) && j.team) {
      m.innerHTML = '<div class="se-up"><b>Noch keine Live-Mitschrift für dieses Video</b>'
        + '<p>Nur fürs Team sichtbar: Lade die Video-Datei (oder nur den Ton) einmal hoch. Danach haben alle Lernenden die Live-Mitschrift – jedes Wort antippbar.</p>'
        + (j.fehler ? '<p class="se-upfehl">Letzter Versuch hat nicht geklappt: ' + E(j.fehler) + '</p>' : '')
        + '<label class="se-btn rot se-upknopf">Video-Datei wählen<input type="file" accept="video/*,audio/*" onchange="SEHEN.hochladen(this.files[0])" hidden></label>'
        + '<div class="se-upstand" id="seUpStand"></div></div>';
      return;
    }
    if (!j || !j.ok || !j.zeilen || !j.zeilen.length) {
      /* 15.12.2026: ehrliche Gründe statt „(noch) keine“ */
      var grund = 'Für dieses Video gibt es (noch) keine Mitschrift.';
      if (j && j.kein_dienst) grund = 'Die Live-Mitschrift gibt es bei Julias Videos. Für eigene Videos kommt sie bald.';
      else if (j && j.nicht_deutsch) grund = 'Dieses Video hat keine deutschen Untertitel – darum gibt es keine Mitschrift.';
      else if (j && j.keine) grund = 'Dieses Video hat keine Untertitel – darum gibt es keine Mitschrift.';
      else if (j && j.grenze) grund = 'Du hast heute schon 5 neue Videos geöffnet. Morgen geht es weiter – Julias Videos haben immer eine Mitschrift.';
      else if (j && j.fehler_dienst) grund = 'Die Mitschrift lässt sich gerade nicht holen. Versuch es später noch einmal.';
      m.innerHTML = '<div class="se-leer">' + grund + ' Schau das Video trotzdem an – und sprich danach mit Amanda darüber, was du verstanden hast.</div>';
      return;
    }
    var mitWorten = !!(j.zeilen[0] && j.zeilen[0].w);
    m.innerHTML = '<div class="se-mitkopf"><span class="se-live"><i></i>Live-Mitschrift</span><span>Tipp auf ein Wort – das Video hält an und du siehst die Bedeutung.</span></div>'
      + '<div class="se-mit" id="seMitBox">' + j.zeilen.map(function (z, i) {
        var inhalt = mitWorten
          ? z.w.map(function (w) { return wortHtml(w[0], w[1]); }).join(' ')
          : (window.WortKarte ? WortKarte.text(z.text) : E(z.text));
        return '<div class="z" data-satz="' + E(z.text) + '" data-t="' + z.t + '"><small onclick="SEHEN.springe(' + z.t + ')">' + mmss(z.t) + '</small><span>' + inhalt + '</span></div>';
      }).join('') + '</div>'
      + (j.automatisch ? '<p class="se-p" style="font-size:12.5px;margin-top:6px">Automatische Untertitel von YouTube – kleine Fehler sind möglich.</p>'
        : '<p class="se-p" style="font-size:12.5px;margin-top:6px">Automatisch mitgeschrieben – kleine Fehler sind möglich.</p>');
    var box = document.getElementById('seMitBox');
    ZEILEN_EL = Array.prototype.slice.call(box.querySelectorAll('.z')).map(function (el) { return { t: +el.getAttribute('data-t'), el: el }; });
    if (mitWorten) WORTE = Array.prototype.slice.call(box.querySelectorAll('.wk-w[data-s]')).map(function (el) { return { s: +el.getAttribute('data-s'), el: el }; });
    var weg = function () { HAND_SCROLL = Date.now(); };
    box.addEventListener('wheel', weg, { passive: true });
    box.addEventListener('touchmove', weg, { passive: true });
  }

  /* ---------- Upload fürs Team (09.12.2026) ----------
     YouTube gibt den Ton nicht heraus. Also: Video-Datei wählen, der
     Browser holt den Ton heraus (16 kHz mono, das reicht für Sprache),
     teilt ihn in Stücke à 20 Min. (jedes ~38 MB, Grenze 50 MB) und lädt
     sie in den privaten Speicher. Danach schreibt der Server mit. */
  var TEIL_SEK = 20 * 60, HZ = 16000;
  function stand(t, fehler) {
    var s = document.getElementById('seUpStand');
    if (s) s.innerHTML = '<span class="' + (fehler ? 'se-upfehl' : '') + '">' + E(t) + '</span>';
  }
  function wav(daten) {   // Float32 mono -> 16-bit PCM WAV
    var b = new ArrayBuffer(44 + daten.length * 2), v = new DataView(b), i, o = 44;
    function str(p, s) { for (var k = 0; k < s.length; k++) v.setUint8(p + k, s.charCodeAt(k)); }
    str(0, 'RIFF'); v.setUint32(4, 36 + daten.length * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, HZ, true);
    v.setUint32(28, HZ * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data');
    v.setUint32(40, daten.length * 2, true);
    for (i = 0; i < daten.length; i++, o += 2) { var x = Math.max(-1, Math.min(1, daten[i])); v.setInt16(o, x < 0 ? x * 0x8000 : x * 0x7FFF, true); }
    return new Blob([b], { type: 'audio/wav' });
  }
  function hochladen(datei) {
    if (!datei || !AKT) return;
    var id = AKT.id, knopf = document.querySelector('.se-upknopf');
    if (knopf) knopf.style.display = 'none';
    stand('Ton wird aus der Datei geholt … (bei langen Videos bis zu einer Minute)');
    var Ctx = window.AudioContext || window.webkitAudioContext;
    datei.arrayBuffer().then(function (buf) {
      var ctx = new Ctx();
      return new Promise(function (ok, nein) { ctx.decodeAudioData(buf, ok, nein); })
        .then(function (ton) { try { ctx.close(); } catch (e) {} return ton; });
    }).then(function (ton) {
      var laenge = Math.ceil(ton.duration * HZ);
      var off = new OfflineAudioContext(1, laenge, HZ), q = off.createBufferSource();
      q.buffer = ton; q.connect(off.destination); q.start(0);
      stand('Ton wird vorbereitet …');
      return off.startRendering();
    }).then(function (mono) {
      var d = mono.getChannelData(0), pro = TEIL_SEK * HZ, n = Math.ceil(d.length / pro), i = 0;
      if (n > 12) throw new Error('Das Video ist zu lang (mehr als 4 Stunden).');
      var weiter = function () {
        if (i >= n) return Promise.resolve(n);
        stand('Ton wird hochgeladen … Teil ' + (i + 1) + ' von ' + n);
        var stueck = wav(d.subarray(i * pro, Math.min(d.length, (i + 1) * pro)));
        return window.sb.storage.from('video-ton').upload(id + '/teil-' + i + '.wav', stueck, { upsert: true, contentType: 'audio/wav' })
          .then(function (r) { if (r && r.error) throw new Error(r.error.message || 'Upload fehlgeschlagen'); i++; return weiter(); });
      };
      return weiter();
    }).then(function (n) {
      stand('Hochgeladen. Jetzt wird jedes Wort mitgeschrieben … (ca. 1 Minute, Seite bitte offen lassen)');
      return api({ art: 'mitschrift', id: id, titel: AKT.titel || '', teile: n });
    }).then(function (j) {
      if (!AKT || AKT.id !== id) return;
      if (j && j.ok && j.zeilen && j.zeilen.length) return zeigeMitschrift(j);
      if (knopf) knopf.style.display = '';
      stand('Hat nicht geklappt' + (j && (j.fehler || j.error) ? ': ' + (j.fehler || j.error) : '') + '. Bitte nochmal versuchen.', true);
    }).catch(function (e) {
      if (knopf) knopf.style.display = '';
      var t = String((e && e.message) || e || '');
      stand(/decode|EncodingError|Unable to decode/i.test(t)
        ? 'Diese Datei kann der Browser nicht lesen. Bitte als MP4 (oder MP3/M4A) versuchen.'
        : 'Hat nicht geklappt: ' + t, true);
    });
  }

  /* letzter Eintrag mit Zeit <= t (binäre Suche) */
  function suche(liste, t, feld) {
    var lo = 0, hi = liste.length - 1, r = -1;
    while (lo <= hi) { var mid = (lo + hi) >> 1; if (liste[mid][feld] <= t) { r = mid; lo = mid + 1; } else hi = mid - 1; }
    return r;
  }
  function takt() {
    if (!document.getElementById('seFrame')) { clearInterval(UHR); UHR = null; SP = null; return; }
    if (!SP || typeof SP.getCurrentTime !== 'function') return;
    var t = +SP.getCurrentTime() || 0;
    if (WORTE.length) {
      var w = suche(WORTE, t + 0.05, 's');
      if (w !== JETZT) {
        if (JETZT >= 0 && WORTE[JETZT]) WORTE[JETZT].el.classList.remove('jetzt');
        if (w >= 0) WORTE[w].el.classList.add('jetzt');
        JETZT = w;
      }
    }
    var z = suche(ZEILEN_EL, t + 0.05, 't');
    if (z !== JETZT_Z) {
      if (JETZT_Z >= 0 && ZEILEN_EL[JETZT_Z]) ZEILEN_EL[JETZT_Z].el.classList.remove('an');
      if (z >= 0) {
        ZEILEN_EL[z].el.classList.add('an');
        var box = document.getElementById('seMitBox');
        var spielt = SP.getPlayerState && SP.getPlayerState() === 1;
        if (box && spielt && Date.now() - HAND_SCROLL > 4000) {
          box.scrollTo({ top: Math.max(0, ZEILEN_EL[z].el.offsetTop - box.clientHeight / 3), behavior: 'smooth' });
        }
      }
      JETZT_Z = z;
    }
  }
  function ytApi(fertig) {
    if (window.YT && window.YT.Player) return fertig();
    var vorher = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () { try { vorher && vorher(); } catch (e) {} fertig(); };
    if (!document.getElementById('seYtApi')) {
      var s = document.createElement('script'); s.id = 'seYtApi'; s.src = 'https://www.youtube.com/iframe_api';
      document.head.appendChild(s);
    }
  }
  function spielerAn() {
    SP = null; if (UHR) { clearInterval(UHR); UHR = null; }
    ytApi(function () {
      var f = document.getElementById('seFrame'); if (!f) return;
      try { SP = new window.YT.Player('seFrame', {}); } catch (e) { SP = null; }
      if (!UHR) UHR = setInterval(takt, 120);
    });
  }
  /* Wort in der Mitschrift angetippt: Video anhalten. Die Karte
     selbst öffnet wortkarte.js (class wk-w). */
  document.addEventListener('click', function (e) {
    var w = e.target.closest && e.target.closest('#seMit .wk-w');
    if (w && SP && typeof SP.pauseVideo === 'function') { try { SP.pauseVideo(); } catch (er) {} }
  }, true);

  function springe(sek) {
    HAND_SCROLL = 0;
    if (SP && typeof SP.seekTo === 'function') { try { SP.seekTo(sek, true); SP.playVideo(); return; } catch (e) {} }
    var f = document.getElementById('seFrame'); if (!f) return;
    try { f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'seekTo', args: [sek, true] }), '*'); } catch (e) {}
  }
  function mitAmanda() {
    if (!AKT) return;
    window.AM_THEMA = 'Video: ' + (AKT.titel || 'YouTube'); window.AM_THEMA_ANZEIGE = AKT.titel || 'ein Video';
    if (typeof window.go === 'function') window.go('amandasprechen');
  }

  function wennSehen() { if ((location.hash || '').replace('#', '') === 'sehen' && ziel() && !ziel().querySelector('.se-kopf,.se-player')) uebersicht(); }
  window.addEventListener('hashchange', wennSehen);
  window.addEventListener('load', function () { setTimeout(wennSehen, 300); });
  setTimeout(wennSehen, 800);

  window.SEHEN = { uebersicht: uebersicht, link: link, oeffnen: oeffnen, springe: springe, mitAmanda: mitAmanda, hochladen: hochladen };
})();
