/* ============================================================
   mein-bereich.js — die eigene Akte des Schülers

   Hier kommt alles zusammen, was dieser eine Mensch auf der
   Plattform gemacht hat: seine Mitgliedschaft, sein Niveau, der
   Unterricht, den er besucht hat, wo er im Kurs steht, seine
   Wörter, seine Texte, seine Fehler und das Material aus seinen
   Stunden. Dieselbe Akte, die die Lehrkraft im Admin sieht — nur
   aus seiner Sicht und in seiner Sprache.

   Umgebaut am 28.10.2026. Julia: "Mein Bereich sieht überhaupt
   nicht übersichtlich aus, wo können die Schüler das Niveau
   eintragen? wo kann man alles groß und strukturiert sehen? Das
   ist alles zu viel und zu unübersichtlich."

   Sie hatte recht. Vorher standen elf gleich aussehende Karten
   untereinander — alle gleich groß, alle gleich wichtig, man
   scrollte an allem vorbei. Und das Niveau liess sich nur in
   Konto → Profil eintragen, drei Klicks weit weg von der Seite,
   auf der es steht.

   Jetzt drei Ebenen statt einer Liste:
     1. Der Kopf: wer bin ich, was habe ich, WO STEHE ICH. Niveau
        und Ziel sind sechs grosse Knoepfe, ein Klick speichert.
        Wer noch nichts eingetragen hat, sieht einen gelben Kasten
        statt einer leeren Zeile.
     2. Vier Zahlen, gross.
     3. Drei Reiter — Unterricht · Lernstand · Meine Sachen. Pro
        Reiter zwei bis vier Karten statt elf am Stueck. Welcher
        Reiter offen war, merkt sich der Browser.

   Was schon im Speicher liegt (Buchungen, Material, Übungsstand),
   wird sofort gezeichnet. Die vier Tabellen, die nur hier gebraucht
   werden (Korrekturen, Übungsstand je Fertigkeit, Fehler-Trainer,
   Lektionen), tragen sich danach nach. Sie stehen in allen Reitern
   im HTML, auch im zugeklappten — sonst liefe das Nachtragen ins
   Leere, wenn jemand den Reiter erst spaeter aufmacht.
   ============================================================ */
