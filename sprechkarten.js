/* Sprechkarten für die Wortschatzfokus-Seiten:
   Frage → Folgefragen → So kannst du antworten → Redemittel → Notizen.
   Daten: window.SPRECHKARTEN = {einfach:[…], komplexer:[…], schwierig:[…]}
   Karte: {tag, emoji, q, folge:[…], antworten:[…], rm}
   Ziel:  <div id="sprechkarten"></div>  (Niveau-Umschaltung über body[data-level] und .lv) */
(function(){
  var D = window.SPRECHKARTEN, box = document.getElementById('sprechkarten');
  if (!D || !box) return;

  var css = ''
  + '.sp-task{max-width:820px;margin:0 auto 1.1rem;background:var(--yellow-soft,#FFF1C2);border:1.5px solid var(--yellow,#FFCE00);border-radius:12px;padding:.6rem .9rem;text-align:center;font-size:1rem;color:var(--ink,#16181B);}'
  + '.sp-list{max-width:820px;margin:0 auto;}'
  + '.sp-progress{text-align:center;font-size:.92rem;font-weight:600;color:var(--ink-soft,#4A4F55);margin:.1rem 0 1.2rem;}'
  + '.sp-progress b{color:#2f9e63;font-size:1.1rem;}'
  + '.sp-card{background:#fff;border:1.5px solid var(--sand,#E7ECEE);border-radius:20px;margin-bottom:.85rem;box-shadow:0 6px 20px rgba(38,32,25,.06);overflow:hidden;transition:transform .18s,box-shadow .18s,border-color .18s;}'
  + '.sp-card:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(38,32,25,.1);}'
  + '.sp-card.done{border-color:#9FDDB8;background:linear-gradient(180deg,#F4FBF6,#fff);}'
  + '.sp-head{width:100%;display:flex;align-items:center;gap:.95rem;background:none;border:none;cursor:pointer;padding:.85rem .95rem;text-align:left;font-family:inherit;}'
  + '.sp-thumb{position:relative;flex:0 0 60px;width:60px;height:60px;border-radius:16px;overflow:hidden;border:2.5px solid var(--sand,#E7ECEE);box-shadow:0 3px 10px rgba(38,32,25,.1);transition:.18s;background:#FFF6DA;display:flex;align-items:center;justify-content:center;font-size:1.9rem;}'
  + '.sp-thumb:hover{border-color:#3DBE74;}'
  + '.sp-tick{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(61,190,116,.9);color:#fff;font-size:1.7rem;font-weight:800;opacity:0;transition:.18s;}'
  + '.sp-card.done .sp-thumb{border-color:#3DBE74;}.sp-card.done .sp-tick{opacity:1;}'
  + '.sp-htext{flex:1;display:flex;flex-direction:column;gap:.15rem;min-width:0;}'
  + '.sp-word{font-family:Inter,sans-serif;font-size:.7rem;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--red,#D42A21);}'
  + '.sp-card.done .sp-word{color:#2f9e63;}'
  + '.sp-q{font-family:"Space Grotesk",sans-serif;font-weight:600;font-size:1.04rem;line-height:1.3;color:var(--ink,#16181B);}'
  + '.sp-card.done .sp-q{color:var(--ink-mute,#7A6A54);}'
  + '.sp-chev{flex:0 0 auto;font-size:1.15rem;color:var(--ink-mute,#7A6A54);transition:.25s;}'
  + '.sp-card.open .sp-chev{transform:rotate(180deg);color:var(--red,#D42A21);}'
  + '.sp-body{display:none;padding:0 1rem 1.05rem 1rem;animation:spIn .22s ease;}'
  + '.sp-card.open .sp-body{display:block;}'
  + '@keyframes spIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}'
  + '.sp-lbl{display:block;font-size:.7rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:.25rem;}'
  + '.sp-follow{background:#FFF4D6;border-radius:13px;padding:.65rem .85rem;margin-bottom:.5rem;}.sp-follow .sp-lbl{color:#9a6b00;}'
  + '.sp-follow ul,.sp-a ul{margin:.2rem 0 0;padding-left:1.15rem;}'
  + '.sp-follow li{font-size:.95rem;line-height:1.5;margin-bottom:.2rem;color:#6b4e00;}'
  + '.sp-a{background:#E9F6F0;border-radius:13px;padding:.65rem .85rem;margin-bottom:.5rem;}.sp-a .sp-lbl{color:#2f7a63;}'
  + '.sp-a li{font-size:.95rem;line-height:1.5;margin-bottom:.2rem;color:#1f3b33;}'
  + '.sp-rm{background:#F2EDFB;border-radius:13px;padding:.65rem .85rem;font-size:.93rem;line-height:1.55;color:#3a2f52;margin-bottom:.55rem;}.sp-rm .sp-lbl{color:#6a4bab;}'
  + '.sp-note .sp-lbl{color:var(--ink-mute,#7A6A54);}'
  + '.sp-note textarea{width:100%;box-sizing:border-box;min-height:52px;border:1.5px dashed var(--sand,#E7ECEE);border-radius:11px;padding:.5rem .65rem;font-family:Inter,sans-serif;font-size:.92rem;color:var(--ink,#16181B);resize:vertical;background:#FCFCFA;}'
  + '.sp-note textarea:focus{outline:none;border-color:var(--teal,#1B9BC0);background:#fff;}'
  + '.sk-spiel{font-family:"Space Grotesk",sans-serif;font-size:1.25rem;font-weight:700;text-align:center;color:var(--ink,#16181B);margin:2.4rem 0 .8rem;}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  var TAGS = {einfach:['e','A2/B1'], komplexer:['k','B1/B2'], schwierig:['s','B2/C1']};
  var KEY = 'sk_' + location.pathname.replace(/[^a-z0-9]/gi,'') + '_';

  var html = '<p class="sp-task">🗣️ <b>Tippt auf eine Karte für Folgefragen und Antwort-Beispiele – und aufs Bild zum Abhaken.</b></p>';
  ['einfach','komplexer','schwierig'].forEach(function(lv){
    var L = D[lv] || []; if (!L.length) return;
    html += '<div class="lv" data-lvl="'+lv+'"><span class="lvtag '+TAGS[lv][0]+'">'+TAGS[lv][1]+'</span>'
         +  '<div class="sp-progress" data-prog><b>0</b> von '+L.length+' geübt</div><div class="sp-list">';
    L.forEach(function(k,i){
      html += '<div class="sp-card" data-id="'+lv+'_'+i+'"><button class="sp-head" type="button">'
        + '<span class="sp-thumb">'+esc(k.emoji||'💬')+'<span class="sp-tick">✓</span></span>'
        + '<span class="sp-htext"><span class="sp-word">'+esc(k.tag)+'</span><span class="sp-q">'+esc(k.q)+'</span></span>'
        + '<span class="sp-chev">▾</span></button><div class="sp-body">'
        + (k.folge && k.folge.length ? '<div class="sp-follow"><span class="sp-lbl">↳ Folgefragen</span><ul><li>'+k.folge.map(esc).join('</li><li>')+'</li></ul></div>' : '')
        + (k.antworten && k.antworten.length ? '<div class="sp-a"><span class="sp-lbl">💬 So kannst du antworten</span><ul><li>'+k.antworten.map(esc).join('</li><li>')+'</li></ul></div>' : '')
        + (k.rm ? '<div class="sp-rm"><span class="sp-lbl">🧩 Redemittel</span>'+esc(k.rm)+'</div>' : '')
        + '<div class="sp-note"><span class="sp-lbl">✏️ Eure Notizen</span><textarea placeholder="Hier eintragen …"></textarea></div>'
        + '</div></div>';
    });
    html += '</div></div>';
  });
  box.innerHTML = html;

  box.querySelectorAll('.lv').forEach(function(lv){
    var prog = lv.querySelector('[data-prog]');
    function upd(){ prog.innerHTML = '<b>'+lv.querySelectorAll('.sp-card.done').length+'</b> von '+lv.querySelectorAll('.sp-card').length+' geübt'; }
    lv.querySelectorAll('.sp-card').forEach(function(card){
      var id = card.dataset.id, ta = card.querySelector('textarea');
      card.querySelector('.sp-head').addEventListener('click', function(e){ if (e.target.closest('.sp-thumb')) return; card.classList.toggle('open'); });
      card.querySelector('.sp-thumb').addEventListener('click', function(e){
        e.stopPropagation(); var on = !card.classList.contains('done'); card.classList.toggle('done', on);
        try { localStorage.setItem(KEY+'chk_'+id, on ? '1' : ''); } catch(x){} upd();
      });
      ta.addEventListener('input', function(){ try { localStorage.setItem(KEY+'note_'+id, ta.value); } catch(x){} });
      try { card.classList.toggle('done', localStorage.getItem(KEY+'chk_'+id) === '1'); var n = localStorage.getItem(KEY+'note_'+id); if (n) ta.value = n; } catch(x){}
    });
    upd();
  });
})();
