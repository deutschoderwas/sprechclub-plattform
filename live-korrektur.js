/* ============================================================
   deutschoderwas club — Live-Korrektur im Klassenraum (Stufe 1)

   Julia, 08.12.2026: „Es muss im Klassenzimmer selbst etwas geben,
   was das Gesprochene hört und korrigiert.“ – „Nummer 4 erstmal“:
   Vorschläge für die Lehrkraft, sie schickt sie mit einem Klick an
   die Tafel.

   Ablauf
   - Lehrkraft schaltet „🎧 Live-Korrektur“ ein → Signal an alle.
   - Schüler sieht einmal einen Hinweis und stimmt zu (oder nicht).
     Ohne Zustimmung passiert für diese Person gar nichts.
   - Mit Zustimmung: Das eigene Mikro (dieselbe Tonspur wie im Video)
     geht als Text-Erkennung an ElevenLabs Scribe – NUR solange das
     Mikro im Unterricht an ist. Fertige Sätze prüft /api/live-korrektur.
   - Findet die KI einen Fehler, bekommt NUR die Lehrkraft eine Karte:
     „falsch → richtig · warum“, mit „An die Tafel“ und „✕“.
   - Nichts wird gespeichert, weder Ton noch Text.

   Braucht aus klassenraum.html: window.sb, STUNDE, istLehrer /
   window._meIsLehrer, dframe, window._meName, window._meId,
   window._currentGroup, liveFeedback(), #notiz, #gnotes.
   ============================================================ */
