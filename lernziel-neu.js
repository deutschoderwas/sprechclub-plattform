/* ============================================================
   deutschoderwas club — Lernziel & Onboarding
   Ein Ziel. Ein Termin. Ein Weg.
   Nutzt window.sb (Supabase-Client) und window.user aus konto.html
   ============================================================ */
(function(){
'use strict';
var I=function(n,s,c){ return window.ICON?window.ICON(n,s,c):''; };

/* ---------- Daten ---------- */
var ZIELE=[
 {id:'pflege',  t:'Deutsch für die Pflege',      s:'Schichtübergabe, Dokumentation, Angehörige', b:'pflege-l1',  pfad:'pflege',     niv:'B1'},
 {id:'medizin', t:'Deutsch für Mediziner',       s:'Anamnese, Aufklärung, Kollegengespräch',     b:'medizin-l1', pfad:'medizin',    niv:'B2'},
 {id:'buero',   t:'Büro & Logistik',             s:'Telefon, E-Mails, Meetings, Lieferketten',   b:'buero-l1',   pfad:'buero',      niv:'B1'},
 {id:'pruefung',t:'Eine Prüfung bestehen',       s:'Goethe, telc oder DTZ — mit Prüfungstraining',b:'kat-pruefung',pfad:'goethetelc',niv:'B1'},
 {id:'alltag',  t:'Alltag & Leben in Deutschland',s:'Ämter, Wohnung, Arzt, Nachbarn, Smalltalk', b:'kat-alltag', pfad:'',           niv:'B1'},
 {id:'studium', t:'Studium & Uni',               s:'Vorlesung, Referat, wissenschaftliche Texte', b:'kat-skills', pfad:'',          niv:'C1'}
];
var PRUEFUNGEN=[
 {id:'goethe_a1',t:'Goethe A1',n:'A1'},{id:'goethe_a2',t:'Goethe A2',n:'A2'},
 {id:'goethe_b1',t:'Goethe B1',n:'B1'},{id:'goethe_b2',t:'Goethe B2',n:'B2'},
 {id:'goethe_c1',t:'Goethe C1',n:'C1'},{id:'goethe_c2',t:'Goethe C2',n:'C2'},
 {id:'telc_a1',t:'telc A1',n:'A1'},{id:'telc_a2',t:'telc A2',n:'A2'},{id:'telc_a2b1',t:'telc A2·B1',n:'B1'},
 {id:'telc_b1',t:'telc B1',n:'B1'},{id:'telc_b2',t:'telc B2',n:'B2'},
 {id:'telc_c1_allg',t:'telc C1',n:'C1'},{id:'telc_c1',t:'telc C1 Hochschule',n:'C1'},{id:'telc_c2',t:'telc C2',n:'C2'},
 {id:'dtz',t:'DTZ (Deutsch-Test für Zuwanderer)',n:'B1'},
 {id:'telc_b1_beruf',t:'telc B1+ Beruf',n:'B1'},{id:'telc_b1b2_beruf',t:'telc B1·B2 Beruf',n:'B2'},{id:'telc_b1b2_pflege',t:'telc B1·B2 Pflege',n:'B2'},
 {id:'telc_b2_beruf',t:'telc B2+ Beruf',n:'B2'},{id:'telc_b2c1_beruf',t:'telc B2·C1 Beruf',n:'C1'},{id:'telc_b2c1_medizin',t:'telc B2·C1 Medizin',n:'C1'},
 {id:'telc_c1_beruf',t:'telc C1 Beruf',n:'C1'}
];
var NIVEAUS=['A1','A2','B1','B2','C1','C2'];
var TEMPO=[
 {id:15,e:'☕',t:'15 Minuten am Tag',s:'Ruhig und stetig — rund 1,5 Stunden pro Woche'},
 {id:30,e:'⏱️',t:'30 Minuten am Tag',s:'Der Weg der meisten — rund 3,5 Stunden pro Woche'},
 {id:60,e:'🔥',t:'1 Stunde am Tag',  s:'Du hast es eilig — rund 7 Stunden pro Woche'}
];
var LEVELPFAD={A1:'a1',A2:'a2',B1:'b1',B2:'b2',C1:'c1',C2:'c2'};
/* Muttersprachen — dieselben Codes wie die Oberflächen-Übersetzung */
var FLAGGE={en:'🇬🇧',ru:'🇷🇺',uk:'🇺🇦',tr:'🇹🇷',ar:'🇸🇦',fa:'🇮🇷',es:'🇪🇸',pt:'🇵🇹',it:'🇮🇹',fr:'🇫🇷',pl:'🇵🇱',ro:'🇷🇴',bg:'🇧🇬',hr:'🇭🇷',sq:'🇦🇱',cs:'🇨🇿',hu:'🇭🇺',el:'🇬🇷',ku:'☀️',hi:'🇮🇳',fil:'🇵🇭',vi:'🇻🇳',zh:'🇨🇳'};
var SPRACHEN=[
 {id:'en', t:'English',    s:'Englisch'},
 {id:'ru', t:'Русский',    s:'Russisch'},
 {id:'uk', t:'Українська', s:'Ukrainisch'},
 {id:'tr', t:'Türkçe',     s:'Türkisch'},
 {id:'ar', t:'العربية',    s:'Arabisch'},
 {id:'fa', t:'فارسی',      s:'Persisch'},
 {id:'es', t:'Español',    s:'Spanisch'},
 {id:'pt', t:'Português',  s:'Portugiesisch'},
 {id:'it', t:'Italiano',   s:'Italienisch'},
 {id:'fr', t:'Français',   s:'Französisch'},
 {id:'pl', t:'Polski',     s:'Polnisch'},
 {id:'ro', t:'Română',     s:'Rumänisch'},
 {id:'bg', t:'Български',  s:'Bulgarisch'},
 {id:'hr', t:'Hrvatski / Srpski / Bosanski', s:'Kroatisch, Serbisch, Bosnisch'},
 {id:'sq', t:'Shqip',      s:'Albanisch'},
 {id:'cs', t:'Čeština',    s:'Tschechisch'},
 {id:'hu', t:'Magyar',     s:'Ungarisch'},
 {id:'el', t:'Ελληνικά',   s:'Griechisch'},
 {id:'ku', t:'Kurdî',      s:'Kurdisch'},
 {id:'hi', t:'हिन्दी',      s:'Hindi'},
 {id:'fil',t:'Filipino',   s:'Filipino'},
 {id:'vi', t:'Tiếng Việt', s:'Vietnamesisch'},
 {id:'zh', t:'中文',        s:'Chinesisch'}
];
/* Neu 08.12.2026: genauer fragen, damit wir den Lernweg begleiten koennen */
var SEIT=[
 {id:'neu', t:'Ich fange gerade an', e:'🌱'},
 {id:'u1',  t:'Weniger als 1 Jahr', e:'🌿'},
 {id:'1-3', t:'1 bis 3 Jahre', e:'🌳'},
 {id:'3+',  t:'Mehr als 3 Jahre', e:'🏔️'}
];
var SCHWER=[
 {e:'🗣️',id:'sprechen', t:'Sprechen', s:'Mir fehlen die Worte, wenn ich reden soll'},
 {e:'👂',id:'hoeren',   t:'Hören',    s:'Ich verstehe Muttersprachler schlecht'},
 {e:'✍️',id:'schreiben',t:'Schreiben',s:'E-Mails, Briefe, Texte'},
 {e:'📖',id:'lesen',    t:'Lesen',    s:'Lange Texte, Briefe vom Amt'},
 {e:'🧩',id:'grammatik',t:'Grammatik',s:'Artikel, Fälle, Satzbau'},
 {e:'🧠',id:'wortschatz',t:'Wortschatz',s:'Ich vergesse Wörter schnell'},
 {e:'👄',id:'aussprache',t:'Aussprache',s:'Man versteht mich nicht gut'},
 {e:'💪',id:'mut',      t:'Mut',      s:'Ich habe Angst vor Fehlern'}
];
var EMO={'Reisen':'✈️','Arbeit & Karriere':'💼','Familie & Kinder':'👨‍👩‍👧','Kochen & Essen':'🍝','Gesundheit':'🩺','Sport':'⚽','Kultur & Geschichte':'🏛️','Filme & Serien':'🎬','Musik':'🎵','Nachrichten & Politik':'📰','Technik':'💻','Natur & Umwelt':'🌿','Geld & Wohnen':'🏠','Psychologie':'🧠','Mode & Beauty':'👗','Tiere':'🐾','Pflege':'🩹','Medizin':'⚕️','Büro & Verwaltung':'🗂️','IT & Technik':'🖥️','Handwerk':'🔧','Gastronomie & Hotel':'🍽️','Verkauf & Handel':'🛍️','Logistik':'🚚','Bildung & Soziales':'🎓','Studium':'📚','Schule / Ausbildung':'🎒','Zu Hause / Familie':'🏡','Auf Jobsuche':'🔎','In Rente':'🌅'};
var INTERESSEN=['Reisen','Arbeit & Karriere','Familie & Kinder','Kochen & Essen','Gesundheit','Sport','Kultur & Geschichte','Filme & Serien','Musik','Nachrichten & Politik','Technik','Natur & Umwelt','Geld & Wohnen','Psychologie','Mode & Beauty','Tiere'];
var BERUFE=['Pflege','Medizin','Büro & Verwaltung','IT & Technik','Handwerk','Gastronomie & Hotel','Verkauf & Handel','Logistik','Bildung & Soziales','Studium','Schule / Ausbildung','Zu Hause / Familie','Auf Jobsuche','In Rente'];

var LZ = window.LZ = { data:null, offen:false, SPRACHEN:SPRACHEN };
var st={};   /* Zwischenstand im Assistenten */
var schritt=0;

/* ---------- Styles ---------- */
function styles(){
  if(document.getElementById('lz-style')) return;
  var s=document.createElement('style'); s.id='lz-style';
  s.textContent=[
'#lzov{position:fixed;inset:0;z-index:9000;background:#FBF9F5;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:Inter,system-ui,-apple-system,sans-serif;color:#171717}',
'#lzov *{box-sizing:border-box}',
'.lz-bar{position:sticky;top:0;background:rgba(251,249,245,.94);backdrop-filter:saturate(1.4) blur(14px);border-bottom:1px solid #F4F1EA;z-index:2}',
'.lz-bar-in{max-width:660px;margin:0 auto;padding:13px 20px;display:flex;align-items:center;gap:14px}',
'.lz-back{width:36px;height:36px;border-radius:11px;border:1px solid #F6F9FA;background:#fff;color:#6E6A63;display:flex;align-items:center;justify-content:center;cursor:pointer;flex:none;transition:.2s}',
'.lz-back:hover{color:#171717;border-color:#9A958C}',
'.lz-back[hidden]{display:none}',
'.lz-prog{flex:1;height:5px;border-radius:99px;background:#F6F9FA;overflow:hidden}',
'.lz-prog i{display:block;height:100%;background:#1B9BC0;border-radius:99px;transition:width .45s cubic-bezier(.16,1,.3,1)}',
'.lz-step{font-size:12.5px;font-weight:600;color:#9A958C;flex:none;font-variant-numeric:tabular-nums}',
'.lz-spaet{border:none;background:none;font-family:inherit;font-size:13.5px;font-weight:600;color:#9A958C;cursor:pointer;flex:none;padding:6px 2px;transition:.2s}',
'.lz-spaet:hover{color:#171717}',
'.lz-wrap{max-width:660px;margin:0 auto;padding:30px 20px 60px}',
'@keyframes lzup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}',
'.lz-pane{animation:lzup .45s cubic-bezier(.16,1,.3,1) both}',
'.lz-k{font-size:11.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#14708B;margin-bottom:9px}',
'.lz-h{font-family:"Space Grotesk",Inter,sans-serif;font-size:clamp(25px,5.6vw,32px);font-weight:700;letter-spacing:-.03em;line-height:1.14;margin:0 0 10px}',
'.lz-p{color:#6E6A63;font-size:15px;line-height:1.65;margin:0 0 24px;max-width:520px}',
'.lz-opts{display:grid;gap:11px;margin-bottom:26px}',
'.lz-o{display:flex;align-items:center;gap:15px;width:100%;text-align:left;border:1.5px solid #F6F9FA;background:#fff;border-radius:18px;padding:13px 15px;cursor:pointer;font-family:inherit;transition:.18s;box-shadow:0 1px 2px rgba(23,23,23,.03)}',
'.lz-o:hover{border-color:#9A958C;transform:translateY(-1px)}',
'.lz-o.on{border-color:#1B9BC0;background:#E6F8FC;box-shadow:0 0 0 3px rgba(27,155,192,.12)}',
'.lz-o .im{width:60px;height:60px;border-radius:14px;overflow:hidden;flex:none;background:#F4F1EA}',
'.lz-o .im img{display:block;width:100%;height:100%;object-fit:cover}',
'.lz-o .tx{flex:1;min-width:0}',
'.lz-o .tx b{display:block;font-family:"Space Grotesk",Inter,sans-serif;font-size:16px;font-weight:600;letter-spacing:-.015em;margin-bottom:3px}',
'.lz-o .tx span{display:block;font-size:13.5px;color:#6E6A63;line-height:1.5}',
'.lz-o .ck{width:24px;height:24px;border-radius:50%;border:1.5px solid #F6F9FA;flex:none;display:flex;align-items:center;justify-content:center;color:#fff}',
'.lz-o.on .ck{background:#1B9BC0;border-color:#1B9BC0}',
'.lz-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px;margin-bottom:24px}',
'.lz-n{border:1.5px solid #F6F9FA;background:#fff;border-radius:15px;padding:15px 8px;cursor:pointer;font-family:"Space Grotesk",Inter,sans-serif;font-size:19px;font-weight:700;letter-spacing:-.02em;color:#171717;transition:.18s}',
'.lz-n:hover{border-color:#9A958C}',
'.lz-n.on{border-color:#1B9BC0;background:#E6F8FC;color:#14708B}',
'.lz-n small{display:block;font-family:Inter,sans-serif;font-size:11.5px;font-weight:500;color:#9A958C;margin-top:3px;letter-spacing:0}',
'.lz-n.on small{color:#14708B}',
'.lz-chips{display:flex;flex-wrap:wrap;gap:9px;margin-bottom:18px}',
'.lz-c{border:1.5px solid #F6F9FA;background:#fff;border-radius:99px;padding:10px 17px;cursor:pointer;font-family:inherit;font-size:14.5px;font-weight:600;color:#6E6A63;transition:.18s}',
'.lz-c:hover{border-color:#9A958C}',
'.lz-c.on{border-color:#1B9BC0;background:#E6F8FC;color:#14708B}',
'.lz-lab{display:block;font-size:13px;font-weight:600;color:#6E6A63;margin-bottom:8px}',
'.lz-date{width:100%;max-width:280px;border:1.5px solid #F6F9FA;border-radius:16px;padding:13px 15px;font-size:16px;font-family:inherit;color:#171717;background:#fff;outline:none;margin-bottom:22px}',
'.lz-date:focus{border-color:#1B9BC0}',
'.lz-btn{border:none;cursor:pointer;font-family:inherit;font-weight:600;font-size:15.5px;border-radius:99px;padding:15px 30px;display:inline-flex;align-items:center;gap:9px;text-decoration:none;transition:.2s}',
'.lz-btn.p{background:#167E9C;color:#fff;box-shadow:0 10px 26px -14px rgba(27,155,192,.95)}',
'.lz-btn.p:hover{background:#14708B}',
'.lz-btn.p:disabled{background:#F6F9FA;color:#9A958C;cursor:not-allowed;box-shadow:none}',
'.lz-btn.g{background:transparent;color:#6E6A63;padding:15px 10px}',
'.lz-btn.g:hover{color:#171717}',
'.lz-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
'.lz-link{display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px dashed #C7E9F3;color:#14708B;border-radius:14px;padding:13px 16px;text-decoration:none;font-size:14.5px;font-weight:600;margin-bottom:24px;transition:.2s}',
'.lz-link:hover{border-style:solid;background:#E6F8FC}',
/* Abschluss */
'.lz-fin{background:linear-gradient(135deg,#14708B,#1B9BC0);border-radius:24px;padding:26px 24px;color:#fff;margin-bottom:18px;box-shadow:0 18px 44px -22px rgba(27,155,192,1)}',
'.lz-fin .fk{font-size:11.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;opacity:.82;margin-bottom:8px}',
'.lz-fin h3{font-family:"Space Grotesk",Inter,sans-serif;font-size:25px;font-weight:700;letter-spacing:-.025em;margin:0 0 14px;line-height:1.2}',
'.lz-fin ul{list-style:none;margin:0;padding:0;display:grid;gap:9px}',
'.lz-fin li{display:flex;gap:10px;align-items:flex-start;font-size:14.5px;line-height:1.5;opacity:.96}',
'.lz-fin li b{font-weight:700}',
/* Dashboard-Karte */
'.lz-card{display:block;background:#fff;border:1px solid #F6F9FA;border-radius:20px;padding:18px 19px;text-decoration:none;color:#171717;margin-bottom:16px;box-shadow:0 1px 2px rgba(23,23,23,.04),0 12px 30px -24px rgba(23,23,23,.5);transition:.2s}',
'.lz-card:hover{border-color:#C7E9F3;transform:translateY(-1px)}',
/* Bild der nächsten Lektion — die Karte war reiner Text und fiel neben
   den bebilderten Karten daneben ab. Auf dem Handy wandert es nach
   oben und wird eine schmale Leiste über der Überschrift. */
'.lz-card{display:flex;gap:15px;align-items:flex-start}',
'.lz-card .lz-bild{flex:none;width:96px;height:96px;border-radius:14px;overflow:hidden;background:linear-gradient(140deg,#7ED8EA,#DFF6F8)}',
'.lz-card .lz-bild img{width:100%;height:100%;object-fit:cover;display:block}',
'.lz-card .lz-txt{flex:1;min-width:0}',
'@media(max-width:560px){.lz-card{flex-direction:column;gap:12px}.lz-card .lz-bild{width:100%;height:104px}}',
'.lz-card .ch{display:flex;align-items:center;gap:9px;margin-bottom:9px}',
'.lz-card .ch .kk{font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#14708B}',
'.lz-card .ch .rest{margin-left:auto;font-size:12.5px;font-weight:600;color:#9A958C;font-variant-numeric:tabular-nums}',
'.lz-card h4{font-family:"Space Grotesk",Inter,sans-serif;font-size:19px;font-weight:700;letter-spacing:-.025em;margin:0 0 4px;line-height:1.25}',
'.lz-card .sub{font-size:13.5px;color:#6E6A63;line-height:1.5;margin:0 0 13px}',
'.lz-card .tr{height:7px;border-radius:99px;background:#F4F1EA;overflow:hidden;margin-bottom:9px}',
'.lz-card .tr i{display:block;height:100%;background:#1B9BC0;border-radius:99px;transition:width .6s cubic-bezier(.16,1,.3,1)}',
'.lz-card .go{display:flex;align-items:center;gap:7px;font-size:14px;font-weight:600;color:#14708B}',
'.lz-card .go .ar{margin-left:auto;display:flex}',
'@media(max-width:560px){.lz-wrap{padding:24px 16px 50px}.lz-o .im{width:52px;height:52px}}',
'@media(prefers-reduced-motion:reduce){#lzov *{animation:none!important;transition:none!important}}'
  ].join('\n');
  s.textContent+='\n'+NEU_CSS;
  document.head.appendChild(s);
  if(!document.getElementById('lzFont')){ var f=document.createElement('link'); f.id='lzFont'; f.rel='stylesheet';
    f.href='https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@500,700,800,900&display=swap'; document.head.appendChild(f); }
}
var NEU_CSS=[
'#lzov{background:#FAF6EC;background-image:radial-gradient(rgba(20,24,27,.06) 1.2px,transparent 1.3px);background-size:18px 18px;color:#14181B}',
'.lz-bar{background:rgba(250,246,236,.95);border-bottom:1.5px solid #14181B}',
'.lz-bar::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#14181B 0 33.3%,#D42A21 33.3% 66.6%,#FFCE00 66.6%)}',
'.lz-back{border:1.5px solid #14181B;box-shadow:2px 2px 0 #14181B;color:#14181B}',
'.lz-prog{height:10px;border:1.5px solid #14181B;background:#fff}',
'.lz-prog i{background:#1B9BC0;border-radius:0}',
'.lz-step{color:#14181B;font-weight:800}',
'.lz-spaet{color:#5F6B76;text-decoration:underline;text-underline-offset:3px}',
'.lz-k{color:#1B9BC0;font-weight:800;display:flex;align-items:center;gap:8px}',
'.lz-k::before{content:"";width:22px;height:2px;background:#1B9BC0}',
'.lz-h{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;letter-spacing:-.02em;font-size:clamp(28px,6vw,40px);line-height:1.05}',
'.lz-h em{font-style:normal;color:#1B9BC0}',
'.lz-p{color:#39424B}',
'.lz-o,.lz-n,.lz-c,.lz-date,.lz-in{border:1.5px solid #14181B !important;box-shadow:3px 3px 0 #14181B;transition:transform .15s,box-shadow .15s,background .15s}',
'.lz-o:hover,.lz-n:hover,.lz-c:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 #14181B}',
'.lz-o.on,.lz-n.on,.lz-c.on{background:#E3F4F9;box-shadow:3px 3px 0 #1B9BC0;color:#14181B}',
'.lz-o .tx b,.lz-n{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:800}',
'.lz-o .ck{border:1.5px solid #14181B}',
'.lz-c{color:#14181B}',
'.lz-c.on::before{content:"✓ ";color:#1B9BC0;font-weight:800}',
'.lz-btn.p{background:#D42A21;border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;font-weight:800;color:#fff}',
'.lz-btn.p:hover{background:#B8211A;transform:translate(-1px,-1px);box-shadow:4px 4px 0 #14181B}',
'.lz-btn.p:disabled{background:#EDE7D9;color:#8A8F95;box-shadow:none;transform:none}',
'.lz-btn.g{color:#14181B;text-decoration:underline;text-underline-offset:3px}',
'.lz-link{border:1.5px dashed #1B9BC0;color:#0E6D85;font-weight:700}',
'.lz-in{width:100%;max-width:420px;border-radius:14px;padding:13px 15px;font-size:16px;font-family:inherit;background:#fff;outline:none;margin:4px 0 22px;display:block}',
'.lz-in:focus{box-shadow:3px 3px 0 #1B9BC0}',
'.lz-hint{font-size:13px;color:#5F6B76;margin:-8px 0 18px}',
'.lz-test{display:flex;align-items:center;gap:10px;background:#FFF6CC;border:1.5px solid #14181B;border-radius:14px;padding:11px 14px;margin:0 0 18px;font-weight:700;font-size:14.5px}',
'.lz-fin{background:#fff;color:#14181B;border:1.5px solid #14181B;box-shadow:5px 5px 0 #1B9BC0;border-radius:20px}',
'.lz-fin h3{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900}',
'.lz-fin .fk{color:#1B9BC0}',
'.lz-fin li svg{color:#1B9BC0;flex:none}',
'.lz-pane{animation:lzup .5s cubic-bezier(.16,1,.3,1) both}',
'.lz-opts>*,.lz-chips>*,.lz-grid>*{animation:lzup .45s cubic-bezier(.16,1,.3,1) both}',
'.lz-opts>*:nth-child(2),.lz-chips>*:nth-child(2),.lz-grid>*:nth-child(2){animation-delay:.04s}',
'.lz-opts>*:nth-child(3),.lz-chips>*:nth-child(3),.lz-grid>*:nth-child(3){animation-delay:.08s}',
'.lz-opts>*:nth-child(4),.lz-chips>*:nth-child(4),.lz-grid>*:nth-child(4){animation-delay:.12s}',
'.lz-opts>*:nth-child(n+5),.lz-chips>*:nth-child(n+5),.lz-grid>*:nth-child(n+5){animation-delay:.16s}',
/* Karte "Profil ergaenzen" auf der Startseite */
'.lz-am{display:flex;align-items:flex-end;gap:10px;margin:0 0 18px}',
'.lz-am-bild{width:58px;height:58px;border-radius:50%;overflow:hidden;border:1.5px solid #14181B;box-shadow:2px 2px 0 #14181B;flex:none;background:#FFCE00;animation:lzWink 2.6s ease-in-out infinite;transform-origin:50% 90%}',
'.lz-am-bild img{width:100%;height:100%;object-fit:cover;display:block}',
'@keyframes lzWink{0%,100%{transform:rotate(0)}8%{transform:rotate(-8deg)}16%{transform:rotate(6deg)}24%{transform:rotate(0)}}',
'.lz-am-blase{position:relative;background:#fff;border:1.5px solid #14181B;box-shadow:2px 2px 0 #14181B;border-radius:16px 16px 16px 4px;padding:9px 14px;font-size:14px;font-weight:600;color:#14181B;max-width:440px;animation:lzup .5s .1s cubic-bezier(.16,1,.3,1) both}',
'.lz-c .fl{margin-right:7px;font-size:17px;line-height:1}',
'.lz-emo{width:46px;height:46px;border-radius:50%;background:#FFF6CC;border:1.5px solid #14181B;display:grid;place-items:center;font-size:23px;flex:none}',
'.lz-o.on .lz-emo{background:#fff}',
'.lz-kacheln{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-items:end;margin-bottom:24px}',
'.lz-kachel{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;background:#fff;border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;border-radius:16px;padding:14px 8px;cursor:pointer;font-family:inherit;color:#14181B;min-height:calc(var(--h) + 70px);transition:transform .15s,box-shadow .15s}',
'.lz-kachel:hover{transform:translateY(-3px)}',
'.lz-kachel .em{font-size:calc(var(--h)*.6);line-height:1}',
'.lz-kachel b{font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:800;font-size:15px;text-align:center;line-height:1.15}',
'.lz-kachel.on{background:#E3F4F9;box-shadow:3px 3px 0 #1B9BC0}',
'.lz-treppe{display:flex;align-items:flex-end;gap:8px}',
'.lz-treppe .lz-n{flex:1;height:var(--h);display:flex;flex-direction:column;justify-content:flex-end;padding:10px 4px}',
'.lz-treppe .lz-n.on{background:#1B9BC0;color:#fff}.lz-treppe .lz-n.on small{color:#fff}',
'.lz-raster{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;margin-bottom:24px}',
'.lz-r{display:flex;flex-direction:column;align-items:center;gap:6px;background:#fff;border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;border-radius:14px;padding:14px 6px 12px;cursor:pointer;font-family:inherit;font-size:13.5px;font-weight:700;color:#14181B;text-align:center;line-height:1.2;transition:transform .15s,box-shadow .15s,background .15s;animation:lzup .45s cubic-bezier(.16,1,.3,1) both}',
'.lz-r .em{font-size:30px;line-height:1;transition:transform .2s}',
'.lz-r:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 #14181B}',
'.lz-r.on{background:#E3F4F9;box-shadow:3px 3px 0 #1B9BC0}',
'.lz-r.on .em{transform:scale(1.18) rotate(-6deg)}',
'.lz-sticker{display:flex;flex-wrap:wrap;gap:7px;margin-top:14px}',
'.lz-sticker span{background:#FFF6CC;border:1.5px solid #14181B;border-radius:99px;padding:5px 11px;font-size:13px;font-weight:700}',
'.lz-sticker span:nth-child(odd){transform:rotate(-2deg)}.lz-sticker span:nth-child(even){transform:rotate(2deg)}',
'.lz-sticker span.b{background:#E3F4F9}',
'@media(max-width:560px){.lz-kacheln{grid-template-columns:repeat(2,1fr)}.lz-treppe{gap:5px}.lz-treppe .lz-n{font-size:16px}.lz-treppe .lz-n small{font-size:9.5px}}',
'.lz-erg{display:flex;align-items:center;gap:14px;background:#FFF6CC;border:1.5px solid #14181B;box-shadow:3px 3px 0 #14181B;border-radius:16px;padding:14px 16px;margin-bottom:16px;cursor:pointer;width:100%;text-align:left;font-family:inherit;color:#14181B}',
'.lz-erg:hover{transform:translate(-1px,-1px);box-shadow:4px 4px 0 #14181B}',
'.lz-erg .ic{width:42px;height:42px;border-radius:50%;background:#1B9BC0;color:#fff;display:grid;place-items:center;font-size:20px;flex:none;border:1.5px solid #14181B}',
'.lz-erg b{display:block;font-family:"Cabinet Grotesk",Inter,sans-serif;font-weight:900;font-size:17px}',
'.lz-erg span.t{font-size:13.5px;color:#39424B}',
'.lz-erg .go{margin-left:auto;background:#D42A21;color:#fff;border:1.5px solid #14181B;border-radius:99px;padding:8px 14px;font-weight:800;font-size:13.5px;white-space:nowrap}'
].join('\n');

/* ---------- Laden ---------- */
LZ.laden=async function(){
  var sb=window.sb, u=window.user;
  if(!sb||!u) return null;
  try{
    var r=await sb.from('lernziel').select('*').eq('user_id',u.id).maybeSingle();
    LZ.data=(r&&r.data)||null;
  }catch(e){ LZ.data=null; }
  return LZ.data;
};

/* Nach dem Login: nur beim allerersten Mal von selbst aufpoppen */
LZ.pruefe=async function(){
  await LZ.laden();
  LZ.spracheSetzen();
  /* 09.12.2026: Lehrkräfte und Leitung bekommen den Schüler-Fragebogen nicht */
  var PP=window.profile; if(PP && (PP.is_teacher || PP.is_admin)) return;
  var e=entwurfHolen();
  if(e){ try{ localStorage.removeItem('dow_lz_entwurf'); }catch(x){}
    LZ.starten(e.modus==='ergaenzen'?'ergaenzen':true); st=e.st; schritt=e.schritt||0; mal(); if(LZ.data) LZ.zeichneKarte(); return; }
  if(!LZ.data){
    var g=null; try{ g=localStorage.getItem('dow_lz_skip'); }catch(e){}
    if(!g) LZ.starten();
  } else {
    LZ.zeichneKarte();
  }
};

/* Muttersprache global verfügbar machen — Lektionen zeigen darunter die Übersetzung */
LZ.spracheSetzen=function(){
  var l=(LZ.data&&LZ.data.muttersprache)||null;
  if(!l){ try{ l=localStorage.getItem('dow_l1'); }catch(e){} }
  window.DOW_L1 = (l&&l!=='de'&&l!=='andere') ? l : null;
  try{ if(l) localStorage.setItem('dow_l1',l); }catch(e){}
  return window.DOW_L1;
};

/* ---------- Assistent ---------- */
LZ.starten=function(neu){
  styles();
  st = LZ.data ? {
    ziel:LZ.data.ziel, pruefung:LZ.data.pruefung, start:LZ.data.start_niveau,
    ziel_niveau:LZ.data.ziel_niveau, termin:LZ.data.termin, minuten:LZ.data.minuten_woche,
    sprache:(LZ.data.muttersprache==='de'?null:LZ.data.muttersprache), sprache_frei:LZ.data.muttersprache_frei,
    lernt_seit:LZ.data.lernt_seit, schwer:LZ.data.schwer||[], interessen:LZ.data.interessen||[],
    beruf:LZ.data.beruf, niveau_quelle:LZ.data.niveau_quelle
  } : { minuten:30, schwer:[], interessen:[] };
  modus = neu==='ergaenzen' ? 'ergaenzen' : 'voll';
  schritt=0; LZ.offen=true;
  var ov=document.getElementById('lzov');
  if(!ov){
    ov=document.createElement('div'); ov.id='lzov';
    ov.innerHTML='<div class="lz-bar"><div class="lz-bar-in">'
      +'<button class="lz-back" id="lzBack" onclick="LZ.zurueck()" aria-label="Zurück"></button>'
      +'<span class="lz-prog"><i id="lzProg"></i></span>'
      +'<span class="lz-step" id="lzStep"></span>'
      +'<button class="lz-spaet" onclick="LZ.spaeter()">Später</button></div></div>'
      +'<div class="lz-wrap" id="lzWrap"></div>';
    document.body.appendChild(ov);
  }
  document.body.style.overflow='hidden';
  ov.style.display='block';
  document.getElementById('lzBack').innerHTML=I('arrowL',18);
  mal();
};
/* Nicht einsperren: jederzeit raus, kommt beim nächsten Mal nicht ungefragt wieder */
LZ.spaeter=function(){
  window.LZ_ZURUECK=null;
  try{ localStorage.setItem('dow_lz_skip','1'); }catch(e){}
  LZ.schliessen();
};
LZ.schliessen=function(){
  var ov=document.getElementById('lzov');
  if(ov) ov.style.display='none';
  document.body.style.overflow='';
  LZ.offen=false;
};

var AMANDA={pSprache:'Hallo, ich bin Amanda! Ein paar kurze Fragen – dann bauen wir deinen Weg.',
 pZiel:'Was ist dein großes Ziel? Danach richte ich alles aus.',pPruefung:'Super, eine Prüfung! Welche genau?',
 pSeit:'Ganz ehrlich – es gibt kein Falsch.',pNiveau:'Schätz einfach. Oder mach den Test, dann weißt du es genau.',
 pSchwer:'Wo hakt es? Da üben wir zuerst.',pInteressen:'Worüber redest du gern? Dann wird Lernen nicht langweilig.',
 pBeruf:'So passen die Wörter zu deinem Alltag.',pTermin:'Mit einem Datum wird aus einem Wunsch ein Plan.',
 pTempo:'Lieber wenig jeden Tag als viel nie.',pFertig:'Fertig! So sieht dein Weg aus.',pErgFertig:'Danke! Jetzt kenne ich dich besser.'};
function amanda(fn){
  var t=AMANDA[fn.name]; if(!t) return '';
  return '<div class="lz-am"><span class="lz-am-bild"><img src="amanda-kopf.jpg" alt="Amanda"></span><span class="lz-am-blase">'+t+'</span></div>';
}
function panes(){
  if(modus==='ergaenzen'){
    var e=[];
    if(!LZ.data || !LZ.data.muttersprache || LZ.data.muttersprache==='de') e.push(pSprache);
    e.push(pSeit, pSchwer, pInteressen, pBeruf, pErgFertig);
    return e;
  }
  var p=[pSprache, pZiel];
  if(st.ziel==='pruefung') p.push(pPruefung);
  p.push(pSeit, pNiveau, pSchwer, pInteressen, pBeruf, pTermin, pTempo, pFertig);
  return p;
}
var modus='voll';
function mal(){
  var P=panes();
  if(schritt>=P.length) schritt=P.length-1;
  document.getElementById('lzWrap').innerHTML='<div class="lz-pane">'+amanda(P[schritt])+P[schritt]()+'</div>';
  document.getElementById('lzProg').style.width=Math.round((schritt/(P.length-1))*100)+'%';
  document.getElementById('lzStep').textContent=(schritt+1)+' / '+P.length;
  document.getElementById('lzBack').hidden = schritt===0;
  document.getElementById('lzov').scrollTop=0;
}
LZ.zurueck=function(){ if(schritt>0){ schritt--; mal(); } };
LZ.weiter =function(){ schritt++; mal(); };

function bild(id){ return 'illu/'+id+'-s.jpg'; }
function esc(x){ return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

/* Schritt 0 — Muttersprache */
function pSprache(){
  var andere = st.sprache==='andere';
  return '<div class="lz-k">Deine Sprache</div>'
   +'<h1 class="lz-h">Welche Sprache sprichst du <em>am besten?</em></h1>'
   +'<p class="lz-p">Damit wir dir Wörter in deiner Sprache erklären können, wenn du sie brauchst.</p>'
   +'<div class="lz-chips">'+SPRACHEN.map(function(l){
      return '<button class="lz-c'+(st.sprache===l.id?' on':'')+'" onclick="LZ.setSprache(\''+l.id+'\')">'
        +'<span class="fl">'+(FLAGGE[l.id]||'🌍')+'</span><span style="font-weight:700">'+l.t+'</span>'
        +(l.t!==l.s?'<span style="opacity:.65;font-weight:500"> · '+l.s+'</span>':'')+'</button>';
     }).join('')
   +'<button class="lz-c'+(andere?' on':'')+'" onclick="LZ.ohneSprache()"><span class="fl">🌍</span>Eine andere Sprache</button></div>'
   +(andere?'<label class="lz-lab" for="lzFrei">Welche Sprache?</label>'
     +'<input class="lz-in" id="lzFrei" maxlength="60" placeholder="z. B. Georgisch" value="'+esc(st.sprache_frei||'')+'" oninput="LZ.setFrei(this.value)">':'')
   +'<div class="lz-row"><button class="lz-btn p" id="lzW" onclick="LZ.weiter()"'+(spracheOk()?'':' disabled')+'>'
   +'<span>Weiter</span>'+I('arrowR',17)+'</button></div>';
}
function spracheOk(){ return st.sprache && (st.sprache!=='andere' || (st.sprache_frei||'').trim().length>1); }
LZ.setSprache=function(id){ st.sprache=id; st.sprache_frei=null; mal(); setTimeout(LZ.weiter,220); };
LZ.ohneSprache=function(){ st.sprache='andere'; mal(); setTimeout(function(){ var f=document.getElementById('lzFrei'); if(f) f.focus(); },60); };
LZ.setFrei=function(v){ st.sprache_frei=v; var b=document.getElementById('lzW'); if(b) b.disabled=!spracheOk(); };

/* Schritt — seit wann */
function pSeit(){
  return '<div class="lz-k">Deine Erfahrung</div>'
   +'<h1 class="lz-h">Wie lange lernst du <em>schon Deutsch?</em></h1>'
   +'<p class="lz-p">Ungefähr reicht.</p>'
   +'<div class="lz-kacheln">'+SEIT.map(function(x,i){
      return '<button class="lz-kachel'+(st.lernt_seit===x.id?' on':'')+'" onclick="LZ.setSeit(\''+x.id+'\')" style="--h:'+(48+i*14)+'px">'
       +'<span class="em">'+x.e+'</span><span class="sa" ></span><b>'+x.t+'</b></button>';
     }).join('')+'</div>';
}
LZ.setSeit=function(id){ st.lernt_seit=id; mal(); setTimeout(LZ.weiter,220); };

/* Schritt — was faellt schwer (mehrere) */
function pSchwer(){
  var w=st.schwer||[];
  return '<div class="lz-k">Deine Baustellen</div>'
   +'<h1 class="lz-h">Was fällt dir <em>am schwersten?</em></h1>'
   +'<p class="lz-p">Wähl alles, was passt. Genau da setzen wir an.</p>'
   +'<div class="lz-opts" style="grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">'+SCHWER.map(function(x){
      return '<button class="lz-o'+(w.indexOf(x.id)>=0?' on':'')+'" onclick="LZ.umschalten(\'schwer\',\''+x.id+'\')" style="padding:13px 15px">'
       +'<span class="lz-emo">'+x.e+'</span><span class="tx"><b>'+x.t+'</b><span>'+x.s+'</span></span><span class="ck">'+I('check',14)+'</span></button>';
     }).join('')+'</div>'
   +'<div class="lz-row"><button class="lz-btn p" onclick="LZ.weiter()"'+(w.length?'':' disabled')+'><span>Weiter</span>'+I('arrowR',17)+'</button></div>';
}
/* Schritt — Interessen (mehrere) */
function pInteressen(){
  var w=st.interessen||[];
  return '<div class="lz-k">Deine Themen</div>'
   +'<h1 class="lz-h">Worüber <em>sprichst du gern?</em></h1>'
   +'<p class="lz-p">Danach suchen wir Texte, Podcasts und Wörter für dich aus. Wähl ruhig mehrere.</p>'
   +'<div class="lz-raster">'+INTERESSEN.map(function(x){
      return '<button class="lz-r'+(w.indexOf(x)>=0?' on':'')+'" onclick="LZ.umschalten(\'interessen\',\''+x.replace(/'/g,"")+'\')">'
       +'<span class="em">'+(EMO[x]||'⭐')+'</span><span>'+x+'</span></button>';
     }).join('')+'</div>'
   +'<div class="lz-row"><button class="lz-btn p" onclick="LZ.weiter()"'+(w.length?'':' disabled')+'><span>Weiter</span>'+I('arrowR',17)+'</button></div>';
}
LZ.umschalten=function(feld,id){
  var w=(st[feld]||[]).slice(), i=w.indexOf(id);
  if(i>=0) w.splice(i,1); else w.push(id);
  st[feld]=w; var y=document.getElementById('lzov').scrollTop; mal(true); document.getElementById('lzov').scrollTop=y;
};
/* Schritt — Beruf */
function pBeruf(){
  var b=st.beruf||'', bekannt=BERUFE.indexOf(b)>=0;
  return '<div class="lz-k">Dein Alltag</div>'
   +'<h1 class="lz-h">Was <em>machst du</em> beruflich?</h1>'
   +'<p class="lz-p">Dann passen Beispiele und Wörter zu deinem Leben.</p>'
   +'<div class="lz-chips">'+BERUFE.map(function(x){
      return '<button class="lz-c'+(b===x?' on':'')+'" onclick="LZ.setBeruf(\''+x+'\')"><span class="fl">'+(EMO[x]||'💼')+'</span>'+x+'</button>';
     }).join('')+'</div>'
   +'<label class="lz-lab" for="lzBeruf">Oder schreib es selbst</label>'
   +'<input class="lz-in" id="lzBeruf" maxlength="80" placeholder="z. B. Elektriker, Zahnärztin, Kellner" value="'+esc(bekannt?'':b)+'" oninput="LZ.setBerufText(this.value)">'
   +'<div class="lz-row"><button class="lz-btn p" id="lzW" onclick="LZ.weiter()"'+(b.trim()?'':' disabled')+'><span>Weiter</span>'+I('arrowR',17)+'</button>'
   +'<button class="lz-btn g" onclick="st_beruf_leer()">Möchte ich nicht sagen</button></div>';
}
window.st_beruf_leer=function(){ st.beruf=null; LZ.weiter(); };
LZ.setBeruf=function(x){ st.beruf=x; mal(); setTimeout(LZ.weiter,220); };
LZ.setBerufText=function(v){ st.beruf=v; document.querySelectorAll('#lzov .lz-chips .lz-c.on').forEach(function(e){e.classList.remove('on');});
  var b=document.getElementById('lzW'); if(b) b.disabled=!v.trim(); };

/* Schritt 1 — Ziel */
function pZiel(){
  return '<div class="lz-k">Dein Ziel</div>'
   +'<h1 class="lz-h">Warum lernst du Deutsch?</h1>'
   +'<p class="lz-p">Sag mir das eine, was dir am wichtigsten ist. Ich baue dir daraus einen Weg — statt dich mit zwanzig Kacheln allein zu lassen. Ändern kannst du das jederzeit.</p>'
   +'<div class="lz-opts">'+ZIELE.map(function(z){
      return '<button class="lz-o'+(st.ziel===z.id?' on':'')+'" onclick="LZ.setZiel(\''+z.id+'\')">'
       +'<span class="im"><img src="'+bild(z.b)+'" alt="" onerror="this.parentNode.style.background=\'#E6F8FC\'"></span>'
       +'<span class="tx"><b>'+z.t+'</b><span>'+z.s+'</span></span>'
       +'<span class="ck">'+I('check',14)+'</span></button>';
     }).join('')+'</div>';
}
LZ.setZiel=function(id){
  st.ziel=id;
  var z=ZIELE.filter(function(x){return x.id===id;})[0];
  if(z&&!st.ziel_niveau) st.ziel_niveau=z.niv;
  setTimeout(LZ.weiter,180);
  mal();
};

/* Schritt 1b — Prüfung */
function pPruefung(){
  return '<div class="lz-k">Deine Prüfung</div>'
   +'<h1 class="lz-h">Welche Prüfung machst du?</h1>'
   +'<p class="lz-p">Danach richtet sich alles: welche Fertigkeiten du trainierst, welche Aufgabentypen du siehst, wie die Simulation aussieht.</p>'
   +'<div class="lz-chips">'+PRUEFUNGEN.map(function(p){
      return '<button class="lz-c'+(st.pruefung===p.id?' on':'')+'" onclick="LZ.setPruef(\''+p.id+'\')">'+p.t+'</button>';
     }).join('')+'</div>'
   +'<div class="lz-row"><button class="lz-btn p" onclick="LZ.weiter()"'+(st.pruefung?'':' disabled')+'>'
   +'<span>Weiter</span>'+I('arrowR',17)+'</button></div>';
}
LZ.setPruef=function(id){
  st.pruefung=id;
  var p=PRUEFUNGEN.filter(function(x){return x.id===id;})[0];
  if(p) st.ziel_niveau=p.n;
  mal();
};

/* Schritt 2 — aktuelles Niveau */
function pNiveau(){
  var NAM={A1:'Anfang',A2:'Grundlagen',B1:'Selbstständig',B2:'Sicher',C1:'Fließend',C2:'Fast wie Muttersprache'};
  return '<div class="lz-k">Dein Stand</div>'
   +'<h1 class="lz-h">Wo stehst du gerade?</h1>'
   +'<p class="lz-p">Schätz ruhig. Ich passe den Weg an, sobald ich sehe, wie du wirklich arbeitest.</p>'
   +'<div class="lz-grid lz-treppe">'+NIVEAUS.map(function(n,i){
      return '<button class="lz-n'+(st.start===n?' on':'')+'" onclick="LZ.setStart(\''+n+'\')" style="--h:'+(70+i*16)+'px">'+n+'<small>'+NAM[n]+'</small></button>';
     }).join('')+'</div>'
   +(st.niveau_quelle==='test'&&st.start?'<div class="lz-test">'+I('check',17)+'<span>Aus deinem Niveau-Test übernommen: <b>'+esc(st.start)+'</b></span></div>':'')
   +'<a class="lz-link" href="#" onclick="LZ.zumTest();return false">'+I('target',17)+'<span>Ich bin unsicher — Niveau-Test machen (ca. 10 Minuten). Danach geht es hier weiter.</span></a>'
   +'<div class="lz-row"><button class="lz-btn p" onclick="LZ.weiter()"'+(st.start?'':' disabled')+'>'
   +'<span>Weiter</span>'+I('arrowR',17)+'</button></div>';
}
LZ.setStart=function(n){
  st.start=n; st.niveau_quelle='selbst';
  var zi=NIVEAUS.indexOf(st.ziel_niveau||''), si=NIVEAUS.indexOf(n);
  if(zi<=si) st.ziel_niveau=NIVEAUS[Math.min(si+1,5)];
  mal();
};

/* Zum Test und zurueck: Zwischenstand merken */
LZ.zumTest=function(){
  try{ localStorage.setItem('dow_lz_entwurf', JSON.stringify({st:st, schritt:schritt, modus:modus, am:new Date().toISOString()})); }catch(e){}
  location.href='niveau-test-club.html';
};
function entwurfHolen(){
  var e=null; try{ e=JSON.parse(localStorage.getItem('dow_lz_entwurf')||'null'); }catch(x){}
  if(!e || !e.am || (Date.now()-Date.parse(e.am))>3*86400000) return null;
  var t=null; try{ t=JSON.parse(localStorage.getItem('dow_niveautest')||'null'); }catch(x){}
  if(t && t.stufe && t.am && Date.parse(t.am)>Date.parse(e.am)){ e.st.start=t.stufe; e.st.niveau_quelle='test';
    var zi=NIVEAUS.indexOf(e.st.ziel_niveau||''), si=NIVEAUS.indexOf(t.stufe); if(zi<=si) e.st.ziel_niveau=NIVEAUS[Math.min(si+1,5)]; }
  return e;
}

/* Schritt 3 — Termin */
function pTermin(){
  var pr = st.ziel==='pruefung';
  var heute=new Date(); var iso=function(d){ return d.toISOString().slice(0,10); };
  var vor=[['3 Monate',3],['6 Monate',6],['1 Jahr',12]].map(function(v){
    var d=new Date(heute.getTime()); d.setMonth(d.getMonth()+v[1]);
    return '<button class="lz-c'+(st.termin===iso(d)?' on':'')+'" onclick="LZ.setTermin(\''+iso(d)+'\')">In '+v[0]+'</button>';
  }).join('');
  return '<div class="lz-k">Dein Termin</div>'
   +'<h1 class="lz-h">'+(pr?'Wann ist deine Prüfung?':'Bis wann willst du da sein?')+'</h1>'
   +'<p class="lz-p">'+(pr
      ? 'Mit dem Datum rechne ich dir aus, wie viel du pro Woche schaffen musst — und erinnere dich, bevor es eng wird.'
      : 'Ein Datum macht aus einem Wunsch einen Plan. Du kannst es jederzeit verschieben, dafür schäme sich niemand.')+'</p>'
   +(pr?'':'<div class="lz-chips">'+vor+'</div>')
   +'<label class="lz-lab" for="lzDate">'+(pr?'Prüfungstermin':'Zieldatum')+'</label>'
   +'<input class="lz-date" id="lzDate" type="date" min="'+iso(heute)+'" value="'+(st.termin||'')+'" onchange="LZ.setTermin(this.value)">'
   +'<div class="lz-row"><button class="lz-btn p" onclick="LZ.weiter()"'+((pr&&!st.termin)?' disabled':'')+'>'
   +'<span>Weiter</span>'+I('arrowR',17)+'</button>'
   +(pr?'':'<button class="lz-btn g" onclick="LZ.ohneTermin()">Ohne festen Termin</button>')+'</div>';
}
LZ.setTermin=function(d){ st.termin=d||null; mal(); };
LZ.ohneTermin=function(){ st.termin=null; LZ.weiter(); };

/* Schritt 4 — Tempo */
function pTempo(){
  return '<div class="lz-k">Dein Tempo</div>'
   +'<h1 class="lz-h">Wie viel Zeit hast du wirklich?</h1>'
   +'<p class="lz-p">Sei ehrlich zu dir. Fünfzehn Minuten, die du jeden Tag machst, bringen mehr als zwei Stunden, die du dir vornimmst und nie schaffst.</p>'
   +'<div class="lz-opts">'+TEMPO.map(function(t){
      return '<button class="lz-o'+(st.minuten===t.id?' on':'')+'" onclick="LZ.setTempo('+t.id+')" style="padding:16px">'
       +(t.e?'<span class="lz-emo">'+t.e+'</span>':'')+'<span class="tx"><b>'+t.t+'</b><span>'+t.s+'</span></span>'
       +'<span class="ck">'+I('check',14)+'</span></button>';
     }).join('')+'</div>'
   +'<div class="lz-row"><button class="lz-btn p" onclick="LZ.weiter()">'
   +'<span>Meinen Weg zeigen</span>'+I('arrowR',17)+'</button></div>';
}
LZ.setTempo=function(m){ st.minuten=m; mal(); };

/* Schritt 5 — Abschluss */
function pfadVon(){
  var z=ZIELE.filter(function(x){return x.id===st.ziel;})[0];
  if(z&&z.pfad) return z.pfad;
  return LEVELPFAD[st.start||'A1']||'a1';
}
function zielName(){
  if(st.ziel==='pruefung'){
    var p=PRUEFUNGEN.filter(function(x){return x.id===st.pruefung;})[0];
    return p?p.t:'deine Prüfung';
  }
  var z=ZIELE.filter(function(x){return x.id===st.ziel;})[0];
  return z?z.t:'dein Ziel';
}
function tage(){
  if(!st.termin) return null;
  var d=Math.ceil((new Date(st.termin)-new Date())/86400000);
  return d>0?d:0;
}
function pFertig(){
  var t=tage();
  var proWoche=String(Math.round(st.minuten*7/60*10)/10).replace('.',',');
  return '<div class="lz-k">Dein Weg steht</div>'
   +'<h1 class="lz-h">Ab hier musst du nicht mehr überlegen.</h1>'
   +'<p class="lz-p">Du öffnest den Club, und ich zeige dir genau eine Sache. Die machst du. Fertig.</p>'
   +'<div class="lz-fin"><div class="fk">Dein Ziel</div><h3>'+esc(zielName())+'</h3><ul>'
   +'<li>'+I('target',17)+'<span>Von <b>'+esc(st.start||'A1')+'</b> auf <b>'+esc(st.ziel_niveau||'B1')+'</b></span></li>'
   +(t!==null?'<li>'+I('clock',17)+'<span><b>'+t+' Tage</b> bis zum '+new Date(st.termin).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'})+'</span></li>'
             :'<li>'+I('clock',17)+'<span>In deinem Tempo — ohne Termin</span></li>')
   +'<li>'+I('spark',17)+'<span><b>'+st.minuten+' Minuten</b> am Tag · rund '+proWoche+' Stunden pro Woche</span></li>'
   +((st.schwer&&st.schwer.length)?'<li>'+I('target',17)+'<span>Wir üben besonders: <b>'+esc(st.schwer.map(function(id){var x=SCHWER.filter(function(y){return y.id===id;})[0];return x?x.t:id;}).join(', '))+'</b></span></li>':'')
   +'<li>'+I('chat',17)+'<span>Im Sprechclub sprichst du jeden Tag mit echten Menschen — und die Community ist immer da</span></li>'
   +'</ul>'
   +'<div class="lz-sticker">'
   +((st.interessen||[]).slice(0,6).map(function(x){return '<span>'+(EMO[x]||'⭐')+' '+esc(x)+'</span>';}).join(''))
   +(st.beruf?'<span class="b">'+(EMO[st.beruf]||'💼')+' '+esc(st.beruf)+'</span>':'')
   +'</div></div>'
   +'<div class="lz-row"><button class="lz-btn p" id="lzSave" onclick="LZ.speichern()">'
   +I('check',17)+'<span>Los geht\'s</span></button>'
   +'<button class="lz-btn g" onclick="LZ.zurueck()">Nochmal ändern</button></div>';
}

/* Eine Muttersprache fuer alles: auch ins Profil schreiben (und Niveau) */
function profilAbgleichen(row){
  try{
    var P=window.profile||{};
    var nat = row.muttersprache==='andere' ? (row.muttersprache_frei||P.native_language||null) : (row.muttersprache||P.native_language||null);
    window.sb.rpc('update_my_profile',{ p_name:'', p_goal:P.goal||null, p_target_level:row.ziel_niveau||P.target_level||null,
      p_native_language:nat, p_birthday:null, p_level:row.start_niveau||null }).then(function(r){
        if(!r.error){ P.native_language=nat; if(row.start_niveau) P.level=row.start_niveau; if(row.ziel_niveau) P.target_level=row.ziel_niveau; }
      });
    /* 09.12.2026: Wer sein Niveau hier selbst gewählt hat, dessen Stufe gilt
       auch für Geführten Kurs und Vokabeltrainer (lesen profiles.stufe).
       Vorher wurde nur level geschrieben – 44 Konten zeigten zwei Niveaus. */
    if(row.start_niveau && row.niveau_quelle==='selbst'){
      window.sb.rpc('stufe_setzen',{ p_stufe:row.start_niveau, p_prozent:null, p_quelle:'selbst' }).then(function(r){
        if(r && r.data && r.data.ok) P.stufe=r.data.stufe;
      });
    }
  }catch(e){}
}

/* Kurzer Durchgang fuer alle, die schon fertig sind */
function pErgFertig(){
  return '<div class="lz-k">Danke!</div>'
   +'<h1 class="lz-h">Jetzt kennen wir dich <em>besser.</em></h1>'
   +'<p class="lz-p">Damit suchen wir dir Übungen, Texte und Wörter aus, die zu dir passen. Ändern kannst du alles jederzeit in deinem Profil.</p>'
   +'<div class="lz-row"><button class="lz-btn p" id="lzSave" onclick="LZ.ergaenzenSpeichern()">'+I('check',17)+'<span>Speichern</span></button>'
   +'<button class="lz-btn g" onclick="LZ.zurueck()">Nochmal ändern</button></div>';
}
LZ.ergaenzen=function(){ LZ.starten('ergaenzen'); };
LZ.ergaenzenSpeichern=async function(){
  var b=document.getElementById('lzSave'); if(b){ b.disabled=true; b.innerHTML='<span>Wird gespeichert …</span>'; }
  var upd={ lernt_seit:st.lernt_seit||null, schwer:(st.schwer&&st.schwer.length)?st.schwer:null,
    interessen:(st.interessen&&st.interessen.length)?st.interessen:null, beruf:(st.beruf||'').trim()||null,
    profil_ergaenzt_at:new Date().toISOString() };
  if(st.sprache){ upd.muttersprache=st.sprache; upd.muttersprache_frei=(st.sprache==='andere'?(st.sprache_frei||'').trim()||null:null); }
  try{
    var r=await window.sb.from('lernziel').update(upd).eq('user_id',window.user.id);
    if(r.error) throw r.error;
    for(var k in upd) LZ.data[k]=upd[k];
    LZ.spracheSetzen(); profilAbgleichen(LZ.data);
    LZ.schliessen(); LZ.zeichneKarte();
  }catch(e){
    if(b){ b.disabled=false; b.innerHTML=I('check',17)+'<span>Nochmal versuchen</span>'; }
    alert('Das Speichern hat nicht geklappt: '+(e.message||'unbekannter Fehler'));
  }
};

/* ---------- Speichern ---------- */
LZ.speichern=async function(){
  var b=document.getElementById('lzSave');
  if(b){ b.disabled=true; b.innerHTML='<span>Wird gespeichert …</span>'; }
  var row={ user_id:window.user.id, ziel:st.ziel, pruefung:st.pruefung||null,
            start_niveau:st.start||null, ziel_niveau:st.ziel_niveau||null,
            termin:st.termin||null, minuten_woche:st.minuten||30, pfad:pfadVon(),
            muttersprache:st.sprache||null, muttersprache_frei:(st.sprache==='andere'?(st.sprache_frei||'').trim()||null:null),
            lernt_seit:st.lernt_seit||null, schwer:(st.schwer&&st.schwer.length)?st.schwer:null,
            interessen:(st.interessen&&st.interessen.length)?st.interessen:null, beruf:(st.beruf||'').trim()||null,
            niveau_quelle:st.niveau_quelle||null, profil_ergaenzt_at:new Date().toISOString() };
  try{
    var r=await window.sb.from('lernziel').upsert(row,{onConflict:'user_id'});
    if(r.error) throw r.error;
    LZ.data=row;
    LZ.spracheSetzen();
    profilAbgleichen(row);
    try{ localStorage.setItem('dow_lz_skip','1'); }catch(e){}
    LZ.schliessen();
    LZ.zeichneKarte();
    /* Vom Prüfungsbereich aus geöffnet? Dann dorthin zurück, nicht aufs Dashboard. */
    var zur = window.LZ_ZURUECK || 'dashboard'; window.LZ_ZURUECK = null;
    if(typeof window.go==='function') window.go(zur);
  }catch(e){
    if(b){ b.disabled=false; b.innerHTML=I('check',17)+'<span>Nochmal versuchen</span>'; }
    alert('Das Speichern hat nicht geklappt: '+(e.message||'unbekannter Fehler'));
  }
};

/* ---------- Dashboard-Karte ---------- */
LZ.kartenHTML=function(){
  var d=LZ.data; if(!d) return '';
  styles();
  var pfad=d.pfad||'a1';
  var lek=[], done={};
  try{ done=JSON.parse(localStorage.getItem('dow_lek')||'{}'); }catch(e){}
  try{ lek=(window.KB_LESSONS&&window.KB_LESSONS[pfad])||[]; }catch(e){}
  var fertig=lek.filter(function(l){ var k=done[pfad+'-'+l.n]; return k&&k.done; }).length;
  var pct=lek.length?Math.round(fertig/lek.length*100):0;
  var naechste=lek.filter(function(l){ var k=done[pfad+'-'+l.n]; return !(k&&k.done); })[0]||lek[0];
  var t=null;
  if(d.termin){ t=Math.ceil((new Date(d.termin)-new Date())/86400000); if(t<0) t=0; }
  var nam = d.ziel==='pruefung'
    ? ((PRUEFUNGEN.filter(function(x){return x.id===d.pruefung;})[0]||{}).t||'Prüfung')
    : ((ZIELE.filter(function(x){return x.id===d.ziel;})[0]||{}).t||'Dein Weg');
  var href, sub, go;
  if(!lek.length){
    href='#lernen';
    sub='Dein Lernbereich ist eingerichtet — schau dir an, was dort auf dich wartet.';
    go='Lernbereich öffnen';
  } else if(naechste){
    href='lektion.html?k='+encodeURIComponent(pfad)+'&l='+naechste.n;
    sub='Als Nächstes: Lektion '+naechste.n+' — '+esc(naechste.t);
    go=fertig?('Weiter — '+fertig+' von '+lek.length+' geschafft'):'Jetzt anfangen';
  } else {
    href='#lernen';
    sub='Alle '+lek.length+' Lektionen geschafft. Stark. Such dir den nächsten Bereich aus.';
    go='Weitermachen';
  }
  var bild = '';
  try{
    var stand = window.kursStand && window.kursStand(pfad);
    if(stand && stand.bild) bild = stand.bild;
  }catch(e){}
  if(!bild){ try{ bild = window.wegBildErsatz ? window.wegBildErsatz() : ''; }catch(e){} }

  return '<a class="lz-card" href="'+href+'">'
   +(bild ? '<span class="lz-bild"><img src="'+esc(bild)+'" alt="" loading="lazy"'
          +   ' onerror="this.onerror=null;this.src=\'illu/kat-alltag.jpg\'"></span>' : '')
   +'<span class="lz-txt">'
   +'<span class="ch">'+I('target',16,'')+'<span class="kk">Dein Weg</span>'
   +(t!==null?'<span class="rest">noch '+t+' '+(t===1?'Tag':'Tage')+'</span>':'')+'</span>'
   +'<h4>'+esc(nam)+'</h4>'
   +'<p class="sub">'+sub+'</p>'
   +'<span class="tr"><i style="width:'+pct+'%"></i></span>'
   +'<span class="go">'+I('play',16)+'<span>'+go+'</span>'
   +'<span class="ar">'+I('arrowR',17)+'</span></span></span></a>';
};
LZ.zeichneKarte=function(){
  var h=LZ.kartenHTML();
  var d=LZ.data;
  var PL=window.profile; if(d && !(PL && (PL.is_teacher || PL.is_admin)) && (!d.profil_ergaenzt_at || !d.muttersprache || d.muttersprache==='de')){
    h='<button class="lz-erg" onclick="LZ.ergaenzen()"><span class="ic">✎</span><span><b>Erzähl uns kurz mehr über dich</b>'
     +'<span class="t">4 Fragen, 1 Minute – damit dein Lernweg wirklich zu dir passt.</span></span><span class="go">Los</span></button>'+h;
  }
  ['lzSlot','lzSlotM'].forEach(function(id){
    var el=document.getElementById(id);
    if(el) el.innerHTML=h;
  });
};
})();
