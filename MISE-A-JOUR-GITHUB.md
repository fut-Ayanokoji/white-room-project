# Mettre à jour le dépôt GitHub existant — White-Room Project V4

Cette archive met à jour le dépôt existant. Elle conserve la clé de stockage locale de l'application et ne demande pas de recréer le repository.

1. Extrais `White-Room-Project-v4.zip` sur ton PC.
2. Ouvre `https://github.com/fut-Ayanokoji/white-room-project`.
3. Dans l'onglet **Code**, clique **Add file → Upload files**.
4. Ouvre le dossier extrait et sélectionne les fichiers qu'il contient (pas le dossier parent). Glisse-les dans GitHub.
5. Accepte le remplacement des fichiers existants portant le même nom et l'ajout de `exercise-3d.js`.
6. Clique **Commit changes** et valide sur la branche `main`.
7. Ne modifie pas **Settings → Pages** : la publication existante doit continuer à utiliser `main` et `/(root)`.
8. Une fois GitHub Pages mis à jour, ferme complètement White-Room Project sur Android puis rouvre son adresse habituelle. Le Service Worker V5 recharge les ressources. Si l'ancienne version apparaît encore, actualise la page ou ferme/réouvre Chrome.

La clé locale `white-room-project-v1` est conservée. Le profil, les historiques, le journal alimentaire, les programmes et les sauvegardes déjà présentes sur chaque appareil ne sont pas volontairement effacés par cette mise à jour.

## Fonctions ajoutées en V4

- Worker Cloudflare Workers AI, sans clé OpenAI.
- Génération cloud de séances et programmes, avec repli local.
- Analyse photo des repas, après configuration du Worker et activation initiale du modèle Vision.
- Recherche alimentaire locale enrichie et recherche distante Open Food Facts.
- Créateur de séances personnelles avec exercices, séries, répétitions/durée, charge, repos, durée réelle et estimation indicative des calories.
- Démonstration de mouvement en mannequin stylisé à projection 3D (Canvas 2D), rendue localement.
- Compteur de pas par capteur lorsque l'application reste ouverte, plus import de fichiers CSV/JSON exportés par certaines applications podomètre.

## À savoir pour les pas Android

Cette version est une PWA et ne peut pas lire directement, en arrière-plan, la base privée d'une autre application Android. Le compteur intégré dépend des événements de mouvement disponibles dans le navigateur et doit rester ouvert/actif ; le comportement dépend du téléphone et du navigateur. Pour une synchronisation automatique fiable avec Health Connect ou une application podomètre, il faudra ensuite créer une vraie passerelle Android native. En attendant, l'import CSV/JSON offre une solution de transfert quand l'application tierce sait exporter ses données.

## À propos de l'IA Cloud

Le mode local continue à fonctionner sans serveur. Pour activer Workers AI, déploie `worker.js` avec Cloudflare en suivant `CLOUD-AI-SETUP-FR.md`. La version V4 ne contient aucune clé API OpenAI et n'en demande pas.
