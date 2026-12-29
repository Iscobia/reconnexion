# Exigences produit — PWA RECONNEXION

## Objectif
Construire la PWA RECONNEXION à partir d’une copie fidèle de `base-pwa-coaching`, en traitant ses trois cycles comme des programmes distincts, tout en gardant l’expérience quotidienne et le lecteur intégré de la base.

## Référence et périmètre
- Référence de code confirmée par l’utilisatrice : https://github.com/Iscobia/base-pwa-coaching. Le dépôt `pwa-core` n’est pas une base à fusionner pour cette tâche.
- Conserver les composants, mécanismes, noms et esthétique de la copie de base; ne modifier que ce qui est nécessaire à RECONNEXION ou explicitement demandé.
- L’utilisatrice décidera à la fin de l’implémentation de la valeur finale de `ALLOWED_APP_IDS`.
- Ne pas changer les autres programmes, leurs écrans, ni les deux thèmes Marbre/Basalte.

## Programmes et progression
- Ajouter `cycle1`, `cycle2` et `cycle3` comme programmes autonomes dans `config.js`, le sélecteur existant et `data/defis.js`.
- Chaque cycle comporte 21 défis issus du calendrier fourni.
- Préserver la mécanique de progression quotidienne, validation, rattrapage et transition de `base-pwa-coaching`. Les défis du cycle pilotent les passages; la fin d’un cycle recommande le suivant si le flux affiché ne contient que ces cycles.
- Chaque cycle a un stockage indépendant.
- Garder les cartes de programme existantes; utiliser les dégradés corrigés demandés :
  - Cycle 1 : `linear-gradient(160deg, #9c4f71 0%, #8e3a5f 100%)`
  - Cycle 2 : `linear-gradient(160deg, #438a82 0%, #006b5f 100%)`
  - Cycle 3 : `linear-gradient(160deg, #c97848 0%, #a65728 100%)`
- Insérer le curseur de progression du cycle dans l’indicateur `Jour X/21` sans réorganiser le reste de l’écran.

