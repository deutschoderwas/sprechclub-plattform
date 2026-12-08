/* ============================================================
   menu-neu.js – das neue Menü der Selbstlernplattform
   Julia, 08.12.2026 (freigegeben 20:50): Start · Sprechclub (groß) ·
   Kurse · Lesen · Hören · Sehen · Sprechen · Schreiben · Vokabeltrainer,
   Amanda immer da, Chat/Nachrichten/Mein Bereich/Abo/Profil klein unten.
   Läuft NUR im neuen Design (html.dow-neu, also ?design=neu).
   Baut kein neues Routing: jeder Punkt ruft go('<ansicht>') der
   bestehenden Seiten auf. Die alten Menüpunkte werden nur versteckt.
   ============================================================ */
(function () {
  'use strict';
  if (window.__menuNeu) return; window.__menuNeu = true;

  var I = {
    start: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    kurse: '<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 1 2-2h12v2"/>',
    lesen: '<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',
    hoeren: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',
    sehen: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
    sprechen: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
    schreiben: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    vokabeln: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 2h14v14"/>',
    chat: '<path d="M4 5h16v11H8l-4 4z"/>',
    post: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    mein: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/>',
    abo: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
    profil: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
  };
  function ic(k) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</svg>'; }

  /* Hauptpunkte: [ansicht, text, icon, unterpunkte] */
  var HAUPT = [
    ['dashboard', 'Start', 'start'],
    ['kurse', 'Kurse', 'kurse', [['kurse', 'Alle Kurse'], ['lernen', 'Geführter Kurs'], ['ueben', 'Grammatik'], ['pruefung', 'Prüfungen nach Niveau']]],
    ['lesen', 'Lesen', 'lesen', null, 'neu'],
    ['medien', 'Hören', 'hoeren'],
    ['sehen', 'Sehen', 'sehen', null, 'neu'],
    ['sprechen', 'Sprechen', 'sprechen', [['sprechen', 'Gespräche üben'], ['amandasprechen', 'Mit Amanda sprechen'], ['buddy', 'Sprech-Tandem']]],
    ['schreiben', 'Schreiben', 'schreiben', [['schreiben', 'Schreibaufgaben'], ['szenen', 'Sprachspiele']]],
    ['vokabeln', 'Vokabeltrainer', 'vokabeln', [['vokabeln', 'Meine Wörter'], ['fehler', 'Meine Fehler']]]
  ];
  var KLEIN = [['community', 'Community-Chat', 'chat'], ['nachrichten', 'Nachrichten', 'post'], ['fortschritt', 'Mein Bereich', 'mein'], ['abo', 'Mein Abo', 'abo'], ['profil', 'Profil', 'profil']];

  /* Neue Ansichten Lesen und Sehen anmelden (Inhalt folgt in Schritt 4/5) */
  function neueAnsichten() {
    try {
      ['lesen', 'sehen'].forEach(function (v) {
        if (typeof VIEWS !== 'undefined' && VIEWS.indexOf(v) < 0) VIEWS.push(v);
        if (typeof LOCKED_VIEWS !== 'undefined' && LOCKED_VIEWS.indexOf(v) < 0) LOCKED_VIEWS.push(v);
      });
      if (typeof VIEW_TITLES !== 'undefined') { VIEW_TITLES.lesen = ['Lernen', 'Lesen']; VIEW_TITLES.sehen = ['Lernen', 'Sehen']; }
    } catch (e) {}
    var inner = document.querySelector('.content-inner'); if (!inner) return;
    if (!document.getElementById('v-lesen')) {
      var a = document.createElement('section'); a.className = 'view'; a.id = 'v-lesen';
      a.innerHTML = '<div class="mn-bald"><p class="mn-k">Neu · Lesen</p><h1>Lesen – Wort für Wort verstehen</h1><p>Hier kommen Artikel zum Lesen. Du klickst auf ein Wort und siehst sofort die Übersetzung in deine Sprache und eine kurze Erklärung. Mit einem Klick landet das Wort in deinem Vokabeltrainer.</p><span class="mn-tag">Wird gerade gebaut</span></div>';
      inner.appendChild(a);
    }
    if (!document.getElementById('v-sehen')) {
      var b = document.createElement('section'); b.className = 'view'; b.id = 'v-sehen';
      b.innerHTML = '<div class="mn-bald"><p class="mn-k">Neu · Sehen</p><h1>Sehen – Julias Videos</h1><p>Hier schaust du Julias YouTube-Videos direkt in der Plattform. Danach sprichst du mit Amanda darüber: Was hast du verstanden? Welche Wörter waren neu?</p><span class="mn-tag">Wird gerade gebaut</span></div>';
      inner.appendChild(b);
    }
  }

  function bauen() {
    if (!document.documentElement.classList.contains('dow-neu')) return;
    var sb = document.querySelector('aside.sidebar'); if (!sb || document.getElementById('mnNav')) return;
    neueAnsichten();
    sb.classList.add('mn-an');

    var nav = document.createElement('nav'); nav.id = 'mnNav'; nav.setAttribute('aria-label', 'Hauptmenü');
    var h = '';
    /* Highlight: Sprechclub */
    h += '<button type="button" class="mn-club" data-ziel="kalender"><span class="mn-club-k">👑 Unser Highlight</span><b>Sprechclub</b><span class="mn-club-u">Live sprechen · Stunde buchen <i class="mn-live"></i></span></button>';
    h += '<div class="mn-club-sub"><button type="button" data-ziel="kalender">Wochenplan</button><button type="button" data-ziel="stunden">Meine Stunden</button><button type="button" data-ziel="materialien">Materialien</button></div>';
    HAUPT.forEach(function (p) {
      var sub = p[3];
      h += '<div class="mn-grp" data-grp="' + p[0] + '"><button type="button" class="mn-l" data-ziel="' + p[0] + '">' + ic(p[2]) + '<span>' + p[1] + '</span>' + (p[4] ? '<em class="mn-neu">neu</em>' : '') + (sub ? '<i class="mn-pfeil">›</i>' : '') + '</button>';
      if (sub) { h += '<div class="mn-sub">' + sub.map(function (s) { return '<button type="button" data-ziel="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>'; }
      h += '</div>';
    });
    h += '<div class="mn-klein">' + KLEIN.map(function (k) { return '<button type="button" class="mn-l mn-kl" data-ziel="' + k[0] + '">' + ic(k[2]) + '<span>' + k[1] + '</span></button>'; }).join('') + '</div>';
    nav.innerHTML = h;

    var nachMarke = sb.querySelector('#meAbz') || sb.querySelector('.brand');
    nachMarke.parentNode.insertBefore(nav, nachMarke.nextSibling);

    nav.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-ziel]'); if (!b) return;
      var grp = b.closest('.mn-grp');
      if (grp && b.classList.contains('mn-l')) {
        [].forEach.call(nav.querySelectorAll('.mn-grp.auf'), function (g) { if (g !== grp) g.classList.remove('auf'); });
        grp.classList.add('auf');
      }
      if (typeof window.go === 'function') window.go(b.getAttribute('data-ziel')); else location.hash = b.getAttribute('data-ziel');
      if (document.body.classList.contains('nav-open') && typeof window.toggleNav === 'function') window.toggleNav();
    });
    markieren();
    window.addEventListener('hashchange', markieren);
  }

  /* Aktiven Punkt markieren */
  function markieren() {
    var nav = document.getElementById('mnNav'); if (!nav) return;
    var v = (location.hash || '#dashboard').slice(1).split('/')[0] || 'dashboard';
    if (v === 'chat') v = 'community';
    [].forEach.call(nav.querySelectorAll('.aktiv'), function (e) { e.classList.remove('aktiv'); });
    var treffer = nav.querySelectorAll('[data-ziel="' + v + '"]');
    [].forEach.call(treffer, function (b) {
      b.classList.add('aktiv');
      var g = b.closest('.mn-grp'); if (g) { g.classList.add('auf'); var l = g.querySelector('.mn-l'); if (l) l.classList.add('aktiv'); }
    });
    if (['kalender', 'stunden', 'materialien'].indexOf(v) >= 0) nav.querySelector('.mn-club').classList.add('aktiv');
  }

  function start() { bauen(); setTimeout(bauen, 600); window.addEventListener('load', bauen); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
