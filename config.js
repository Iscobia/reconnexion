// config.js (dans sekhamet-enveloppe/)

/* =========================================================
   CONFIGURATION DE L'APPLICATION
   ========================================================= */

const urlParams = new URLSearchParams(window.location.search);
const appFromUrl = urlParams.get("app");

/* =========================================================
   CONFIGURATION DES PROGRAMMES À AFFICHER
   ========================================================= */

// CHANGER CETTE VARIABLE pour choisir les pages gérées par l'app :
// variables possibles : ["origine", "enveloppe", "emergence"]
// puis quand les paramètres seront entrés "fondement" (pour la mini-app bonus sur la préparation de notre environnement pour bien vivre le programme principal) et éventuellement "envol"
window.ALLOWED_APP_IDS = ["cycle1","cycle2","cycle3"];
// Les notifications suivent exactement les mêmes pages
window.NOTIFICATION_APP_IDS = window.ALLOWED_APP_IDS;

// CHANGER CETTE VARIABLE pour choisir la PAGE PAR DÉFAUT vers laquelle on est redirigé en cas de soucis :
window.DEFAULT_APP_ID = "cycle1";
window.TECH_SUPPORT_EMAIL = "contact@sekhamet.com";

// Ordre de progression par défault
window.PROGRAM_FLOW = ["cycle1","cycle2","cycle3"];

// OneSignal : laisser sur false tant que tu veux seulement les notifs natives
window.ENABLE_ONESIGNAL = false;

// Programme actif
window.APP_ID = window.ALLOWED_APP_IDS.includes(appFromUrl)
  ? appFromUrl
  : window.DEFAULT_APP_ID;


/* =========================================================
   CONFIGURATION DES PROGRAMMES
   ========================================================= */

window.APP_CONFIGS = {
  cycle1: {
    ID: "cycle1", NAME: "RECONNEXION · CYCLE 1", STORAGE_PREFIX: "reconnexion_cycle1_", FAVICON: "./core/assets/icons/RECONNEXION-logo.webp",
    CACHE_NAME: "reconnexion-cycle1-pwa-v1", FOOTER_LOGO: "./core/assets/icons/RECONNEXION-logo.webp", ICON_192: "./core/assets/icons/FONDATION-192.png", ICON_512: "./core/assets/icons/FONDATION-512.png",
    NOTIF_TITLE: "RECONNEXION — Cycle 1", INSTALL_TITLE: "Installer RECONNEXION ?", INSTALL_LABEL: "📱 Installer RECONNEXION sur l'écran d'accueil",
    MAIN_TITLE: "Prendre conscience", BROWSER_TITLE: "RECONNEXION — Prendre conscience", TOTAL_DAYS: 21, SUPPORT_URL: "#cycle-support-cycle1"
  },
  cycle2: {
    ID: "cycle2", NAME: "RECONNEXION · CYCLE 2", STORAGE_PREFIX: "reconnexion_cycle2_", FAVICON: "./core/assets/icons/RECONNEXION-logo.webp",
    CACHE_NAME: "reconnexion-cycle2-pwa-v1", FOOTER_LOGO: "./core/assets/icons/RECONNEXION-logo.webp", ICON_192: "./core/assets/icons/FONDATION-192.png", ICON_512: "./core/assets/icons/FONDATION-512.png",
    NOTIF_TITLE: "RECONNEXION — Cycle 2", INSTALL_TITLE: "Installer RECONNEXION ?", INSTALL_LABEL: "📱 Installer RECONNEXION sur l'écran d'accueil",
    MAIN_TITLE: "Te reconnecter", BROWSER_TITLE: "RECONNEXION — Te reconnecter", TOTAL_DAYS: 21, SUPPORT_URL: "#cycle-support-cycle2"
  },
  cycle3: {
    ID: "cycle3", NAME: "RECONNEXION · CYCLE 3", STORAGE_PREFIX: "reconnexion_cycle3_", FAVICON: "./core/assets/icons/RECONNEXION-logo.webp",
    CACHE_NAME: "reconnexion-cycle3-pwa-v1", FOOTER_LOGO: "./core/assets/icons/RECONNEXION-logo.webp", ICON_192: "./core/assets/icons/FONDATION-192.png", ICON_512: "./core/assets/icons/FONDATION-512.png",
    NOTIF_TITLE: "RECONNEXION — Cycle 3", INSTALL_TITLE: "Installer RECONNEXION ?", INSTALL_LABEL: "📱 Installer RECONNEXION sur l'écran d'accueil",
    MAIN_TITLE: "Reprendre ta place", BROWSER_TITLE: "RECONNEXION — Reprendre ta place", TOTAL_DAYS: 21, SUPPORT_URL: "#cycle-support-cycle3"
  },
};


/* =========================================================
   CONFIG ACTIVE
   ========================================================= */

window.APP_CONFIG = window.APP_CONFIGS[window.APP_ID] || window.APP_CONFIGS.enveloppe;