## Support intégré
- Reprendre le modèle de lecteur FONDATION dans `data/fondation`; copier le dossier vers `data/cycle1`, `data/cycle2` et `data/cycle3`, avec des clés de sauvegarde indépendantes et un dossier `images`.
- Les fichiers de données des cycles s’appellent `cycle1-support.js`, `cycle2-support.js`, `cycle3-support.js`; le lecteur reste le lecteur intégré de la base.
- Transcrire le texte du corps réel de `RECONNEXION_Support+Exercices.odt`, en une page leçon par piste audio selon `Corresondancechapitres-audiobook.ods`. Ignorer la table des matières du document et corriger les numéros de page collés aux titres.
- À la réouverture, revenir à la dernière leçon non intégrée consultée (ou à la première non intégrée si aucune n’a été choisie). Différencier visuellement et dans le sommaire « écoutée mais non intégrée » et « intégrée ».
- Afficher un lecteur audio par piste. Les variantes avec/sans musique du massage des pieds sont deux lecteurs dans une seule leçon, précédés chacun du libellé correspondant. Sur la même ligne, disposer le lecteur et un unique bouton de cache en deux colonnes, sans texte d’état extérieur : « Média non téléchargé » démarre le téléchargement, « Téléchargement en cours » l’interrompt si on l’active, et « Audio téléchargé et prêt à l’écoute ! » supprime la copie locale si on l’active.
- Au début du seul cycle 1, proposer les PDF imprimables et les commandes de gestion audio. Ne pas répéter les PDF au début des cycles 2 et 3.
- Les 31 FLAC sont servis depuis le stockage média public durable du projet, hors Git. Les lecteurs utilisent les URL stables retournées au téléversement. Le service worker et Cache Storage permettent l’écoute hors ligne après lecture à la demande ou téléchargement choisi, sans précharger les pistes à l’installation.
- Au début du cycle 1, offrir le téléchargement de toutes les pistes, le téléchargement des pistes sélectionnées et le réglage « Supprimer automatiquement après écoute ». Le menu contextuel de chaque piste conserve « Garder cet audiobook » et « Gérer mes préférences de sauvegarde », et propose aussi « Supprimer cet audiobook ».
- Les titres « L’esprit de RECONNEXION », « Le rythme t’appartient » et « Comment utiliser ce programme au mieux » sont des titres H2 en Cinzel dans le support numérique.
- Les chips RECONNEXION affichent « CYCLE 1 », « CYCLE 2 » ou « CYCLE 3 » en titre, avec l’intitulé du cycle en sous-titre (sans répéter « RECONNEXION »). Le nom de programme affiché dans le lecteur reste « RECONNEXION »; son sous-titre conserve l’intitulé du cycle. Le lecteur applique aux accents de chaque cycle les styles du sommaire actif, de la barre latérale et des couleurs de texte, sans changer les dégradés des chips ni les thèmes Marbre/Basalte.
- Afficher une barre de progression sous « Progression réelle » dans le sommaire du support; conserver le pourcentage et le décompte existants.
- Les vidéos YouTube intégrées sont seules affichées (pas de lien brut au-dessus); leurs iframes sont centrées à 50 % de largeur et leur attribut de titre contient l’URL comme solution de repli textuelle.
- Proposer au début du support les PDF actualisés du support et du calendrier; proposer la carte de réflexologie dans la leçon correspondante. Chaque figure est unique par leçon, placée après sa première évocation, dans un encadré assorti à la barre latérale avec légende. Le visuel promotionnel RECONNEXION est retiré.
- Cycle 1 : illustration 1 (Destination M1) avant « Mon expérience personnelle », largeur 100 %; illustration 2 (portrait complet de l’Épanchoir) flottant à droite à 30 % sur desktop, centrée à 80 % sur mobile; illustration 3 (gros plan de l’Épanchoir) après « En gros… Ça peut donner ça : », largeur 100 %; illustration 4 (tableau de visualisation) après « Voici un exemple au cas où tu as du mal à imaginer : », largeur 100 %.
- Cycle 2 : illustration 5 affichée une seule fois, avec la légende « Illustration 5 : Cartes des zones réflexes des pieds d'après la praticienne Lucy Lloyd Barker », largeur 100 %; illustration 6 (grille du massage sur le pied) flottante à droite à 30 % sur desktop, centrée à 80 % sur mobile, une seule fois dans l’unique leçon de massage.
- Intégrer les chips des autres cycles directement à la liste des leçons de la sidebar gauche et du tiroir mobile, sans encadré/titre séparé et jamais dans le contenu d’une leçon. Les cycles antérieurs au cycle ouvert précèdent toutes ses leçons; les cycles ultérieurs les suivent. Les chips gardent leur bordure visible au repos et assombrissent seulement leur fond au survol. Leur libellé donne le numéro et le titre du cycle; le statut est « Terminé » si toutes ses leçons sont terminées, « Écouté/Lu - À réexplorer » si au moins une leçon porte cet état, sinon « À terminer » pour un cycle antérieur au cycle ouvert et « À explorer » pour un cycle ultérieur. Chaque chip ouvre le support du cycle visé.
- Pour tous les programmes, déplacer le lien d’accès au support de `footer-content` sous « Marquer comme accompli », en conservant sa destination spécifique (lecteur intégré, Systeme.io ou réservation). Le lien adopte un fond en nuances de gris et une bordure reprenant le dégradé de l’action du programme; le logo et le reste du pied de page/son bloc technique restent en place.
- Le bouton d’accès support conserve ses couleurs de fond, reçoit une bordure dorée double et occupe 100 % de la largeur.
- Remplacer visuellement le compteur compact « Jour X/Y » par la barre de progression pleine largeur existante, en conservant l’indication « Jour X/Y » à l’intérieur.

## Médias, sécurité et indexation
- Les WAV de l’archive fournie restent les masters. Convertir en FLAC sans perte; ne jamais utiliser les pistes pour créer ou cloner une voix.
- Charger une piste seulement quand l’utilisateur la demande; la mettre en cache sur l’appareil si le navigateur le permet afin de permettre une écoute hors ligne.
- Éviter de stocker de gros médias dans Git; les servir depuis l’espace de stockage média du projet.
- Pas d’authentification demandée. Ajouter la non-indexation par les moteurs de recherche. Cette mesure ne constitue pas une protection contre l’extraction par une personne qui a accès à la PWA.
- Utiliser l’icône source `RECONNEXION_logo.webp` fournie par l’utilisatrice pour RECONNEXION.


## Zone surprise Oracle (ajout confirmé)
- Sous les Notes et avant le logo, afficher pour EMERGENCE, ENVOL et les Cycles RECONNEXION 1–3 une zone compacte de 550 × 70 px maximum, extensible au jeu complet après saisie du code exact `M0nDeckDecouverte`. Mémoriser seulement l’état déverrouillé dans le stockage local de l’appareil; ce mécanisme n’est pas une authentification.
- Le logo `RECONNEXION_logo.webp` est affiché dans le pied de page des cycles 1–3 seulement; les icônes favicon et d’installation restent inchangées.
- Dans la leçon Cycle 3-A, sous « On y va ? », charger un aperçu Oracle interactif. À la fin, présenter la phrase, le code copiable et le bouton exact « Je débloque mon espace de tirage ! » qui ferme le support et ramène à la zone dorée.
- Charger le script et chaque image à la demande. Les images sont récupérées en `no-store`, transformées en URL Blob temporaires en mémoire puis libérées à la fermeture de la page; aucune image ni le script ne sont ajoutés explicitement au pré-cache Service Worker/Cache Storage.
