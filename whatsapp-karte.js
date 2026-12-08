/* ============================================================
   whatsapp-karte.js – Einladung in die WhatsApp-Community
   Julia, 08.12.2026: „Im Community Chat muss auch unsere WhatsApp
   Gruppe verlinkt sein und ersichtlich. Willst du unserer Community
   auf WhatsApp beitreten? Muss auch auf der Startseite irgendwo ein
   Button zur Community auf WhatsApp sein.“
   Nur Club-Mitglieder: Startseite (dashboard) und Community-Chat
   stehen in LOCKED_VIEWS – wer keinen Zugang hat, sieht beide nicht.
   Gleicher Link wie in api/_whatsapp-gruppe-mail.js.
   ============================================================ */
(function () {
  'use strict';
  if (window.__waKarte) return; window.__waKarte = true;
  var LINK = 'https://chat.whatsapp.com/KkxQA5AAyNx48dR1bpX4Wk?mode=gi_t';
  var ICON = '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path fill="#fff" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2c2 1.1 4.3 1.7 6.6 1.7 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.8-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.8-1.9-5.9 0-5.9 4.9-10.6 10.9-10.6s10.9 4.8 10.9 10.6S22 26.4 16 26.4zm6-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg>';

  function css() {
    if (document.getElementById('waKarteCss')) return;
    var s = document.createElement('style'); s.id = 'waKarteCss';
    s.textContent =
      '.wa-karte{display:flex;align-items:center;gap:14px;background:#fff;border:1.5px solid #14181B;border-left:7px solid #25D366;' +
      'border-radius:18px;box-shadow:3px 3px 0 #14181B;padding:14px 16px;margin:0 0 16px;color:#14181B;font-family:Inter,system-ui,sans-serif}' +
      '.wa-karte .wa-ic{flex:none;width:48px;height:48px;border-radius:50%;background:#25D366;border:1.5px solid #14181B;display:flex;align-items:center;justify-content:center;animation:waWipp 3.2s ease-in-out infinite}' +
      '@keyframes waWipp{0%,100%{transform:rotate(0)}8%{transform:rotate(-12deg)}16%{transform:rotate(10deg)}24%{transform:rotate(0)}}' +
      '.wa-karte{flex-wrap:wrap}.wa-karte .wa-tx{flex:1;min-width:220px}' +
      '.wa-karte b{display:block;font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:17px;line-height:1.2}' +
      '.wa-karte span{display:block;font-size:13.5px;color:#5F6B76;line-height:1.4;margin-top:2px}' +
      '.wa-karte a{flex:none;background:#25D366;color:#14181B;border:1.5px solid #14181B;box-shadow:2px 2px 0 #14181B;border-radius:999px;' +
      'padding:9px 16px;font-weight:800;font-size:14px;text-decoration:none;white-space:nowrap}' +
      '.wa-karte a:hover{transform:translate(1px,1px);box-shadow:1px 1px 0 #14181B}' +
      '@media(max-width:560px){.wa-karte{flex-wrap:wrap}.wa-karte a{width:100%;text-align:center}}' +
      '@media(prefers-reduced-motion:reduce){.wa-karte .wa-ic{animation:none}}';
    document.head.appendChild(s);
  }

  function karte(id, titel, text) {
    var d = document.createElement('div');
    d.className = 'wa-karte'; d.id = id;
    d.innerHTML = '<span class="wa-ic">' + ICON + '</span><div class="wa-tx"><b>' + titel + '</b><span>' + text + '</span></div>' +
      '<a href="' + LINK + '" target="_blank" rel="noopener">Zur WhatsApp-Gruppe</a>';
    return d;
  }

  function einsetzen() {
    css();
    /* Startseite: oben in der rechten Spalte, sonst oben auf der Startseite */
    var dash = document.getElementById('v-dashboard');
    if (dash && !document.getElementById('waStart')) {
      var k = karte('waStart', 'Unsere Community auf WhatsApp',
        'Wenn es mal schnell gehen muss. Nur Club-Mitglieder – mitmachen ist freiwillig.');
      var kopf = dash.querySelector('.hs-pc-kopf');
      if (kopf && kopf.parentNode) kopf.parentNode.insertBefore(k, kopf.nextSibling);
      else { var z = dash.querySelector('#startNeu') || dash; z.insertBefore(k, z.firstChild); }
    }
    /* Community-Chat: ganz oben */
    var com = document.getElementById('v-community');
    if (com && !document.getElementById('waChat')) {
      com.insertBefore(karte('waChat', 'Willst du unserer Community auf WhatsApp beitreten?',
        'Hier im Chat schreiben wir in Ruhe, auf WhatsApp geht es am schnellsten. Nur Club-Mitglieder sind drin.'), com.firstChild);
    }
  }

  function start() {
    einsetzen();
    /* Die Startseite wird nachgeladen und neu gezeichnet – dann wieder einsetzen */
    new MutationObserver(function () { if (!document.getElementById('waStart') || !document.getElementById('waChat')) einsetzen(); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
