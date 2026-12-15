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
  var NACH_MS   = 12000;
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
  function kaufen() {
    merken(); zumachen();
    if (JS) {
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

  var hg = null, vorher = null;
  function zumachen() {
    merken();
    if (hg) { hg.remove(); hg = null; }
    document.removeEventListener('keydown', aufTaste);
    try { if (vorher && vorher.focus) vorher.focus(); } catch (e) {}
  }
  function aufTaste(e) { if (e.key === 'Escape') zumachen(); }

  function aufmachen() {
    if (gesehen() || stoert() || document.getElementById('apHg')) return;
    stil(); hell();
    vorher = document.activeElement;
    hg = document.createElement('div');
    hg.id = 'apHg';
    hg.innerHTML = JS
      ? '<div class="ap-karte" role="dialog" aria-modal="true" aria-labelledby="apTitel">'
      + '<button class="ap-zu" type="button" aria-label="Schließen">✕</button>'
      + '<span class="ap-fahne">Jahresstart · −30 %</span>'
      + '<h3 id="apTitel">Neues Jahr, neues Glück mit der <b>deutschen Sprache</b></h3>'
      + '<p>Für den Jahresstart gebe ich euch <b>30 % Rabatt</b>, und ab dem <b>02.01.</b> starten wir mit dem Unterricht im Club.</p>'
      + '<ul class="ap-liste">'
      +   '<li><span class="h">1</span><span><b>Jetzt Mitglied werden</b> und im neuen Jahr sofort mit uns sprechen: 97,30 € statt 139 € im Monat, dauerhaft</span></li>'
      +   '<li><span class="h">2</span><span>' + ((O.test && O.test()) ? 'Noch in diesem Jahr testen? <b>3 Tage kostenlos</b>, danach zum regulären Preis' : 'Lieber sofort loslegen? <b>Heute starten</b> zum regulären Preis') + '</span></li>'
      + '</ul>'
      + '<button class="ap-kauf" type="button" id="apKauf">Zu den zwei Optionen</button>'
      + '<button class="ap-spaeter" type="button">Vielleicht später</button>'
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
    hg.querySelector('#apKauf').onclick = kaufen;
    hg.addEventListener('click', function (e) { if (e.target === hg) zumachen(); });
    document.addEventListener('keydown', aufTaste);
    try { hg.querySelector('#apKauf').focus(); } catch (e) {}
  }

  function start() {
    if (gesehen()) return;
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
