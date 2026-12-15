/* start-neu.js – neue Startseite (15.12.2026), gehört zu start-neu.css.
   1) Übersetzungen der neuen Texte (die Seite kann 11 Sprachen)
   2) Kauf-Knöpfe hängen am vorhandenen Ablauf: dprSprechclub() entscheidet
      wie bisher zwischen „3 Tage kostenlos testen“ und Warteliste
   3) Echte Feedback-Videos, weiches Einblenden, 3D (Kippen, Parallax) */
(function(){
  /* ---------- 1) Übersetzungen ---------- */
  var NX = {
    nx01:{en:"Try 3 days for free",es:"Prueba 3 días gratis",ru:"3 дня бесплатно",tr:"3 gün ücretsiz dene",ar:"جرّب 3 أيام مجانًا",fr:"Essaie 3 jours gratuitement",it:"Prova 3 giorni gratis",uk:"3 дні безкоштовно",zh:"免费试用 3 天",fa:"۳ روز رایگان امتحان کن"},
    nx02:{en:"After 3 days the speaking club costs €139 a month. You can cancel before then.",es:"Después de 3 días, el club cuesta 139 € al mes. Puedes cancelar antes.",ru:"Через 3 дня клуб стоит 139 € в месяц. До этого можно отменить.",tr:"3 günden sonra kulüp aylık 139 €. Öncesinde iptal edebilirsin.",ar:"بعد 3 أيام يكلّف النادي 139 € شهريًا. يمكنك الإلغاء قبل ذلك.",fr:"Après 3 jours, le club coûte 139 € par mois. Tu peux annuler avant.",it:"Dopo 3 giorni il club costa 139 € al mese. Puoi disdire prima.",uk:"Після 3 днів клуб коштує 139 € на місяць. До того можна скасувати.",zh:"3 天后口语俱乐部每月 139 欧元。在此之前可以随时取消。",fa:"بعد از ۳ روز، باشگاه ماهی ۱۳۹ یورو است. قبل از آن می‌توانی لغو کنی."},
    nx03:{en:"out of 5 stars, from 300 reviews",es:"de 5 estrellas, con 300 reseñas",ru:"из 5 звёзд, 300 отзывов",tr:"5 yıldız üzerinden, 300 yorum",ar:"من 5 نجوم، من 300 تقييم",fr:"sur 5 étoiles, 300 avis",it:"su 5 stelle, da 300 recensioni",uk:"з 5 зірок, 300 відгуків",zh:"满分 5 星，共 300 条评价",fa:"از ۵ ستاره، از ۳۰۰ نظر"},
    nx04:{en:"people follow Julia",es:"personas siguen a Julia",ru:"человек подписаны на Юлию",tr:"kişi Julia'yı takip ediyor",ar:"شخص يتابعون جوليا",fr:"personnes suivent Julia",it:"persone seguono Julia",uk:"людей стежать за Юлією",zh:"人关注 Julia",fa:"نفر جولیا را دنبال می‌کنند"},
    nx05:{en:"live, Monday to Sunday",es:"en directo, de lunes a domingo",ru:"вживую, с понедельника по воскресенье",tr:"canlı, pazartesiden pazara",ar:"مباشر، من الاثنين إلى الأحد",fr:"en direct, du lundi au dimanche",it:"dal vivo, dal lunedì alla domenica",uk:"наживо, з понеділка до неділі",zh:"直播，周一至周日",fa:"زنده، از دوشنبه تا یکشنبه"},
    nx06:{en:"In the speaking club you change that, one lesson at a time.",es:"En el club cambias eso, clase a clase.",ru:"В разговорном клубе ты это меняешь, урок за уроком.",tr:"Konuşma kulübünde bunu ders ders değiştirirsin.",ar:"في نادي المحادثة تغيّر ذلك، درسًا بعد درس.",fr:"Au club de conversation, tu changes ça, séance après séance.",it:"Nel club di conversazione cambi tutto questo, lezione dopo lezione.",uk:"У розмовному клубі ти це змінюєш, урок за уроком.",zh:"在口语俱乐部里，你会一节课一节课地改变这一点。",fa:"در باشگاه مکالمه این را جلسه به جلسه تغییر می‌دهی."},
    nx07:{en:"Members talk about how they feel after a few weeks in the club. Tap a video, with sound.",es:"Miembros cuentan cómo les va tras unas semanas en el club. Toca un vídeo, con sonido.",ru:"Участники рассказывают, как им через несколько недель в клубе. Нажми на видео, со звуком.",tr:"Üyeler kulüpte birkaç hafta sonra nasıl olduklarını anlatıyor. Bir videoya dokun, sesli.",ar:"يحكي الأعضاء كيف يشعرون بعد بضعة أسابيع في النادي. اضغط على فيديو، مع الصوت.",fr:"Des membres racontent comment ils vont après quelques semaines au club. Touche une vidéo, avec le son.",it:"I membri raccontano come si sentono dopo qualche settimana nel club. Tocca un video, con l'audio.",uk:"Учасники розповідають, як їм після кількох тижнів у клубі. Натисни на відео, зі звуком.",zh:"会员们讲述在俱乐部几周后的感受。点开视频，记得开声音。",fa:"اعضا می‌گویند بعد از چند هفته در باشگاه چه حسی دارند. روی یک ویدیو بزن، با صدا."},
    nx08:{en:"Pick a lesson in the calendar and simply join.",es:"Eliges una clase en el calendario y te unes.",ru:"Выбираешь урок в календаре и просто приходишь.",tr:"Takvimden bir ders seçer ve katılırsın.",ar:"تختار درسًا في التقويم وتنضم ببساطة.",fr:"Tu choisis une séance dans le calendrier et tu viens, tout simplement.",it:"Scegli una lezione nel calendario e partecipi.",uk:"Обираєш урок у календарі й просто приходиш.",zh:"在日历里选一节课，直接加入就行。",fa:"یک جلسه در تقویم انتخاب می‌کنی و به‌سادگی می‌آیی."},
    nx09:{en:"The live classroom: the lesson on the left, the group and the board on the right. Faces are blurred.",es:"El aula en directo: la lección a la izquierda, el grupo y la pizarra a la derecha. Las caras están difuminadas.",ru:"Живой класс: слева урок, справа группа и доска. Лица размыты.",tr:"Canlı sınıf: solda ders, sağda grup ve tahta. Yüzler bulanıklaştırıldı.",ar:"الفصل المباشر: الدرس على اليسار، والمجموعة والسبورة على اليمين. الوجوه مموّهة.",fr:"La classe en direct : la leçon à gauche, le groupe et le tableau à droite. Les visages sont floutés.",it:"L'aula dal vivo: la lezione a sinistra, il gruppo e la lavagna a destra. I volti sono sfocati.",uk:"Живий клас: ліворуч урок, праворуч група й дошка. Обличчя розмиті.",zh:"直播教室：左边是课程，右边是小组和白板。人脸已做模糊处理。",fa:"کلاس زنده: سمت چپ درس، سمت راست گروه و تخته. چهره‌ها محو شده‌اند."},
    nx10:{en:"Speak in the club, practise in between",es:"Habla en el club, practica entre clases",ru:"Говори в клубе, занимайся между встречами",tr:"Kulüpte konuş, arada pratik yap",ar:"تحدّث في النادي، وتدرّب بين الجلسات",fr:"Parler au club, s'entraîner entre deux",it:"Parla nel club, esercitati nel frattempo",uk:"Говори в клубі, вправляйся між зустрічами",zh:"在俱乐部开口说，课余时间来练习",fa:"در باشگاه حرف بزن، بینش تمرین کن"},
    nx11:{en:"One membership gets you all three.",es:"Con una membresía tienes las tres cosas.",ru:"Одно членство даёт всё три.",tr:"Tek üyelikle üçüne de sahip olursun.",ar:"اشتراك واحد يمنحك الثلاثة.",fr:"Un seul abonnement te donne les trois.",it:"Con un solo abbonamento hai tutte e tre.",uk:"Одне членство дає все три.",zh:"一个会员资格，三样全都有。",fa:"با یک عضویت هر سه را داری."},
    nx12:{en:"The speaking club",es:"El club de conversación",ru:"Разговорный клуб",tr:"Konuşma kulübü",ar:"نادي المحادثة",fr:"Le club de conversation",it:"Il club di conversazione",uk:"Розмовний клуб",zh:"口语俱乐部",fa:"باشگاه مکالمه"},
    nx13:{en:"Live on video every day, in small groups. You talk about everyday topics, and the teacher helps.",es:"En directo por vídeo cada día, en grupos pequeños. Habláis de temas cotidianos y el profesor ayuda.",ru:"Каждый день вживую по видео, в маленьких группах. Вы говорите о темах из жизни, а преподаватель помогает.",tr:"Her gün canlı görüntülü, küçük gruplarda. Günlük konular hakkında konuşursunuz, öğretmen yardım eder.",ar:"مباشر بالفيديو كل يوم، في مجموعات صغيرة. تتحدثون عن مواضيع من الحياة اليومية، والمعلم يساعد.",fr:"En direct en vidéo chaque jour, en petits groupes. Vous parlez de sujets du quotidien, et l'enseignant aide.",it:"Ogni giorno dal vivo in video, in piccoli gruppi. Parlate di temi quotidiani e l'insegnante vi aiuta.",uk:"Щодня наживо по відео, у маленьких групах. Ви говорите про теми з життя, а викладач допомагає.",zh:"每天视频直播，小组上课。你们聊日常话题，老师在旁边帮忙。",fa:"هر روز زنده با ویدیو، در گروه‌های کوچک. درباره موضوعات روزمره حرف می‌زنید و معلم کمک می‌کند."},
    nx14:{en:"The learning platform",es:"La plataforma de aprendizaje",ru:"Учебная платформа",tr:"Öğrenme platformu",ar:"منصة التعلّم",fr:"La plateforme d'apprentissage",it:"La piattaforma di apprendimento",uk:"Навчальна платформа",zh:"学习平台",fa:"پلتفرم یادگیری"},
    nx15:{en:"Lessons on real situations like job applications, the doctor and the authorities. Plus vocabulary trainer, podcast and exam practice, from A1 to C1.",es:"Lecciones sobre situaciones reales como candidaturas, el médico y las oficinas públicas. Además, entrenador de vocabulario, pódcast y preparación de exámenes, de A1 a C1.",ru:"Уроки о реальных ситуациях: собеседование, врач, ведомства. Плюс тренажёр слов, подкаст и подготовка к экзаменам, от A1 до C1.",tr:"İş başvurusu, doktor ve resmi daireler gibi gerçek durumlar üzerine dersler. Ayrıca kelime çalıştırıcı, podcast ve sınav hazırlığı, A1'den C1'e.",ar:"دروس عن مواقف حقيقية مثل التقديم على عمل والطبيب والدوائر الرسمية. بالإضافة إلى مدرّب المفردات والبودكاست والتحضير للامتحانات، من A1 إلى C1.",fr:"Des leçons sur des situations réelles comme la candidature, le médecin et l'administration. Avec entraîneur de vocabulaire, podcast et préparation aux examens, de A1 à C1.",it:"Lezioni su situazioni reali come candidature, medico e uffici pubblici. In più allenatore di vocaboli, podcast e preparazione agli esami, dall'A1 al C1.",uk:"Уроки про реальні ситуації: співбесіда, лікар, установи. Плюс тренажер слів, подкаст і підготовка до іспитів, від A1 до C1.",zh:"围绕真实场景的课程，比如求职、看医生和办手续。另有单词训练、播客和考试准备，从 A1 到 C1。",fa:"درس‌هایی درباره موقعیت‌های واقعی مثل درخواست کار، دکتر و اداره‌ها. به‌علاوه تمرین واژگان، پادکست و آمادگی آزمون، از A1 تا C1."},
    nx17:{en:"Your speaking partner for in between. Just start talking, she listens and answers.",es:"Tu compañera de conversación para entre clases. Empiezas a hablar, ella escucha y responde.",ru:"Твоя собеседница между занятиями. Просто начинай говорить, она слушает и отвечает.",tr:"Arada konuşma partnerin. Konuşmaya başla, o dinler ve cevap verir.",ar:"شريكتك في المحادثة بين الجلسات. ابدأ الكلام فقط، وهي تستمع وتجيب.",fr:"Ta partenaire de conversation entre deux séances. Tu commences à parler, elle écoute et répond.",it:"La tua compagna di conversazione per i momenti liberi. Inizi a parlare, lei ascolta e risponde.",uk:"Твоя співрозмовниця між заняттями. Просто починай говорити, вона слухає й відповідає.",zh:"课余时间的口语伙伴。你开口说，她会听并回答。",fa:"هم‌صحبت تو برای بین جلسه‌ها. فقط شروع کن به حرف زدن، او گوش می‌دهد و جواب می‌دهد."},
    nx18:{en:"A small team. After a few lessons you'll know everyone by name.",es:"Un equipo pequeño. Tras unas clases conocerás a todos por su nombre.",ru:"Небольшая команда. Через несколько уроков ты знаешь всех по имени.",tr:"Küçük bir ekip. Birkaç dersten sonra herkesi adıyla tanırsın.",ar:"فريق صغير. بعد بضعة دروس ستعرف الجميع بأسمائهم.",fr:"Une petite équipe. Après quelques séances, tu connais tout le monde par son prénom.",it:"Un piccolo team. Dopo qualche lezione conosci tutti per nome.",uk:"Невелика команда. Після кількох уроків ти знаєш усіх на ім'я.",zh:"一个小团队。上几节课后，你就能叫出每个人的名字。",fa:"یک تیم کوچک. بعد از چند جلسه همه را به اسم می‌شناسی."},
    nx19:{en:"cheerful and entertaining",es:"alegre y divertida",ru:"жизнерадостная и весёлая",tr:"neşeli ve eğlenceli",ar:"مرحة ومسلّية",fr:"joyeuse et divertissante",it:"solare e divertente",uk:"життєрадісна й весела",zh:"开朗又有趣",fa:"سرزنده و سرگرم‌کننده"},
    nx20:{en:"new on the team",es:"nueva en el equipo",ru:"новенькая в команде",tr:"ekipte yeni",ar:"جديدة في الفريق",fr:"nouvelle dans l'équipe",it:"nuova nel team",uk:"новенька в команді",zh:"团队新成员",fa:"تازه به تیم آمده"},
    nx21:{en:"Speaking club and learning platform",es:"Club de conversación y plataforma",ru:"Разговорный клуб и платформа",tr:"Konuşma kulübü ve öğrenme platformu",ar:"نادي المحادثة ومنصة التعلّم",fr:"Club de conversation et plateforme",it:"Club di conversazione e piattaforma",uk:"Розмовний клуб і платформа",zh:"口语俱乐部和学习平台",fa:"باشگاه مکالمه و پلتفرم یادگیری"},
    nx22:{en:"Join the speaking club as often as you like",es:"Ve al club tantas veces como quieras",ru:"Приходи в клуб сколько хочешь",tr:"Kulübe istediğin kadar katıl",ar:"احضر النادي كلما أردت",fr:"Viens au club aussi souvent que tu veux",it:"Vieni al club tutte le volte che vuoi",uk:"Приходь у клуб скільки хочеш",zh:"想来几次俱乐部就来几次",fa:"هر چقدر خواستی به باشگاه بیا"},
    nx23:{en:"30% cheaper for six months",es:"30 % más barato por seis meses",ru:"На 30 % дешевле за полгода",tr:"Altı aylıkta %30 daha ucuz",ar:"أرخص بنسبة 30 % لستة أشهر",fr:"30 % moins cher sur six mois",it:"30 % in meno con il semestre",uk:"На 30 % дешевше за пів року",zh:"半年付便宜 30%",fa:"در شش ماهه ۳۰٪ ارزان‌تر"},
    nx24:{en:"Compare all plans",es:"Comparar todas las tarifas",ru:"Сравнить все тарифы",tr:"Tüm planları karşılaştır",ar:"قارن جميع الباقات",fr:"Comparer toutes les formules",it:"Confronta tutte le tariffe",uk:"Порівняти всі тарифи",zh:"比较所有方案",fa:"مقایسه همه تعرفه‌ها"},
    nx25:{en:"Daily",es:"A diario",ru:"Ежедневно",tr:"Her gün",ar:"يوميًا",fr:"Chaque jour",it:"Ogni giorno",uk:"Щодня",zh:"每天",fa:"هر روز"},
    nx26:{en:"A member after the B2 exam",es:"Un miembro después del examen B2",ru:"Участница после экзамена B2",tr:"B2 sınavından sonra bir üye",ar:"عضو بعد امتحان B2",fr:"Un membre après l'examen B2",it:"Un membro dopo l'esame B2",uk:"Учасниця після іспиту B2",zh:"一位会员在 B2 考试之后",fa:"یک عضو بعد از آزمون B2"},
    nx27:{en:"Member",es:"Miembro",ru:"Участник",tr:"Üye",ar:"عضو",fr:"Membre",it:"Membro",uk:"Учасник",zh:"会员",fa:"عضو"},
    nx28:{en:"Speaking club",es:"Club",ru:"Клуб",tr:"Kulüp",ar:"النادي",fr:"Club",it:"Club",uk:"Клуб",zh:"俱乐部",fa:"باشگاه"},
    nx29:{en:"Reviews",es:"Opiniones",ru:"Отзывы",tr:"Yorumlar",ar:"آراء",fr:"Avis",it:"Recensioni",uk:"Відгуки",zh:"评价",fa:"نظرات"},
    nx30:{en:"Platform",es:"Plataforma",ru:"Платформа",tr:"Platform",ar:"المنصة",fr:"Plateforme",it:"Piattaforma",uk:"Платформа",zh:"平台",fa:"پلتفرم"}
  };
  var T = window.__I18N__;
  if (T) {
    for (var k in NX) T[k] = NX[k];
    /* Schlüssel, die ein Emoji vorne tragen (Schloss beim Schülerbereich, Zielscheibe usw.): Emoji weg */
    ['t007','nb13','t045','t167','nb15'].forEach(function(k){
      var e = T[k]; if (!e) return;
      for (var l in e) e[l] = String(e[l]).replace(/^[\s\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}️]+/u, '');
    });
    try {
      var l = localStorage.getItem('dow_lang') || document.documentElement.lang || 'de';
      if (window.setLang && l) window.setLang(l);
    } catch (e) {}
  }

  /* ---------- 2) Kauf-Knöpfe ---------- */
  function kaufStand(){
    var alt = document.getElementById('dprSprech');
    var txt = alt ? (alt.textContent || '').trim() : '';
    var testen = !alt || /kostenlos|free|gratis/i.test(txt) || txt === 'Sprechclub';
    document.querySelectorAll('.nx-fein-test').forEach(function(f){ f.hidden = !testen; });
    if (!testen && txt) {
      document.querySelectorAll('.nx-kauf').forEach(function(b){ b.textContent = txt.replace(/^[^\wÄÖÜäöü]+/u, ''); });
    }
  }
  window.nxKaufen = function(){
    if (typeof window.dprSprechclub === 'function') return window.dprSprechclub();
    if (typeof window.premiumKaufen === 'function') return window.premiumKaufen();
    if (typeof window.zuPreisen === 'function') return window.zuPreisen();
    location.href = '/preise.html';
  };
  window.nxTarife = function(){
    if (typeof window.zuPreisen === 'function') { window.zuPreisen(); return false; }
    location.href = '/preise.html'; return false;
  };

  /* ---------- 3) Videos, Bewegung, 3D ---------- */
  var ruhe = false, maus = false;
  try { ruhe = matchMedia('(prefers-reduced-motion: reduce)').matches; maus = matchMedia('(hover:hover) and (pointer:fine)').matches; } catch(e){}

  function videos(){
    document.querySelectorAll('.nx-vid').forEach(function(b){
      b.addEventListener('click', function(){
        if (b.classList.contains('nx-laeuft')) return;
        document.querySelectorAll('.nx-vid video').forEach(function(v){ v.pause(); });
        var v = document.createElement('video');
        v.src = b.getAttribute('data-src'); v.controls = true; v.playsInline = true; v.autoplay = true;
        v.setAttribute('poster', b.querySelector('img').getAttribute('src'));
        b.appendChild(v); b.classList.add('nx-laeuft');
        v.play().catch(function(){});
      });
    });
  }

  function einblenden(){
    var el = document.querySelectorAll('.nx-auf');
    if (!('IntersectionObserver' in window) || ruhe) { el.forEach(function(e){ e.classList.add('nx-da'); }); return; }
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('nx-da'); io.unobserve(e.target); } });
    }, { threshold: .12 });
    el.forEach(function(e){ io.observe(e); });
    setTimeout(function(){ el.forEach(function(e){ e.classList.add('nx-da'); }); }, 15000);
  }

  function kippen(){
    var ziele = document.querySelectorAll('.nx-vid, .nx-foto, .nx-preis');
    ziele.forEach(function(el){ el.classList.add('nx-kipp'); });
    if (!maus || ruhe) return;
    ziele.forEach(function(el){
      var stark = el.classList.contains('nx-preis') ? 4 : 10;
      el.addEventListener('pointermove', function(e){
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.transform = 'perspective(900px) rotateY(' + ((x - .5) * stark) + 'deg) rotateX(' + ((.5 - y) * stark) + 'deg) translateZ(10px)';
        el.style.setProperty('--gx', (x * 100) + '%'); el.style.setProperty('--gy', (y * 100) + '%');
      });
      el.addEventListener('pointerleave', function(){ el.style.transform = ''; });
    });
    var hero = document.querySelector('.nx-hero'), hb = document.querySelector('.nx-hero-bild'), hw = document.querySelector('.nx-hero .nx-wrap');
    if (hero && hb && hw) hero.addEventListener('pointermove', function(e){
      var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      hb.style.transform = 'translate3d(' + (x * -24) + 'px,' + (y * -16) + 'px,0)';
      hw.style.transform = 'translate3d(' + (x * 10) + 'px,' + (y * 6) + 'px,0)';
    });
  }

  function scrollen(){
    var nav = document.getElementById('nav'), pr = document.querySelector('.nx-produkt'), bild = document.querySelector('.nx-hero-bild img');
    function tick(){
      if (nav) nav.classList.toggle('nx-fest', (window.scrollY || 0) > 40);
      if (ruhe) return;
      if (pr) {
        var r = pr.getBoundingClientRect(), t = Math.min(1, Math.max(0, 1 - (r.top - innerHeight * .15) / (innerHeight * .75)));
        pr.style.setProperty('--rx', (20 * (1 - t)).toFixed(2) + 'deg');
        pr.style.setProperty('--sc', (.92 + .08 * t).toFixed(3));
      }
      if (bild && scrollY < innerHeight) bild.style.translate = '0 ' + (scrollY * .2) + 'px';
    }
    addEventListener('scroll', tick, { passive: true }); tick();
  }

  function los(){ kaufStand(); videos(); einblenden(); kippen(); scrollen(); setTimeout(kaufStand, 1200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
})();
