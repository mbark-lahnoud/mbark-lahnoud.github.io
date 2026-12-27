(function () {
  'use strict';
  const body = document.body;
  const root = body.dataset.root || '';
  const page = body.dataset.page || 'home';
  const projectId = body.dataset.project || '';
  const lang = () => (window.PortfolioLanguage && window.PortfolioLanguage.current) || document.documentElement.lang || 'fr';
  const get = () => window.PORTFOLIO_I18N[lang()];
  const common = () => get().common;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const url = path => root + path;
  const routeMap = { home:'index.html', projects:'projets.html', about:'about.html', skills:'competences.html', journey:'parcours.html', events:'evenements.html', contact:'contact.html' };
  const navKeys = ['home','projects','about','skills','journey','events','contact'];
  const media = window.PortfolioMedia || { logos:{}, projects:{}, timeline:{} };
  const projectGalleryMap = {
    'dev102-memory-game': [
      ['assets/images/projects/dev102-memory-screen.webp', 'DEV102 Memory Game — écran d’accueil et lancement'],
    ],
    'dart-crosswords': [
      ['assets/images/projects/dart-crosswords-screen.webp', 'Dart CrossWords Game — règles et préparation de la partie'],
    ],
    'jeu-de-devinette': [
      ['assets/images/projects/jeu-de-devinette/sprint-3.jpg', 'Jeu de Devinette — interface serveur, joueurs et journal'],
      ['assets/images/projects/jeu-de-devinette/sprint-0.jpg', 'Jeu de Devinette — première fenêtre desktop'],
      ['assets/images/projects/jeu-de-devinette/sprint-1.jpg', 'Jeu de Devinette — essais réseau dans le terminal'],
      ['assets/images/projects/jeu-de-devinette/sprint-2.jpg', 'Jeu de Devinette — interface graphique serveur et client'],
      ['assets/images/projects/jeu-de-devinette/sprint-4.jpg', 'Jeu de Devinette — configuration des tournois'],
      ['assets/images/projects/jeu-de-devinette/sprint-5.jpg', 'Jeu de Devinette — historique des tournois'],
      ['assets/images/projects/jeu-de-devinette/sprint-6.jpg', 'Jeu de Devinette — classement ELO'],
      ['assets/images/projects/jeu-de-devinette/sprint-7.jpg', 'Jeu de Devinette — interface joueur et retours de partie'],
      ['assets/images/projects/jeu-de-devinette/sprint-8.jpg', 'Jeu de Devinette — niveaux de difficulté et entraînement'],
    ],
    'samaktrack': [
      ['assets/images/projects/samaktrack-device-concept.webp', 'SamakTrack — concept de boîtier réutilisable'],
      ['assets/images/projects/samaktrack-fish-market.webp', 'SamakTrack — contexte de réception et de manutention des produits de pêche'],
      ['assets/images/projects/samaktrack-fishing-boat.webp', 'SamakTrack — contexte de transport depuis le bateau de pêche'],
    ],
    'talo3bat-av11': [
      ['assets/images/projects/talo3bat-av11-artwork.webp', 'TALO3BAT AV11 — visuel d’identité du jeu'],
    ],
    'spacerush': [
      ['assets/images/projects/spacerush-screen-1.webp', 'SpaceRush — hub de mission et préparation'],
      ['assets/images/projects/spacerush-screen-2.webp', 'SpaceRush — briefing de mission de survie Pack the Rocket'],
      ['assets/images/projects/spacerush-screen-3.webp', 'SpaceRush — déplacement et dépôt des ressources près de la fusée'],
      ['assets/images/projects/spacerush-screen-4.webp', 'SpaceRush — carte et repérage des éléments de mission'],
    ]
  };

  const projectStoryCopy = {
    'dev102-memory-game': {
      heading: {fr:'Entrer dans une partie de mémoire',en:'Starting a memory-game session',ar:'بدء جولة في لعبة الذاكرة'},
      intro: {fr:'Cette capture permet de comprendre le point d’entrée du jeu et les informations présentées au joueur avant de commencer.',en:'This screenshot explains the game entry point and the information shown before a player starts.',ar:'توضح هذه اللقطة نقطة الدخول إلى اللعبة والمعلومات التي تظهر للاعب قبل البدء.'},
      items: [{
        src:'assets/images/projects/dev102-memory-screen.webp', label:{fr:'ÉCRAN DU PROJET',en:'PROJECT SCREEN',ar:'واجهة المشروع'},
        title:{fr:'Préparer une partie individuelle',en:'Set up a solo round',ar:'الاستعداد لجولة فردية'},
        text:{fr:'L’écran présente le mode Solo, le champ de saisie du nom et l’action de lancement. Les indicateurs de temps, de score et de joueur donnent des repères dès le départ. Cette étape rend le parcours de démarrage lisible avant l’activité de mémorisation.',en:'The screen presents Solo mode, the player-name field and the start action. Time, score and player indicators provide context from the beginning. It makes the entry flow clear before the memory activity starts.',ar:'تعرض الواجهة وضع اللعب الفردي وحقل اسم اللاعب وزر البدء. كما توفر مؤشرات الوقت والنقاط واللاعب معلومات أساسية منذ البداية، قبل الانتقال إلى نشاط الذاكرة.'}
      }]
    },
    'dart-crosswords': {
      heading: {fr:'Comprendre le défi avant de remplir la grille',en:'Understand the challenge before filling the grid',ar:'فهم التحدي قبل ملء الشبكة'},
      intro: {fr:'La capture met en avant les règles et les aides disponibles : elle montre comment le jeu transforme le vocabulaire Dart en défi de réflexion.',en:'The screenshot highlights the rules and available hints, showing how Dart vocabulary is turned into a reasoning challenge.',ar:'تُبرز اللقطة القواعد ووسائل المساعدة، وتوضح كيف تتحول مفردات Dart إلى تحدٍ يعتمد على التفكير.'},
      items: [{
        src:'assets/images/projects/dart-crosswords-screen.webp', label:{fr:'ÉCRAN DU PROJET',en:'PROJECT SCREEN',ar:'واجهة المشروع'},
        title:{fr:'Un défi guidé par les définitions',en:'A clue-driven programming challenge',ar:'تحدٍ يعتمد على التعريفات'},
        text:{fr:'L’écran annonce 25 notions Dart réparties par difficulté, une durée de 10 minutes et une saisie du nom avant le départ. Le panneau de droite détaille les règles, la navigation dans la grille, la validation des réponses et les deux aides possibles. Il donne au joueur les informations nécessaires avant de commencer.',en:'The screen introduces 25 Dart concepts across difficulty levels, a 10-minute duration and a player-name field. The right panel explains the rules, grid navigation, answer validation and the two available hints. It prepares the player before the crossword activity begins.',ar:'تعرض الواجهة 25 مفهوماً من Dart موزعة حسب الصعوبة، ومدة 10 دقائق، وحقل اسم اللاعب. وتشرح اللوحة الجانبية قواعد اللعب والتنقل داخل الشبكة والتحقق من الإجابات ووسيلتي المساعدة المتاحتين.'}
      }]
    },
    'jeu-de-devinette': {
      heading: {fr:'Du premier lancement à un jeu réseau complet',en:'From the first launch to a connected game',ar:'من التشغيل الأول إلى لعبة متصلة بالشبكة'},
      intro: {fr:'Les neuf captures Sprint retracent l’évolution du Jeu de Devinette : interface desktop, connexion au réseau local, administration des manches, tournois et expérience joueur. Les images sont conservées telles qu’elles ont été fournies.',en:'The nine Sprint screenshots trace the evolution of the guessing game: desktop interface, local-network connection, round administration, tournaments and the player experience. The images are kept exactly as supplied.',ar:'تتبع لقطات Sprint التسع تطور لعبة التخمين: واجهة الحاسوب، والاتصال بالشبكة المحلية، وإدارة الجولات، والبطولات وتجربة اللاعب. تم الاحتفاظ بالصور كما أُرسلت دون تعديل.'},
      items: [
        {src:'assets/images/projects/jeu-de-devinette/sprint-0.jpg', label:{fr:'SPRINT 00 · BASE',en:'SPRINT 00 · BASE',ar:'المرحلة 00 · البداية'}, title:{fr:'Première fenêtre de l’application',en:'The first application window',ar:'النافذة الأولى للتطبيق'}, text:{fr:'Le tout premier jalon montre la fenêtre desktop qui s’ouvre. C’est le point de départ de l’interface avant l’ajout des panneaux de gestion et des échanges réseau visibles dans les étapes suivantes.',en:'The first milestone shows the desktop window opening. It is the starting point for the interface, before the management panels and network exchanges shown in later stages were added.',ar:'تعرض المرحلة الأولى نافذة تطبيق الحاسوب عند تشغيلها. إنها نقطة البداية للواجهة قبل إضافة لوحات الإدارة وتبادلات الشبكة التي تظهر في المراحل اللاحقة.'}},
        {src:'assets/images/projects/jeu-de-devinette/sprint-1.jpg', label:{fr:'SPRINT 01 · RÉSEAU',en:'SPRINT 01 · NETWORK',ar:'المرحلة 01 · الشبكة'}, title:{fr:'Premiers essais serveur–client dans le terminal',en:'First server–client tests in the terminal',ar:'أولى تجارب الخادم والعميل عبر الطرفية'}, text:{fr:'Les fenêtres de terminal montrent le serveur qui expose son adresse locale et le client qui renseigne les informations de connexion. Les messages affichés permettent de suivre les connexions et les tentatives de jeu pendant les premiers essais sur le réseau local.',en:'The terminal windows show the server exposing its local address and the client entering connection details. Console messages make it possible to follow connections and game attempts during the first local-network tests.',ar:'تُظهر نوافذ الطرفية الخادم وهو يعرض عنوانه المحلي والعميل وهو يُدخل معلومات الاتصال. وتسمح الرسائل بمتابعة الاتصالات ومحاولات اللعب أثناء التجارب الأولى على الشبكة المحلية.'}},
        {src:'assets/images/projects/jeu-de-devinette/sprint-2.jpg', label:{fr:'SPRINT 02 · INTERFACE',en:'SPRINT 02 · INTERFACE',ar:'المرحلة 02 · الواجهة'}, title:{fr:'Réunir l’administration et le jeu dans des fenêtres graphiques',en:'Bring administration and gameplay into desktop windows',ar:'جمع الإدارة واللعب في نوافذ رسومية'}, text:{fr:'Cette étape remplace les échanges uniquement en console par une interface graphique : le serveur voit les joueurs connectés et le journal, tandis que la fenêtre client présente la partie et la saisie des propositions.',en:'This milestone moves beyond console-only exchanges with a graphical interface: the server view lists connected players and the event log, while the client window presents the round and guess input.',ar:'تتجاوز هذه المرحلة الاعتماد على الطرفية فقط، إذ تعرض واجهة رسومية قائمة اللاعبين المتصلين وسجل الأحداث في الخادم، بينما تقدم نافذة العميل الجولة وحقل إدخال التخمين.'}},
        {src:'assets/images/projects/jeu-de-devinette/sprint-3.jpg', label:{fr:'SPRINT 03 · CONFIGURATION',en:'SPRINT 03 · CONFIGURATION',ar:'المرحلة 03 · الإعدادات'}, title:{fr:'Configurer une manche et suivre les participants',en:'Configure a round and monitor participants',ar:'إعداد الجولة ومتابعة المشاركين'}, text:{fr:'Le panneau serveur rassemble l’adresse locale, le port, les commandes de démarrage et les paramètres de la plage de jeu. La liste des participants, le journal d’activité et les derniers scores rendent l’administration plus lisible.',en:'The server panel brings together the local address, port, start controls and game-range settings. The participant list, activity log and latest scores make session administration easier to read.',ar:'تجمع لوحة الخادم العنوان المحلي والمنفذ وأدوات التشغيل وإعدادات مجال الأرقام. كما تعرض قائمة المشاركين وسجل النشاط وآخر النتائج لتسهيل إدارة الجلسة.'}},
        {src:'assets/images/projects/jeu-de-devinette/sprint-4.jpg', label:{fr:'SPRINT 04 · TOURNOI',en:'SPRINT 04 · TOURNAMENT',ar:'المرحلة 04 · البطولة'}, title:{fr:'Introduire les formats de tournoi',en:'Introduce tournament formats',ar:'إضافة أنماط البطولات'}, text:{fr:'L’interface fait apparaître plusieurs modes de compétition et un panneau de déroulement des matchs. Les commandes de tournoi sont regroupées avec les réglages de manche pour piloter la session depuis le serveur.',en:'The interface introduces several competition modes and a panel showing match progression. Tournament controls are grouped with round settings so the session can be managed from the host computer.',ar:'تُظهر الواجهة عدة أنماط للمنافسة ولوحة لمتابعة سير المباريات. وتم جمع أدوات البطولة مع إعدادات الجولة حتى تتم إدارة الجلسة من حاسوب الخادم.'}},
        {src:'assets/images/projects/jeu-de-devinette/sprint-5.jpg', label:{fr:'SPRINT 05 · HISTORIQUE',en:'SPRINT 05 · HISTORY',ar:'المرحلة 05 · السجل'}, title:{fr:'Consulter l’historique des tournois',en:'Review tournament history',ar:'مراجعة سجل البطولات'}, text:{fr:'Cette vue présente des tournois enregistrés, leurs informations et les résultats mis en avant. Elle montre le passage d’une partie isolée à un suivi des sessions précédentes et de leurs bilans.',en:'This view presents saved tournaments, their details and highlighted results. It shows the move from a single match to keeping track of previous sessions and their summaries.',ar:'تعرض هذه الواجهة البطولات المحفوظة ومعلوماتها والنتائج البارزة. وهي توضح الانتقال من مباراة منفردة إلى متابعة الجلسات السابقة وملخصاتها.'}},
        {src:'assets/images/projects/jeu-de-devinette/sprint-6.jpg', label:{fr:'SPRINT 06 · CLASSEMENT',en:'SPRINT 06 · RANKING',ar:'المرحلة 06 · الترتيب'}, title:{fr:'Ajouter un classement ELO',en:'Add an ELO leaderboard',ar:'إضافة تصنيف ELO'}, text:{fr:'Le tableau présente les joueurs avec leur indice ELO et des statistiques de parties. Cette vue permet de comparer les résultats dans le temps plutôt que de se limiter au score d’une seule session.',en:'The table lists players with their ELO rating and match statistics. It makes it possible to compare results over time instead of focusing only on the score from one session.',ar:'يعرض الجدول اللاعبين مع مؤشر ELO وإحصاءات المباريات. وتسمح هذه الواجهة بمقارنة النتائج عبر الوقت بدلاً من الاكتفاء بنتيجة جلسة واحدة.'}},
        {src:'assets/images/projects/jeu-de-devinette/sprint-7.jpg', label:{fr:'SPRINT 07 · CÔTÉ JOUEUR',en:'SPRINT 07 · PLAYER VIEW',ar:'المرحلة 07 · واجهة اللاعب'}, title:{fr:'Clarifier les retours pendant la partie',en:'Make in-game feedback clearer',ar:'توضيح التغذية الراجعة أثناء اللعب'}, text:{fr:'La fenêtre client met en évidence l’équipe, l’état de la manche, les propositions successives et les messages de retour. Le joueur peut ainsi suivre le résultat de ses actions et la progression de la partie.',en:'The client window highlights the team, round state, successive guesses and feedback messages. The player can follow the result of each action and the progress of the round.',ar:'تُبرز نافذة العميل الفريق وحالة الجولة والتخمينات المتتالية ورسائل التغذية الراجعة. وبذلك يستطيع اللاعب متابعة نتيجة أفعاله وتقدم الجولة.'}},
        {src:'assets/images/projects/jeu-de-devinette/sprint-8.jpg', label:{fr:'SPRINT 08 · ENTRAÎNEMENT',en:'SPRINT 08 · TRAINING',ar:'المرحلة 08 · التدريب'}, title:{fr:'Régler la difficulté et les mots d’entraînement',en:'Configure difficulty and training words',ar:'ضبط الصعوبة وكلمات التدريب'}, text:{fr:'La dernière capture montre des niveaux de difficulté et une zone de gestion des mots d’entraînement. Ces réglages enrichissent les possibilités de test et permettent de préparer des parties avec des paramètres différents.',en:'The final screenshot shows difficulty levels and a training-word management area. These settings expand the testing options and make it possible to prepare rounds with different parameters.',ar:'تعرض اللقطة الأخيرة مستويات الصعوبة ومنطقة لإدارة كلمات التدريب. وتوسع هذه الإعدادات إمكانيات الاختبار وتسمح بتحضير جولات بمعايير مختلفة.'}}
      ]
    },
    'samaktrack': {
      heading:{fr:'Du contexte de pêche au concept de boîtier',en:'From the fishing context to the device concept',ar:'من سياق الصيد إلى فكرة الجهاز'},
      intro:{fr:'Les visuels présentent le contexte d’usage et les éléments envisagés pour SamakTrack. Ils illustrent une piste de conception en cours de préparation, et non un dispositif final déjà déployé.',en:'These visuals show the usage context and the components considered for SamakTrack. They illustrate a concept under preparation, not a finished device already deployed.',ar:'تعرض الصور سياق الاستخدام والعناصر المقترحة لمشروع SamakTrack. وهي توضح فكرة قيد التحضير وليست جهازاً نهائياً تم نشره بالفعل.'},
      items:[
        {src:'assets/images/projects/samaktrack-device-concept.webp',label:{fr:'CONCEPT · BOÎTIER',en:'CONCEPT · DEVICE',ar:'تصور · الجهاز'},title:{fr:'Imaginer un boîtier réutilisable',en:'Design a reusable tracking box',ar:'تصميم صندوق قابل لإعادة الاستخدام'},text:{fr:'Cette illustration représente l’idée d’un boîtier contenant l’électronique et un capteur de température étanche. L’ESP32 et le DS18B20 sont envisagés pour relever et transmettre des informations pendant le transport ; l’intégration matérielle reste à prototyper.',en:'This concept illustration represents a box containing electronics and a waterproof temperature sensor. An ESP32 and DS18B20 are being considered to collect and transmit information during transport; the hardware integration still needs prototyping.',ar:'يمثل هذا الرسم فكرة صندوق يضم المكونات الإلكترونية وحساساً لقياس الحرارة ومقاوماً للماء. ويُقترح استخدام ESP32 وDS18B20 لجمع المعلومات ونقلها أثناء الرحلة، بينما لا يزال تكامل العتاد بحاجة إلى نموذج أولي.'}},
        {src:'assets/images/projects/samaktrack-fish-market.webp',label:{fr:'CONTEXTE · PRODUITS',en:'CONTEXT · PRODUCTS',ar:'السياق · المنتجات'},title:{fr:'Comprendre le parcours des produits de la pêche',en:'Understand the journey of fishery products',ar:'فهم مسار منتجات الصيد'},text:{fr:'La scène de marché illustre le contexte de manipulation et de transfert des produits de la pêche. C’est dans cette chaîne que la traçabilité du temps et de la température peut aider à documenter les conditions de transport.',en:'The fish-market scene illustrates the handling and transfer context for fishery products. This is the supply chain where time and temperature traceability can help document transport conditions.',ar:'يوضح مشهد سوق السمك سياق التعامل مع منتجات الصيد ونقلها. وفي هذه السلسلة يمكن لتتبع الوقت ودرجة الحرارة أن يساعد في توثيق ظروف النقل.'}},
        {src:'assets/images/projects/samaktrack-fishing-boat.webp',label:{fr:'CONTEXTE · TRANSPORT',en:'CONTEXT · TRANSPORT',ar:'السياق · النقل'},title:{fr:'Situer le suivi dans le transport maritime',en:'Place tracking within the fishing transport chain',ar:'وضع التتبع ضمن سلسلة النقل البحري'},text:{fr:'Cette image situe le projet dans l’environnement du bateau de pêche et de la première phase de circulation des produits. Elle sert à expliquer le contexte d’usage ; elle ne représente pas une mesure réelle enregistrée par le prototype.',en:'This image places the project in the fishing-boat environment and the first stage of product movement. It explains the intended context of use; it is not a real measurement recorded by a prototype.',ar:'تضع هذه الصورة المشروع في بيئة قارب الصيد والمرحلة الأولى من حركة المنتجات. وهي تشرح سياق الاستخدام المقصود ولا تمثل قياساً حقيقياً سجله نموذج أولي.'}}
      ]
    },
    'talo3bat-av11': {
      heading:{fr:'Un projet Android pour pratiquer plusieurs notions',en:'An Android project to practise several concepts',ar:'مشروع أندرويد لتطبيق عدة مفاهيم'},
      intro:{fr:'Le visuel fourni sert d’identité graphique au jeu. La fiche détaille également les notions Android travaillées dans le projet ; aucune capture d’interface de jeu supplémentaire n’était incluse dans les fichiers transmis.',en:'The supplied artwork is the game’s visual identity. This page also explains the Android concepts explored in the project; no additional gameplay-interface screenshots were included in the supplied files.',ar:'تُستخدم الصورة المرسلة كهوية بصرية للعبة. وتشرح هذه الصفحة أيضاً مفاهيم أندرويد التي تمت ممارستها في المشروع؛ ولم تتضمن الملفات المرسلة لقطات إضافية لواجهة اللعب.'},
      items:[{src:'assets/images/projects/talo3bat-av11-artwork.webp',label:{fr:'IDENTITÉ VISUELLE',en:'VISUAL IDENTITY',ar:'الهوية البصرية'},title:{fr:'L’identité du jeu TALO3BAT AV11',en:'The TALO3BAT AV11 game identity',ar:'الهوية البصرية للعبة TALO3BAT AV11'},text:{fr:'Ce visuel identifie le projet. Le travail technique associé porte sur une application Android native en Kotlin, avec interfaces XML, gestion des touches et événements tactiles, interactions multi-touch, exploration des capteurs et des informations liées à l’état du téléphone.',en:'This artwork identifies the project. The technical work focuses on a native Kotlin Android app with XML layouts, key and touch-event handling, multi-touch interactions, and exploration of sensors and phone-state information.',ar:'تحدد هذه الصورة هوية المشروع. ويركز العمل التقني على تطبيق أندرويد أصلي بلغة Kotlin مع واجهات XML وإدارة الأزرار والأحداث اللمسية والتفاعل متعدد اللمس واستكشاف المستشعرات ومعلومات حالة الهاتف.'} }]
    },
    'spacerush': {
      heading:{fr:'Construire une mission spatiale étape par étape',en:'Build a space mission step by step',ar:'بناء مهمة فضائية خطوة بخطوة'},
      intro:{fr:'Les captures montrent plusieurs moments du parcours SpaceRush : préparer la mission, lire les contraintes, déplacer les ressources et consulter la carte. Elles sont expliquées dans le contexte du défi éducatif réalisé en équipe.',en:'The screenshots show several moments in SpaceRush: preparing the mission, reading the constraints, moving resources and consulting the map. Each is explained in the context of the team’s educational challenge.',ar:'تعرض اللقطات مراحل مختلفة من SpaceRush: تحضير المهمة، وقراءة القيود، ونقل الموارد، واستخدام الخريطة. ويجري شرح كل لقطة ضمن سياق التحدي التعليمي الذي أُنجز ضمن فريق.'},
      items:[
        {src:'assets/images/projects/spacerush-screen-1.webp',label:{fr:'ÉCRAN · MISSIONS',en:'SCREEN · MISSIONS',ar:'واجهة · المهام'},title:{fr:'Choisir une activité depuis le hub',en:'Choose an activity from the mission hub',ar:'اختيار نشاط من مركز المهام'},text:{fr:'L’écran central « Get Ready » présente la progression et une première mission, Pack the Rocket. Les marqueurs et le compteur indiquent que le joueur doit préparer des objectifs avant d’accéder aux étapes suivantes.',en:'The “Get Ready” hub presents progress and an initial mission, Pack the Rocket. Markers and counters indicate that the player must prepare objectives before moving to the next stages.',ar:'تعرض واجهة «Get Ready» مستوى التقدم ومهمة أولى باسم Pack the Rocket. وتوضح العلامات والعدادات أن على اللاعب تجهيز الأهداف قبل الانتقال إلى المراحل التالية.'}},
        {src:'assets/images/projects/spacerush-screen-2.webp',label:{fr:'ÉCRAN · BRIEFING',en:'SCREEN · BRIEFING',ar:'واجهة · الإحاطة'},title:{fr:'Lire les contraintes de survie avant le lancement',en:'Review survival constraints before launch',ar:'مراجعة متطلبات البقاء قبل الإطلاق'},text:{fr:'Le briefing explique que le voyage vers la Lune dure quatre jours et que la fusée ne peut emporter que six éléments. Le joueur doit arbitrer entre les besoins de l’équipage — air, eau, nourriture — et d’autres équipements. Cette capture met en évidence l’aspect décisionnel et pédagogique du jeu.',en:'The briefing explains that the trip to the Moon takes four days and that the rocket can carry only six items. The player must weigh crew needs—air, water and food—against other equipment. This screenshot highlights the game’s educational decision-making aspect.',ar:'توضح الإحاطة أن الرحلة إلى القمر تستغرق أربعة أيام وأن الصاروخ لا يتسع إلا لستة عناصر. وعلى اللاعب الموازنة بين احتياجات الطاقم، مثل الهواء والماء والطعام، ومعدات أخرى. وتبرز اللقطة الجانب التعليمي القائم على اتخاذ القرار.'}},
        {src:'assets/images/projects/spacerush-screen-3.webp',label:{fr:'ÉCRAN · EXPLORATION',en:'SCREEN · EXPLORATION',ar:'واجهة · الاستكشاف'},title:{fr:'Déplacer le personnage et acheminer les ressources',en:'Move the character and deliver supplies',ar:'تحريك الشخصية ونقل الإمدادات'},text:{fr:'La vue de jeu montre la fusée comme point de dépôt, le personnage et le robot dans l’environnement, ainsi que les emplacements de ressources à collecter. La jauge de cargaison permet de suivre le remplissage des six emplacements.',en:'The gameplay view shows the rocket as a drop-off point, the character and robot in the environment, and supply slots to fill. The cargo counter tracks progress toward the six available spaces.',ar:'تعرض واجهة اللعب الصاروخ كنقطة لإيداع الحمولة، والشخصية والروبوت داخل البيئة، وأماكن الموارد المطلوب جمعها. ويساعد عداد الحمولة على متابعة ملء الخانات الست.'}},
        {src:'assets/images/projects/spacerush-screen-4.webp',label:{fr:'ÉCRAN · CARTE',en:'SCREEN · MAP',ar:'واجهة · الخريطة'},title:{fr:'Repérer les ressources et les zones sur la carte',en:'Locate resources and areas on the map',ar:'تحديد الموارد والمناطق على الخريطة'},text:{fr:'La carte superposée rassemble des repères visuels : position du joueur, éléments à récupérer et symbole de danger lié aux radiations. Elle aide à situer les objectifs dans l’espace de jeu et à planifier les déplacements.',en:'The map overlay brings together visual markers: the player’s position, items to collect and a radiation-hazard symbol. It helps locate objectives in the game space and plan movement.',ar:'تجمع الخريطة علامات مرئية تشمل موقع اللاعب والعناصر المطلوب جمعها ورمزاً لخطر الإشعاع. وتساعد على تحديد الأهداف داخل مساحة اللعب والتخطيط للحركة.'}}
      ]
    }
  };
  const logoFor = name => (media.logos && media.logos[name]) || '';
  const imageTag = (src, alt, cls='') => src ? `<img class="${cls}" src="${url(src)}" alt="${esc(alt || '')}" loading="lazy" decoding="async">` : '';
  function activeNav(key) { return page === 'project' ? key === 'projects' : page === key; }
  function logo() {
    const src = document.documentElement.dataset.theme === 'light' ? 'assets/images/logo/logo-light.webp' : 'assets/images/logo/logo-dark.webp';
    return `<img class="brand-logo" src="${url(src)}" alt="Logo personnel ML" width="54" height="48">`;
  }
  function socialIcon(name, src, label, href) {
    return `<a class="footer-social-icon" href="${href}" ${href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${esc(label)}" title="${esc(label)}">${imageTag(src, '', 'footer-social-image')}<span class="sr-only">${esc(label)}</span></a>`;
  }
  function renderHeader() {
    const n = get().nav;
    document.getElementById('site-header').innerHTML = `<header class="site-header"><div class="container nav-wrap">
      <a class="brand" href="${url('index.html')}" aria-label="M'bark LAHNOUD — ${esc(n.home)}">${logo()}<span class="brand-name">M’BARK LAHNOUD</span></a>
      <nav class="nav-links" aria-label="${esc(n.home)}">${navKeys.map(k => `<a href="${url(routeMap[k])}" class="${activeNav(k) ? 'active' : ''}" ${activeNav(k) ? 'aria-current="page"' : ''}>${esc(n[k])}</a>`).join('')}</nav>
      <div class="nav-tools"><div class="lang-select" role="group" aria-label="${esc(n.language)}">${['fr','en','ar'].map(l => `<button class="lang-btn ${lang() === l ? 'active' : ''}" type="button" data-lang="${l}" aria-pressed="${lang() === l}">${l.toUpperCase()}</button>`).join('')}</div>
      <button class="icon-btn" type="button" data-theme-toggle aria-label="${esc(n.theme)}" title="${esc(n.theme)}"><span aria-hidden="true">◐</span></button>
      <button class="menu-toggle" type="button" aria-label="${esc(n.menu)}" aria-expanded="false"><span aria-hidden="true">☰</span></button></div>
    </div></header>`;
  }
  function renderFooter() {
    const f = get().footer, n = get().nav;
    const links = navKeys.map(k => `<a href="${url(routeMap[k])}">${esc(n[k])}</a>`).join('');
    document.getElementById('site-footer').innerHTML = `<footer class="site-footer"><div class="container">
      <div class="footer-top"><div class="footer-brand"><a class="brand" href="${url('index.html')}">${logo()}<span class="brand-name">M’BARK LAHNOUD</span></a><p>${esc(f.line)}</p><span class="muted footer-location">${esc(f.made)} · ${esc(f.location)}</span>
      </div><div class="footer-links">${links}<a href="https://github.com/mbark-lahnoud" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/mbark-lahnoud/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:lhnoudmbark6@gmail.com">${esc('lhnoudmbark6@gmail.com')}</a></div></div>
      <div class="footer-bottom"><span>© <span data-year>2026</span> M’bark LAHNOUD · ${esc(f.rights)}</span><div class="footer-socials footer-socials-bottom">${socialIcon('LinkedIn','assets/images/media/linkedin.webp','LinkedIn','https://www.linkedin.com/in/mbark-lahnoud/')}${socialIcon('Email','assets/images/media/gmail.webp','Email','mailto:lhnoudmbark6@gmail.com')}${socialIcon('GitHub','assets/images/media/github.webp','GitHub','https://github.com/mbark-lahnoud')}</div><a href="#top" data-back-top>${esc(f.top)} ↑</a></div>
    </div></footer>`;
    const year = document.querySelector('[data-year]'); if (year) year.textContent = new Date().getFullYear();
  }
  function pageIntro(title, subtitle, kicker='M’BARK LAHNOUD') {
    return `<section class="page-intro"><div class="container"><p class="section-kicker">${esc(kicker)}</p><h1 class="section-title">${esc(title)}</h1><p class="section-subtitle">${esc(subtitle || '')}</p></div></section>`;
  }
  function visual(project) {
    const marks = { 'dev102-memory-game':'MEMORY', 'dart-crosswords':'DART', 'jeu-de-devinette':'TCP / UDP', 'samaktrack':'SAMAK', 'talo3bat-av11':'AV11', 'spacerush':'SPACE' };
    const serverLabel = lang()==='fr' ? 'SERVEUR' : lang()==='en' ? 'SERVER' : 'الخادم';
    const clientsLabel = lang()==='fr' ? 'CLIENTS' : lang()==='en' ? 'CLIENTS' : 'العملاء';
    const img = project.image ? imageTag(project.image, project.name, 'project-cover') : `<div class="network-preview"><span>${serverLabel}</span><i>⇄</i><span>${clientsLabel}</span></div>`;
    const logoImg = project.logo ? imageTag(project.logo, `${project.name} logo`, 'project-mini-logo') : '';
    return `<div class="project-visual project-visual-${esc(project.id)} ${project.image ? 'has-project-cover' : 'has-network-art'}">${img}<div class="project-visual-shade"></div>${logoImg}<span class="visual-mark">${marks[project.id] || 'ML'}<em>.</em></span><span class="visual-caption">${esc(project.status || project.name)}</span></div>`;
  }
  function projectCard(project) {
    const c = common();
    const categoryLabels = project.category.split(' ').map(x => ({ web:c.web, mobile:c.mobile, desktop:c.desktop, innovation:c.innovation, games:c.games }[x] || x)).join(' · ');
    return `<article class="card project-card reveal" data-project-card data-categories="${esc(project.category)}" data-href="${url(`projets/${project.id}.html`)}" tabindex="0" role="link" aria-label="${esc(c.view)} : ${esc(project.name)}" data-tilt>
      ${visual(project)}<div class="project-body"><div class="project-meta"><span>${esc(project.status)}</span><span class="status-pill">${esc(categoryLabels)}</span></div>
      <h3>${esc(project.name)}</h3><p>${esc(project.description)}</p><div class="tag-list">${(project.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
      <div class="project-actions"><a class="btn btn-secondary btn-small" href="${url(`projets/${project.id}.html`)}">${esc(c.view)} <span aria-hidden="true">↗</span></a>${project.link ? `<a class="project-demo-link" href="${esc(project.link)}" target="_blank" rel="noopener noreferrer">${esc(c.demoShort)} ↗</a>` : ''}</div>
      </div></article>`;
  }
  function projectBlock(items, limit) { return `<div class="project-grid">${(limit ? items.slice(0, limit) : items).map(projectCard).join('')}</div>`; }
  function renderHome() {
    const h = get().home, items = get().projects.items.filter(project => !['talo3bat-av11', 'spacerush'].includes(project.id));
    const imageShowcase = [
      ['assets/images/projects/dev102-memory-screen.webp','DEV102 Memory Game','projets/dev102-memory-game.html'],
      ['assets/images/projects/jeu-de-devinette/sprint-3.jpg','Jeu de Devinette · interface serveur','projets/jeu-de-devinette.html'],
      ['assets/images/projects/samaktrack-device-concept.webp','SamakTrack — concept de boîtier','projets/samaktrack.html']
    ];
    return `<section class="home-hero"><div class="hero-orb"></div><div class="container hero-grid">
      <div class="hero-content page-transition"><span class="eyebrow">${esc(h.eyebrow)}</span><h1 class="hero-title">${esc(h.name)}</h1><p class="hero-role">${esc(h.title)}</p><p class="hero-secondary">${esc(h.secondary)}</p><p class="hero-slogan">${esc(h.slogan)}</p><p class="hero-copy">${esc(h.intro)}</p>
      <div class="hero-actions"><a class="btn btn-primary" href="${url('projets.html')}">${esc(h.projectsCta)} <span>↗</span></a><a class="btn btn-secondary" href="${url('assets/cv/cv-public.pdf')}" target="_blank" rel="noopener">${esc(h.cvCta)} ↓</a></div>
      <div class="hero-social"><a href="https://github.com/mbark-lahnoud" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/mbark-lahnoud/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="mailto:lhnoudmbark6@gmail.com">${esc('lhnoudmbark6@gmail.com')}</a></div></div>
      <div class="hero-photo-wrap"><img class="hero-photo" src="${url('assets/images/profile/mbark-lahnoud.webp')}" alt="${esc(h.photoAlt)}"><div class="floating-chip one">Kotlin · Android</div><div class="floating-chip two">Web · JavaScript</div></div>
    </div></section>
    <section class="section compact"><div class="container"><p class="section-kicker">${esc(h.focusTitle)}</p><p class="section-subtitle">${esc(h.focusText)}</p><div class="focus-grid">
      <article class="card focus-card reveal"><div class="focus-icon">⌘</div><h3>${esc(h.mobileLabel)}</h3><p>${esc(h.mobileFocusText)}</p></article><article class="card focus-card reveal"><div class="focus-icon">⌘</div><h3>${esc(h.webLabel)}</h3><p>${esc(h.webFocusText)}</p></article><article class="card focus-card reveal"><div class="focus-icon">◇</div><h3>${esc(h.innovationLabel)}</h3><p>${esc(h.innovationFocusText)}</p></article>
    </div></div></section>
    <section class="section home-showcase-section"><div class="container"><div class="section-heading-row"><div><p class="section-kicker">${lang()==='fr'?'Aperçu visuel':lang()==='en'?'Visual preview':'معاينة مرئية'}</p><h2 class="section-title">${lang()==='fr'?'Quelques écrans de mes projets':lang()==='en'?'A look inside selected projects':'لمحات من مشاريعي'}</h2></div><a class="text-link" href="${url('projets.html')}">${esc(h.projectsCta)} ↗</a></div><div class="home-showcase">${imageShowcase.map(([src,label,destination])=>`<a class="showcase-frame" href="${url(destination)}" aria-label="${esc(label)} — ${esc(h.projectsCta)}">${imageTag(src,label,'showcase-image')}<span>${esc(label)}</span></a>`).join('')}</div></div></section>
    <section class="section"><div class="container"><div class="split section-heading-row" style="align-items:end;margin-bottom:34px"><div><p class="section-kicker">${esc(h.selected)}</p><h2 class="section-title">${esc(h.selectedText)}</h2></div><a class="btn btn-secondary" href="${url('projets.html')}">${esc(h.projectsCta)} ↗</a></div>${projectBlock(items,6)}</div></section>
    <section class="section compact"><div class="container card home-about-cta"><div><p class="section-kicker">${esc(get().about.title)}</p><h2 class="section-title">${esc(get().about.heading)}</h2><p class="muted">${esc(get().about.lead)}</p></div><a class="btn btn-primary" href="${url('about.html')}">${esc(h.aboutCta)} ↗</a></div></section>`;
  }
  function renderProjects() {
    const p = get().projects, c = common();
    const filters = [['all',c.all],['mobile',c.mobile],['desktop',c.desktop],['web',c.web],['innovation',c.innovation],['games',c.games]];
    return pageIntro(p.title,p.subtitle) + `<section class="section compact"><div class="container"><div class="filter-row" data-project-filters role="group" aria-label="${esc(p.filterLabel)}">${filters.map(([id,label],i)=>`<button type="button" class="filter-btn ${i===0?'active':''}" data-filter="${id}">${esc(label)}</button>`).join('')}</div>${projectBlock(p.items)}<p data-empty hidden class="muted">${esc(p.empty)}</p></div></section>`;
  }
  function renderAbout() {
    const a = get().about;
    return pageIntro(a.title,a.heading) + `<section class="section compact"><div class="container split"><div class="portrait-frame reveal"><img src="${url('assets/images/profile/mbark-lahnoud.webp')}" alt="${esc(a.photoAlt)}"></div><div class="reveal"><p class="section-kicker">M’BARK LAHNOUD</p><h2 class="section-title about-heading">${esc(a.heading)}</h2><p class="about-lead">${esc(a.lead)}</p>${a.paragraphs.map(p=>`<p class="muted">${esc(p)}</p>`).join('')}<p class="signature">${esc(a.quote)}</p></div></div><div class="container fact-grid">${a.facts.map(f=>`<div class="fact reveal"><strong>${esc(f.label)}</strong><span>${esc(f.value)}</span></div>`).join('')}</div></section>`;
  }
  function skillCardIcon(name) {
    const src = logoFor(name);
    if (src) return imageTag(src, name, 'skill-card-logo');
    const initials = name.split(/[ /&]+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase();
    return `<span class="skill-logo-fallback" aria-hidden="true">${esc(initials)}</span>`;
  }
  function skillDescription(name) {
    const fr = {
      'Kotlin':'Langage principal utilisé dans les projets Android et desktop.','Android Studio':'Environnement de développement pour les applications Android.','XML':'Description des interfaces Android basées sur Views.','SQLite':'Base de données locale étudiée pour le stockage sur mobile.','Firebase':'Services backend explorés dans le cadre des applications.','Compose Desktop':'Interface desktop utilisée dans le projet Jeu de Devinette.',
      'HTML5':'Structure des pages Web.','CSS3':'Mise en forme et responsive design.','JavaScript':'Interactions et comportements côté navigateur.','PHP':'Développement côté serveur étudié.','Bootstrap':'Composants et système de grille CSS.','MySQL':'Gestion de données relationnelles.','JSON':'Format d’échange de données.','React.js':'Notions de base en cours de découverte.','Laravel':'Notions de base en cours de découverte.','Python':'Langage de programmation généraliste.','Object-Oriented Programming (OOP)':'Principes de classes, objets et encapsulation.','Git & GitHub':'Gestion de versions et dépôts de code.','Visual Studio Code':'Éditeur de code.','IntelliJ IDEA':'Environnement de développement pour Kotlin et Java.','Figma':'Conception et prototypage d’interfaces.','Terminal / CMD':'Commandes et outils en ligne de commande.','Microsoft Word':'Rédaction et mise en forme de documents.','Microsoft PowerPoint':'Création de présentations.','Microsoft Excel':'Tableaux et organisation des données.'
    };
    const en = {
      'Kotlin':'Main language used in Android and desktop projects.','Android Studio':'Development environment for Android applications.','XML':'Describes Android Views-based interfaces.','SQLite':'Local database studied for mobile storage.','Firebase':'Backend services explored in application work.','Compose Desktop':'Desktop UI used in the Guessing Game project.',
      'HTML5':'Structure of Web pages.','CSS3':'Styling and responsive layouts.','JavaScript':'Browser-side interactions and behaviours.','PHP':'Server-side development studied.','Bootstrap':'CSS components and grid system.','MySQL':'Relational data management.','JSON':'Data-interchange format.','React.js':'Introductory concepts currently being explored.','Laravel':'Introductory concepts currently being explored.','Python':'General-purpose programming language.','Object-Oriented Programming (OOP)':'Classes, objects and encapsulation principles.','Git & GitHub':'Version control and code repositories.','Visual Studio Code':'Code editor.','IntelliJ IDEA':'Development environment for Kotlin and Java.','Figma':'Interface design and prototyping.','Terminal / CMD':'Command-line tools.','Microsoft Word':'Document writing and formatting.','Microsoft PowerPoint':'Presentation creation.','Microsoft Excel':'Spreadsheets and data organization.'
    };
    const ar = {
      'Kotlin':'اللغة الأساسية المستخدمة في مشاريع Android وDesktop.','Android Studio':'بيئة تطوير تطبيقات Android.','XML':'وصف واجهات Android المعتمدة على Views.','SQLite':'قاعدة بيانات محلية لتخزين بيانات الهاتف.','Firebase':'خدمات خلفية تم استكشافها في التطبيقات.','Compose Desktop':'تقنية واجهات سطح المكتب المستخدمة في لعبة التخمين.',
      'HTML5':'بنية صفحات الويب.','CSS3':'تنسيق الواجهات والتصميم المتجاوب.','JavaScript':'التفاعلات داخل المتصفح.','PHP':'تطوير جانب الخادم.','Bootstrap':'مكونات ونظام شبكة CSS.','MySQL':'إدارة قواعد البيانات العلائقية.','JSON':'صيغة لتبادل البيانات.','React.js':'مفاهيم أولية قيد التعلم.','Laravel':'مفاهيم أولية قيد التعلم.','Python':'لغة برمجة عامة الاستخدام.','Object-Oriented Programming (OOP)':'مفاهيم الأصناف والكائنات والتغليف.','Git & GitHub':'إدارة الإصدارات ومستودعات الكود.','Visual Studio Code':'محرر برمجي.','IntelliJ IDEA':'بيئة تطوير Kotlin وJava.','Figma':'تصميم النماذج الأولية للواجهات.','Terminal / CMD':'أدوات سطر الأوامر.','Microsoft Word':'كتابة وتنسيق المستندات.','Microsoft PowerPoint':'إنشاء العروض التقديمية.','Microsoft Excel':'الجداول وتنظيم البيانات.'
    };
    return ({fr,en,ar}[lang()] || fr)[name] || '';
  }
  function renderSkillGroup(group) {
    const type = group.type || 'progress';
    let cards = '';
    if (type === 'progress') {
      cards = `<div class="skill-card-grid">${group.items.map(item => {
        const name = item[0], level = item[1];
        return `<button type="button" class="skill-tech-card" data-tech="${esc(name)}" data-tech-description="${esc(skillDescription(name))}" aria-label="${esc(name)} — ${level}%" data-tilt>
          <span class="skill-card-head"><span class="skill-logo-box">${skillCardIcon(name)}</span><strong>${esc(name)}</strong></span>
          <span class="skill-meter" role="progressbar" aria-label="${esc(name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${level}"><span class="skill-meter-fill skill-fill" data-level="${level}"></span><span class="skill-meter-value">${level}%</span></span>
        </button>`;
      }).join('')}</div>`;
    } else if (type === 'tools') {
      cards = `<div class="skill-card-grid tools-grid">${group.items.map(name => `<button type="button" class="tool-card" data-tech="${esc(name)}" data-tech-description="${esc(skillDescription(name))}" data-tilt><span class="skill-logo-box">${skillCardIcon(name)}</span><strong>${esc(name)}</strong><span class="tool-card-arrow">↗</span></button>`).join('')}</div>`;
    } else if (type === 'soft') {
      cards = `<div class="soft-skill-grid">${group.items.map(([name,description]) => `<article class="soft-skill-card" data-tilt><span class="soft-skill-icon">${logoFor(name) ? imageTag(logoFor(name),name,'soft-skill-logo') : (name.toLowerCase().includes('projet') || name.toLowerCase().includes('project') || name.includes('إدارة') ? '◈' : '✦')}</span><div><h4>${esc(name)}</h4><p>${esc(description)}</p></div></article>`).join('')}</div>`;
    } else if (type === 'languages') {
      cards = `<div class="language-card-grid">${group.items.map(([name,level,iconFile]) => `<article class="language-card" data-tilt><span class="language-icon">${imageTag(`assets/images/media/${iconFile}`, name, '')}</span><span class="language-info"><strong>${esc(name)}</strong><small>${esc(level)}</small></span></article>`).join('')}</div>`;
    }
    return `<article class="card skill-panel skill-panel-${type} reveal" data-skill-group="${esc(group.id)}"><div class="skill-panel-heading"><div><span class="skill-group-index">${String(['mobile','web','programming','tools','office','professional','languages'].indexOf(group.id)+1).padStart(2,'0')}</span><h3>${esc(group.title)}</h3><p>${esc(group.intro)}</p></div><span class="skill-panel-mark">${type==='tools'?'⚙':type==='languages'?'文':type==='soft'?'✦':'⌘'}</span></div>${cards}</article>`;
  }
  function renderSkills() {
    const s = get().skills;
    return pageIntro(s.title,s.subtitle) + `<section class="section compact skills-page-section"><div class="container"><div class="filter-row skill-filter-row" data-skill-filters role="group" aria-label="${esc(s.title)}">${s.filters.map((filter,i)=>`<button type="button" class="filter-btn ${i===0?'active':''}" data-skill-filter="${filter.id}">${esc(filter.label)}</button>`).join('')}</div><div class="skill-groups">${s.groups.map(renderSkillGroup).join('')}</div><p class="skills-note">${esc(common().indicative || '')}</p></div></section>`;
  }
  function timelineItems(items) {
    return `<div class="timeline-focus-stack">${items.map((item,index)=>`<article class="timeline-item reveal" data-timeline-focus><span class="timeline-rail-dot"></span><div class="timeline-card card" data-tilt><div class="timeline-backdrop" style="background-image:url('${url(item.image || '')}')"></div><div class="timeline-card-content"><span class="timeline-date">${esc(item.date)}</span><h3>${esc(item.title)}</h3><span class="timeline-place">${esc(item.place)}</span><p>${esc(item.description)}</p></div><span class="timeline-index">${String(index+1).padStart(2,'0')}</span></div></article>`).join('')}</div>`;
  }
  function renderJourney() {
    const j = get().journey;
    return pageIntro(j.title,j.subtitle) + `<section class="section compact"><div class="container journey-container"><div class="journey-section"><div class="journey-heading"><span class="section-kicker">01 / ${esc(j.trainingTitle)}</span><h2 class="section-title">${esc(j.trainingTitle)}</h2></div>${timelineItems(j.training)}</div><div class="journey-section"><div class="journey-heading"><span class="section-kicker">02 / ${esc(j.experienceTitle)}</span><h2 class="section-title">${esc(j.experienceTitle)}</h2></div>${timelineItems(j.experience)}</div><p class="notice journey-note">${esc(j.note)}</p></div></section>`;
  }
  function renderEvents() {
    const e = get().events;
    return pageIntro(e.title,e.subtitle) + `<section class="section compact"><div class="container event-grid">${e.items.map(item=>`<article class="card event-card reveal" data-tilt><div class="event-media">${imageTag(item.image,item.title,'event-image')}<span class="event-status">${esc(item.status)}</span></div><div class="event-content"><span class="event-date">${esc(item.date)}</span><h3>${esc(item.title)}</h3><div class="event-organizer">${esc(item.organizer)}</div><p>${esc(item.description)}</p></div></article>`).join('')}</div></section>`;
  }
  function renderContact() {
    const c = get().contact, cv = get().cv;
    return pageIntro(c.title,c.heading) + `<section class="section compact"><div class="container contact-grid"><div class="card contact-panel contact-profile-panel reveal"><div class="contact-profile-head"><img src="${url('assets/images/profile/mbark-lahnoud.webp')}" alt="${esc(get().home.photoAlt)}"><div><span class="section-kicker">M’BARK LAHNOUD</span><h2>${esc(c.heading)}</h2><p>${esc(c.subtitle)}</p></div></div><div class="contact-line"><div class="contact-symbol">@</div><div><small>Email</small><strong><a href="mailto:${window.PortfolioData.email}">${esc(window.PortfolioData.email)}</a></strong></div></div><div class="contact-line"><div class="contact-symbol">GH</div><div><small>${esc(c.github)}</small><strong><a href="https://github.com/mbark-lahnoud" target="_blank" rel="noopener noreferrer">github.com/mbark-lahnoud ↗</a></strong></div></div><div class="contact-line"><div class="contact-symbol">in</div><div><small>${esc(c.linkedin)}</small><strong><a href="https://www.linkedin.com/in/mbark-lahnoud/" target="_blank" rel="noopener noreferrer">linkedin.com/in/mbark-lahnoud ↗</a></strong></div></div><button class="btn btn-secondary btn-small" type="button" data-copy-email>${esc(common().copy)}</button></div>
      <form class="card contact-panel reveal" data-contact-form novalidate><div class="form-grid"><div class="field"><label for="contact-name">${esc(c.name)}</label><input id="contact-name" name="name" required maxlength="90" autocomplete="name"></div><div class="field"><label for="contact-email">${esc(c.email)}</label><input id="contact-email" name="email" type="email" required maxlength="140" autocomplete="email"></div><div class="field full"><label for="contact-subject">${esc(c.subject)}</label><input id="contact-subject" name="subject" required maxlength="120"></div><div class="field full"><label for="contact-message">${esc(c.message)}</label><textarea id="contact-message" name="message" required maxlength="3000"></textarea></div></div><p class="form-note" data-form-message aria-live="polite"></p><button class="btn btn-primary" type="submit">${esc(c.send)} ↗</button></form></div></section>
      <section class="section compact"><div class="container cv-showcase"><div class="cv-info"><p class="section-kicker">PDF</p><h2 class="section-title">${esc(cv.title)}</h2><p class="muted">${esc(cv.subtitle)}</p><p class="notice">${esc(cv.notice)}</p><div class="cv-actions"><a class="btn btn-primary" href="${url('assets/cv/cv-public.pdf')}" download>${esc(cv.download)} ↓</a><a class="btn btn-secondary" href="${url('assets/cv/cv-public.pdf')}" target="_blank" rel="noopener noreferrer">${lang()==='fr'?'Voir le CV complet':lang()==='en'?'View full CV':'عرض السيرة الذاتية كاملة'} ↗</a></div></div><div class="cv-preview-window"><iframe title="${esc(cv.title)} — aperçu" src="${url('assets/cv/cv-public.pdf')}#toolbar=0&navpanes=0&scrollbar=0"></iframe><div class="cv-preview-blur"><span>PDF · ${esc(cv.title)}</span></div></div></div></section>`;
  }
  function architecture() {
    const labels = lang()==='fr' ? ['Ordinateur serveur','Coordonne la partie','Réseau local','Wi-Fi / Ethernet','Clients','Plusieurs ordinateurs'] : lang()==='en' ? ['Host computer','Coordinates the game','Local network','Wi-Fi / Ethernet','Clients','Multiple computers'] : ['حاسوب الخادم','ينسق اللعبة','الشبكة المحلية','Wi-Fi / Ethernet','الأجهزة العميلة','عدة حواسيب'];
    return `<div class="architecture" role="img" aria-label="${esc(labels.join(' — '))}"><div class="arch-node"><strong>${esc(labels[0])}</strong><small>${esc(labels[1])}</small></div><div class="arch-arrow" aria-hidden="true">⇄</div><div class="arch-clients"><div class="arch-node"><strong>${esc(labels[2])}</strong><small>${esc(labels[3])}</small></div><div class="arch-node"><strong>${esc(labels[4])}</strong><small>${esc(labels[5])}</small></div></div></div>`;
  }
  function projectGallery() {
    const story = projectStoryCopy[projectId];
    if (!story || !story.items || !story.items.length) return '';
    const language = lang();
    const heading = story.heading[language] || story.heading.fr;
    const intro = story.intro[language] || story.intro.fr;
    const items = story.items.map((item,index) => {
      const label = item.label[language] || item.label.fr;
      const title = item.title[language] || item.title.fr;
      const description = item.text[language] || item.text.fr;
      const alt = (projectGalleryMap[projectId] || []).find(p => p[0] === item.src)?.[1] || title;
      return `<article class="project-story-card reveal" data-pro-reveal>
        <button type="button" class="project-story-visual" data-gallery-image="${url(item.src)}" data-gallery-alt="${esc(alt)}" aria-label="${esc(title)} — ${esc(language==='fr'?'agrandir la capture':language==='en'?'enlarge screenshot':'تكبير الصورة')}">
          ${imageTag(item.src,alt,'project-story-image')}
          <span class="project-story-zoom" aria-hidden="true">＋</span>
        </button>
        <div class="project-story-content"><span class="project-story-label">${esc(label)} · ${String(index+1).padStart(2,'0')}</span><h3>${esc(title)}</h3><p>${esc(description)}</p></div>
      </article>`;
    }).join('');
    return `<section class="section project-story-section"><div class="container"><div class="project-story-heading"><p class="section-kicker">${esc(language==='fr'?'Décryptage visuel':language==='en'?'Visual walkthrough':'شرح بصري')}</p><h2 class="section-title">${esc(heading)}</h2><p class="section-subtitle">${esc(intro)}</p></div><div class="project-story-list">${items}</div></div></section>`;
  }
  function renderProject() {
    const d = get().details[projectId], c = common();
    if (!d) return pageIntro('Projet','Informations indisponibles.');
    const tech = d.tech || [];
    const gallery = projectGalleryMap[projectId] || [];
    const heroPicture = gallery.length ? gallery[0][0] : '';
    const mark = ({'dev102-memory-game':'MEMORY','dart-crosswords':'DART','jeu-de-devinette':'TCP / UDP','samaktrack':'SAMAK','talo3bat-av11':'AV11','spacerush':'SPACE'})[projectId] || 'ML';
    const heroMedia = heroPicture ? `<img class="detail-hero-image" src="${url(heroPicture)}" alt="${esc(d.title)}" loading="eager">` : `<div class="detail-network-visual">${architecture()}</div>`;
    return `<section class="project-detail-hero"><div class="container project-detail-grid"><div class="page-transition"><p class="section-kicker">${esc(d.category)}</p><h1 class="section-title">${esc(d.title)}</h1><span class="status-pill">${esc(d.status)}</span><p class="section-subtitle project-detail-lead">${esc(d.overview)}</p><div class="tag-list">${tech.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div><div class="hero-actions">${d.link?`<a class="btn btn-primary" href="${esc(d.link)}" target="_blank" rel="noopener noreferrer">${esc(c.demo)} ↗</a>`:''}<a class="btn btn-secondary" href="${url('projets.html')}">← ${esc(c.back)}</a></div></div><div class="detail-visual reveal ${heroPicture?'detail-visual-image':''}">${heroMedia}${!heroPicture?`<span class="visual-mark">${mark}<em>.</em></span>`:''}</div></div></section>
      <section class="section compact"><div class="container detail-section-grid"><article class="card detail-panel reveal"><p class="section-kicker">${esc(c.overview)}</p><h3>${esc(c.objective)}</h3><p>${esc(d.objective)}</p></article><article class="card detail-panel reveal"><p class="section-kicker">${esc(c.details)}</p><ul>${d.points.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article></div>${d.note?`<div class="container" style="margin-top:20px"><p class="notice">${esc(d.note)}</p></div>`:''}</section>${projectGallery()}`;
  }
  function render() {
    const rootEl = document.getElementById('main-content');
    const renderers = { home:renderHome, projects:renderProjects, about:renderAbout, skills:renderSkills, journey:renderJourney, events:renderEvents, contact:renderContact, project:renderProject };
    rootEl.innerHTML = (renderers[page] || renderHome)();
    rootEl.classList.add('page-transition');
    renderHeader(); renderFooter();
    const skip = document.querySelector('.skip-link'); if (skip) skip.textContent = get().nav.skip;
    window.PortfolioNavigation?.init(); window.PortfolioProjects?.init(); window.PortfolioSkills?.init(); window.PortfolioAnimations?.init(); window.PortfolioContact?.init();
    const pageTitle = page === 'project' ? (get().details[projectId]?.title || get().meta.title) : (get().nav[page] || get().meta.title);
    document.title = pageTitle + ' — M’bark LAHNOUD';
    const desc = document.querySelector('meta[name="description"]'); if (desc) desc.setAttribute('content',get().meta.description);
    const ogt = document.querySelector('meta[property="og:title"]'); if (ogt) ogt.setAttribute('content',document.title);
    const ogd = document.querySelector('meta[property="og:description"]'); if (ogd) ogd.setAttribute('content',get().meta.description);
    document.querySelectorAll('[data-lang]').forEach(button => { button.classList.toggle('active',button.dataset.lang===lang()); button.setAttribute('aria-pressed',String(button.dataset.lang===lang())); });
    document.querySelectorAll('.brand-logo').forEach(img => { img.src = url(document.documentElement.dataset.theme==='light'?'assets/images/logo/logo-light.webp':'assets/images/logo/logo-dark.webp'); });
    window.MbarkFinalInteractions?.refresh();
  }
  window.PortfolioI18n = { get contact(){return get().contact;}, get common(){return get().common;} };
  window.addEventListener('portfolio:language',render);
  window.addEventListener('portfolio:theme',()=>document.querySelectorAll('.brand-logo').forEach(img=>img.src=url(document.documentElement.dataset.theme==='light'?'assets/images/logo/logo-light.webp':'assets/images/logo/logo-dark.webp')));
  document.addEventListener('click',event=>{const card=event.target.closest('[data-project-card]');if(card&&!event.target.closest('a,button')){const href=card.dataset.href;if(href)window.location.href=href;}const top=event.target.closest('[data-back-top]');if(top){event.preventDefault();window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}});
  document.addEventListener('keydown',event=>{const card=event.target.closest('[data-project-card]');if(card&&(event.key==='Enter'||event.key===' ')){event.preventDefault();if(card.dataset.href)window.location.href=card.dataset.href;}});
  render();
})();
