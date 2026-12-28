# White-Room Project

Application fitness mobile-first, installable sur Android comme PWA (Progressive Web App). L'interface est conçue pour un écran de téléphone et les données restent sur l'appareil.

## Fonctionnalités utilisables

- Profil initial et préférences (objectif, fréquence, taille, poids, matériel).
- Huit cycles de 30 jours générés localement à partir du profil, avec jours de repos et séances enregistrées hors ligne.
- Séances autonomes par groupe musculaire et niveau ; générateur OneShot avec muscles, cardio et inventaire d'équipement.
- Lecteur de séance avec chronomètre, pause, reprise, redémarrage, abandon, ajout/retrait d'exercices, variante avec haltères, charges et fin anticipée.
- Historique des mouvements réellement terminés et calories estimées.
- Journal de nutrition avec aliments courants intégrés, aliments personnalisés, macros, hydratation, activités et compteur de pas manuel/capteur de mouvement du navigateur (selon appareil).
- Thèmes, volumes, alertes et synthèse vocale locale.
- Export et import JSON pour transférer les données entre appareils.
- Cache hors ligne via Service Worker après le premier chargement sur une origine HTTPS ou localhost.

## Installer sur Android

1. Déploie le contenu de ce dossier sur un hébergement statique HTTPS (par exemple GitHub Pages, Netlify ou Cloudflare Pages). Il n'y a pas de compilation serveur à faire.
2. Ouvre l'URL dans Chrome sur Android.
3. Dans le menu Chrome, choisis **Installer l'application** ou **Ajouter à l'écran d'accueil**.
4. Lance White-Room Project depuis l'icône. Après le premier chargement, les écrans et données de base sont disponibles hors ligne.

Pour tester sur ordinateur : `python3 -m http.server 8000`, puis ouvre `http://localhost:8000`.

## Données et limites d'intégration

Cette version est autonome et ne requiert pas de clé API. La génération d'entraînements est une logique locale fondée sur une bibliothèque d'exercices : ce n'est pas un appel à un modèle d'IA distant. La base alimentaire intégrée est un petit catalogue de départ, pas l'intégralité de YAZIO. La photo d'un repas est attachable et descriptive, mais aucune IA de reconnaissance nutritionnelle n'est connectée. La lecture des codes-barres ne consulte pas de catalogue commercial externe.

La connexion Google/Facebook, la synchronisation cloud, Health Connect/Podomètre tiers et l'association YAZIO ne sont pas activées : elles nécessitent un backend, des clés OAuth et/ou des API autorisées. Le transfert JSON est disponible dès maintenant. Le compteur de pas par mouvement du navigateur est expérimental et ne fonctionne que tant que la page est active ; il ne remplace pas Health Connect.

Les calories et besoins énergétiques sont des estimations générales. L'application ne fournit pas de diagnostic ni de conseil médical.
