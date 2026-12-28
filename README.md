# White-Room Project — V4

Application fitness mobile-first, installable sur Android comme PWA. Cette mise à jour conserve l'interface et les données locales, puis ajoute Workers AI, l'analyse alimentaire, les séances personnelles et une démonstration de mouvements en mannequin stylisé à projection 3D (Canvas 2D).

## Fonctionnalités V4

- **IA Cloud sans OpenAI** : Cloudflare Workers AI pour générer des séances OneShot et des programmes. Le générateur local reste le fallback et les résultats sont sauvegardés localement.
- **Caméra alimentaire** : envoi d'une image compressée à `/api/food-estimate`, identification indicative des aliments et portions, macros modifiables avant validation. Le modèle Vision nécessite une première activation de licence Meta depuis les paramètres.
- **Catalogue alimentaire élargi** : aliments courants et variantes, dont glace et sorbets ; recherche distante Open Food Facts avec cache local lorsque le Worker et Internet sont disponibles.
- **Séances personnelles** : créer et sauvegarder des séances avec exercices, séries, répétitions ou durée, charge, repos et durée totale ; démarrer une séance ou l'enregistrer comme effectuée. Les calories sont estimées de façon indicative selon le contenu, le volume, les repos, la durée et le poids de profil.
- **Démonstrations de mouvements à projection 3D** : mannequin rendu localement sur Canvas, avec mouvement par famille d'exercices et groupes musculaires principaux/secondaires mis en évidence. Cette visualisation est pédagogique et simplifiée, pas une capture de mouvement professionnelle.
- **Pas** : comptage par événements de mouvement tant que la PWA reste ouverte et active ; import de fichiers CSV/JSON lorsque le podomètre tiers sait exporter ses données.
- **Offline** : historique, séances, programmes téléchargés, données et catalogue local sont conservés sur l'appareil.

## IA Cloud gratuite (optionnelle)

Le Worker utilise le binding Cloudflare Workers AI. Aucun secret `OPENAI_API_KEY` n'est utilisé. Le quota Workers AI Free est limité à 10 000 Neurons par jour et partagé par les utilisateurs du Worker ; à l'épuisement, les inférences sont refusées jusqu'à la réinitialisation du quota. Les limites par IP ajoutées dans `wrangler.jsonc` réduisent les abus mais ne créent pas un quota individuel.

Déploiement et activation : voir `CLOUD-AI-SETUP-FR.md`. Après déploiement, coller l'URL de base `workers.dev` dans **Paramètres → Intelligence Cloud**. Ne coller aucune clé secrète dans l'application ou GitHub.

## Installation Android / publication statique

1. Publier tous les fichiers à la racine du dépôt GitHub Pages (notamment `index.html`, `app.js`, `exercise-3d.js`, `styles.css`, `sw.js`, `manifest.webmanifest` et les icônes).
2. Dans GitHub : **Settings → Pages → Deploy from a branch → main → /(root)**.
3. Ouvrir l'adresse GitHub Pages dans Chrome Android.
4. Choisir **Installer l'application** ou **Ajouter à l'écran d'accueil**.
5. Fermer complètement l'ancienne PWA puis la rouvrir afin que le Service Worker V5 charge les nouveaux fichiers.

Le dépôt existant se met à jour sans changer le repository : suivre `MISE-A-JOUR-GITHUB.md`.

## Limites connues

- Une PWA ne peut pas lire directement les données privées d'une autre application Android ni garantir le comptage de pas en arrière-plan. La synchronisation directe podomètre/Health Connect demandera une future passerelle Android native. En attendant, l'import CSV/JSON est disponible pour les podomètres qui proposent un export.
- Le compteur de pas par capteur fonctionne seulement lorsque le navigateur maintient l'application active ; le comportement varie selon l'appareil et les permissions disponibles.
- L'analyse photo ne peut pas mesurer précisément les poids ni reconnaître parfaitement les ingrédients cachés. Vérifier les suggestions et portions avant validation.
- La recherche Open Food Facts et l'IA Vision nécessitent une connexion. Le catalogue local et l'ajout manuel restent disponibles hors ligne.
- L'estimation calorique de séance n'est pas une mesure physiologique. Les calories des aliments dépendent des portions et des données nutritionnelles disponibles.
- La démonstration de mouvement est un mannequin stylisé à projection 3D (Canvas 2D) stylisé. Elle illustre des familles de mouvements et des zones musculaires, sans prétendre montrer exactement la biomécanique de toutes les variantes.
- Les tests de performance sont facultatifs. Ne réalise pas d'effort maximal en cas de douleur, de symptômes ou de contre-indication ; interrompt tout exercice douloureux.

## Fichiers principaux

- `index.html`, `styles.css`, `app.js` : application PWA.
- `exercise-3d.js` : moteur local des démonstrations 3D procédurales.
- `manifest.webmanifest`, `sw.js`, `icon-*` : installation et cache hors ligne.
- `worker.js`, `wrangler.jsonc` : backend Cloudflare Workers AI optionnel.
- `CLOUD-AI-SETUP-FR.md` : déploiement du Worker sans clé OpenAI.
- `MISE-A-JOUR-GITHUB.md` : mise à jour du dépôt GitHub existant.
- `CHANGELOG.md` : journal des changements.
