/* ============================================================
   lernbib-popup.js — Fenster „Erhalte kostenlose Übungen“

   Julia, 16.12.2026: "erstmal ein Pop-up-Fenster mit der Aktion und
   dann nach 1 Minute ein Pop-up-Fenster 'Erhalte kostenlose Übungen'
   ... So haben wir E-Mail-Adressen."

   Regeln:
   - 60 s nach dem Seitenaufruf, nur wenn gerade kein anderes Fenster
     offen ist (sonst wartet es, bis das zu ist).
   - Nicht für eingeloggte Mitglieder, nicht für alle, die die
     Lernbibliothek schon freigeschaltet haben.
   - Höchstens 1× pro Tag; nach dem Eintragen nie wieder.
   - Eintragen über den bestehenden Weg /api/freebie (f: "bibliothek"),
     genau wie das Formular auf /freebie-bibliothek.
   ============================================================ */
(function () {
  'use strict';
  if (window.LBPOPUP) return;
  window.LBPOPUP = true;

  var SCHUBLADE = 'dow_lb_popup';           /* wann zuletzt gezeigt */
  var FREI      = 'dow_freebies_frei';      /* derselbe Schlüssel wie freebie-bibliothek.html */
  var RUHE_STD  = 24;
  var NACH_MS   = 60000;

  function lies(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function schreib(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function mitglied() {
    if (typeof window.dowMitglied === 'function') return window.dowMitglied();
    try { for (var i = 0; i < localStorage.length; i++) { if (/^sb-.*-auth-token$/.test(localStorage.key(i))) return true; } } catch (e) {}
    return false;
  }
  function gesehen() { var t = Number(lies(SCHUBLADE) || 0); return t && (Date.now() - t) < RUHE_STD * 3600000; }
  function schonFrei() { return lies(FREI) === '1'; }
  function stoert() {
    if (/bezahlt=|start=now|register=/.test(location.search)) return true;
    var fenster = ['#apHg', '#lbHg', '#preiseWin', '#bzHg', '.bz-hg', '.ec-hg', '#ecWrap', '#bpHg', '#authModal.open', '.login-modal.open', '.modal.open'];
    for (var i = 0; i < fenster.length; i++) { var e = document.querySelector(fenster[i]); if (e && e.offsetParent !== null) return true; }
    return false;
  }

  var hg = null, vorher = null;
  function stil() {
    if (document.getElementById('lb-stil')) return;
    var s = document.createElement('style'); s.id = 'lb-stil';
    s.textContent = [
      '#lbHg{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(20,24,27,.5);backdrop-filter:blur(6px)}',
      '#lbHg .lb-karte{position:relative;width:100%;max-width:390px;background:#fff;border-radius:28px;padding:34px 26px 24px;text-align:center;overflow:hidden;',
      '  box-shadow:0 30px 80px rgba(20,24,27,.35);font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#14181B}',
      '#lbHg .lb-karte::before{content:"";position:absolute;inset:0 0 auto;height:6px;background:linear-gradient(90deg,#1B9BC0,#FFCE00)}',
      '#lbHg .lb-zu{position:absolute;top:14px;right:14px;width:36px;height:36px;border:0;border-radius:50%;background:#F3F1EC;color:#14181B;font-size:16px;cursor:pointer}',
      '#lbHg .lb-augen{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#0E6D85;background:#E6F5FA;padding:6px 12px;border-radius:999px}',
      '#lbHg h3{margin:14px 0 0;font-family:"Cabinet Grotesk","Space Grotesk",Inter,sans-serif;font-weight:900;font-size:30px;line-height:1.05;letter-spacing:-.02em}',
      '#lbHg h3 span{background:linear-gradient(transparent 62%,#FFCE00 62%);padding:0 3px}',
      '#lbHg .lb-text{margin:10px 0 0;font-size:15.5px;line-height:1.45;color:#39424B}',
      '#lbHg form{margin:18px 0 0;display:grid;gap:10px}',
      '#lbHg input{width:100%;box-sizing:border-box;padding:14px 16px;font:inherit;font-size:16px;border:1.5px solid #CBD2D8;border-radius:14px;background:#fff;color:#14181B}',
      '#lbHg input:focus{outline:none;border-color:#1B9BC0;box-shadow:0 0 0 3px rgba(27,155,192,.18)}',
      '#lbHg .lb-knopf{padding:16px 18px;font:inherit;font-size:17px;font-weight:800;border:0;border-radius:999px;background:#1B9BC0;color:#fff;cursor:pointer;transition:transform .15s}',
      '#lbHg .lb-knopf:hover{transform:scale(1.03)}',
      '#lbHg .lb-klein{margin:10px 0 0;font-size:12.5px;color:#5F6B76}',
      '#lbHg .lb-klein a{color:#5F6B76}',
      '#lbHg .lb-ok b{display:block;font-size:22px;margin:6px 0 4px}',
      '@media(prefers-reduced-motion:no-preference){#lbHg .lb-karte{animation:lbRein .55s cubic-bezier(.2,1.3,.4,1) both}',
      '  @keyframes lbRein{from{opacity:0;transform:translateY(60px) scale(.94)}to{opacity:1;transform:none}}}',
      '@media(max-width:420px){#lbHg h3{font-size:26px}#lbHg .lb-karte{padding:30px 20px 20px}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function zumachen() {
    schreib(SCHUBLADE, String(Date.now()));
    if (hg) { hg.remove(); hg = null; }
    document.removeEventListener('keydown', aufTaste);
    try { if (vorher && vorher.focus) vorher.focus(); } catch (e) {}
  }
  function aufTaste(e) { if (e.key === 'Escape') zumachen(); }

  function senden(e) {
    e.preventDefault();
    var f = e.target, k = f.querySelector('button');
    var name = (f.vorname.value || '').trim(), mail = (f.email.value || '').trim();
    if (!mail) return false;
    k.disabled = true; k.textContent = 'Einen Moment …';
    fetch('/api/freebie', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ f: 'bibliothek', name: name, email: mail }) })
      .catch(function () {})
      .then(function () {
        schreib(FREI, '1');
        schreib(SCHUBLADE, String(Date.now()));
        var karte = hg && hg.querySelector('.lb-karte');
        if (!karte) return;
        karte.querySelector('.lb-inhalt').innerHTML =
          '<div class="lb-ok"><b>Juhu, geschafft!</b><p class="lb-text">Deine kostenlose Lernbibliothek ist freigeschaltet. Den Link schicke ich dir auch per Mail.</p></div>'
          + '<a class="lb-knopf" style="display:block;margin-top:16px;text-decoration:none" href="/freebie-bibliothek?frei=1">Zur Lernbibliothek →</a>';
      });
    return false;
  }

  function aufmachen() {
    if (hg || gesehen() || schonFrei() || mitglied() || stoert()) return false;
    stil();
    vorher = document.activeElement;
    hg = document.createElement('div');
    hg.id = 'lbHg';
    hg.innerHTML = '<div class="lb-karte" role="dialog" aria-modal="true" aria-labelledby="lbTitel">'
      + '<button class="lb-zu" type="button" aria-label="Schließen">✕</button>'
      + '<div class="lb-inhalt">'
      +   '<span class="lb-augen">100 % gratis</span>'
      +   '<h3 id="lbTitel">Erhalte <span>kostenlose Übungen</span></h3>'
      +   '<p class="lb-text">Spickzettel mit den Sätzen, die du im Alltag wirklich brauchst – in deiner kostenlosen Lernbibliothek.</p>'
      +   '<form>'
      +     '<input type="text" name="vorname" placeholder="Dein Vorname" autocomplete="given-name" required aria-label="Vorname">'
      +     '<input type="email" name="email" placeholder="Deine E-Mail" autocomplete="email" inputmode="email" required aria-label="E-Mail">'
      +     '<button class="lb-knopf" type="submit">Zur Lernbibliothek →</button>'
      +   '</form>'
      +   '<p class="lb-klein">Du bekommst auch meinen Newsletter. Jederzeit abbestellbar. <a href="/datenschutz.html">Datenschutz</a></p>'
      + '</div></div>';
    document.body.appendChild(hg);
    hg.querySelector('.lb-zu').onclick = zumachen;
    hg.querySelector('form').onsubmit = senden;
    hg.addEventListener('click', function (e) { if (e.target === hg) zumachen(); });
    document.addEventListener('keydown', aufTaste);
    return true;
  }

  function start() {
    if (gesehen() || schonFrei() || mitglied()) return;
    /* nach 60 s; ist dann ein anderes Fenster offen, alle 5 s neu schauen */
    setTimeout(function versuch() { if (!aufmachen() && !hg && !gesehen() && !schonFrei() && !mitglied()) setTimeout(versuch, 5000); }, NACH_MS);
  }
  window.LBPOPUP_ZEIGEN = function () { try { localStorage.removeItem(SCHUBLADE); localStorage.removeItem(FREI); } catch (e) {} aufmachen(); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
