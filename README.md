# White-Room Project

Application fitness mobile-first, installable sur Android comme PWA. Cette version conserve l'interface de la première livraison et améliore le catalogue, la logique locale, les démonstrations et les thèmes.

## Nouveautés de la version 3

- Catalogue de 130 mouvements structurés par muscles principaux/secondaires, zone, pattern, niveau, type et matériel requis. Des variantes au poids du corps couvrent mieux les petits groupes musculaires (épaules, biceps, triceps, avant-bras, adducteurs, abducteurs, mollets et tibial antérieur).
- Recherche et consultation du catalogue depuis Workout.
- Sélection stricte sur les muscles principaux : les muscles secondaires ne suffisent plus à faire entrer un exercice dans une séance ciblée.
- Inventaire détaillé de 36 équipements dans le profil et dans OneShot (supports, charges, résistance, accessoires, cardio et football). Les exercices à matériel ne sont proposés que si les équipements nécessaires sont cochés. Les équipements alternatifs (par exemple haltère OU kettlebell) sont pris en charge.
- Évaluation athlétique : expérience déclarée, endurance et coordination auto-évaluées, plus tests facultatifs de pompes, squats en 60 secondes et gainage ; le générateur local adapte niveau, volume, repos et complexité. Le moteur Cloud reçoit également les performances détaillées enregistrées (séries, répétitions et charges). Les performances d'entraînement récentes contribuent à éviter les répétitions.
- Génération locale de programmes de 30 jours et OneShot avec règles de diversification, couverture des muscles sélectionnés et quatre phases de progression (adaptation, hausse graduelle du nombre de séries, intensification contrôlée, puis semaine de consolidation/décharge).
- Démonstration vectorielle animée pendant l'exercice. Il s'agit d'une animation illustrative, et non d'une vidéo biomécanique capturée.
- Thèmes complets : fond, panneaux, surfaces, cartes, boutons, navigation, textes, bordures, illustrations et couleurs d'accent.
- Les paramètres et données existantes restent en local ; la version 3 ne supprime pas le profil, l'historique ou les données déjà enregistrées.

## Mise à jour du dépôt GitHub existant

Le guide étape par étape est dans `MISE-A-JOUR-GITHUB.md`. Il explique comment remplacer les fichiers à la racine du repository actuel sans le recréer.

## Installation Android / publication statique

1. Publier tous les fichiers de ce dossier à la racine du dépôt GitHub Pages (notamment `index.html`, `app.js`, `styles.css`, `sw.js`, `manifest.webmanifest` et les icônes).
2. Dans GitHub : **Settings → Pages → Deploy from a branch → main → /(root)**.
3. Ouvrir l'adresse GitHub Pages dans Chrome Android.
4. Choisir **Installer l'application** ou **Ajouter à l'écran d'accueil**.
5. Fermer complètement l'ancienne PWA puis la rouvrir après publication afin que le Service Worker v4 charge les nouveaux fichiers.

## Génération IA Cloud (facultative, nécessite une clé API facturée)

Le mode local fonctionne sans Internet après le premier chargement. L'IA Cloud n'est activée qu'une fois le Worker déployé et son URL configurée dans **Paramètres → Intelligence Cloud**. La clé OpenAI ne doit JAMAIS être placée dans `app.js`, dans GitHub ou dans le champ de l'application. Elle reste un secret Cloudflare côté serveur.

### Déployer le backend Cloudflare Workers

Le fichier `worker.js` contient un Worker côté serveur qui utilise l'API Responses d'OpenAI et des sorties JSON structurées. Le Worker valide que les IDs d'exercices existent dans le catalogue, vérifie l'origine GitHub Pages et applique un limiteur de requêtes Cloudflare.

Prérequis : un compte Cloudflare, Node.js/npm, une clé API OpenAI avec facturation/limites configurées et la CLI Wrangler. Une génération Cloud consomme des crédits API ; surveille le budget et les limites du compte.

Depuis un terminal ouvert à la racine du dossier du projet (celui qui contient `index.html` et `worker.js`) :

```bash
npx wrangler login
npx wrangler deploy
npx wrangler secret put OPENAI_API_KEY
```

La première commande de déploiement crée le Worker. La dernière commande ajoute ensuite la clé API comme secret chiffré et publie une nouvelle version. Colle la clé API dans le terminal Wrangler ; ne l'écris jamais dans ce dépôt. Le Worker doit être déployé avec :

- `ALLOWED_ORIGIN` défini sur l'origine réelle de GitHub Pages (pour ce dépôt : `https://fut-ayanokoji.github.io`, sans `/white-room-project/`).
- `OPENAI_MODEL` : modèle API compatible Structured Outputs. Le défaut du fichier est `gpt-4o-mini`, modifiable dans `wrangler.jsonc`.
- La liaison `AI_RATE_LIMITER` définie dans `wrangler.jsonc`. Si `namespace_id` est déjà utilisé dans ton compte Cloudflare, remplace `842719` par un autre entier unique avant le déploiement.

Après déploiement, copie l'adresse `https://...workers.dev` affichée par Wrangler. Dans l'application : **Paramètres → Intelligence Cloud → URL du générateur IA sécurisé**, colle uniquement cette URL. Le client ajoute automatiquement `/api/generate`.

Le Worker envoie au modèle les informations du profil sportif, les tests fournis, l'inventaire de matériel, les dernières séances et le catalogue d'exercices afin d'adapter la programmation. Il demande `store:false` à l'API Responses. Ne renseigne que les informations utiles et consenties ; cette fonction nécessite une connexion Internet et une clé API valide.

Le limiteur Worker fourni est une protection de base et son comptage Cloudflare est approximatif, par localisation et par adresse IP. Des personnes partageant la même IP peuvent partager cette limite. Pour un usage public à grande échelle, ajoute authentification, quota par utilisateur et supervision des coûts.

### Contrat API

`POST /api/generate` accepte `kind: "oneshot"` ou `kind: "program"`. Le serveur renvoie exclusivement des IDs du catalogue fourni et les résultats sont revérifiés côté client avant sauvegarde locale. Si l'IA Cloud est absente ou indisponible, OneShot et les programmes retombent sur le générateur local.

## Données conservées et limites

- Les séances générées sont sauvegardées localement et restent consultables hors ligne. Une nouvelle génération n'a pas besoin de connexion après téléchargement.
- Les programmes créés avec une ancienne version ne sont pas automatiquement remplacés : supprime l'ancien programme et recrée-le pour bénéficier du nouveau moteur.
- Les anciennes données (profil, journal, historique, programmes, sauvegardes JSON) sont préservées. Les profils précédents qui indiquaient simplement « matériel : oui » sont migrés avec les haltères comme valeur de départ ; vérifie et corrige l'inventaire dans **Workout → Modifier mon profil**.
- L'illustration animée est une représentation pédagogique stylisée : elle ne remplace pas un coach ni une vidéo montrant exactement la biomécanique de chaque variante.
- Les calories, capacités et niveaux sont des estimations. Les tests sont facultatifs ; ne les réalise pas en cas de douleur ou de contre-indication.
- Les calories et besoins énergétiques ne sont pas des mesures médicales.

## Fichiers

- `index.html`, `styles.css`, `app.js` : PWA.
- `manifest.webmanifest`, `sw.js`, `icon-*` : installation et fonctionnement hors ligne.
- `worker.js`, `wrangler.jsonc` : intégration optionnelle IA Cloud.
- `MISE-A-JOUR-GITHUB.md` : procédure de mise à jour du repository existant.
- `.gitignore` : exclut les clés et fichiers locaux du dépôt.
