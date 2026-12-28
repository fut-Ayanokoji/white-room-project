# Activer l'IA Cloud gratuite — White-Room Project V4

White-Room garde son générateur local et ses données sur l'appareil. Cette configuration ajoute, sans clé OpenAI ni secret API payant, les fonctions cloud de génération sportive et d'analyse de repas avec **Cloudflare Workers AI**.

## Ce qu'il faut

- Un compte Cloudflare avec accès à Workers et Workers AI.
- Node.js et npm installés sur le PC.
- Le dossier extrait de cette archive, contenant `worker.js` et `wrangler.jsonc`.

Le quota gratuit Workers AI est de **10 000 Neurons par jour**, partagé par les usages qui passent par le compte. Le quota est réinitialisé chaque jour à 00:00 UTC. Une fois le quota Free atteint, les nouvelles inférences échouent jusqu'à la réinitialisation ; le Worker ne déclenche pas une facturation OpenAI. Vérifie toujours les conditions affichées dans ton tableau de bord Cloudflare. Voir les [tarifs et quotas Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/).

## 1. Déployer le Worker

1. Ouvre le dossier `white-room-project` extrait du ZIP dans l'Explorateur Windows.
2. Clique dans la barre d'adresse du dossier, écris `cmd` puis appuie sur Entrée. La fenêtre de terminal doit s'ouvrir à l'endroit où se trouvent `worker.js` et `wrangler.jsonc`.
3. Exécute ces commandes une par une :

```bash
npx wrangler login
npx wrangler deploy
```

La première commande ouvre le navigateur pour autoriser Wrangler à utiliser ton compte Cloudflare. La seconde publie le Worker et configure le binding Workers AI `AI` défini dans `wrangler.jsonc`. Le générateur sportif utilise `@cf/meta/llama-3.1-8b-instruct-fast` ; la reconnaissance photo utilise `@cf/meta/llama-3.2-11b-vision-instruct`.

**Il ne faut pas exécuter `wrangler secret put OPENAI_API_KEY` : cette version n'utilise plus OpenAI et ne demande aucune clé API OpenAI.**

Wrangler affiche une adresse qui se termine par `workers.dev`. Copie l'adresse complète affichée par TON terminal. Exemple fictif : `https://white-room-project-ai.example.workers.dev`.

## 2. Relier l'application au Worker

1. Ouvre White-Room Project V4.
2. Va dans **Paramètres → Intelligence Cloud**.
3. Colle l'adresse `workers.dev` dans **URL du générateur IA sécurisé**. Colle l'URL de base, sans `/api/generate` et sans `/api/food-estimate`.
4. Quitte le champ pour enregistrer.

L'application appelle ensuite les routes nécessaires : `/api/generate`, `/api/food-estimate`, `/api/vision-activate` et `/api/food-search`.

## 3. Activer une première fois le modèle Vision

La première utilisation de `@cf/meta/llama-3.2-11b-vision-instruct` nécessite l'acceptation de la licence Meta et de sa politique d'utilisation. Dans **Paramètres → Intelligence Cloud**, appuie une fois sur **Activer le modèle Vision** et suis le retour affiché. Cette activation ne crée pas de clé OpenAI ni de facturation OpenAI. Consulte la [fiche officielle du modèle Vision](https://developers.cloudflare.com/workers-ai/models/llama-3.2-11b-vision-instruct/).

Une fois activé, l'onglet Santé peut envoyer la photo compressée au Worker pour obtenir une proposition d'aliments, de portions et de macros. Vérifie toujours les aliments et les quantités avant de les enregistrer : une photo ne permet pas de peser précisément un repas.

## 4. Limites d'utilisation configurées

Le Worker refuse les requêtes trop fréquentes par adresse IP :

| Fonction | Limite par IP |
|---|---:|
| Séance OneShot | 4 par minute |
| Programme de 30 jours | 1 par minute |
| Analyse de photo alimentaire | 3 par minute |
| Recherche Open Food Facts | 6 par minute |

Ces plafonds réduisent les abus, mais ne représentent pas un quota individuel : plusieurs utilisateurs derrière la même IP partagent une limite, et des IP différentes partagent toujours le quota quotidien Workers AI du compte. Le quota gratuit Cloudflare constitue le plafond d'inférence de l'offre Free ; une fois épuisé, les inférences sont refusées jusqu'au renouvellement. Surveille le tableau de bord Cloudflare si tu partages l'application.

## 5. Si Wrangler signale un conflit de namespace

Dans `wrangler.jsonc`, chaque `namespace_id` de `ratelimits` doit être un entier unique. Si Cloudflare signale qu'un identifiant est déjà utilisé, remplace la valeur concernée par un autre entier non utilisé, enregistre, puis relance :

```bash
npx wrangler deploy
```

Ne modifie pas `ALLOWED_ORIGIN` pour le dépôt actuel : il doit rester `https://fut-ayanokoji.github.io` (origine seule, sans `/white-room-project/`). Si tu changes le domaine public, ajuste cette valeur et redéploie.

## 6. Utilisation hors ligne et confidentialité

- Les séances créées, programmes téléchargés, repas confirmés et données de santé restent enregistrés localement et consultables hors ligne.
- Sans connexion, la génération locale continue à fonctionner. L'analyse de photo par IA et la recherche distante Open Food Facts nécessitent Internet ; l'ajout manuel et le catalogue local restent disponibles.
- Pour une génération Cloud, le Worker reçoit le contexte sportif utile. Pour l'analyse alimentaire, l'image et la description éventuelle sont transmises à Cloudflare pour l'inférence. Le code du Worker ne crée pas de bibliothèque de photos utilisateur.
- Ne transmets que les informations que tu acceptes de partager et consulte les règles de confidentialité des services tiers utilisés.
