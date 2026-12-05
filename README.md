# Free Radio Player - By MrMazure

Player web gratuit pour webradio. **Aucun PHP, aucune base de données** : envoyez le dossier sur votre hébergement, renseignez l'adresse de votre flux, c'est en ligne.

🎧 **[Tester le player](https://freeradioplayer.net/demo/)**

*English version below.*

---

## Fonctionnalités

- **Titrage automatique** lu directement sur le serveur : Icecast, Shoutcast v2, AzuraCast (ou API personnalisée).
- **Pochettes d'album** via iTunes et Deezer, gratuitement et sans clé d'API, avec contrôle de l'artiste pour éviter les mauvaises pochettes.
- **Historique de diffusion** (Shoutcast et AzuraCast ; avec Icecast il se construit au fil des titres).
- **Installable comme une application (PWA)** sur Android, iPhone et ordinateur, sans passer par un store. Compatible [PWABuilder](https://www.pwabuilder.com) pour publier sur le Google Play Store et le Microsoft Store.
- **Version mobile dédiée** : grande pochette, titre sous la pochette, panneaux plein écran.
- **Titre et pochette sur l'écran de verrouillage** du téléphone (Media Session).
- **Fond flouté** aux couleurs de la pochette en cours.
- **Titres longs** : défilement en boucle avec pause, fondu sur les bords, arrêt au survol, compatible « Réduire les animations ».
- **Reconnexion automatique** si le flux coupe, volume mémorisé, gestion du blocage de la lecture automatique.
- **Multiradios** : liens vers vos autres webradios.
- **Emplacement publicitaire** (300 × 250) et liens réseaux sociaux (dont X et TikTok).
- **Accessible** : lecteurs d'écran, navigation et raccourcis clavier.
- **Léger** : sans jQuery ni dépendance, environ 23 Ko de scripts. Score Lighthouse mobile : 99 en performance, 100 en accessibilité.

## Installation

1. Téléchargez le dossier et envoyez-le sur votre hébergement.
2. Dans `config/config.js`, indiquez le nom de la radio et l'adresse complète du flux :

   ```js
   var PLAYER_CONFIG = {
     name: "Ma Radio",
     stream: "https://monserveur.com:8000/live",
     nowPlaying: "",   // vide = détection automatique
     lang: "fr"        // "fr" ou "en"
   };
   ```

3. Choisissez vos deux couleurs dans `config/theme.css` (`--color-main` et `--color-text`) : les autres teintes sont calculées automatiquement.
4. Remplacez les images du dossier `img/` en gardant les mêmes noms.
5. Complétez les 4 zones numérotées de `index.html` (infos radio, autres radios, publicité, réseaux sociaux).

Le guide complet est dans [FR-Installation.txt](FR-Installation.txt) (application PWA, dimensions des images, dépannage du titrage).

### Mise à jour depuis une version précédente

Remplacez tous les fichiers **sauf** `config/`, `img/` et `index.html` : vos réglages, couleurs et images sont conservés. Ajoutez seulement les nouveaux fichiers de la V5.2 : `config/manifest.webmanifest` et le dossier `img/icons/`.

### Raccourcis clavier

`Espace` lecture/pause · `M` muet · `flèches` volume · `Échap` fermer un panneau

## Nouveautés

Voir [UPDATES.txt](UPDATES.txt) pour l'historique complet des versions.

---

## English

Free web player for internet radio stations. **No PHP, no database**: upload the folder to your web host, set your stream address, and you're live.

🎧 **[Try the player](https://freeradioplayer.net/demo/)**

**Features:** automatic now playing (Icecast, Shoutcast v2, AzuraCast), album covers from iTunes and Deezer (free, no API key), play history, installable as an app (PWA, PWABuilder-ready for Google Play and Microsoft Store), dedicated mobile layout, lock-screen title and cover, auto-reconnect, multi-station links, ad slot, social links, keyboard shortcuts and screen-reader support. Lightweight: no jQuery, about 23 KB of scripts.

**Installation:** set `name` and `stream` in `config/config.js`, pick your two colors in `config/theme.css`, replace the images in `img/`, and fill in the 4 numbered zones in `index.html`. Full guide: [ENG-Installation.txt](ENG-Installation.txt).

---

## Licence

Projet totalement libre : utilisez-le, modifiez-le et partagez-le comme vous le souhaitez.
*Completely free: use, modify and share it as you wish.*

## Soutien

Merci à ceux qui ont soutenu le projet : Fabrice.N, William.H, Geoffrey.B, Fabrice.B, Frederic.S, Mathias.R, Mike.L, jerome.V.

☕ Soutenir le projet / Support the project : [ko-fi.com/mrmazure](https://ko-fi.com/mrmazure)
