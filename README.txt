TFC – SITE WEB BILINGUE (FR / EN)
=================================
OUVRIR LE SITE (Windows)
1. Clic droit sur TFC-WEBSITE-COMPLET.zip > « Extraire tout… ».
2. Ouvrez le dossier extrait et double-cliquez sur index.html.
(Internet est utile uniquement pour les polices Google ; sans connexion, des polices de secours sont utilisées.)

STRUCTURE
index.html, about.html, services.html, projects.html, contact.html
css/style.css          styles + couleurs (variables en haut du fichier)
js/main.js             menu, langue, animations, galerie, lightbox, coordonnées (objet CONTACT)
js/translations.js     TOUS les textes FR et EN (clé -> texte)
js/contact.js          validation du formulaire + ENDPOINT d'envoi
assets/images          visuels
assets/icons, logo     icônes, logo, favicon

À COMPLÉTER
- Coordonnées : js/main.js, objet CONTACT (adresse, ville, téléphone, e-mail, MAP_EMBED_URL Google Maps).
  Tant qu'elles sont vides, « À compléter » s'affiche et les boutons Appeler/Écrire sont désactivés.
- Formulaire : il VALIDE les champs mais n'envoie rien tant que ENDPOINT (js/contact.js) est vide.
  Renseignez l'URL d'un service (Formspree, Web3Forms, etc.) pour recevoir les demandes.
- Images : les fichiers .svg de assets/images sont des ILLUSTRATIONS DE DÉMONSTRATION, pas des photos.
  Remplacez-les par vos photos (JPG/WebP optimisées) avec le même nom, ou changez les chemins dans les .html
  (pour la galerie : projects.html et index.html, balises <a class="g-item"> et <img>).
- Textes : les prestations sont indicatives ; à valider. Aucune date, chiffre, référence ou certification n'a été inventé.

MODIFIER UN TEXTE
Dans le HTML, chaque texte porte data-i18n="kNN". Modifiez FR et EN pour cette clé dans js/translations.js
(le texte français visible dans le HTML est la version initiale).

PUBLIER
GitHub : créez un dépôt et envoyez le contenu du dossier. Vercel : « Add New Project », importez le dépôt,
Framework = Other, aucun build : le site est statique.