(function(){
  'use strict';

  function E(x){ return String(x==null?'':x).replace(/[&<>"']/g,function(c){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function T(k, d){ return '<span data-i18n="'+k+'">'+d+'</span>'; }

  var CSS = ''
  + '#v-fortschritt .mb{display:flex;flex-direction:column;gap:16px}'
  + '#v-fortschritt .mb *{box-sizing:border-box}'
  /* Dieselbe Leiter wie ueberall sonst, aus dem Logo gemessen.
     Vorher stand hier ein gruenstichiges #10627A. */
  + '.mb{--tint:#0E6D85;--ink:#14181B;--leise:#5A6B72;--linie:#E7ECEE;--linie2:#F1F5F6;'
  +     '--gruen:#0F7B5A;--rot:#D42A21;--gold:#C9A200}'

  /* Kopf */
  + '.mb-kopf{background:linear-gradient(135deg,#F6FCFE,#FFFFFF);border:1px solid #BDE7F2;'
  +   'border-radius:20px;padding:22px 24px}'
  + '.mb-kopf .oben{display:flex;gap:16px;align-items:center;flex-wrap:wrap}'
  + '.mb-kopf .wer{flex:1;min-width:200px}'
  + '.mb-kopf h1{margin:0;font-family:"Space Grotesk",system-ui,sans-serif;font-size:28px;font-weight:700;'
  +   'letter-spacing:-.02em;color:var(--ink);line-height:1.15}'
  + '@media(max-width:560px){.mb-kopf{padding:18px 16px}.mb-kopf h1{font-size:23px}}'
  + '.mb-kopf p{margin:5px 0 0;font-size:14px;color:var(--leise);line-height:1.5}'
  + '.mb-kopf .mb-wofuer{margin:14px 0 0;font-size:14.5px;color:var(--leise)}'
  + '.mb-wofuer b{color:#12181F}'
  + '.mb-wofuer button{border:0;background:none;font:inherit;font-weight:700;color:#14708B;cursor:pointer;padding:0 2px;text-decoration:underline;text-underline-offset:3px}'
  + '.mb-tarif{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid var(--tint);'
  +   'color:var(--tint);border-radius:999px;padding:6px 14px;font-size:13px;font-weight:700}'

  /* Niveau und Ziel — der eigentliche Grund, warum es diesen Kopf gibt */
  + '.mb-niv{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:18px}'
  + '@media(max-width:720px){.mb-niv{grid-template-columns:1fr}}'
  + '.mb-nivf{background:#fff;border:1px solid var(--linie);border-radius:14px;padding:13px 15px}'
  + '.mb-nivf.offen{border-color:#E8C65A;background:#FFFCF0}'
  + '.mb-nivf .l{display:block;font-size:12px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;'
  +   'color:var(--leise);margin-bottom:9px}'
  + '.mb-nivf.offen .l{color:#8A6608}'
  /* Sechs Spalten, immer. Mit flex-wrap sprang C2 auf dem Handy in
     eine eigene Zeile und wurde ueber die ganze Breite gezogen — eine
     Stufe sah dann wichtiger aus als die anderen fuenf. */
  + '.mb-nivf .w{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}'
  + '@media(max-width:420px){.mb-nivf .w{gap:5px}.mb-nivf .st{font-size:14px}}'
  /* ------------------------------------------------------------
     Die Niveaus als Skala, nicht als Farbkasten

     Julia, 28.10.2026: "Mein Bereich visueller gestalten, die Niveaus
     nach Farben." Und kurz darauf, mit einem Bildschirm von
     Finanzguru: "wirklich sehr professionell, als ob es ein
     Webdesigner gebaut hat ... ohne dass es wie eine KI aussieht."

     Der erste Anlauf hatte sechs Stufen in drei Ampelfarben — tuerkis,
     gold, rot. Bunt, aber genau das, was nach Maschine aussieht: viele
     Farben ohne Grund. Wer Finanzguru ansieht, merkt das Gegenteil:
     dort traegt ein ganzer Bildschirm EINE Akzentfarbe, und die
     bedeutet etwas.

     Darum jetzt eine Leiter in einer Farbe — dem Tuerkis aus dem Logo,
     von hell (A1) bis tief (C2). Das ist keine Dekoration, das ist die
     Aussage: je weiter, desto dunkler. Man sieht die eigene Stufe und
     den Weg dahin in einem Blick.

     Im Ruhezustand ist jede Taste schlicht; unten laeuft ein drei
     Punkt hoher Streifen in ihrer Farbe, so steht die Leiter da, ohne
     zu schreien. Gewaehlt wird sie ganz in ihrer Farbe gefuellt — mit
     dunkler Schrift auf den hellen Stufen und weisser auf den tiefen,
     damit jede lesbar bleibt.

     Und das Angeklickt-Aussehen, Julia: "ich finde, dass die Buttons
     nicht so schoen sind, wenn man sie anklickt." Kein harter
     Farbblock mehr beim Druecken, sondern ein kurzes Kleinerwerden.
     ------------------------------------------------------------ */
  + '.mb-nivf .st{position:relative;overflow:hidden;width:100%;height:46px;padding:0;'
  +   'border:1px solid var(--linie);background:#F8F6F0;border-radius:12px;'
  +   'font-family:"Space Grotesk",system-ui,sans-serif;font-size:15px;font-weight:700;'
  +   'color:var(--ink);cursor:pointer;line-height:1;'
  +   'transition:transform .13s cubic-bezier(.2,.7,.3,1),background-color .16s,border-color .16s,color .16s}'
  /* Der Streifen unten: die Leiter, ruhig */
  + '.mb-nivf .st::after{content:"";position:absolute;left:9px;right:9px;bottom:7px;height:3px;'
  +   'border-radius:999px;background:var(--st-ton);transition:opacity .16s}'
  + '.mb-nivf .st:hover{border-color:var(--st-ton)}'
  + '.mb-nivf .st:active{transform:scale(.95)}'
  + '.mb-nivf .st.an{background:var(--st-ton);border-color:var(--st-ton);color:var(--st-txt)}'
  + '.mb-nivf .st.an::after{opacity:0}'
  + '.mb-nivf .st:focus-visible{outline:2px solid var(--st-ton);outline-offset:2px}'
  + '@media (prefers-reduced-motion: reduce){.mb-nivf .st,.mb-nivf .st:active{transition:none;transform:none}}'
  /* Die Leiter: ein Tuerkis, sechs Stufen. */
  + '.mb-nivf .st.a1{--st-ton:#BDE9F6;--st-txt:#0A4E62}'
  + '.mb-nivf .st.a2{--st-ton:#86D9EE;--st-txt:#0A4E62}'
  + '.mb-nivf .st.b1{--st-ton:#4EC2DF;--st-txt:#073E4D}'
  + '.mb-nivf .st.b2{--st-ton:#1FA6C6;--st-txt:#FFFFFF}'
  + '.mb-nivf .st.c1{--st-ton:#117F9B;--st-txt:#FFFFFF}'
  + '.mb-nivf .st.c2{--st-ton:#0A5468;--st-txt:#FFFFFF}'
  + '.mb-nivf .h{display:block;font-size:12.5px;color:var(--leise);margin-top:9px;line-height:1.5}'
  + '.mb-nivf .h a{color:var(--tint);font-weight:700;cursor:pointer;text-decoration:none}'
  + '.mb-nivf .h a:hover{text-decoration:underline}'

  /* Zahlenband */
  + '.mb-zahlen{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:var(--linie);'
  +   'border:1px solid var(--linie);border-radius:16px;overflow:hidden}'
  + '@media(max-width:700px){.mb-zahlen{grid-template-columns:repeat(2,1fr)}}'
  + '.mb-zahlen > div{background:#fff;padding:16px 18px}'
  + '.mb-zahlen .v{font-family:"Space Grotesk",system-ui,sans-serif;font-size:32px;font-weight:700;'
  +   'color:var(--ink);line-height:1.1;font-variant-numeric:tabular-nums}'
  + '.mb-zahlen .l{font-size:12.5px;color:var(--leise);margin-top:3px}'

  /* Reiter — damit nicht elf Karten am Stueck dastehen */
  + '.mb-reiter{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px;-webkit-overflow-scrolling:touch}'
  + '.mb-reiter::-webkit-scrollbar{display:none}'
  + '.mb-reiter button{flex:0 0 auto;border:1px solid var(--linie);background:#fff;border-radius:999px;'
  +   'padding:10px 18px;font-family:inherit;font-size:14px;font-weight:700;color:var(--leise);cursor:pointer;'
  +   'white-space:nowrap;transition:background .12s,color .12s,border-color .12s}'
  + '.mb-reiter button:hover{border-color:var(--tint);color:var(--tint)}'
  + '.mb-reiter button.an{background:var(--tint);border-color:var(--tint);color:#fff}'
  + '.mb-reiter button:focus-visible{outline:2px solid var(--tint);outline-offset:2px}'
  + '.mb-fach{display:flex;flex-direction:column;gap:16px}'
  + '.mb-fach[hidden]{display:none}'

  /* Karten */
  + '.mb-k{background:#fff;border:1px solid var(--linie);border-radius:16px;overflow:hidden}'
  + '.mb-kopfz{display:flex;align-items:center;justify-content:space-between;gap:10px;'
  +   'padding:13px 16px;border-bottom:1px solid var(--linie2)}'
  + '.mb-kopfz h2{margin:0;font-family:"Space Grotesk",system-ui,sans-serif;font-size:15px;'
  +   'font-weight:700;color:var(--ink);letter-spacing:-.01em}'
  + '.mb-kopfz a{font-size:12.5px;font-weight:700;color:var(--tint);text-decoration:none;cursor:pointer;white-space:nowrap}'
  + '.mb-kopfz a:hover{text-decoration:underline}'
  + '.mb-leib{padding:14px 16px}'
  + '.mb-leer{padding:14px 16px;font-size:13.5px;color:var(--leise);line-height:1.55}'

  /* Zeilen */
  + '.mb-z{display:flex;align-items:center;gap:12px;padding:11px 16px;border-bottom:1px solid var(--linie2)}'
  + '.mb-z:last-child{border-bottom:none}'
  + '.mb-z .tx{flex:1;min-width:0}'
  + '.mb-z .tx b{display:block;font-size:14px;font-weight:600;color:var(--ink);line-height:1.35}'
  + '.mb-z .tx span{display:block;font-size:12.5px;color:var(--leise);margin-top:1px}'
  + '.mb-dat{width:44px;flex:0 0 44px;text-align:center;background:#F6F9FA;border:1px solid var(--linie);'
  +   'border-radius:10px;padding:4px 0}'
  + '.mb-dat .t{display:block;font-size:9.5px;font-weight:800;letter-spacing:.06em;color:var(--rot);text-transform:uppercase}'
  + '.mb-dat .z{display:block;font-size:16px;font-weight:700;color:var(--ink);line-height:1.1;font-variant-numeric:tabular-nums}'
  + '.mb-mark{font-size:11.5px;font-weight:700;border-radius:999px;padding:3px 9px;white-space:nowrap}'
  + '.mb-mark.da{background:#E8F6F1;color:var(--gruen)}'
  + '.mb-mark.weg{background:#FDECEA;color:var(--rot)}'
  + '.mb-mark.offen{background:#FDF5E0;color:#8A6608}'
  + '.mb-mark.fertig{background:#E8F6F1;color:var(--gruen)}'

  /* Balken für den Kursstand und die Fertigkeiten */
  + '.mb-bal{height:8px;border-radius:999px;background:#F1F5F6;overflow:hidden;margin-top:6px}'
  + '.mb-bal i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#3FBDDC,#0E6D85)}'
  + '.mb-fert{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}'
  + '.mb-fert > div{background:#F6F9FA;border:1px solid var(--linie);border-radius:12px;padding:11px 13px}'
  + '.mb-fert b{display:block;font-size:13.5px;color:var(--ink)}'
  + '.mb-fert small{display:block;font-size:12px;color:var(--leise);margin-top:1px}'

  + '@media(max-width:640px){.mb-z{padding:10px 13px}.mb-kopfz,.mb-leib{padding-left:13px;padding-right:13px}}'
  ;

  function stil(){
    if(document.getElementById('meinBereichStil')) return;
    var s = document.createElement('style'); s.id='meinBereichStil'; s.textContent=CSS;
    document.head.appendChild(s);
  }

  /* ---------- Werkzeug ---------- */

  function datum(iso, mitJahr){
    var d = new Date(iso);
    if(isNaN(d)) return '';
    return d.toLocaleDateString('de-DE', mitJahr
      ? {day:'2-digit',month:'2-digit',year:'numeric'}
      : {day:'2-digit',month:'2-digit'});
  }
  function uhr(iso){
    var d = new Date(iso);
    if(isNaN(d)) return '';
    try{ if(window.fmtTimeK) return window.fmtTimeK(d); }catch(e){}
    return d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
  }
  function datumsKasten(iso){
    var d = new Date(iso);
    var tag = d.toLocaleDateString('de-DE',{weekday:'short'}).replace('.','');
    return '<div class="mb-dat"><span class="t">' + E(tag) + '</span>'
         + '<span class="z">' + String(d.getDate()).padStart(2,'0') + '</span></div>';
  }
  function karte(titel, inhalt, link, linkText){
    return '<div class="mb-k"><div class="mb-kopfz"><h2>' + titel + '</h2>'
         + (link ? '<a onclick="' + link + '">' + linkText + '</a>' : '')
         + '</div>' + inhalt + '</div>';
  }

  /* ---------- 1. Kopf und Zahlen ---------- */

  function kopf(){
    var name = '';
    try{ name = (window.profile && profile.name || '').split(' ')[0]; }catch(e){}
    var tarif = '', bis = '';
    try{
      tarif = (window.aboName ? aboName(profile.tier) : (profile.tier||''));
      if(profile.pass_until) bis = datum(profile.pass_until, true);
    }catch(e){}
    var rang = '', punkte = 0;
    try{ rang = (stats.rank && stats.rank.name) || ''; punkte = stats.points || 0; }catch(e){}

    return '<div class="mb-kopf">'
      + '<div class="oben">'
      +   '<div class="wer">'
      +     '<h1>' + (name ? E(name) + ' — ' : '') + T('mb_h1','dein Bereich') + '</h1>'
      +     '<p>' + T('mb_sub','Alles, was du hier gemacht hast, an einer Stelle.')
      +       (rang ? ' · ' + E(rang) + ' · ' + punkte + ' ' + T('mb_punkte','Punkte') : '') + '</p>'
      +   '</div>'
      +   (tarif ? '<span class="mb-tarif">' + E(tarif)
                   + (bis ? ' · ' + T('mb_bis','bis') + ' ' + E(bis) : '') + '</span>' : '')
      + '</div>'
      + '<div id="mbNiveau">' + niveauFelder() + '</div>'
      + wofuer()
      + '</div>';
  }
  /* 8.11.2026: das Lernziel aus dem Assistenten (Tabelle lernziel),
     damit "Für dich" und "Mein Bereich" dasselbe zeigen. */
  function wofuer() {
    var ich = window.ICH; if (!ich) return '';
    var z = ich.ziel();
    return '<p class="mb-wofuer">'
      + (z ? 'Wofür du lernst: <b>' + E(ich.zielName()) + '</b> '
             + '<button type="button" onclick="fdZielAendern()">ändern</button>'
           : '<button type="button" onclick="fdZielAendern()">Wofür lernst du? Ziel festlegen</button>')
      + '</p>';
  }

  /* ---------- 1b. Niveau und Ziel ----------
     Julia, 28.10.2026: "wo können die Schüler das Niveau eintragen?"
     Bisher: nur in Konto → Profil, hinter zwei Klicks, in einem
     Auswahlmenue zwischen Geburtstag und Muttersprache. Hier steht es
     jetzt an der Stelle, an der der Schueler ohnehin nachsieht, wo er
     steht — und es ist ein Klick, kein Menue. */

  var STUFEN = ['A1','A2','B1','B2','C1','C2'];

  function niveauFeld(art, label, wert, hinweis){
    var knoepfe = STUFEN.map(function(st){
      return '<button type="button" class="st ' + st.toLowerCase() + (st === wert ? ' an' : '') + '"'
        + ' aria-pressed="' + (st === wert ? 'true' : 'false') + '"'
        + ' onclick="mbNiveau(\'' + art + '\',\'' + st + '\')">' + st + '</button>';
    }).join('');
    return '<div class="mb-nivf' + (wert ? '' : ' offen') + '">'
      + '<span class="l">' + label + '</span>'
      + '<div class="w">' + knoepfe + '</div>'
      + (wert ? '' : '<span class="h">' + hinweis + '</span>')
      + '</div>';
  }

  function niveauFelder(){
    var jetzt = '', ziel = '';
    try{
      var pr = window.profile || {};
      jetzt = String(pr.level || pr.stufe || '').toUpperCase().slice(0,2);
      ziel  = String(pr.target_level || '').toUpperCase().slice(0,2);
    }catch(e){}
    if(STUFEN.indexOf(jetzt) < 0) jetzt = '';
    if(STUFEN.indexOf(ziel)  < 0) ziel  = '';
    return '<div class="mb-niv">'
      + niveauFeld('level', T('mb_nivjetzt','Mein Niveau — wo stehe ich?'), jetzt,
          T('mb_nivleer','Noch nichts eingetragen. Tipp auf deine Stufe — dann kann Julia dich in die passende Gruppe einteilen.')
          + ' <a href="niveau-test.html">' + T('mb_nivtest','Unsicher? Mach den Einstufungstest →') + '</a>')
      + niveauFeld('target', T('mb_nivziel','Mein Ziel — wo will ich hin?'), ziel,
          T('mb_zielleer','Such dir ein Ziel aus. Es steht danach auch auf deinem Lernpfad.'))
      + '</div>';
  }

  /* Ein Klick speichert sofort. Erst auf dem Bildschirm, dann in der
     Datenbank — wer tippt, soll nicht auf das Netz warten. Geht das
     Speichern schief, wird der alte Wert zurueckgesetzt und gesagt,
     dass es nicht geklappt hat; nichts Schlimmeres als eine Angabe,
     die der Schueler gemacht zu haben glaubt und die nirgends steht.
     Gespeichert wird ueber dieselbe Funktion wie im Profil
     (update_my_profile), damit es nur einen Weg gibt. */
  window.mbNiveau = function(art, wert){
    var pr = window.profile || {};
    var feld = (art === 'target') ? 'target_level' : 'level';
    var vorher = pr[feld] || null;
    if(vorher === wert) return;

    pr[feld] = wert;
    var kasten = document.getElementById('mbNiveau');
    if(kasten) kasten.innerHTML = niveauFelder();

    if(!window.sb){ return; }
    window.sb.rpc('update_my_profile', {
      p_name:            pr.name || '',
      p_goal:            pr.goal || null,
      p_target_level:    pr.target_level || null,
      p_native_language: pr.native_language || null,
      p_birthday:        pr.birthday || null,
      p_level:           pr.level || null
    }).then(function(r){
      if(r && r.error){
        pr[feld] = vorher;
        var k2 = document.getElementById('mbNiveau');
        if(k2) k2.innerHTML = niveauFelder();
        if(window.toast) toast('Konnte nicht speichern.');
        return;
      }
      if(window.toast) toast(art === 'target' ? 'Ziel gespeichert ✓' : 'Niveau gespeichert ✓');
      try{ if(window.computeStats) computeStats(); }catch(e){}
    }, function(){
      pr[feld] = vorher;
      var k3 = document.getElementById('mbNiveau');
      if(k3) k3.innerHTML = niveauFelder();
      if(window.toast) toast('Konnte nicht speichern.');
    });
  };

  function zahlen(){
    var s = window.stats || {};
    var v = null;
    try{ if(window.vokabelStand) v = window.vokabelStand(); }catch(e){}
    var besucht = (s.past||[]).length;
    var woerter = (v && v.gelernt) ? v.gelernt : (s.known||0);
    var serie = (v && v.serie) ? v.serie : 0;
    var uebungen = s.completedPhases || 0;
    function f(wert, label){ return '<div><div class="v">' + wert + '</div><div class="l">' + label + '</div></div>'; }
    return '<div class="mb-zahlen">'
      + f(besucht,  T('mb_zstunden','Stunden besucht'))
      + f(serie,    T('mb_zserie','Tage am Stück'))
      + f(woerter,  T('mb_zwoerter','Wörter gelernt'))
      + f(uebungen, T('mb_zueb','Übungen gelöst'))
      + '</div>';
  }

  /* ---------- 1b. Mein Wortschatz: aktiv und passiv ----------
     Julia, 14.12.2026: „Wir müssen Aktive und Passive Wörter zählen
     individuell … oben muss es gezeigt werden in meinem Bereich."
     Die Zahlen rechnet Supabase (wortschatz_zahlen):
       aktiv  = Wörter, die man selbst gesagt oder geschrieben hat
                (Amanda, Live-Unterricht, Texte, Chat, Nachrichten)
       passiv = Wörter, die man kennt (Vokabeltrainer, in der
                Wortkarte nachgeschlagen, selbst benutzt)
     Füllwörter wie „und“ oder „ich“ zählen nicht. */
  function wortschatz(){
    if(!document.getElementById('mbWsStil')){
      var st = document.createElement('style'); st.id = 'mbWsStil';
      /* Im selben Stil wie Kopf und Zahlenband: feine Linie, weiss,
         Space Grotesk für die Zahlen. Keine bunten Kacheln. */
      st.textContent =
        '.mb-ws{background:#fff;border:1px solid var(--linie);border-radius:20px;padding:20px 24px 18px}' +
        '.mb-ws .kopfz{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}' +
        '.mb-ws h2{margin:0;font-family:"Space Grotesk",system-ui,sans-serif;font-size:17px;font-weight:700;letter-spacing:-.01em;color:var(--ink)}' +
        '.mb-ws .kopfz span{font-size:12.5px;color:var(--leise)}' +
        '.mb-ws .paar{display:grid;grid-template-columns:1fr 1fr}' +
        '.mb-ws .seite{padding:2px 0;min-width:0}' +
        '.mb-ws .seite + .seite{border-left:1px solid var(--linie);padding-left:24px}' +
        '.mb-ws .lab{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--leise)}' +
        '.mb-ws .pkt{width:8px;height:8px;border-radius:50%;flex:0 0 auto}' +
        '.mb-ws .a .pkt{background:var(--tint)}.mb-ws .p .pkt{background:#9FD3E0}' +
        '.mb-ws .v{font-family:"Space Grotesk",system-ui,sans-serif;font-size:40px;font-weight:700;letter-spacing:-.02em;' +
          'color:var(--ink);line-height:1.1;margin-top:6px;font-variant-numeric:tabular-nums}' +
        '.mb-ws .e{font-size:13px;color:var(--leise);line-height:1.45;margin-top:4px;max-width:44ch}' +
        '.mb-ws .balken{height:6px;border-radius:999px;background:#E3F3F7;overflow:hidden;margin-top:18px}' +
        '.mb-ws .balken i{display:block;height:100%;width:0;background:var(--tint);border-radius:999px;transition:width .6s ease}' +
        '.mb-ws .anteil{font-size:12.5px;color:var(--leise);margin-top:8px;min-height:1em}' +
        '.mb-ws .anteil b{color:var(--ink)}' +
        '@media(max-width:560px){.mb-ws{padding:18px 16px 16px}.mb-ws .v{font-size:32px}' +
          '.mb-ws .seite + .seite{padding-left:16px}.mb-ws .e{font-size:12.5px}}';
      document.head.appendChild(st);
    }
    return '<section class="mb-ws" id="mbWortschatz" aria-label="Dein Wortschatz">'
      + '<div class="kopfz"><h2>' + T('mb_wstitel','Dein Wortschatz') + '</h2>'
      +   '<span>' + T('mb_wsunter','Jedes Wort zählt einmal · Füllwörter zählen nicht') + '</span></div>'
      + '<div class="paar">'
      +   '<div class="seite a"><div class="lab"><span class="pkt"></span>' + T('mb_wsaktiv','Aktiv') + '</div>'
      +     '<div class="v" id="mbWsAktiv">–</div>'
      +     '<div class="e">' + T('mb_wsaktiv_e','Selbst gesagt oder geschrieben: im Live-Unterricht, mit Amanda, in Texten und im Chat.') + '</div></div>'
      +   '<div class="seite p"><div class="lab"><span class="pkt"></span>' + T('mb_wspassiv','Passiv') + '</div>'
      +     '<div class="v" id="mbWsPassiv">–</div>'
      +     '<div class="e">' + T('mb_wspassiv_e','Wörter, die du kennst: gelernt, nachgeschlagen oder schon benutzt.') + '</div></div>'
      + '</div>'
      + '<div class="balken" aria-hidden="true"><i id="mbWsBalken"></i></div>'
      + '<div class="anteil" id="mbWsAnteil"></div>'
      + '</section>';
  }
  function wortschatzLaden(){
    var c = window.sb;
    if(!c || !c.rpc) return;
    c.rpc('wortschatz_zahlen').then(function(r){
      var z = r && r.data && (Array.isArray(r.data) ? r.data[0] : r.data);
      var a = document.getElementById('mbWsAktiv'), p = document.getElementById('mbWsPassiv');
      var b = document.getElementById('mbWsBalken'), t = document.getElementById('mbWsAnteil');
      function zahl(n){ return Number(n||0).toLocaleString('de-DE'); }
      if(!z) return;
      var na = Number(z.aktiv||0), np = Number(z.passiv||0);
      if(a) a.textContent = zahl(na);
      if(p) p.textContent = zahl(np);
      /* Passiv enthält die aktiven Wörter schon — der Anteil sagt,
         wie viel vom bekannten Wortschatz man selbst benutzt. */
      var proz = np > 0 ? Math.min(100, Math.round(na / np * 100)) : 0;
      if(b) b.style.width = proz + '%';
      if(t) t.innerHTML = np > 0
        ? 'Du benutzt <b>' + proz + ' %</b> der Wörter, die du kennst, selbst.'
        : 'Sobald du sprichst, schreibst oder Wörter lernst, wächst dein Wortschatz hier.';
    }, function(){});
  }
  window.mbWortschatzLaden = wortschatzLaden;

  /* ---------- 2. Mein Unterricht ---------- */

  function unterricht(){
    var s = window.stats || {};
    var kommend = (s.upcoming||[]).slice(0, 4);
    var gewesen = (s.past||[]).slice().sort(function(a,b){
      return new Date(b.starts_at) - new Date(a.starts_at); }).slice(0, 6);

    if(!kommend.length && !gewesen.length){
      return karte(T('mb_unt','Mein Unterricht'),
        '<div class="mb-leer">' + T('mb_untleer','Du hast noch keine Stunde besucht. Im Sprechclub findest du die nächsten Termine.') + '</div>',
        "go('kalender')", T('mb_zumkal','Zum Wochenplan →'));
    }

    var zeilen = '';
    kommend.forEach(function(b){
      zeilen += '<div class="mb-z">' + datumsKasten(b.starts_at)
        + '<div class="tx"><b>' + E(b.title || 'Sprechclub') + '</b>'
        + '<span>' + E(uhr(b.starts_at)) + (b.topic ? ' · ' + E(b.topic) : '') + '</span></div>'
        + '<span class="mb-mark offen">' + T('mb_gebucht','gebucht') + '</span></div>';
    });
    gewesen.forEach(function(b){
      var a = b.attendance;
      var mark = (a === 'present') ? '<span class="mb-mark da">' + T('mb_dabei','dabei gewesen') + '</span>'
               : (a === 'absent')  ? '<span class="mb-mark weg">' + T('mb_verpasst','verpasst') + '</span>'
               : '';
      zeilen += '<div class="mb-z">' + datumsKasten(b.starts_at)
        + '<div class="tx"><b>' + E(b.title || 'Sprechclub') + '</b>'
        + '<span>' + E(datum(b.starts_at, true)) + (b.topic ? ' · ' + E(b.topic) : '') + '</span></div>'
        + mark + '</div>';
    });
    return karte(T('mb_unt','Mein Unterricht'), zeilen, "go('stunden')", T('mb_allestunden','Alle Stunden →'));
  }

  /* ---------- 3. Mein Stand im Kurs ---------- */

  function kursStand(){
    var st = null;
    try{
      if(window.wegStand){
        var w = window.wegStand();
        if(w && w.stufe && w.lektion) st = w;
      }
    }catch(e){}
    if(!st){
      return karte(T('mb_kurs','Mein Stand im Kurs'),
        '<div class="mb-leer">' + T('mb_kursleer','Du hast den Kurs noch nicht angefangen. Vierzehn Lektionen pro Stufe warten auf dich.') + '</div>',
        "go('weg')", T('mb_zumkurs','Zum Kurs →'));
    }
    var proz = Math.max(0, Math.min(100, st.prozent||0));
    return karte(T('mb_kurs','Mein Stand im Kurs'),
      '<div class="mb-leib">'
      + '<b style="font-size:15px;color:var(--ink)">' + E(st.niveau||'') + ' · ' + E(st.titel||'') + '</b>'
      + '<div style="font-size:13px;color:var(--leise);margin-top:3px">'
      +   T('mb_lektion','Lektion') + ' ' + (st.nr||1) + ' ' + T('mb_von','von') + ' ' + (st.anzahl||14)
      +   ' · ' + proz + ' % ' + T('mb_geschafft','geschafft') + '</div>'
      + '<div class="mb-bal"><i style="width:' + Math.max(2, proz) + '%"></i></div>'
      + '</div>',
      "kursUebersicht('" + E(st.weg || st.niveau || '') + "')", T('mb_alleLektionen','Alle Lektionen →'));
  }

  /* ---------- 4. Meine Wörter ---------- */

  function woerter(){
    var v = null;
    try{ if(window.vokabelStand) v = window.vokabelStand(); }catch(e){}
    if(!v || !v.gesamt){
      return karte(T('mb_woerter','Meine Wörter'),
        '<div class="mb-leer">' + T('mb_wleer','Noch keine Wörter im Trainer. Er füllt sich aus deinen Lektionen und Stunden von selbst.') + '</div>',
        "go('vokabeln')", T('mb_zumtrainer','Zum Wortschatz →'));
    }
    function f(wert, label){
      return '<div><b>' + wert + '</b><small>' + label + '</small></div>';
    }
    return karte(T('mb_woerter','Meine Wörter'),
      '<div class="mb-leib"><div class="mb-fert">'
      + f(v.gesamt,  T('mb_wgesamt','im Trainer'))
      + f(v.gelernt, T('mb_wgelernt','sitzen'))
      + f(v.faellig, T('mb_wfaellig','heute fällig'))
      + f(v.neu,     T('mb_wneu','noch nie geübt'))
      + '</div></div>',
      "go('vokabeln')", T('mb_ueben','Üben →'));
  }

  /* ---------- 5. Was nachgeladen wird ---------- */

  /* Fertigkeiten, Texte, Fehler und Lektionen liegen in vier Tabellen,
     die sonst niemand auf dieser Seite braucht. Sie kommen erst, wenn
     die Seite schon steht. */
  function nachladen(){
    var c = window.sb, id = null;
    try{ id = window.user && user.id; }catch(e){}
    if(!c || !id) return;

    function setz(wo, html){
      var el = document.getElementById(wo);
      if(el) el.innerHTML = html;
    }

    /* Fertigkeiten */
    c.from('ueben_stand').select('skill,thema,best,versuche,zuletzt').eq('user_id', id)
      .then(function(r){
        var reihen = (r && r.data) || [];
        if(!reihen.length){
          setz('mbFert', '<div class="mb-leer">' + T('mb_fleer','Hier steht bald, wie du in Hören, Lesen, Schreiben und Sprechen stehst — sobald du die ersten Übungen gemacht hast.') + '</div>');
          return;
        }
        var NAME = { hoeren:'Hören', lesen:'Lesen', schreiben:'Schreiben', sprechen:'Sprechen',
                     wortschatz:'Wortschatz', grammatik:'Grammatik', aussprache:'Aussprache', stunde:'Aus der Stunde' };
        var je = {};
        reihen.forEach(function(x){
          var k = x.skill || 'sonst';
          if(!je[k]) je[k] = { summe:0, n:0, versuche:0, zuletzt:null };
          je[k].summe += (x.best||0); je[k].n++; je[k].versuche += (x.versuche||0);
          if(!je[k].zuletzt || new Date(x.zuletzt) > new Date(je[k].zuletzt)) je[k].zuletzt = x.zuletzt;
        });
        var html = '<div class="mb-leib"><div class="mb-fert">'
          + Object.keys(je).sort().map(function(k){
              var d = je[k], schnitt = Math.round(d.summe / Math.max(1, d.n));
              return '<div><b>' + E(NAME[k] || k) + '</b>'
                + '<small>' + schnitt + ' % · ' + d.versuche + ' '
                + (d.versuche===1 ? 'Versuch' : 'Versuche') + '</small>'
                + '<div class="mb-bal"><i style="width:' + Math.max(2, schnitt) + '%"></i></div></div>';
            }).join('')
          + '</div></div>';
        setz('mbFert', html);
      })
      .catch(function(){ setz('mbFert', '<div class="mb-leer">' + T('mb_nichtgeladen','Konnte gerade nicht geladen werden.') + '</div>'); });

    /* Texte und Korrekturen */
    c.from('korrekturen').select('typ,aufgabe,status,created_at,answered_at').eq('user_id', id)
      .order('created_at', {ascending:false}).limit(8)
      .then(function(r){
        var reihen = (r && r.data) || [];
        if(!reihen.length){
          setz('mbTexte', '<div class="mb-leer">' + T('mb_tleer','Du hast noch keinen Text zur Korrektur geschickt. Im Schreibtrainer warten 76 Aufgaben mit echten Prüfungskriterien.') + '</div>');
          return;
        }
        setz('mbTexte', reihen.map(function(x){
          var fertig = x.status === 'fertig' || x.answered_at;
          return '<div class="mb-z"><div class="tx"><b>' + E(x.aufgabe || x.typ || 'Text') + '</b>'
            + '<span>' + E(datum(x.created_at, true)) + '</span></div>'
            + '<span class="mb-mark ' + (fertig ? 'fertig' : 'offen') + '">'
            + (fertig ? T('mb_korrigiert','korrigiert') : T('mb_wartet','wartet auf Korrektur')) + '</span></div>';
        }).join(''));
      })
      .catch(function(){ setz('mbTexte', '<div class="mb-leer">' + T('mb_nichtgeladen','Konnte gerade nicht geladen werden.') + '</div>'); });

    /* Fehler-Trainer */
    c.from('fehler_trainer').select('corrected,note,topic,mastered,created_at').eq('user_id', id)
      .order('created_at', {ascending:false}).limit(5)
      .then(function(r){
        var reihen = (r && r.data) || [];
        if(!reihen.length){
          setz('mbFehler', '<div class="mb-leer">' + T('mb_feleer','Noch keine Merksätze gesammelt. Jede Korrektur, die du dir merkst, landet hier.') + '</div>');
          return;
        }
        setz('mbFehler', reihen.map(function(x){
          return '<div class="mb-z"><div class="tx"><b>' + E(x.corrected || '') + '</b>'
            + (x.note ? '<span>' + E(x.note) + '</span>' : '') + '</div>'
            + (x.mastered ? '<span class="mb-mark fertig">' + T('mb_sitzt','sitzt') + '</span>' : '') + '</div>';
        }).join(''));
      })
      .catch(function(){ setz('mbFehler', '<div class="mb-leer">' + T('mb_nichtgeladen','Konnte gerade nicht geladen werden.') + '</div>'); });

    /* Bearbeitete Lektionen */
    c.from('lektion_fortschritt').select('datei,aufrufe,sekunden,fertig_am,zuletzt_am').eq('user_id', id)
      .order('zuletzt_am', {ascending:false}).limit(6)
      .then(function(r){
        var reihen = (r && r.data) || [];
        if(!reihen.length){
          setz('mbLektionen', '<div class="mb-leer">' + T('mb_lleer','Noch keine Lektion geöffnet. In der Kursbibliothek liegen über hundert.') + '</div>');
          return;
        }
        setz('mbLektionen', reihen.map(function(x){
          var min = Math.round((x.sekunden||0)/60);
          var name = String(x.datei||'').split('/').pop().replace(/\.html?$/,'').replace(/[-_]/g,' ');
          return '<div class="mb-z"><div class="tx"><b>' + E(name) + '</b>'
            + '<span>' + E(datum(x.zuletzt_am, true))
            + (min ? ' · ' + min + ' ' + (min===1?'Minute':'Minuten') : '')
            + '</span></div>'
            + (x.fertig_am ? '<span class="mb-mark fertig">' + T('mb_durch','durch') + '</span>' : '') + '</div>';
        }).join(''));
      })
      .catch(function(){ setz('mbLektionen', '<div class="mb-leer">' + T('mb_nichtgeladen','Konnte gerade nicht geladen werden.') + '</div>'); });
  }

  /* ---------- 6. Material aus meinen Stunden ---------- */

  function material(){
    var reihen = [];
    try{
      var m = window.materials || {};
      var gesehen = {};
      (window.bookings||[]).filter(function(b){ return b.status === 'booked'; })
        .sort(function(a,b){ return new Date(b.starts_at) - new Date(a.starts_at); })
        .forEach(function(b){
          var id = b.class_id || b.id;
          if(gesehen[id] || !m[id]) return;
          gesehen[id] = true;
          reihen.push({ titel: b.title || 'Stunde', wann: b.starts_at });
        });
    }catch(e){}
    if(!reihen.length){
      return karte(T('mb_mat','Material aus meinen Stunden'),
        '<div class="mb-leer">' + T('mb_matleer','Sobald du eine Stunde besucht hast, liegen Arbeitsblatt, Wortschatz und Nachbereitung hier.') + '</div>',
        "go('materialien')", T('mb_allesmat','Alle Materialien →'));
    }
    return karte(T('mb_mat','Material aus meinen Stunden'),
      reihen.slice(0,5).map(function(x){
        return '<div class="mb-z"><div class="tx"><b>' + E(x.titel) + '</b>'
          + '<span>' + E(datum(x.wann, true)) + '</span></div>'
          + '<button class="sf-tun" onclick="go(\'stunden\')">' + T('mb_oeffnen','Öffnen') + '</button></div>';
      }).join(''),
      "go('materialien')", T('mb_allesmat','Alle Materialien →'));
  }

  /* ---------- 7. Die drei Reiter ----------
     Elf Karten untereinander waren elf Mal dieselbe Form in derselben
     Groesse — nichts stand vorn, nichts hinten. Drei Faecher mit
     klaren Namen tun das, was die Liste nicht konnte: sie sagen schon
     vor dem Lesen, was wo liegt.

     Alle drei stehen vollstaendig im HTML, auch die zugeklappten. Das
     kostet nichts (die Daten sind ohnehin geladen) und erspart die
     Falle, dass nachladen() in ein Fach schreibt, das es noch gar
     nicht gibt. Umgeschaltet wird mit hidden, nicht neu gezeichnet. */

  var FAECHER = ['unterricht','lernstand','sachen'];
  var FACH_SPEICHER = 'dow-mb-fach';

  function fachLesen(){
    try{
      var f = localStorage.getItem(FACH_SPEICHER);
      if(FAECHER.indexOf(f) >= 0) return f;
    }catch(e){}
    return 'unterricht';
  }

  window.mbFach = function(welches){
    if(FAECHER.indexOf(welches) < 0) welches = 'unterricht';
    try{ localStorage.setItem(FACH_SPEICHER, welches); }catch(e){}
    FAECHER.forEach(function(f){
      var fach = document.getElementById('mbF-' + f);
      if(fach) fach.hidden = (f !== welches);
      var knopf = document.getElementById('mbR-' + f);
      if(knopf){
        if(f === welches) knopf.classList.add('an'); else knopf.classList.remove('an');
        knopf.setAttribute('aria-selected', f === welches ? 'true' : 'false');
      }
    });
  };

  function reiter(offen){
    function r(k, text){
      return '<button type="button" id="mbR-' + k + '" role="tab"'
        + ' aria-selected="' + (k === offen ? 'true' : 'false') + '"'
        + ' class="' + (k === offen ? 'an' : '') + '"'
        + ' onclick="mbFach(\'' + k + '\')">' + text + '</button>';
    }
    return '<div class="mb-reiter" role="tablist">'
      + r('unterricht', T('mb_r1','Mein Unterricht'))
      + r('lernstand',  T('mb_r2','Mein Lernstand'))
      + r('sachen',     T('mb_r3','Meine Sachen'))
      + '</div>';
  }

  function fach(k, offen, inhalt){
    return '<div class="mb-fach" id="mbF-' + k + '" role="tabpanel"'
      + (k === offen ? '' : ' hidden') + '>' + inhalt + '</div>';
  }

  /* ---------- Die Seite ---------- */

  window.renderMeinBereich = function(){
    stil();
    var ziel = document.getElementById('v-fortschritt');
    if(!ziel) return;

    var offen = fachLesen();

    var fachUnterricht = unterricht(); /* Julia 08.12.2026: Materialien komplett raus – „alter Hut“ */

    var fachLernstand = kursStand()
      + karte(T('mb_fert','Meine Fertigkeiten'),
              '<div id="mbFert"><div class="mb-leer">' + T('mb_ladet','Wird geladen …') + '</div></div>',
              "go('fertigkeit')", T('mb_zufert','Zu den Fertigkeiten →'))
      + woerter();

    var fachSachen = karte(T('mb_lektionen','Zuletzt bearbeitet'),
              '<div id="mbLektionen"><div class="mb-leer">' + T('mb_ladet','Wird geladen …') + '</div></div>',
              "go('kurse')", T('mb_zubib','Zur Kursbibliothek →'))
      + karte(T('mb_texte','Meine Texte'),
              '<div id="mbTexte"><div class="mb-leer">' + T('mb_ladet','Wird geladen …') + '</div></div>',
              "go('schreiben')", T('mb_zumschreiben','Zum Schreibtrainer →'))
      + karte(T('mb_fehler','Meine Merksätze'),
              '<div id="mbFehler"><div class="mb-leer">' + T('mb_ladet','Wird geladen …') + '</div></div>',
              "go('fehler')", T('mb_zufehler','Zum Fehler-Trainer →'))
      + '<div id="mbAbzeichen"></div>';

    ziel.innerHTML = '<div class="mb">'
      + kopf()
      + wortschatz()
      + zahlen()
      + reiter(offen)
      + fach('unterricht', offen, fachUnterricht)
      + fach('lernstand',  offen, fachLernstand)
      + fach('sachen',     offen, fachSachen)
      + '</div>';

    /* Die Abzeichen-Wand gab es schon — sie zeichnet sich in den
       Kasten unter "Meine Sachen" hinein statt über die ganze Seite. */
    try{ if(window.renderFortschritt) window.renderFortschritt(); }catch(e){ console.error('Abzeichen:', e); }
    try{ nachladen(); }catch(e){ console.error('Mein Bereich:', e); }
    try{ wortschatzLaden(); }catch(e){}
  };
})();
