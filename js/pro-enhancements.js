/* MBARK LAHNOUD PORTFOLIO — Pro motion & interaction layer (vanilla JS, no dependencies) */
(function () {
  'use strict';
  const root = document.body.dataset.root || '';
  const page = document.body.dataset.page || 'home';
  const lang = () => (window.PortfolioLanguage && window.PortfolioLanguage.current) || document.documentElement.lang || 'fr';
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia && window.matchMedia('(pointer:fine)').matches;
  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];

  const COPY = {
    fr: {
      toolsTitle: 'Mon environnement technique', toolsLead: 'Des langages, des outils et des technologies explorés dans ma formation et mes projets.',
      workflowTitle: 'Une méthode simple : comprendre, construire, améliorer', workflowLead: 'Une approche progressive qui transforme une idée en une solution testable.',
      steps: [ ['01','Comprendre','Clarifier le besoin, le contexte et le résultat attendu.'], ['02','Structurer','Découper le travail en étapes et choisir les outils adaptés.'], ['03','Développer','Construire une première version claire et utilisable.'], ['04','Tester & améliorer','Vérifier le comportement, corriger et faire évoluer.'] ],
      aboutTitle: 'Apprendre par la pratique', aboutLead: 'Une progression construite autour de projets, d’essais et de retours concrets.',
      aboutCards: [ ['Mobile natif','Explorer les interfaces Android, les composants et les interactions en Kotlin.'], ['Web & interfaces','Mettre en pratique HTML, CSS et JavaScript pour créer des expériences accessibles.'], ['Réseau & objets connectés','Découvrir les échanges sur réseau local et les principes de suivi par capteur.'] ],
      softTitle: 'Repères personnels et professionnels', softLead: 'Des qualités mentionnées dans mon CV et des compétences transversales développées au fil des expériences.',
      soft: [ ['Organisation','Préparer et structurer les tâches.'], ['Sérieux','Travailler avec attention et régularité.'], ['Esprit d’équipe','Participer à une réalisation collective.'], ['Dynamisme','Rester actif et m’adapter aux besoins.'] ],
      projectMethodTitle: 'Démarche de réalisation', projectMethodLead: 'Chaque projet met l’accent sur un objectif différent : logique, apprentissage, communication ou innovation.',
      detailLabel: 'Explorer les points clés', techTitle: 'Technologies & outils', clickHint: 'Sélectionner une technologie pour afficher son rôle.',
      learnMore: 'Voir le rôle', close: 'Fermer', related: 'Voir le projet', copy: 'Copier', copied: 'Copié !',
      role: 'Rôle dans mon parcours', noClaim: 'Repère de technologie — niveau indicatif, pas une certification.',
      modalDescriptions: {
        'Kotlin':'Langage utilisé pour les exercices et projets de développement Android et desktop.',
        'Android':'Plateforme ciblée pour apprendre à concevoir des applications mobiles natives.',
        'Android Studio':'Environnement utilisé pour développer et tester les projets Android.',
        'XML':'Format utilisé pour décrire les interfaces des activités Android en Views.',
        'ViewBinding':'Mécanisme Android qui facilite l’accès typé aux vues définies dans les fichiers XML.',
        'Intents & Bundle':'Concepts Android utilisés pour naviguer entre écrans et transmettre des données.',
        'Jetpack Compose':'Boîte à outils déclarative d’interface Android explorée dans le parcours.',
        'Compose Desktop':'Technologie d’interface utilisée pour le projet desktop de jeu en réseau.',
        'HTML':'Langage de structure des pages Web.', 'CSS':'Langage de présentation et de mise en page des interfaces Web.',
        'JavaScript':'Langage utilisé pour rendre les pages Web interactives.', 'Dart':'Langage travaillé à travers le projet Dart CrossWords Game.',
        'PHP':'Technologie backend étudiée dans le parcours de développement Web.', 'SQL':'Langage de requête utilisé pour aborder les bases de données.',
        'Git & GitHub':'Outils de suivi des versions et d’hébergement des dépôts de projets.', 'VS Code':'Éditeur utilisé pour coder et organiser des projets.',
        'Word & PowerPoint':'Outils bureautiques utilisés pour préparer des documents et présentations.',
        'ESP32':'Microcontrôleur envisagé comme base du boîtier SamakTrack.', 'DS18B20':'Capteur de température étanche prévu dans le prototype SamakTrack.',
        'Wi-Fi':'Connexion sans fil prévue pour la transmission des données du prototype.', 'TCP / UDP':'Protocoles étudiés dans le contexte d’une architecture de jeu en réseau local.'
      },
      projectExtra: {
        'dev102-memory-game': {label:'Jeu de mémoire', objective:'Associer les cartes identiques en mémorisant leur emplacement.', blocks:[['Observation','Retourner des cartes et observer les symboles visibles.'],['Mémorisation','Retenir les positions pour retrouver les paires.'],['Interaction','Suivre une mécanique de jeu simple et accessible.']], flow:['Afficher les cartes','Choisir une paire','Comparer les symboles','Continuer la partie']},
        'dart-crosswords': {label:'Apprentissage par le jeu', objective:'Renforcer le vocabulaire et les notions de programmation Dart grâce aux mots croisés.', blocks:[['Définitions','Lire les indices et comprendre les notions.'],['Grille','Associer les réponses aux cases correspondantes.'],['Révision','Mémoriser les termes techniques en jouant.']], flow:['Lire un indice','Réfléchir au terme','Compléter la grille','Réviser le vocabulaire']},
        'jeu-de-devinette': {label:'Architecture client-serveur', objective:'Mettre en pratique les échanges entre un ordinateur serveur et plusieurs clients sur un réseau local.', blocks:[['Serveur','Coordonne la session et les échanges du jeu.'],['TCP','Transporte les messages de jeu entre clients et serveur.'],['UDP broadcast','Aide les clients à découvrir le serveur sur le réseau local.']], flow:['Démarrer le serveur','Détecter sur le LAN','Connecter les clients','Échanger les messages']},
        'samaktrack': {label:'Concept de traçabilité Blue Tech', objective:'Imaginer un boîtier réutilisable et une application pour suivre les conditions de transport des produits de la pêche.', blocks:[['Mesure','Le DS18B20 est prévu pour relever la température.'],['Transmission','L’ESP32 et le Wi-Fi font partie de l’architecture envisagée.'],['Consultation','L’application doit afficher les données et leur historique.']], flow:['Boîtier réutilisable','Mesure de température','Transmission des données','Consultation dans l’application']},
        'talo3bat-av11': {label:'Jeu Android · notions AV11', objective:'Utiliser un jeu natif pour mettre en pratique des notions Android liées aux interactions avec l’écran et l’appareil.', blocks:[['Touches & gestes','Gestion des événements tactiles, des touches et des interactions multi-touch.'],['Capteurs & état du téléphone','Exploration des capteurs et des informations liées à l’état de l’appareil.'],['Interface & logique','Coordination des écrans XML, de la logique Kotlin et des retours visuels pendant la partie.']], flow:['Initialiser l’interface','Détecter les interactions','Exploiter les informations de l’appareil','Afficher le retour de jeu']}
      }
    },
    en: {
      toolsTitle:'My technical environment', toolsLead:'Languages, tools and technologies explored through my studies and projects.',
      workflowTitle:'A simple method: understand, build, improve', workflowLead:'A progressive approach that turns an idea into something testable.',
      steps:[['01','Understand','Clarify the need, context and expected outcome.'],['02','Structure','Break the work into steps and select suitable tools.'],['03','Develop','Build a clear and usable first version.'],['04','Test & improve','Check behaviour, fix issues and iterate.']],
      aboutTitle:'Learning through practice', aboutLead:'Progress shaped by projects, experimentation and practical feedback.',
      aboutCards:[['Native mobile','Explore Android interfaces, components and Kotlin interactions.'],['Web & interfaces','Use HTML, CSS and JavaScript to build accessible experiences.'],['Networking & connected devices','Explore local-network communication and sensor-based tracking concepts.']],
      softTitle:'Personal and professional strengths', softLead:'Qualities mentioned in my CV and transferable skills developed through experience.',
      soft:[['Organization','Prepare and structure tasks.'],['Seriousness','Work with care and consistency.'],['Team spirit','Contribute to collaborative work.'],['Dynamism','Stay active and adapt to needs.']],
      projectMethodTitle:'Project approach', projectMethodLead:'Each project highlights a different objective: logic, learning, communication or innovation.',
      detailLabel:'Explore key points', techTitle:'Technologies & tools', clickHint:'Select a technology to see its role.', learnMore:'Explore role', close:'Close', copy:'Copy', copied:'Copied!', role:'Role in my learning path', noClaim:'Technology reference — indicative level, not a certification.',
      modalDescriptions:{'Kotlin':'Language used for Android and desktop development exercises and projects.','Android':'Platform targeted while learning to build native mobile applications.','Android Studio':'Environment used to develop and test Android projects.','XML':'Format used to describe Android Views activity interfaces.','ViewBinding':'Android mechanism that provides typed access to views declared in XML.','Intents & Bundle':'Android concepts used to navigate between screens and pass data.','Jetpack Compose':'Declarative UI toolkit explored during my learning path.','Compose Desktop':'UI technology used for the desktop local-network game project.','HTML':'Markup language used to structure Web pages.','CSS':'Style language used to design Web interfaces.','JavaScript':'Language used to make Web pages interactive.','Dart':'Language practiced through the Dart CrossWords Game project.','PHP':'Backend technology studied as part of Web development.','SQL':'Query language used to learn database fundamentals.','Git & GitHub':'Tools for version control and hosting project repositories.','VS Code':'Editor used to write code and organize projects.','Word & PowerPoint':'Office tools used to prepare documents and presentations.','ESP32':'Microcontroller planned as the basis of the SamakTrack device.','DS18B20':'Waterproof temperature sensor planned for the SamakTrack prototype.','Wi-Fi':'Wireless connection planned for prototype data transmission.','TCP / UDP':'Protocols explored in the local-network game architecture.'},
      projectExtra:{'dev102-memory-game':{label:'Memory game',objective:'Match identical cards by remembering where they are located.',blocks:[['Observation','Flip cards and observe the visible symbols.'],['Memory','Remember positions to find matching pairs.'],['Interaction','Use a simple and accessible game mechanic.']],flow:['Display cards','Choose a pair','Compare symbols','Continue playing']},'dart-crosswords':{label:'Learning through play',objective:'Strengthen Dart programming vocabulary and concepts through crossword puzzles.',blocks:[['Clues','Read hints and understand concepts.'],['Grid','Match answers to the corresponding cells.'],['Revision','Remember technical terms while playing.']],flow:['Read a clue','Think of a term','Fill the grid','Review vocabulary']},'jeu-de-devinette':{label:'Client-server architecture',objective:'Practice communication between a server computer and multiple clients on a local network.',blocks:[['Server','Coordinates the session and game exchanges.'],['TCP','Carries game messages between clients and server.'],['UDP broadcast','Helps clients discover the server on the local network.']],flow:['Start server','Discover on LAN','Connect clients','Exchange messages']},'samaktrack':{label:'Blue Tech traceability concept',objective:'Design a reusable device and an app to monitor fish-transport conditions.',blocks:[['Measurement','The DS18B20 is planned to read temperature.'],['Transmission','ESP32 and Wi-Fi are part of the proposed architecture.'],['Review','The app is intended to display data and history.']],flow:['Reusable box','Temperature reading','Data transmission','View in app']},'talo3bat-av11':{label:'Android game · AV11 concepts',objective:'Use a native game to practise Android concepts related to screen interaction and device capabilities.',blocks:[['Keys & gestures','Handling touch events, key input and multi-touch interactions.'],['Sensors & phone state','Exploring sensors and information related to the device state.'],['Interface & game logic','Coordinating XML screens, Kotlin logic and visual feedback during play.']],flow:['Initialize the interface','Detect interactions','Use device information','Display game feedback']}}
    },
    ar: {
      toolsTitle:'بيئتي التقنية', toolsLead:'لغات وأدوات وتقنيات أتعرف عليها من خلال التكوين والمشاريع.',
      workflowTitle:'منهجية بسيطة: الفهم، البناء، التحسين', workflowLead:'خطوات تدريجية لتحويل الفكرة إلى حل قابل للتجربة.',
      steps:[['01','الفهم','تحديد الحاجة والسياق والنتيجة المطلوبة.'],['02','التنظيم','تقسيم العمل إلى مراحل واختيار الأدوات المناسبة.'],['03','التطوير','إنشاء نسخة أولية واضحة وقابلة للاستخدام.'],['04','الاختبار والتحسين','التحقق من السلوك وتصحيح الأخطاء والتطوير.']],
      aboutTitle:'التعلم من خلال التطبيق', aboutLead:'تطور يعتمد على المشاريع والتجربة والملاحظات العملية.',
      aboutCards:[['تطبيقات الهاتف','استكشاف واجهات أندرويد ومكوناته والتفاعلات باستخدام Kotlin.'],['الويب والواجهات','استخدام HTML وCSS وJavaScript لبناء تجارب واضحة.'],['الشبكات والأجهزة المتصلة','اكتشاف الاتصال عبر الشبكة المحلية ومفاهيم التتبع بالحساسات.']],
      softTitle:'مؤهلات شخصية ومهنية', softLead:'صفات مذكورة في سيرتي الذاتية ومهارات قابلة للنقل تطورت عبر التجارب.',
      soft:[['التنظيم','تحضير المهام وتنظيمها.'],['الجدية','العمل بعناية وانتظام.'],['روح الفريق','المساهمة في العمل الجماعي.'],['الحيوية','الحفاظ على النشاط والتكيف مع الاحتياجات.']],
      projectMethodTitle:'منهجية إنجاز المشاريع', projectMethodLead:'يركز كل مشروع على هدف مختلف: المنطق أو التعلم أو التواصل أو الابتكار.',
      detailLabel:'استكشف النقاط الرئيسية', techTitle:'التقنيات والأدوات', clickHint:'اختر تقنية لمعرفة دورها.', learnMore:'عرض الدور', close:'إغلاق', copy:'نسخ', copied:'تم النسخ!', role:'دورها في مساري التعليمي', noClaim:'معلومة تقنية — مستوى تقريبي وليس شهادة.',
      modalDescriptions:{'Kotlin':'لغة استُخدمت في تمارين ومشاريع تطوير تطبيقات أندرويد والحاسوب.','Android':'منصة أتعلم من خلالها بناء تطبيقات الهاتف الأصلية.','Android Studio':'بيئة تطوير واستعمال لاختبار مشاريع أندرويد.','XML':'صيغة لوصف واجهات Android Views.','ViewBinding':'آلية في أندرويد لتسهيل الوصول المنظم إلى عناصر الواجهة المعرفة في XML.','Intents & Bundle':'مفاهيم أندرويد للتنقل بين الشاشات وتمرير البيانات.','Jetpack Compose':'أدوات واجهات تصريحية أتعرف عليها خلال التكوين.','Compose Desktop':'تقنية واجهات استُخدمت في مشروع لعبة الحاسوب عبر الشبكة المحلية.','HTML':'لغة بناء هيكل صفحات الويب.','CSS':'لغة تنسيق وتصميم واجهات الويب.','JavaScript':'لغة لإضافة التفاعل إلى صفحات الويب.','Dart':'لغة تمت ممارستها عبر مشروع Dart CrossWords Game.','PHP':'تقنية للواجهة الخلفية تمت دراستها ضمن تطوير الويب.','SQL':'لغة استعلام للتعرف على أساسيات قواعد البيانات.','Git & GitHub':'أدوات لتتبع الإصدارات واستضافة مستودعات المشاريع.','VS Code':'محرر لكتابة وتنظيم الشيفرة.','Word & PowerPoint':'أدوات مكتبية لإعداد المستندات والعروض.','ESP32':'متحكم دقيق مقترح كأساس لصندوق SamakTrack.','DS18B20':'حساس حرارة مقاوم للماء مقترح في نموذج SamakTrack.','Wi-Fi':'اتصال لاسلكي مقترح لنقل بيانات النموذج.','TCP / UDP':'بروتوكولات تمت دراستها ضمن لعبة تعمل على شبكة محلية.'},
      projectExtra:{'dev102-memory-game':{label:'لعبة الذاكرة',objective:'مطابقة البطاقات المتشابهة عبر تذكر أماكنها.',blocks:[['الملاحظة','قلب البطاقات وملاحظة الرموز الظاهرة.'],['التذكر','حفظ المواقع للعثور على الأزواج المتطابقة.'],['التفاعل','استخدام آلية لعب بسيطة وواضحة.']],flow:['عرض البطاقات','اختيار زوج','مقارنة الرموز','متابعة اللعب']},'dart-crosswords':{label:'التعلم باللعب',objective:'تعزيز مفردات ومفاهيم لغة Dart من خلال الكلمات المتقاطعة.',blocks:[['التعريفات','قراءة التلميحات وفهم المفاهيم.'],['الشبكة','ربط الإجابات بالخانات المناسبة.'],['المراجعة','تذكر المصطلحات التقنية أثناء اللعب.']],flow:['قراءة تلميح','التفكير في المصطلح','ملء الشبكة','مراجعة المفردات']},'jeu-de-devinette':{label:'بنية العميل والخادم',objective:'تطبيق التواصل بين حاسوب خادم وعدة عملاء على شبكة محلية.',blocks:[['الخادم','ينسق الجلسة وتبادلات اللعبة.'],['TCP','ينقل رسائل اللعبة بين العملاء والخادم.'],['UDP broadcast','يساعد العملاء على اكتشاف الخادم في الشبكة المحلية.']],flow:['تشغيل الخادم','اكتشافه محلياً','ربط العملاء','تبادل الرسائل']},'samaktrack':{label:'مفهوم تتبع Blue Tech',objective:'تصور صندوق قابل لإعادة الاستخدام وتطبيق لمراقبة ظروف نقل منتجات الصيد.',blocks:[['القياس','من المخطط استخدام DS18B20 لقياس الحرارة.'],['الإرسال','يشكل ESP32 وWi-Fi جزءاً من البنية المقترحة.'],['العرض','من المخطط أن يعرض التطبيق البيانات وسجلها.']],flow:['صندوق قابل لإعادة الاستخدام','قياس الحرارة','إرسال البيانات','عرضها في التطبيق']},'talo3bat-av11':{label:'لعبة أندرويد · مفاهيم AV11',objective:'استخدام لعبة أصلية لتطبيق مفاهيم أندرويد المرتبطة بالتفاعل مع الشاشة وإمكانات الجهاز.',blocks:[['الأزرار والإيماءات','إدارة اللمس والأزرار والتفاعلات متعددة اللمس.'],['المستشعرات وحالة الهاتف','استكشاف المستشعرات والمعلومات المرتبطة بحالة الجهاز.'],['الواجهة ومنطق اللعبة','تنسيق شاشات XML ومنطق Kotlin والتغذية البصرية أثناء اللعب.']],flow:['تهيئة الواجهة','اكتشاف التفاعلات','استخدام معلومات الجهاز','عرض نتيجة اللعب']}}
    }
  };

  const TOOLSET = [
    ['Kotlin','kotlin'],['Android','android'],['Android Studio','android-studio'],['XML','xml'],['ViewBinding','viewbinding'],['Jetpack Compose','jetpack-compose'],['Compose Desktop','compose-desktop'],
    ['HTML','html5'],['CSS','css3'],['JavaScript','javascript'],['Dart','dart'],['PHP','php'],['SQL','sql'],['Git','git'],['GitHub','github'],['VS Code','vscode'],['Word','word'],['PowerPoint','powerpoint'],['ESP32','esp32'],['DS18B20','ds18b20'],['Wi-Fi','wifi'],['TCP / UDP','tcp']
  ];
  const COPY_BY_LANG = () => COPY[lang()] || COPY.fr;
  const icon = (slug, cls='tech-logo') => {
    const keyBySlug = {kotlin:'Kotlin','android-studio':'Android Studio',android:'Android Studio',xml:'XML',html5:'HTML5',css3:'CSS3',javascript:'JavaScript',php:'PHP',git:'Git & GitHub',github:'Git & GitHub',vscode:'Visual Studio Code',word:'Microsoft Word',powerpoint:'Microsoft PowerPoint',python:'Python',react:'React.js',laravel:'Laravel',firebase:'Firebase',sqlite:'SQLite',mysql:'MySQL',figma:'Figma',cmd:'Terminal / CMD'};
    const supplied = window.PortfolioMedia && window.PortfolioMedia.logos && window.PortfolioMedia.logos[keyBySlug[slug]];
    const src = supplied ? `${root}${supplied}` : `${root}assets/icons/technologies/${slug}.svg`;
    return `<img class="${cls}" src="${src}" alt="" loading="lazy" decoding="async">`;
  };
  const card = (symbol,title,body,extra='') => `<article class="pro-info-card pro-3d-card" data-pro-reveal><div class="pro-info-symbol">${symbol}</div><h3>${title}</h3><p>${body}</p>${extra}</article>`;
  const section = (kicker,title,lead,content,cls='') => `<section class="pro-section ${cls}" data-pro-generated><div class="container"><div class="pro-section-head" data-pro-reveal><span class="pro-kicker">${kicker}</span><h2>${title}</h2><p>${lead}</p></div>${content}</div></section>`;

  function techWall() {
    const c=COPY_BY_LANG();
    return section('TOOLKIT',c.toolsTitle,c.toolsLead,`<div class="pro-tech-wall">${TOOLSET.map(([name,slug],i)=>`<button type="button" class="pro-tech-tile pro-3d-card" data-tech="${name}" data-pro-reveal style="--tile-index:${i}">${icon(slug)}<span>${name}</span><i aria-hidden="true">↗</i></button>`).join('')}</div><p class="pro-hint">${c.clickHint}</p>`,'pro-tool-section');
  }
  function techTicker() {
    const marks=TOOLSET.slice(0,16);
    const render=()=>marks.map(([name,slug])=>`<span class="pro-marquee-item">${icon(slug,'pro-marquee-logo')}<b>${name}</b></span>`).join('');
    return `<div class="pro-tech-marquee" data-pro-generated aria-label="${lang()==='fr'?'Technologies explorées':lang()==='en'?'Technologies explored':'التقنيات المستكشفة'}"><div class="pro-marquee-track" aria-hidden="true">${render()}${render()}</div></div>`;
  }
  function workflow() {
    const c=COPY_BY_LANG();
    return section('PROCESS',c.workflowTitle,c.workflowLead,`<div class="pro-process-grid">${c.steps.map(([n,t,d],i)=>card(`<b>${n}</b>`,t,d,`<span class="pro-process-line" aria-hidden="true">${i===3?'✓':'→'}</span>`)).join('')}</div>`,'pro-process-section');
  }
  function aboutMore() {
    const c=COPY_BY_LANG();
    return section('APPROACH',c.aboutTitle,c.aboutLead,`<div class="pro-three-grid">${c.aboutCards.map((x,i)=>card(['▣','⌘','⌁'][i],x[0],x[1])).join('')}</div>`,'pro-about-extra');
  }
  function softMore() {
    const c=COPY_BY_LANG();
    return section('PROFILE',c.softTitle,c.softLead,`<div class="pro-soft-grid">${c.soft.map((x,i)=>`<div class="pro-soft-item" data-pro-reveal><span class="pro-soft-index">0${i+1}</span><div><h3>${x[0]}</h3><p>${x[1]}</p></div><span class="pro-soft-check">✦</span></div>`).join('')}</div>`,'pro-soft-section');
  }
  function projectApproach() {
    const c=COPY_BY_LANG();
    return section('HOW I BUILD',c.projectMethodTitle,c.projectMethodLead,`<div class="pro-process-grid pro-process-mini">${c.steps.map(([n,t,d])=>card(`<b>${n}</b>`,t,d)).join('')}</div>`,'pro-project-method');
  }
  function projectExtra() {
    const id=document.body.dataset.project||'';
    const c=COPY_BY_LANG(); const data=c.projectExtra[id]; if(!data)return '';
    return section(data.label,data.objective,c.detailLabel,`<div class="pro-feature-grid">${data.blocks.map((b,i)=>card(['◎','⌁','◈'][i],b[0],b[1])).join('')}</div><div class="pro-flow"><h3>${lang()==='ar'?'تسلسل العمل':lang()==='en'?'Concept flow':'Déroulement conceptuel'}</h3><div class="pro-flow-steps">${data.flow.map((x,i)=>`<div class="pro-flow-step" data-pro-reveal><span>0${i+1}</span><strong>${x}</strong></div>`).join('')}</div></div>`,'pro-project-extra');
  }
  function techSlug(name) {
    const n=name.toLowerCase();
    if(n.includes('kotlin'))return 'kotlin'; if(n.includes('android studio'))return 'android-studio'; if(n.includes('android'))return 'android';
    if(n.includes('xml'))return 'xml'; if(n.includes('viewbinding')||n.includes('intents'))return 'viewbinding'; if(n.includes('compose desktop'))return 'compose-desktop'; if(n.includes('compose'))return 'jetpack-compose';
    if(n.includes('html'))return 'html5'; if(n==='css'||n.includes('css'))return 'css3'; if(n.includes('javascript'))return 'javascript'; if(n.includes('dart'))return 'dart'; if(n.includes('php'))return 'php'; if(n.includes('sql'))return 'sql'; if(n.includes('git'))return 'git'; if(n.includes('github'))return 'github'; if(n.includes('vs code'))return 'vscode'; if(n.includes('esp32'))return 'esp32'; if(n.includes('ds18'))return 'ds18b20'; if(n.includes('wi-fi')||n.includes('wifi'))return 'wifi'; if(n.includes('tcp')||n.includes('udp'))return 'tcp'; if(n.includes('word'))return 'word'; if(n.includes('powerpoint'))return 'powerpoint'; return 'xml';
  }
  function projectArt(id) {
    const arts={
      'dev102-memory-game':`<div class="art-memory"><span>✦</span><span>◈</span><span>✦</span><span>◇</span><span>◈</span><span>◇</span></div>`,
      'dart-crosswords':`<div class="art-crossword">${Array.from({length:25},(_,i)=>`<i class="${[0,4,6,7,8,12,16,18,20,21,22,24].includes(i)?'filled':''}">${[6,8,12,18].includes(i)?'D':''}</i>`).join('')}</div>`,
      'jeu-de-devinette':`<div class="art-network"><div class="art-server"><b>SERVER</b><small>Kotlin · TCP</small></div><i></i><div class="art-clients"><span>CLIENT 01</span><span>CLIENT 02</span><span>CLIENT 03</span></div></div>`,
      'samaktrack':`<div class="art-samak"><div class="art-device"><span>°C</span><b>4.2</b><small>TRACKING BOX</small></div><div class="art-wave"></div><div class="art-sensor">DS18B20</div></div>`,
      'talo3bat-av11':`<div class="art-phone"><div class="art-phone-top"></div><b>AV11</b><span>Quiz · Android</span><i>✓</i><i>?</i></div>`
    };
    return arts[id]||'<div class="art-generic">ML</div>';
  }
  function enhanceProjects() {
    $$('[data-project-card]').forEach((el)=>{
      const title=$('h3',el)?.textContent?.trim()||'';
      const id=el.querySelector('a[href*="projets/"]')?.getAttribute('href')?.split('/').pop()?.replace('.html','')||'';
      const visual=$('.project-visual',el);
      if(visual&&!$('.pro-art-overlay',visual)&&!$('.project-cover',visual)&&!visual.classList.contains('has-network-art')){visual.insertAdjacentHTML('beforeend',`<div class="pro-art-overlay">${projectArt(id)}</div><span class="pro-visual-orbit" aria-hidden="true"></span>`);}
      const body=$('.project-body',el);
      if(body&&!$('.pro-tech-mini',body)){
        const tags=$$('.tag',body).map(t=>t.textContent.trim()).filter(t=>/kotlin|android|xml|compose|tcp|udp|esp32|ds18|wi-?fi|dart|javascript|html|css|php|sql|git|vs code/i.test(t)).slice(0,4);
        if(tags.length){const mini=`<div class="pro-tech-mini" aria-label="Technologies">${tags.map(t=>`<span title="${t}">${icon(techSlug(t),'pro-mini-logo')}<small>${t}</small></span>`).join('')}</div>`;const actions=$('.project-actions',body);if(actions)actions.insertAdjacentHTML('beforebegin',mini);else body.insertAdjacentHTML('beforeend',mini)}
      }
      if(!el.dataset.proLinked){el.dataset.proLinked='1';el.setAttribute('tabindex','0');el.setAttribute('role','link');el.setAttribute('aria-label',`${title} — ${lang()==='fr'?'ouvrir le détail':lang()==='en'?'open details':'فتح التفاصيل'}`);el.classList.add('pro-clickable');}
    });
  }
  function enhanceSkills() {
    $$('[data-skill-group]').forEach(panel=>{
      $$('.skill-item',panel).forEach(item=>{
        const name=$('.skill-label span',item)?.textContent?.trim()||'';
        if(!name)return;
        if(!$('.pro-skill-logo',item)){
          const slug=techSlug(name);
          item.classList.add('pro-skill-interactive');
          item.insertAdjacentHTML('afterbegin',icon(slug,'pro-skill-logo'));
          item.dataset.tech=name;
          item.setAttribute('role','button');item.setAttribute('tabindex','0');
          item.setAttribute('aria-label',`${name} — ${COPY_BY_LANG().learnMore}`);
        }
      });
    });
  }
  function enhanceDetails() {
    const d=$('.detail-visual');
    if(d&&!$('.pro-art-overlay',d)&&!$('.detail-hero-image',d)&&!$('.detail-network-visual',d)){
      const id=document.body.dataset.project||'';
      d.insertAdjacentHTML('beforeend',`<div class="pro-art-overlay pro-detail-art">${projectArt(id)}</div><span class="pro-detail-orbit" aria-hidden="true"></span>`);
    }
    $$('.detail-panel').forEach((p,i)=>p.classList.add('pro-3d-card'));
    $$('.tag').forEach(t=>{t.classList.add('pro-tag-interactive');const name=t.textContent.trim();if(/kotlin|android|xml|compose|tcp|udp|esp32|ds18|wi-?fi|dart|javascript|html|css|php|sql|git|vs code|word|powerpoint/i.test(name)&&!$('.pro-tag-logo',t)){t.insertAdjacentHTML('afterbegin',icon(techSlug(name),'pro-tag-logo'));}});
  }
  function addPageExtras() {
    const main=$('#main-content'); if(!main)return;
    $$('[data-pro-generated]',main).forEach(el=>el.remove());
    if(page==='home'){
      // Keep the home page focused: no repeated technical toolkit here.
      main.insertAdjacentHTML('beforeend',workflow()+aboutMore());
    } else if(page==='about'){
      main.insertAdjacentHTML('beforeend',aboutMore()+softMore());
    } else if(page==='skills'){
      // The TOOLKIT / technical environment is intentionally exclusive to this page.
      main.insertAdjacentHTML('beforeend',techWall()+workflow());
    } else if(page==='projects'){
      main.insertAdjacentHTML('beforeend',projectApproach());
    } else if(page==='journey'){
      main.insertAdjacentHTML('beforeend',softMore()+workflow());
    } else if(page==='events'){
      main.insertAdjacentHTML('beforeend',aboutMore()+workflow());
    } else if(page==='contact'){
      main.insertAdjacentHTML('beforeend',softMore());
    } else if(page==='project'){
      main.insertAdjacentHTML('beforeend',projectExtra());
    }
  }
  function ensureGlobalUI() {
    if(!$('#pro-scroll-progress'))document.body.insertAdjacentHTML('afterbegin','<div id="pro-scroll-progress" aria-hidden="true"><span></span></div>');
    if(!$('#pro-ambient-canvas'))document.body.insertAdjacentHTML('afterbegin','<canvas id="pro-ambient-canvas" aria-hidden="true"></canvas>');
    if(!$('#pro-top-button'))document.body.insertAdjacentHTML('beforeend','<button id="pro-top-button" type="button">↑</button>');
    const topLabel=lang()==='fr'?'Retour en haut':lang()==='en'?'Back to top':'العودة إلى الأعلى';$('#pro-top-button').setAttribute('aria-label',topLabel);$('#pro-top-button').setAttribute('title',topLabel);
    if(!$('#pro-modal'))document.body.insertAdjacentHTML('beforeend','<div id="pro-modal" class="pro-modal" aria-hidden="true"><div class="pro-modal-backdrop" data-modal-close></div><section class="pro-modal-card" role="dialog" aria-modal="true" aria-labelledby="pro-modal-title"><button type="button" class="pro-modal-close" data-modal-close>×</button><div class="pro-modal-content"></div></section></div>');
    $('.pro-modal-close').setAttribute('aria-label',lang()==='fr'?'Fermer':lang()==='en'?'Close':'إغلاق');
  }
  function showModal(name,slug) {
    const c=COPY_BY_LANG(); const selected=$$('[data-tech]').find(item=>item.dataset.tech===name); const desc=selected?.dataset.techDescription||c.modalDescriptions[name]||c.noClaim;
    const modal=$('#pro-modal');if(!modal)return;
    const content=$('.pro-modal-content',modal);
    content.innerHTML=`${icon(slug,'pro-modal-logo')}<span class="pro-kicker">${c.role}</span><h2 id="pro-modal-title">${name}</h2><p>${desc}</p><small>${c.noClaim}</small>`;
    modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.classList.add('pro-modal-open');
    $('.pro-modal-close',modal)?.focus();
  }
  function hideModal() {const modal=$('#pro-modal');if(!modal)return;modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('pro-modal-open');}
  let raf=0, pointer={x:-1000,y:-1000};
  function initCanvas() {
    const canvas = $('#pro-ambient-canvas');
    if (!canvas || reduced || canvas.dataset.started === '1') return;
    canvas.dataset.started = '1';

    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let running = true;
    let frame = 0;
    let previousFrame = 0;
    let pointerX = -1000;
    let pointerY = -1000;

    // Large, soft colour clouds make the background visibly alive without
    // competing with text, screenshots or project cards.
    const clouds = [
      { x: .13, y: .22, radius: 300, vx: .000075, vy: .000040, hue: 'orange', phase: 0.2 },
      { x: .82, y: .25, radius: 265, vx: -.000060, vy: .000055, hue: 'blue', phase: 1.8 },
      { x: .62, y: .84, radius: 340, vx: -.000055, vy: -.000045, hue: 'orange', phase: 3.1 },
      { x: .35, y: .62, radius: 230, vx: .000045, vy: -.000060, hue: 'blue', phase: 4.4 }
    ];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.15 : 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 18 : Math.min(52, Math.max(28, Math.round(width / 27)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - .5) * .26,
        vy: (Math.random() - .5) * .26,
        radius: Math.random() * 1.35 + .65,
        phase: Math.random() * Math.PI * 2,
        blue: Math.random() < .22
      }));
    };

    const drawCloud = (cloud, orange, blue, light, time) => {
      cloud.x += cloud.vx * width;
      cloud.y += cloud.vy * height;
      cloud.phase += .003;
      if (cloud.x < -.22) cloud.x = 1.22;
      if (cloud.x > 1.22) cloud.x = -.22;
      if (cloud.y < -.22) cloud.y = 1.22;
      if (cloud.y > 1.22) cloud.y = -.22;

      const pulse = 1 + Math.sin(cloud.phase + time * .00012) * .045;
      const radius = cloud.radius * (width < 640 ? .72 : 1) * pulse;
      const x = cloud.x * width;
      const y = cloud.y * height;
      const tint = cloud.hue === 'orange' ? orange : blue;
      const core = light ? .105 : .14;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(${tint},${core})`);
      gradient.addColorStop(.34, `rgba(${tint},${core * .52})`);
      gradient.addColorStop(.72, `rgba(${tint},${core * .13})`);
      gradient.addColorStop(1, `rgba(${tint},0)`);
      ctx.fillStyle = gradient;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    };

    const draw = (time) => {
      if (!running) return;
      frame = requestAnimationFrame(draw);
      // Cap the decorative canvas at about 30 FPS to keep the portfolio light.
      if (time - previousFrame < 32) return;
      previousFrame = time;

      ctx.clearRect(0, 0, width, height);
      const light = document.documentElement.dataset.theme === 'light';
      const orange = light ? '204,85,0' : '230,96,0';
      const blue = light ? '89,133,174' : '105,164,211';

      clouds.forEach(cloud => drawCloud(cloud, orange, blue, light, time));

      particles.forEach((particle, index) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.phase += .014;
        if (particle.x < -8) particle.x = width + 8;
        if (particle.x > width + 8) particle.x = -8;
        if (particle.y < -8) particle.y = height + 8;
        if (particle.y > height + 8) particle.y = -8;

        const dx = pointerX - particle.x;
        const dy = pointerY - particle.y;
        const distanceToPointer = Math.hypot(dx, dy);
        if (distanceToPointer < 115 && distanceToPointer > 0) {
          particle.x -= dx / distanceToPointer * .10;
          particle.y -= dy / distanceToPointer * .10;
        }

        const tint = particle.blue ? blue : orange;
        const alpha = light ? .30 : .43;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius + Math.sin(particle.phase) * .3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${tint},${alpha})`;
        ctx.fill();

        for (let next = index + 1; next < particles.length; next++) {
          const other = particles[next];
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
          if (distance < 138) {
            const lineTint = particle.blue || other.blue ? blue : orange;
            const lineOpacity = (1 - distance / 138) * (light ? .085 : .13);
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(${lineTint},${lineOpacity})`;
            ctx.lineWidth = .8;
            ctx.stroke();
          }
        }
      });
    };

    resize();
    draw(0);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'mouse') {
        pointerX = event.clientX;
        pointerY = event.clientY;
      }
    }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frame);
      } else if (!running) {
        running = true;
        previousFrame = 0;
        frame = requestAnimationFrame(draw);
      }
    });
  }
  function updateScroll() {
    const doc=document.documentElement;const max=doc.scrollHeight-window.innerHeight;const progress=max>0?window.scrollY/max:0;
    const bar=$('#pro-scroll-progress span');if(bar)bar.style.transform=`scaleX(${Math.max(0,Math.min(1,progress))})`;
    const top=$('#pro-top-button');if(top)top.classList.toggle('is-visible',window.scrollY>420);
  }
  function attachEffects() {
    const tiltTargets=$$('.project-card,.focus-card,.skill-panel,.skill-tech-card,.tool-card,.soft-skill-card,.language-card,.event-card,.detail-panel,.pro-info-card,.pro-tech-tile,.pro-soft-item,.fact,.timeline-card');
    tiltTargets.forEach(el=>{
      if(el.dataset.proTilt==='1')return;el.dataset.proTilt='1';el.classList.add('pro-tilt');
      if(finePointer&&!reduced){el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--rx',`${-y*7}deg`);el.style.setProperty('--ry',`${x*8}deg`);el.style.setProperty('--shine-x',`${(x+.5)*100}%`);el.style.setProperty('--shine-y',`${(y+.5)*100}%`);el.classList.add('is-hovered');});el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg');el.classList.remove('is-hovered');});}
    });
    $$('.btn,.filter-btn,.icon-btn,.lang-btn,.menu-toggle,[data-copy-email]').forEach(el=>el.classList.add('pro-pressable'));
    if(finePointer&&!reduced){$$('.btn-primary,.btn-secondary').forEach(el=>{if(el.dataset.magnetic)return;el.dataset.magnetic='1';el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;el.style.transform=`translate3d(${dx*.055}px,${dy*.08}px,0) translateY(-2px)`;});el.addEventListener('pointerleave',()=>el.style.transform='');});}
    const obsTargets=$$('[data-pro-reveal],.reveal');
    if(reduced){obsTargets.forEach(el=>el.classList.add('is-visible'));}
    else if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target);}}),{threshold:.09,rootMargin:'0px 0px -35px 0px'});obsTargets.forEach(el=>{if(!el.classList.contains('is-visible'))io.observe(el);});}
    else obsTargets.forEach(el=>el.classList.add('is-visible'));
  }
  function bindGlobalEvents() {
    if(document.body.dataset.proEvents==='1')return;document.body.dataset.proEvents='1';
    window.addEventListener('scroll',()=>{updateScroll();if(!reduced){const y=Math.min(window.scrollY,900);const orb=$('.hero-orb');if(orb)orb.style.translate=`0 ${y*.10}px`;const photo=$('.hero-photo-wrap');if(photo&&window.innerWidth>700)photo.style.translate=`0 ${y*.035}px`; }},{passive:true});window.addEventListener('resize',updateScroll,{passive:true});updateScroll();
    if(finePointer&&!reduced){window.addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY;},{passive:true});}
    document.addEventListener('click',e=>{
      const close=e.target.closest('[data-modal-close]');if(close){hideModal();return;}
      const top=e.target.closest('#pro-top-button');if(top){window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});return;}
      const tech=e.target.closest('[data-tech]');if(tech){showModal(tech.dataset.tech,tech.classList.contains('pro-skill-interactive')?techSlug(tech.dataset.tech):tech.querySelector('.tech-logo')?.src?.split('/').pop()?.replace('.svg','')||techSlug(tech.dataset.tech));return;}
      const project=e.target.closest('[data-project-card]');if(project&&!e.target.closest('a,button')){const a=$('a[href*="projets/"]',project);if(a)window.location.href=a.href;return;}
      const item=e.target.closest('[data-project-card]');if(item&&!e.target.closest('a,button')){const a=$('a[href*="projets/"]',item);if(a)window.location.href=a.href;}
    });
    document.addEventListener('keydown',e=>{if(e.key==='Escape')hideModal();const p=e.target.closest('[data-project-card]');if(p&&(e.key==='Enter'||e.key===' ')){if(e.target===p){e.preventDefault();const a=$('a[href*="projets/"]',p);if(a)window.location.href=a.href;}}const s=e.target.closest('.pro-skill-interactive');if(s&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showModal(s.dataset.tech,techSlug(s.dataset.tech));}});
    document.addEventListener('click',e=>{const target=e.target.closest('.btn,.filter-btn,.pro-tech-tile,.pro-pressable');if(!target||reduced)return;const r=target.getBoundingClientRect();const spark=document.createElement('span');spark.className='pro-click-spark';spark.style.left=(e.clientX-r.left)+'px';spark.style.top=(e.clientY-r.top)+'px';target.appendChild(spark);setTimeout(()=>spark.remove(),650);});
  }
  function init() {
    ensureGlobalUI();addPageExtras();enhanceProjects();enhanceSkills();enhanceDetails();attachEffects();bindGlobalEvents();
    // Set all decorative SVGs and buttons to be announced appropriately without adding noise.
    $$('[data-tech]').forEach(el=>{if(!el.getAttribute('title'))el.setAttribute('title',`${el.dataset.tech} · ${COPY_BY_LANG().learnMore}`)});
    initCanvas();updateScroll();
  }
  window.MbarkProEffects={refresh:init,showTech:showModal};
  window.addEventListener('portfolio:language',()=>requestAnimationFrame(init));
  window.addEventListener('portfolio:theme',()=>{updateScroll();});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else requestAnimationFrame(init);
})();