(function () {
  'use strict';
  var LK = { an: false, ws: null, ctx: null, proc: null, src: null, laeuft: false, versuche: 0, liste: [], hb: null };
  var ZUSTIMMUNG = 'dow_lk_zustimmung';   // 'ja' | 'nein'

  function stunde() { try { return STUNDE; } catch (e) { return ''; } }
  function lehrer() { try { return !!(window._meIsLehrer || istLehrer); } catch (e) { return !!window._meIsLehrer; } }
  function daily() { try { return dframe; } catch (e) { return null; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function zustimmung() { try { return localStorage.getItem(ZUSTIMMUNG) || ''; } catch (e) { return ''; } }
  function setzeZustimmung(v) { try { localStorage.setItem(ZUSTIMMUNG, v); } catch (e) {} }
  async function zugang() {
    try { var r = await window.sb.auth.getSession(); return r && r.data && r.data.session && r.data.session.access_token; } catch (e) { return null; }
  }

  /* ---------- Aussehen ---------- */
  var css = ''
    + '#lk-leiste{position:fixed;right:22px;top:70px;width:330px;max-height:min(440px,60vh);display:none;flex-direction:column;background:#fff;border:1.5px solid #14181B;border-radius:16px;box-shadow:4px 4px 0 #14181B;z-index:73;font-family:Inter,system-ui,sans-serif;overflow:hidden}'
    + '#lk-leiste.on{display:flex}'
    + '#lk-leiste.neben-chat{right:366px}'
    + '@media(max-width:900px){#lk-leiste{right:8px;left:8px;width:auto;top:auto;bottom:104px;max-height:40vh}#lk-leiste.neben-chat{display:none}}'
    + '#lk-kopf{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid #E7EBF0;background:#E6F8FC;font-weight:800;font-size:14px}'
    + '#lk-kopf small{font-weight:600;color:#5F6B76;margin-left:auto}'
    + '#lk-kopf button{border:0;background:transparent;font-size:16px;cursor:pointer}'
    + '#lk-liste{overflow:auto;padding:8px;display:flex;flex-direction:column;gap:8px}'
    + '.lk-karte{border:1px solid #E7EBF0;border-radius:12px;padding:9px 10px;font-size:14px;line-height:1.35}'
    + '.lk-karte.hier{border-color:#1B9BC0;box-shadow:0 0 0 2px #E6F8FC}'
    + '.lk-wer{font-size:12px;font-weight:700;color:#0E6D85;margin-bottom:3px}'
    + '.lk-f{color:#D42A21;text-decoration:line-through}.lk-r{color:#15803D;font-weight:800}'
    + '.lk-warum{font-size:12.5px;color:#5F6B76;margin-top:2px}'
    + '.lk-satz{font-size:12px;color:#8A96A3;margin-top:3px;font-style:italic}'
    + '.lk-knoepfe{display:flex;gap:6px;margin-top:7px}'
    + '.lk-knoepfe button{font:inherit;font-size:12.5px;font-weight:700;border:1.5px solid #14181B;border-radius:999px;padding:4px 10px;background:#FFCE00;cursor:pointer}'
    + '.lk-knoepfe button.x{background:#fff}'
    + '.lk-leer{font-size:13px;color:#5F6B76;padding:10px}'
    + '#lk-hinweis{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);max-width:480px;width:calc(100% - 24px);background:#fff;border:1.5px solid #14181B;border-radius:16px;box-shadow:4px 4px 0 #14181B;padding:14px 16px;z-index:9100;font-family:Inter,system-ui,sans-serif;font-size:14.5px;line-height:1.45;display:none}'
    + '#lk-hinweis b{display:block;font-size:15.5px;margin-bottom:4px}'
    + '#lk-hinweis .lk-knoepfe button{font-size:14px;padding:7px 14px}'
    + '#lk-punkt{background:#E6F8FC;border:1px solid #1B9BC0;color:#0E6D85;border-radius:999px;padding:4px 10px;font:700 12px Inter,system-ui,sans-serif;display:none;cursor:pointer;align-self:center;white-space:nowrap}'
    + '#vc-lk.on{background:#1B9BC0;border-color:#1B9BC0;color:#fff}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function baue() {
    if (document.getElementById('lk-leiste')) return;
    var st = document.createElement('style');
    st.textContent = '#lk-mir{position:fixed;left:16px;bottom:96px;z-index:9998;display:flex;flex-direction:column;gap:8px;max-width:340px;pointer-events:none}'
      + '.lk-mk{pointer-events:auto;position:relative;background:#fff;border:2px solid #14181B;border-left:6px solid #2E9E5B;border-radius:14px;box-shadow:4px 4px 0 #14181B;padding:10px 34px 10px 12px;font:15px/1.35 Inter,system-ui,sans-serif;color:#14181B;transition:opacity .5s,transform .5s}'
      + '.lk-mk.weg{opacity:0;transform:translateY(8px)}'
      + '.lk-mk-t{display:block;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#2E9E5B;margin-bottom:4px}'
      + '.lk-mk-s s{color:#C0392B}.lk-mk-s b{color:#1E7A45}.lk-mk-w{font-size:13px;color:#555;margin-top:4px}'
      + '.lk-mk-x{position:absolute;right:6px;top:6px;border:0;background:none;font-size:15px;cursor:pointer;color:#555}'
      + '@media(max-width:700px){#lk-mir{left:8px;right:8px;bottom:120px;max-width:none}}';
    document.head.appendChild(st);
    var l = document.createElement('div'); l.id = 'lk-leiste';
    l.innerHTML = '<div id="lk-kopf">🎧 Live-Korrektur <small id="lk-zahl"></small><button title="Leiste zu (Korrektur läuft weiter)" onclick="document.getElementById(\'lk-leiste\').classList.remove(\'on\')">✕</button></div>'
      + '<div id="lk-liste"><div class="lk-leer">Noch nichts. Sobald jemand einen Fehler macht, erscheint er hier – du entscheidest, was an die Tafel kommt.</div></div>';
    document.body.appendChild(l);
    var h = document.createElement('div'); h.id = 'lk-hinweis';
    h.innerHTML = '<b>🎧 Live-Korrektur</b>Deine Lehrkraft hat die Live-Korrektur eingeschaltet. Wenn dein Mikro an ist, schreibt eine KI mit, was du sagst. Machst du einen Fehler, siehst du sofort eine kleine Korrektur – nur du und deine Lehrkraft sehen sie, die anderen nicht. Bei uns wird nichts aufgenommen oder gespeichert.'
      + '<div class="lk-knoepfe"><button onclick="window.LiveKorrektur.zustimmen(true)">Einverstanden</button><button class="x" onclick="window.LiveKorrektur.zustimmen(false)">Nein, danke</button></div>';
    document.body.appendChild(h);
    var p = document.createElement('div'); p.id = 'lk-punkt'; p.title = 'Live-Korrektur: hier tippen zum Ein-/Ausschalten für dich';
    p.textContent = '🎧 Live-Korrektur an';
    p.onclick = function () { setzeZustimmung(''); stoppe(); zeigeHinweis(); };
    var leiste = document.getElementById('vid-controls');
    (leiste || document.body).appendChild(p);
    if (!leiste) { p.style.position = 'fixed'; p.style.left = '14px'; p.style.bottom = '14px'; p.style.zIndex = '73'; }
    // Chat-Fenster nie überdecken: ist der Chat offen, rückt die Leiste links daneben
    var chat = document.getElementById('chatPanel');
    if (chat) {
      var pruefeChat = function () {
        var offen = getComputedStyle(chat).display !== 'none';
        l.classList.toggle('neben-chat', !!offen);
      };
      new MutationObserver(pruefeChat).observe(chat, { attributes: true, attributeFilter: ['style', 'class'] });
      pruefeChat();
    }
  }
  function zeigeHinweis() { var h = document.getElementById('lk-hinweis'); if (h) h.style.display = 'block'; }
  function versteckeHinweis() { var h = document.getElementById('lk-hinweis'); if (h) h.style.display = 'none'; }
  function punkt(an) { var p = document.getElementById('lk-punkt'); if (p) p.style.display = an ? 'block' : 'none'; }

  /* ---------- Kanal (Lehrkraft ↔ Schüler) ---------- */
  var kanal = null;
  function kanalAuf() {
    if (kanal || !window.sb || !stunde()) return;
    kanal = window.sb.channel('lk-' + stunde(), { config: { broadcast: { self: false } } })
      .on('broadcast', { event: 'lk' }, function (m) { if (!lehrer()) schalte(!!(m.payload && m.payload.an)); })
      .on('broadcast', { event: 'frage' }, function () { if (lehrer() && LK.an) sende('lk', { an: true }); })
      .on('broadcast', { event: 'korr' }, function (m) { if (lehrer()) neueKarte(m.payload || {}); })
      .subscribe(function (s) { if (s === 'SUBSCRIBED' && !lehrer()) sende('frage', {}); });
  }
  function sende(ev, payload) { try { if (kanal) kanal.send({ type: 'broadcast', event: ev, payload: payload }); } catch (e) {} }

  /* ---------- Lehrkraft ---------- */
  function lehrerSchalter() {
    LK.an = !LK.an;
    var b = document.getElementById('vc-lk');
    if (b) { b.classList.toggle('on', LK.an); b.textContent = LK.an ? '🎧 Korrektur an' : '🎧 Live-Korrektur'; }
    document.getElementById('lk-leiste').classList.toggle('on', LK.an);
    sende('lk', { an: LK.an });
    clearInterval(LK.hb);
    if (LK.an) LK.hb = setInterval(function () { sende('lk', { an: true }); }, 20000);   // Nachzügler holen
  }
  function neueKarte(k) {
    if (!k.falsch || !k.richtig) return;
    k.id = 'k' + Date.now() + Math.random().toString(36).slice(2, 6);
    LK.liste.unshift(k); if (LK.liste.length > 40) LK.liste.pop();
    var l = document.getElementById('lk-leiste'); if (l && LK.an) l.classList.add('on');
    zeichne();
  }
  function zeichne() {
    var box = document.getElementById('lk-liste'); if (!box) return;
    var z = document.getElementById('lk-zahl'); if (z) z.textContent = LK.liste.length ? LK.liste.length + (LK.liste.length === 1 ? ' Vorschlag' : ' Vorschläge') : '';
    if (!LK.liste.length) { box.innerHTML = '<div class="lk-leer">Keine offenen Vorschläge.</div>'; return; }
    var hier = window._currentGroup || 0;
    box.innerHTML = LK.liste.map(function (k) {
      return '<div class="lk-karte' + ((k.grp || 0) === hier ? ' hier' : '') + '">'
        + '<div class="lk-wer">' + esc(k.name || 'Jemand') + (k.grp ? ' · Gruppe ' + esc(k.grp) : ' · Hauptraum') + (k.art ? ' · ' + esc(k.art) : '') + '</div>'
        + '<span class="lk-f">' + esc(k.falsch) + '</span> → <span class="lk-r">' + esc(k.richtig) + '</span>'
        + (k.warum ? '<div class="lk-warum">' + esc(k.warum) + '</div>' : '')
        + (k.satz ? '<div class="lk-satz">„' + esc(k.satz) + '“</div>' : '')
        + '<div class="lk-knoepfe"><button onclick="window.LiveKorrektur.tafel(\'' + k.id + '\')">An die Tafel</button><button class="x" onclick="window.LiveKorrektur.weg(\'' + k.id + '\')">✕</button></div></div>';
    }).join('');
  }
  function anDieTafel(id) {
    var k = LK.liste.filter(function (x) { return x.id === id; })[0]; if (!k) return;
    var inGruppe = document.body.classList.contains('ingroup');
    var el = document.getElementById(inGruppe ? 'gnotes' : 'notiz'); if (!el) return;
    var zeile = document.createElement('div');
    zeile.innerHTML = '<span style="color:#DD0000;text-decoration:line-through">' + esc(k.falsch) + '</span> → <span style="color:#16A34A;font-weight:700">' + esc(k.richtig) + '</span>'
      + (k.warum ? ' <span style="color:#5F6B76">(' + esc(k.warum) + ')</span>' : '');
    el.appendChild(zeile);
    // speichern + live verteilen wie beim Tippen
    if (inGruppe) el.dispatchEvent(new Event('input', { bubbles: true }));
    else if (typeof liveFeedback === 'function') liveFeedback();
    else if (window._tafelSave) window._tafelSave();
    weg(id);
  }
  function weg(id) { LK.liste = LK.liste.filter(function (x) { return x.id !== id; }); zeichne(); }

  /* ---------- Schüler ---------- */
  function schalte(an) {
    var vorher = LK.an; LK.an = an;
    if (!an) { stoppe(); versteckeHinweis(); return; }
    if (LK.laeuft) return;
    var z = zustimmung();
    if (z === 'ja') starte();
    else if (z !== 'nein' && !vorher) zeigeHinweis();   // Hinweis nur einmal pro Einschalten
  }
  function neuerKontext() {
    var AC = window.AudioContext || window.webkitAudioContext, c;
    try { c = new AC({ sampleRate: 16000 }); } catch (e) { c = new AC(); }
    return c;
  }
  function zustimmen(ja) {
    setzeZustimmung(ja ? 'ja' : 'nein'); versteckeHinweis();
    /* Ton-Verarbeitung direkt im Klick vorbereiten – manche Browser (Safari)
       erlauben sie sonst nicht, weil der Start erst nach dem Laden kommt. */
    if (ja && !LK.ctx) { try { LK.ctxVorab = neuerKontext(); LK.ctxVorab.resume(); } catch (e) {} }
    if (ja && LK.an) starte();
  }
  function mikroAn() { try { var p = daily().participants().local; return !!(p && p.audio); } catch (e) { return false; } }
  function mikroSpur() {
    try { var t = daily().participants().local.tracks.audio; return t && (t.persistentTrack || t.track) || null; } catch (e) { return null; }
  }
  function b64(int16) {
    var u8 = new Uint8Array(int16.buffer), s = '';
    for (var i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(s);
  }
  async function starte() {
    if (LK.laeuft || lehrer()) return;
    var spur = mikroSpur();
    if (!spur) { setTimeout(function () { if (LK.an && !LK.laeuft) starte(); }, 3000); return; }
    var zt = await zugang(); if (!zt) return;
    var r = await fetch('/api/live-korrektur?stunde=' + encodeURIComponent(stunde()), { headers: { Authorization: 'Bearer ' + zt } }).catch(function () { return null; });
    var j = r && r.ok ? await r.json().catch(function () { return {}; }) : {};
    if (!j.token) { wiederholen(); return; }
    var ws = new WebSocket('wss://api.elevenlabs.io/v1/speech-to-text/realtime?model_id=scribe_v2_realtime&audio_format=pcm_16000&commit_strategy=vad&language_code=de&token=' + encodeURIComponent(j.token));
    LK.ws = ws; LK.laeuft = true; punkt(true);
    ws.onmessage = function (ev) {
      var m = {}; try { m = JSON.parse(ev.data); } catch (e) { return; }
      if (m.message_type === 'committed_transcript' && m.text) pruefe(m.text);
    };
    ws.onclose = function () { if (LK.ws === ws) { LK.ws = null; ton(false); LK.laeuft = false; if (LK.an && zustimmung() === 'ja') wiederholen(); } };
    ws.onopen = function () { LK.versuche = 0; ton(true, spur); };
  }
  function wiederholen() {
    LK.laeuft = false; LK.versuche++;
    if (LK.versuche > 5) { punkt(false); return; }
    setTimeout(function () { if (LK.an && zustimmung() === 'ja' && !LK.laeuft) starte(); }, 2000 * LK.versuche);
  }
  var warAn = false;
  function ton(an, spur) {
    if (!an) {
      try { LK.proc && LK.proc.disconnect(); LK.src && LK.src.disconnect(); LK.ctx && LK.ctx.close(); } catch (e) {}
      LK.proc = LK.src = LK.ctx = null; return;
    }
    var ctx = LK.ctxVorab || neuerKontext(); LK.ctxVorab = null;
    try { if (ctx.state === 'suspended') ctx.resume(); } catch (e) {}
    var src = ctx.createMediaStreamSource(new MediaStream([spur]));
    var proc = ctx.createScriptProcessor(4096, 1, 1);
    var faktor = ctx.sampleRate / 16000;
    proc.onaudioprocess = function (e) {
      if (!LK.ws || LK.ws.readyState !== 1) return;
      var an = mikroAn();
      if (!an) {                         // Mikro aus: nichts schicken, angefangenen Satz abschließen
        if (warAn) { warAn = false; try { LK.ws.send(JSON.stringify({ message_type: 'input_audio_chunk', audio_base_64: '', commit: true, sample_rate: 16000 })); } catch (x) {} }
        return;
      }
      warAn = true;
      var inp = e.inputBuffer.getChannelData(0), n = Math.floor(inp.length / faktor), out = new Int16Array(n);
      for (var i = 0; i < n; i++) { var v = inp[Math.floor(i * faktor)]; v = v < -1 ? -1 : v > 1 ? 1 : v; out[i] = v < 0 ? v * 0x8000 : v * 0x7FFF; }
      try { LK.ws.send(JSON.stringify({ message_type: 'input_audio_chunk', audio_base_64: b64(out), commit: false, sample_rate: 16000 })); } catch (x) {}
    };
    src.connect(proc); proc.connect(ctx.destination);   // destination nötig, damit der Prozessor läuft (gibt Stille aus)
    LK.ctx = ctx; LK.src = src; LK.proc = proc;
  }
  function stoppe() {
    var ws = LK.ws; LK.ws = null; LK.laeuft = false; ton(false);
    try { ws && ws.close(); } catch (e) {}
    punkt(false);
  }
  async function pruefe(text) {
    text = String(text).trim(); if (text.split(/\s+/).length < 3) return;
    var zt = await zugang(); if (!zt) return;
    var r = await fetch('/api/live-korrektur', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + zt },
      body: JSON.stringify({ stunde: stunde(), text: text }),
    }).catch(function () { return null; });
    var j = r && r.ok ? await r.json().catch(function () { return {}; }) : {};
    (j.fehler || []).forEach(function (f) {
      sende('korr', { name: window._meName || 'Jemand', id: window._meId || '', grp: window._currentGroup || 0,
        falsch: f.falsch, richtig: f.richtig, warum: f.warum, art: f.art, satz: text.slice(0, 160) });
      meineKorrektur(f);
    });
  }

  /* 13.12.2026 Julia: „Korrektur beim Schüler – automatisch“.
     Der Schüler sieht seine eigene Korrektur sofort, nur bei sich. */
  function meineKorrektur(f) {
    if (lehrer() || !f || !f.richtig) return;
    var box = document.getElementById('lk-mir');
    if (!box) { box = document.createElement('div'); box.id = 'lk-mir'; document.body.appendChild(box); }
    var k = document.createElement('div'); k.className = 'lk-mk';
    k.innerHTML = '<button class="lk-mk-x" title="Schließen">✕</button><span class="lk-mk-t">Kleine Korrektur für dich</span>'
      + '<div class="lk-mk-s"><s>' + esc(f.falsch) + '</s> → <b>' + esc(f.richtig) + '</b></div>'
      + (f.warum ? '<div class="lk-mk-w">' + esc(f.warum) + '</div>' : '');
    k.querySelector('.lk-mk-x').onclick = function () { k.remove(); };
    box.appendChild(k);
    while (box.children.length > 3) box.removeChild(box.firstChild);
    setTimeout(function () { k.classList.add('weg'); setTimeout(function () { k.remove(); }, 600); }, 15000);
  }

  /* ---------- Start ---------- */
  function init() {
    baue();
    var t = setInterval(function () {
      if (window.sb && stunde()) {
        clearInterval(t); kanalAuf();
        var b = document.getElementById('vc-lk'); if (b) b.style.display = lehrer() ? '' : 'none';
      }
    }, 500);
    setTimeout(function () { clearInterval(t); }, 60000);
  }
  window.LiveKorrektur = { lehrerSchalter: lehrerSchalter, zustimmen: zustimmen, tafel: anDieTafel, weg: weg, _neueKarte: neueKarte, _pruefe: pruefe, _schalte: schalte, _meine: meineKorrektur };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
