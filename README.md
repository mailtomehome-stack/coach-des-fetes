# Coach des fêtes

Une application gratuite pour organiser une fête pas à pas : enfants, ados, adultes, seniors et grands évènements.

## Installer

Bouton « Installer l'appli » sur l'accueil, ou lien direct : https://mailtomehome-stack.github.io/coach-des-fetes/?installer

- **iPhone ou iPad** : bouton Partager, puis « Sur l'écran d'accueil ».
- **Android** : menu du navigateur, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».

Après une première ouverture en ligne, elle fonctionne sans connexion.

## D'un appareil à l'autre

« Continuer sur un autre appareil » fait passer une fête par un code à viser ou par un lien, dans les deux sens. Dans l'adresse, la fête suit le signe # : le navigateur ne transmet pas cette partie au serveur. Lecture du code : jsQR 1.4.0 (Apache 2.0, corrigé pour les codes de version 23) ; dessin du code : qrcode-generator 2.0.4 (MIT).

## Importer ses invités

Page Invités, « Importer une liste » : tableau Excel (.xlsx), fichier CSV ou noms collés, avec vérification avant l'ajout. Le fichier est lu sur l'appareil, sans aucun envoi.

## Version PC Windows

`pc/Envoyer-au-PC.exe` est l’installateur Windows, facultatif et non signé : il apporte Coach dans sa fenêtre et la liaison avec le mobile par le Wi-Fi de la maison. Marche à suivre : https://mailtomehome-stack.github.io/coach-des-fetes/?windows. Sans droits d’administrateur ; la liaison démarre avec Windows.

## Données

Fêtes, invités et photos restent dans le navigateur de l'appareil. Rien d'une fête n'est envoyé à un serveur, et aucun outil ne mesure l'audience. Une note en étoiles, facultative, ne part que sur « Envoyer ma note » : le nombre d'étoiles rejoint un total chez GoatCounter (odomino.goatcounter.com), qui reçoit aussi, comme tout site, l'adresse IP et le nom du navigateur, et déclare ne pas conserver l'adresse IP (https://www.goatcounter.com/help/privacy). L'hébergeur, GitHub, reçoit comme tout site les informations de connexion. Effacer les données du navigateur efface les fêtes. La page « Sauvegarder mes fêtes » en garde une copie dans un fichier, sans les photos, et la reprend sur un autre appareil.

## Mettre en ligne avec GitHub Pages

Dans le dépôt : Settings, Pages, « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Limites connues

- Recettes : reprises de pages publiées, citées dans chaque fiche avec ce qui a été adapté. Quantités ramenées au nombre d'invités, étapes reformulées. Pas essayées en cuisine par l'auteur de l'application.
- Fiches de traditions, de sécurité et de confort : confrontées à la plupart de leurs sources par une intelligence artificielle le 25 décembre 2026, pas encore relues par des personnes concernées ni par des professionnels.
- Les sources et leurs dates figurent dans la page « Sources et limites ».

## Contenu

- `index.html` : toute l'application.
- `manifest.webmanifest`, `icones/` : installation sur l'écran d'accueil.
- `sw.js` : fonctionnement hors connexion.
- `version.json` : version en ligne, comparée à celle de l'appareil pour proposer la mise à jour.
- `polices/` : Hanken Grotesk et Bodoni Moda, sous licence SIL Open Font License 1.1.
