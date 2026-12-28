# Activer l'IA Cloud — White-Room Project

L'application fonctionne sans ce service : le générateur local reste disponible hors ligne. Ce guide active en plus la génération Cloud des séances OneShot et des programmes de 30 jours.

## Ce qu'il faut

- Un compte Cloudflare pour héberger le Worker.
- Node.js et npm installés sur le PC.
- Une clé API OpenAI avec une méthode de facturation et des limites d'utilisation configurées. **La facturation API est distincte d'un abonnement ChatGPT.**
- Le dossier racine du projet, celui qui contient `index.html`, `worker.js` et `wrangler.jsonc`.

## 1. Préparer la clé API

Crée une clé API dans le tableau de bord OpenAI Platform. Garde-la privée. Ne l'envoie pas dans GitHub, dans une capture d'écran ou dans le champ de paramètres de l'application.

## 2. Déployer le Worker Cloudflare

1. Ouvre le dossier `white-room-project` extrait du ZIP dans l’Explorateur Windows.
2. Clique dans la barre d'adresse du dossier, écris `cmd` puis appuie sur Entrée. Une fenêtre de terminal s’ouvre à la racine du projet, là où se trouve `wrangler.jsonc`.
3. Exécute les commandes suivantes une par une :

```bash
npx wrangler login
npx wrangler deploy
npx wrangler secret put OPENAI_API_KEY
```

La première commande ouvre le navigateur pour autoriser Wrangler à utiliser ton compte Cloudflare. Si npm demande l'autorisation d'utiliser Wrangler, accepte.

La deuxième commande publie le Worker. La troisième demande la clé API : colle-la dans le terminal et valide. La clé est enregistrée côté Cloudflare ; elle n'est pas ajoutée aux fichiers du projet.

Le déploiement affiche une adresse se terminant par `workers.dev`. Copie l'adresse complète, par exemple `https://white-room-project-ai.ton-identifiant.workers.dev` (ceci est un exemple, pas ton adresse réelle).

## 3. Relier l'application au Worker

1. Ouvre White-Room Project.
2. Va dans **Paramètres**.
3. Dans **Intelligence Cloud**, colle l'adresse `workers.dev` dans **URL du générateur IA sécurisé**.
4. Quitte le champ pour enregistrer, puis ferme les paramètres.

L'application ajoute automatiquement `/api/generate`. Ne colle pas ta clé API dans l'application.

## 4. Vérifier

- Avec Internet et l'URL du Worker configurée, génère une séance OneShot : l'application tente l'IA Cloud.
- Après génération, la séance est enregistrée localement et reste accessible hors ligne.
- Sans Internet, sans Worker ou si l'IA répond avec une erreur, le générateur local prend le relais.

## Sécurité et coûts

Le Worker garde la clé API côté serveur, vérifie l'origine du site, limite les requêtes à 8 par minute et rejette les requêtes trop volumineuses. La limitation Cloudflare est indicative et se compte par adresse IP et localisation ; plusieurs amis partageant une même adresse IP peuvent partager le quota. Cette protection convient à un essai personnel, mais **elle ne remplace pas une authentification, un quota par utilisateur ou un CAPTCHA pour une ouverture publique à grande échelle**.

Chaque génération Cloud consomme l'API. Configure un budget/une limite de dépense dans ton compte API et surveille l'usage. Le profil sportif, l'inventaire, les limitations indiquées et les dernières séances sont transmis au service IA pour personnaliser les résultats. N'envoie que les informations que tu acceptes de partager.

## Réglages techniques

Dans `wrangler.jsonc` :

- `ALLOWED_ORIGIN` doit rester `https://fut-ayanokoji.github.io` pour ce dépôt GitHub Pages. Il s'agit de l'origine, sans `/white-room-project/`.
- `OPENAI_MODEL` sélectionne le modèle API. Le défaut est `gpt-4o-mini`.
- `ratelimits[0].namespace_id` doit être un entier unique dans ton compte Cloudflare. Si Wrangler signale un conflit, remplace `842719` par un autre entier, puis redéploie.

Si tu changes de domaine GitHub Pages ou utilises un domaine personnalisé, adapte `ALLOWED_ORIGIN` à l'origine exacte du nouveau site puis redéploie.
