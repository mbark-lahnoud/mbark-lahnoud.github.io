# M’BARK LAHNOUD — Portfolio professionnel (Édition finale)

Portfolio statique multi-pages, multilingue et responsive, prêt pour GitHub Pages.

## Démarrage local

1. Extraire le ZIP.
2. Ouvrir `index.html` dans un navigateur récent.
3. Aucune compilation, dépendance Node.js ou base de données n’est requise.

Les médias fournis (photographie, logos, captures de jeux, illustrations et icônes) sont intégrés localement. Les polices Google Fonts peuvent nécessiter une connexion Internet ; des polices de secours sont prévues.

## Contenu

- Accueil, Projets, À propos, Compétences, Parcours, Événements & innovation et Contact.
- Pages détaillées : DEV102 Memory Game, Dart CrossWords Game, Jeu de Devinette, SamakTrack, TALO3BAT AV11 et SpaceRush.
- Français, anglais et arabe RTL ; thème clair/sombre mémorisé.
- Captures originales fournies pour DEV102, Dart CrossWords, SpaceRush et TALO3BAT AV11. Le Jeu de Devinette utilise les neuf captures Sprint (0 à 8) remises dans l’archive séparée ; chaque étape est accompagnée d’une explication de son évolution, de l’interface desktop aux essais réseau, aux tournois, à l’historique, au classement ELO et aux réglages d’entraînement.
- Compétences en six catégories, avec les valeurs de progression communiquées ; pas de jauge pour les outils et les compétences professionnelles.
- CV public séparé (`assets/cv/cv-public.pdf`) : le numéro de téléphone a été réellement supprimé du PDF et le document source privé n’est pas publié.

## Organisation technique

- `css/variables.css`, `global.css`, `components.css`, `animations.css`, `responsive.css`, `pro-effects.css` : styles de base.
- `css/ambient.css`, `navigation-premium.css`, `projects-premium.css`, `home-showcase.css`, `skills-premium.css`, `journey-premium.css`, `events-premium.css`, `contact-premium.css`, `footer-premium.css`, `project-gallery.css`, `interactions-cursor.css`, `responsive-premium.css` : styles modulaires de finition.
- `js/data.js` : données et coordonnées publiques.
- `js/i18n/` : traductions FR / EN / AR.
- `js/media-map.js` : correspondance des médias et logos locaux.
- `js/main.js`, `js/skills.js`, `js/pro-enhancements.js`, `js/final-interactions.js` : affichage et interactions.
- `assets/images/` : photo, logos, icônes, médias et captures de projets.

## Modifier le portfolio

- Modifier les textes dans `js/i18n/fr.js`, `en.js` et `ar.js`.
- Modifier les projets et liens dans les sections `projects` des fichiers de traduction.
- Modifier les valeurs de progression dans `skills.groups` des trois fichiers de traduction.
- Remplacer une icône ou une photo en gardant le chemin relatif indiqué par `js/media-map.js`.
- Remplacer le CV public uniquement par un PDF sans données privées ; ne pas placer le CV personnel original dans le site.

Le nom arabe affiché est celui fourni par le propriétaire : « مبارك لهنود ».

## Interactions et accessibilité

Curseur animé sur souris : point et anneau sur le contenu, main orange assortie au thème sur les liens et boutons ; le pointeur tactile/stylet reste natif, tandis qu’une souris reste prise en charge sur les appareils hybrides. Arrière-plan animé avec particules, connexions et halos colorés adaptés aux thèmes sombre et clair. Cartes 3D, progression du scroll, filtres, fenêtre de détail des technologies, galerie ouvrable en grand, focus progressif de la timeline et préférences de thème/langue mémorisées. Les animations décoratives sont réduites lorsque `prefers-reduced-motion` est activé.

## Publier sur GitHub Pages

1. Extraire l’archive et envoyer tout son contenu à la racine du dépôt GitHub (le fichier `index.html` doit rester à la racine).
2. Dans **Settings → Pages**, choisir **Deploy from a branch**.
3. Choisir la branche `main` et le dossier `/(root)`, puis enregistrer.
4. Attendre le déploiement GitHub Pages.

Tous les chemins sont relatifs, y compris dans `projets/`, afin de fonctionner sur un dépôt GitHub Pages classique.

## Limites à connaître

- Le formulaire prépare un brouillon e-mail `mailto:` ; aucun backend n’est inclus.
- SamakTrack est présenté comme prototype/concept en préparation, pas comme système de traçabilité déjà opérationnel.
- SpaceRush est présenté comme projet de jeu éducatif d’équipe pour le NASA Space Apps Challenge ; aucune récompense ou date non fournie n’est inventée.
- Le portfolio a fait l’objet de contrôles statiques (liens locaux, structure, syntaxe JS, fichiers et archive). Un test interactif final dans un navigateur réel reste recommandé avant publication.


## Révision V4

- Intégration des médias, logos et captures Sprint des projets.
- La section « TOOLKIT / Mon environnement technique » est réservée à `competences.html`.
- Les pages projet utilisent des récits illustrés propres à chaque capture. Les neuf images Sprint du Jeu de Devinette sont intégrées sans retouche.
- Les fonds neutres ont été retirés des logos lorsque cela était possible ; les captures d’écran des jeux n’ont pas été modifiées.
- Le nom arabe affiché est exactement « مبارك لهنود ».

## Révision V5

- L’écran initial affiche le logo adapté au thème et une progression de 0 à 100 % en quatre secondes maximum. Il n’a aucun bouton « Passer » et n’attend pas le téléchargement des images : les médias continuent à se charger en arrière-plan. L’écran apparaît une seule fois par session d’onglet.
- Le curseur affiche un point et un anneau sur le contenu, puis une main orange assortie au thème sur les liens, boutons et cartes interactives. Les écrans tactiles gardent leur comportement natif.
- L’arrière-plan combine des halos lents et des particules/connecteurs animés, avec des couleurs adaptées aux thèmes sombre et clair.
- TALO3BAT AV11 et SpaceRush sont retirés de l’accueil uniquement. Les deux projets restent dans le catalogue complet, avec leurs pages détaillées. Le visuel d’accueil SpaceRush a été remplacé par SamakTrack.

## Mise à jour V6 — transition fluide du curseur

- Le point et l'anneau restent centrés sur la position exacte du pointeur.
- Sur un lien, un bouton ou une carte interactive, l'anneau s'efface progressivement pendant que la main orange apparaît.
- La main arrive avec une légère mise à l'échelle et rotation amortie, ancrée sur la pointe de l'index : aucun décalage de position au changement de forme.
- En quittant l'élément interactif, la main s'efface progressivement et le point/anneau réapparaissent.
- Le passage entre éléments interactifs imbriqués (icône, texte, bouton) ne déclenche pas de clignotement.
- Le curseur natif reste préservé sur les écrans tactiles et le curseur texte reste disponible dans les champs de saisie.

## Révision V7 — arrière-plan animé renforcé

Le fond d'ambiance est visible sur toutes les pages : halos orange et bleu en mouvement lent, particules lumineuses et connexions fines. Les couleurs suivent automatiquement le thème sombre ou clair. Le canvas est limité à environ 30 FPS, réduit sur mobile, mis en pause lorsque l'onglet est caché et désactivé avec `prefers-reduced-motion`.
