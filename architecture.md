# Architecture — PWA RECONNEXION

## Référence et cadre
Le projet est une copie de `https://github.com/Iscobia/base-pwa-coaching`, explicitement confirmée par l’utilisatrice comme référence exacte. Les composants d’origine — `index.html`, `config.js`, `data/defis.js`, `core/app.js`, `core/notifications.js`, `core/style.css`, `theme.css`, `service-worker.js`, le manifeste, les fonds, les polices, le skin switcher, le calendrier, les notes et le bloc technique — restent le socle. Le moteur distinct `pwa-core` n’est pas fusionné.

## Conception
Réutiliser strictement l’esthétique présente dans la base : thèmes Marbre et Basalte, images d’arrière-plan, Cinzel/Lora, codes d’état, géométrie de boutons et des cases de progression, et structure de l’écran. Les trois cycles utilisent les dégradés RECONNEXION corrigés dans `requirements.md`; aucune nouvelle direction graphique n’est introduite. Le lien Support conserve son comportement et sa destination par programme, est déplacé de `footer-content` sous le bouton « Marquer comme accompli » et reçoit un fond gris bordé du dégradé d’action existant. Le logo reste dans le footer.

## Architecture applicative
- `config.js` garde le choix du programme par `?app=`, `ALLOWED_APP_IDS`, `PROGRAM_FLOW` et les entrées d’`APP_CONFIGS`.
- `data/defis.js` garde le modèle natif des tableaux de défis et `window.DEFIS_BY_APP`.
- `core/app.js` reste responsable de la mécanique quotidienne existante; ses ajouts sont limités au sélecteur des cycles, au déplacement du lien support pour RECONNEXION et à l’affichage du curseur de cycle.
- Les trois répertoires de support reprennent `data/fondation`; le script de données de cycle choisi est chargé avant le lecteur commun `support-overlay.js`. Les clés `storageKey` et `formStorageKey` sont spécifiques à chaque cycle.
- Le format des supports reste celui du lecteur FONDATION (`window.FONDATION_SUPPORT`, `meta`, `sections`, HTML de leçon) afin de préserver son sommaire, son overlay, ses formulaires et ses interactions.
- Les fichiers audio FLAC sont des objets séparés dans le stockage média durable public du projet, référencés par leurs URL immuables dans les pages de leçon et le catalogue audio. Ils ne sont pas versionnés dans Git ni copiés dans le dossier du site. Cache Storage conserve localement les pistes demandées par lecture ou téléchargement sélectionné; le service worker sert ces objets hors ligne, y compris les requêtes de plage (Range) du lecteur natif. Aucune piste n’est préchargée à l’installation.
- `data/reconnexion-audio.js` contient l’index des URL d’audio. `data/audio-offline.js` gère le cache, la liste des pistes choisies, la préférence de suppression après écoute et les commandes du Cycle 1. Une leçon peut contenir plusieurs lecteurs audio indépendants.
- `data/fondation/support-overlay.js` ajoute à l’index de la sidebar, après les titres de leçons (et à l’index du tiroir mobile), des liens vers les autres cycles RECONNEXION. Ils ne sont pas ajoutés au corps des leçons. Leurs statuts sont calculés depuis les clés de sauvegarde propres aux cycles; la navigation passe par `?app=cycleN&manual=1&openSupport=1` afin d’ouvrir directement le lecteur du cycle cible sans déclencher la redirection automatique du parcours.
- Le lecteur commun garde le rendu FONDATION par défaut. Le nom RECONNEXION, le cycle courant et les variables d’accent du lecteur sont déterminés à partir des métadonnées de chaque support RECONNEXION; les couleurs des chips de programme sont indépendantes.

## Sources du contenu
- Base : dépôt GitHub `https://github.com/Iscobia/base-pwa-coaching`.
- Texte du support : `RECONNEXION_Support+Exercices.odt`; le corps structuré commence au vrai titre « Cycle 1 — PRENDRE CONSCIENCE » après les paragraphes de table des matières.
- Correspondance des leçons et pistes : `/home/ubuntu/upload/Corresondancechapitres-audiobook.ods`.
- Calendrier : `RECONNEXION_Défis journaliers.pdf`.
- PDF support actualisé : `RECONNEXION_Support.pdf`.
- Carte réflexologie : `Réflexologie Plantaire_Cartes.pdf`.
- Audio master : `Audiobooks.zip` (31 pistes WAV); aucune synthèse ou imitation vocale.
- Icône : `RECONNEXION_logo.webp`.

## Ressources statiques
Les documents imprimables sont des fichiers statiques inclus dans les dossiers de support. Les 31 fichiers FLAC sont trop lourds pour Git et sont destinés au stockage média dédié. Les URL d’audio ne sont pas chargées à l’ouverture de la PWA; le cache local ne s’alimente qu’après une demande de lecture. L’accès est sans authentification, conformément à la demande; `noindex` réduit la découvrabilité mais n’empêche pas un visiteur autorisé d’extraire les contenus.


## Zone surprise Oracle
La zone d’accueil est pilotée par `core/app.js` et n’est visible que pour `emergence`, `envol`, `cycle1`, `cycle2` et `cycle3`. Le stockage local conserve un booléen de déverrouillage, pas le code. Le script Oracle est récupéré lors du montage seulement, sans cache HTTP explicite, et le rendu des cartes est adapté en mémoire pour charger les faces par `fetch(cache: "no-store")` puis Blob URL; les Blob URLs sont révoquées à la sortie de page. La prévisualisation du Cycle 3-A est montée uniquement lorsque le support est ouvert sur la leçon. Le service worker n’est pas modifié et ne pré-cache aucune ressource Oracle. Les icônes d’installation demeurent celles actuellement configurées; `FOOTER_LOGO` personnalise uniquement le logo RECONNEXION du pied de page.
