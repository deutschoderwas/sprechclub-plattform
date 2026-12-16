/* ============================================================
   offen-popup.js — das Fenster „Die Türen sind wieder geöffnet“

   Julia, 10.12.2026 00:13: "Pop Up Fenster nicht vergessen, dass sie
   jetzt 3 Tage kostenlos testen können den ganzen Sprechclub +
   Plattform".

   Gleiche Regeln wie aktion-popup.js: nicht sofort (nach 12 s oder
   40 % gelesen), höchstens einmal am Tag, nie über der Kasse oder
   einem anderen Fenster. Läuft nur, wenn OFFEN.offen() (ab 10.12.)
   und keine Rabattaktion läuft.
   ============================================================ */
(function () {
  'use strict';
  if (window.OFFENPOPUP) return;
  window.OFFENPOPUP = true;

  var O = window.OFFEN, A = window.AKTION, J = window.JAHRESSTART;
  /* Jahresstart (17.12.-01.01.): dasselbe Fenster, Julias Jahresstart-Text. */
  var JS = !!(J && J.laeuft && J.laeuft());
  if (!O || !O.offen || !O.offen()) return;
  if (!JS && O.test && !O.test()) return;   /* Julia 12.12.: Pop-up nur bis 27.12. */
  if (A && A.laeuft && A.laeuft()) return;

  var SCHUBLADE = JS ? 'dow_js_popup' : 'dow_offen_popup';
  var RUHE_STD  = 20;
  /* Julia 16.12.: Jahresstart-Fenster gleich beim Besuch (nach 4 s). */
  var NACH_MS   = JS ? 4000 : 12000;
  var AB_ANTEIL = 0.4;

  function gesehen() {
    try { var t = Number(localStorage.getItem(SCHUBLADE) || 0); return t && (Date.now() - t) < RUHE_STD * 3600000; }
    catch (e) { return false; }
  }
  function merken() { try { localStorage.setItem(SCHUBLADE, String(Date.now())); } catch (e) {} }
  function stoert() {
    if (/warteliste|danke|erfolg/i.test(location.hash)) return true;
    if (/bezahlt=|start=now/.test(location.search)) return true;
    var fenster = ['#preiseWin', '#bzHg', '.bz-hg', '.ec-hg', '#ecWrap', '#bpHg', '#apHg', '#authModal.open', '.login-modal.open'];
    for (var i = 0; i < fenster.length; i++) { var e = document.querySelector(fenster[i]); if (e && e.offsetParent !== null) return true; }
    return false;
  }
  function kaufen(e, test) {
    merken(); zumachen();
    if (JS) {
      /* Julia 16.12.: zwei Wege, überall gleich - direkt in den Checkout. */
      try { if (typeof window.jahresstartKaufen === 'function') return window.jahresstartKaufen('premium_month', !test, null); } catch (e2) {}
      try { if (typeof window.openPreise === 'function') return window.openPreise(); } catch (e) {}
      var b = document.getElementById('jsBox');
      if (b) return b.scrollIntoView({ behavior: 'smooth', block: 'start' });
      location.href = '/preise'; return;
    }
    try {
      if (typeof window.premiumKaufen === 'function') return window.premiumKaufen();
      if (typeof window.buyPass === 'function') return window.buyPass('premium_month');
      if (typeof window.kaufen === 'function') return window.kaufen('premium_month');
    } catch (e) {}
    location.href = '/preise';
  }

  function stil() {
    if (document.getElementById('ap-stil')) return;
    var s = document.createElement('style'); s.id = 'ap-stil';
    s.textContent = [
      '#apHg{position:fixed;inset:0;z-index:4100;background:rgba(10,12,14,.62);',
      '  display:grid;place-items:center;padding:18px;backdrop-filter:blur(3px)}',
      '#apHg[hidden]{display:none}',
      '.ap-karte{position:relative;width:100%;max-width:440px;background:#15171A;color:#fff;',
      '  border-radius:22px;padding:28px 24px 22px;box-shadow:0 26px 70px rgba(0,0,0,.55);',
      '  font-family:Inter,"Segoe UI",system-ui,sans-serif;text-align:left;box-sizing:border-box;',
      '  border:1px solid rgba(255,206,0,.25)}',
      '.ap-karte *{box-sizing:border-box}',
      '.ap-karte h3,.ap-karte p,.ap-karte li,.ap-karte b,.ap-karte span{text-decoration:none}',
      '.ap-zu{position:absolute;top:10px;right:10px;width:40px;height:40px;border:0;background:none;',
      '  font-size:20px;line-height:1;color:#8A9099;cursor:pointer;border-radius:50%}',
      '.ap-zu:hover{background:rgba(255,255,255,.08);color:#fff}',
      '.ap-fahne{display:inline-block;background:#FFCE00;color:#1A1A1A;font-size:11.5px;font-weight:800;',
      '  letter-spacing:.1em;text-transform:uppercase;padding:6px 12px;border-radius:999px}',
      '.ap-karte h3{font-family:"Space Grotesk",Inter,sans-serif;font-weight:700;letter-spacing:-.02em;',
      '  font-size:26px;line-height:1.15;margin:15px 0 0;text-wrap:balance;color:#fff}',
      '.ap-karte p{margin:11px 0 0;font-size:15.5px;line-height:1.6;color:#C3C9D1}',
      '.ap-preis{display:flex;align-items:baseline;gap:11px;margin:18px 0 0;flex-wrap:wrap}',
      '.ap-neu{font-family:"Space Grotesk",Inter,sans-serif;font-size:40px;font-weight:700;color:#FFCE00;line-height:1}',
      '.ap-alt{font-size:19px;color:#8A9099;text-decoration:line-through !important}',
      '.ap-pm{font-size:14.5px;color:#C3C9D1}',
      '.ap-spar{display:inline-block;margin:10px 0 0;background:rgba(45,212,191,.16);color:#2DD4BF;',
      '  font-size:13.5px;font-weight:700;padding:6px 12px;border-radius:999px}',
      '.ap-liste{list-style:none;margin:16px 0 0;padding:0;display:flex;flex-direction:column;gap:8px}',
      '.ap-liste li{display:flex;gap:9px;align-items:flex-start;font-size:15px;line-height:1.5;color:#E6E9ED}',
      '.ap-liste .h{flex:0 0 auto;width:20px;height:20px;border-radius:50%;background:#FFCE00;color:#1A1A1A;',
      '  display:grid;place-items:center;font-size:11px;font-weight:800;margin-top:2px}',
      '.ap-rest{margin:16px 0 0;font-size:13.5px;color:#FFCE00}',
      '.ap-kauf{display:block;width:100%;margin:14px 0 0;font:inherit;font-weight:700;font-size:16.5px;',
      '  cursor:pointer;border:0;border-radius:999px;padding:15px 18px;color:#06403A;',
      '  background:linear-gradient(135deg,#2DD4BF,#14B8A6);box-shadow:0 10px 26px rgba(20,184,166,.32)}',
      '.ap-kauf:hover{background:#14B8A6}',
      '.ap-spaeter{display:block;width:100%;margin:9px 0 0;background:none;border:0;font:inherit;',
      '  font-size:14px;color:#8A9099;cursor:pointer;padding:7px}',
      '.ap-spaeter:hover{color:#fff;text-decoration:underline}',
      '@media(max-width:420px){.ap-karte{padding:24px 18px 18px}.ap-karte h3{font-size:22px}.ap-neu{font-size:34px}}',
      '@media(prefers-reduced-motion:no-preference){',
      '  .ap-karte{animation:apRein .28s ease both}',
      '  @keyframes apRein{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* Julia, 10.12. 00:15: „Aber nicht schwarz“ – helle Karte im deutschoderwas-Look. */
  function hell() {
    if (document.getElementById('op-hell')) return;
    var s = document.createElement('style'); s.id = 'op-hell';
    s.textContent = [
      '#apHg{background:rgba(20,24,27,.45)}',
      '#apHg .ap-karte{background:#FFFDF7;color:#14181B;border:1.5px solid #14181B;box-shadow:7px 7px 0 #14181B;border-top:7px solid #FFCE00}',
      '#apHg .ap-karte h3{color:#14181B;font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-weight:900;font-size:28px}',
      '#apHg .ap-karte h3 b{color:#D42A21 !important;background:linear-gradient(transparent 62%,#FFCE00 62%);padding:0 2px}',
      '#apHg .ap-karte p{color:#39424B}#apHg .ap-karte p b{color:#14181B !important}',
      '#apHg .ap-fahne{background:#1B9BC0;color:#fff}',
      '#apHg .ap-liste li{color:#14181B}#apHg .ap-liste .h{background:#2FA36B;color:#fff}',
      '#apHg .ap-kauf{background:#D42A21;color:#fff;border:1.5px solid #14181B;box-shadow:4px 4px 0 #14181B;transition:transform .15s,box-shadow .15s}',
      '#apHg .ap-kauf:hover{background:#D42A21;transform:translate(-2px,-2px);box-shadow:6px 6px 0 #14181B}',
      '#apHg .ap-zu{color:#5F6B76}#apHg .ap-zu:hover{background:#F1EADB;color:#14181B}',
      '#apHg .ap-spaeter{color:#5F6B76}#apHg .ap-spaeter:hover{color:#14181B}',
      '#apHg .ap-klein{color:#5F6B76 !important}'
    ].join('\n');
    document.head.appendChild(s);
  }

  /* Julia 16.12.: „Pop-up modern und catchiger, 139 nicht erwähnen“. */
  function jsStil() {
    if (document.getElementById('op-js')) return;
    var s = document.createElement('style'); s.id = 'op-js';
    s.textContent = [
      '#apHg{background:rgba(20,24,27,.5);backdrop-filter:blur(6px)}',
      '#apHg .ap-karte.ap-js{max-width:380px;text-align:center;background:#fff;border:0;border-radius:28px;padding:34px 26px 26px;',
      '  box-shadow:0 30px 80px rgba(20,24,27,.35);overflow:hidden}',
      '#apHg .ap-js::before{content:"";position:absolute;inset:0 0 auto;height:6px;background:linear-gradient(90deg,#D42A21,#FFCE00)}',
      '#apHg .ap-js .js-gross{display:inline-block;font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-weight:900;',
      '  font-size:84px;line-height:.9;letter-spacing:-.05em;color:#D42A21;padding:0 6px;',
      '  background:linear-gradient(transparent 64%,#FFCE00 64%)}',
      '#apHg .ap-js h3{margin:10px 0 0;font-size:26px;color:#14181B}',
      '#apHg .ap-js .js-preis{margin:8px 0 0;font-size:16px;color:#39424B}',
      '#apHg .ap-js .js-preis b{color:#14181B !important;font-size:19px}',
      '#apHg .ap-js .js-uhr{display:flex;justify-content:center;gap:8px;margin:20px 0 0}',
      '#apHg .ap-js .js-uhr span{display:flex;flex-direction:column;align-items:center;min-width:58px;padding:9px 4px 7px;',
      '  background:#14181B;color:#fff;border-radius:14px;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;opacity:.92}',
      '#apHg .ap-js .js-uhr b{font-family:"Space Grotesk",Inter,sans-serif;font-size:24px;font-weight:700;letter-spacing:0;',
      '  color:#FFCE00 !important;font-variant-numeric:tabular-nums;line-height:1.1}',
      '#apHg .ap-js .ap-kauf{margin:20px 0 0;padding:17px 18px;font-size:17.5px;font-weight:800;border:0;box-shadow:none;',
      '  background:#D42A21;color:#fff;animation:jsPuls 2.2s ease-in-out infinite}',
      '#apHg .ap-js .ap-kauf:hover{transform:scale(1.03);box-shadow:none}',
      '#apHg .ap-js .ap-zwei{display:block;width:100%;margin:12px 0 0;padding:13px 18px;font:inherit;font-size:15.5px;font-weight:800;background:#fff;color:#14181B;border:1.5px solid #14181B;border-radius:999px;cursor:pointer}',
      '#apHg .ap-js .ap-zwei:hover{background:#F6F7F8}',
      '#apHg .ap-js .js-notiz{margin:9px 0 0;font-size:13px;color:#5F6B76}',
      '#apHg .ap-js .ap-zu{background:#F3F1EC;color:#14181B;width:36px;height:36px;font-size:16px;top:14px;right:14px}',
      '@keyframes jsPuls{0%,100%{box-shadow:0 0 0 0 rgba(212,42,33,.5)}50%{box-shadow:0 0 0 12px rgba(212,42,33,0)}}',
      '@media(prefers-reduced-motion:no-preference){',
      '  #apHg .ap-js{animation:jsRein .55s cubic-bezier(.2,1.3,.4,1) both}',
      '  #apHg .ap-js .js-gross{animation:jsPop .6s .25s cubic-bezier(.2,1.6,.4,1) both}',
      '  @keyframes jsRein{from{opacity:0;transform:translateY(60px) scale(.94)}to{opacity:1;transform:none}}',
      '  @keyframes jsPop{from{opacity:0;transform:scale(.4) rotate(-8deg)}to{opacity:1;transform:none}}}',
      '@media(prefers-reduced-motion:reduce){#apHg .ap-js .ap-kauf{animation:none}}',
      '@media(max-width:420px){#apHg .ap-js .js-gross{font-size:72px}#apHg .ap-js .js-uhr span{min-width:54px}}'
    ].join('\n');
    document.head.appendChild(s);
  }
  var uhrIv = null;
  function uhr() {
    var r = window.jahresstartRest && window.jahresstartRest(); if (!r) return;
    var z = function (n) { return (n < 10 ? '0' : '') + n; };
    var set = function (id, v) { var e = document.getElementById(id); if (e) e.textContent = v; };
    set('jsT', r.t); set('jsH', z(r.h)); set('jsM', z(r.m)); set('jsS', z(r.s));
  }

  var hg = null, vorher = null;
  function zumachen() {
    merken();
    if (hg) { hg.remove(); hg = null; }
    if (uhrIv) { clearInterval(uhrIv); uhrIv = null; }
    document.removeEventListener('keydown', aufTaste);
    try { if (vorher && vorher.focus) vorher.focus(); } catch (e) {}
  }
  function aufTaste(e) { if (e.key === 'Escape') zumachen(); }

  function aufmachen() {
    if (gesehen() || stoert() || document.getElementById('apHg')) return;
    stil(); hell(); if (JS) jsStil();
    vorher = document.activeElement;
    hg = document.createElement('div');
    hg.id = 'apHg';
    hg.innerHTML = JS
      ? '<div class="ap-karte ap-js" role="dialog" aria-modal="true" aria-labelledby="apTitel">'
      + '<button class="ap-zu" type="button" aria-label="Schließen">✕</button>'
      + '<div class="js-gross">−30 %</div>'
      + '<h3 id="apTitel">zum Jahresstart</h3>'
      + '<p class="js-preis"><b>97 €</b> im Monat · Start am 02.01.</p>'
      + '<div class="js-uhr" aria-label="Angebot endet bald">'
      +   '<span><b id="jsT">0</b>Tage</span><span><b id="jsH">00</b>Std</span><span><b id="jsM">00</b>Min</span><span><b id="jsS">00</b>Sek</span>'
      + '</div>'
      + '<button class="ap-kauf" type="button" id="apKauf">Jetzt mitmachen</button>'
      + '<p class="js-notiz">Rabattpreis bleibt für immer</p>'
      + '<button class="ap-zwei" type="button" id="apZwei">3 Tage kostenlos testen</button>'
      + '<p class="js-notiz">… und danach zum Normalpreis weitermachen</p>'
      + '<button class="ap-spaeter" type="button" hidden></button>'
      + '</div>'
      : '<div class="ap-karte" role="dialog" aria-modal="true" aria-labelledby="apTitel">'
      + '<button class="ap-zu" type="button" aria-label="Schließen">✕</button>'
      + '<span class="ap-fahne">Die Türen sind wieder geöffnet</span>'
      + '<h3 id="apTitel">Teste den Sprechclub <b style="color:#FFCE00">3 Tage kostenlos</b></h3>'
      + '<p>3 Tage lang den <b style="color:#fff">ganzen Sprechclub</b> und die <b style="color:#fff">ganze Plattform</b> – heute zahlst du 0 €.</p>'
      + '<ul class="ap-liste">'
      +   '<li><span class="h">✓</span><span>Jeden Tag live sprechen, <b>Montag bis Sonntag</b></span></li>'
      +   '<li><span class="h">✓</span><span>Die ganze Lernplattform: <b>Kurse, Podcast, Vokabeltrainer und Amanda</b></span></li>'
      +   '<li><span class="h">✓</span><span><b>Begrenzte Plätze</b> – jetzt anmelden</span></li>'
      + '</ul>'
      + '<button class="ap-kauf" type="button" id="apKauf">' + (O.knopf || '3 Tage kostenlos testen') + '</button>'
      + '<p class="ap-klein" style="font-size:12.5px;margin:9px 0 0;text-align:center">' + (O.text || '') + '</p>'
      + '<button class="ap-spaeter" type="button">Vielleicht später</button>'
      + '</div>';
    document.body.appendChild(hg);
    hg.querySelector('.ap-zu').onclick = zumachen;
    hg.querySelector('.ap-spaeter').onclick = zumachen;
    hg.querySelector('#apKauf').onclick = function (e) { kaufen(e, false); };
    if (hg.querySelector('#apZwei')) hg.querySelector('#apZwei').onclick = function (e) { kaufen(e, true); };
    hg.addEventListener('click', function (e) { if (e.target === hg) zumachen(); });
    document.addEventListener('keydown', aufTaste);
    if (JS) { uhr(); uhrIv = setInterval(uhr, 1000); }
    try { hg.querySelector('#apKauf').focus(); } catch (e) {}
  }

  /* Eingeloggte Mitglieder sehen kein Werbefenster (Supabase-Sitzung im Speicher). */
  function mitglied() {
    try { for (var i = 0; i < localStorage.length; i++) { if (/^sb-.*-auth-token$/.test(localStorage.key(i))) return true; } } catch (e) {}
    return false;
  }
  window.dowMitglied = mitglied;
  function start() {
    if (gesehen() || mitglied()) return;
    var ab = setTimeout(aufmachen, NACH_MS);
    function beimScrollen() {
      var h = document.documentElement;
      var tief = (h.scrollTop || document.body.scrollTop) / Math.max(1, (h.scrollHeight - h.clientHeight));
      if (tief >= AB_ANTEIL) { window.removeEventListener('scroll', beimScrollen); clearTimeout(ab); aufmachen(); }
    }
    window.addEventListener('scroll', beimScrollen, { passive: true });
  }
  window.OFFENPOPUP_ZEIGEN = function () { try { localStorage.removeItem(SCHUBLADE); } catch (e) {} aufmachen(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
