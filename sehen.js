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
    api({ art: 'untertitel', id: id }).then(function (j) {
      var m = document.getElementById('seMit'); if (!m) return;
      if (j && j.titel && !AKT.titel) { AKT.titel = j.titel; var t = document.getElementById('seTitel'); if (t) t.textContent = j.titel; }
      if (!j || !j.ok || !j.zeilen || !j.zeilen.length) {
        m.innerHTML = '<div class="se-leer">Für dieses Video gibt es (noch) keine Mitschrift. Schau es trotzdem an – und sprich danach mit Amanda darüber, was du verstanden hast.</div>';
        return;
      }
      m.innerHTML = '<div class="se-mit">' + j.zeilen.map(function (z) {
        var mm = Math.floor(z.t / 60) + ':' + ('0' + (z.t % 60)).slice(-2);
        return '<div class="z" data-satz="' + E(z.text) + '"><small onclick="SEHEN.springe(' + z.t + ')">' + mm + '</small><span>'
          + (window.WortKarte ? WortKarte.text(z.text) : E(z.text)) + '</span></div>';
      }).join('') + '</div>' + (j.automatisch ? '<p class="se-p" style="font-size:12.5px;margin-top:6px">Automatische Untertitel von YouTube – kleine Fehler sind möglich.</p>' : '');
    }).catch(function () {
      var m = document.getElementById('seMit');
      if (m) m.innerHTML = '<div class="se-leer">Die Mitschrift lässt sich gerade nicht laden.</div>';
    });
  }
  function springe(sek) {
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

  window.SEHEN = { uebersicht: uebersicht, link: link, oeffnen: oeffnen, springe: springe, mitAmanda: mitAmanda };
})();
