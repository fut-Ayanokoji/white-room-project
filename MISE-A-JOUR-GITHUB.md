# Mettre à jour le dépôt GitHub existant

Cette archive est une mise à jour de White-Room Project. Elle ne demande pas de recréer le repository et conserve la clé de stockage locale de l'application.

1. Télécharge `White-Room-Project-v3.zip` et extrais son contenu sur le PC.
2. Ouvre `https://github.com/fut-Ayanokoji/white-room-project`.
3. Dans l'onglet **Code**, clique **Add file → Upload files**.
4. Ouvre le dossier extrait et sélectionne les fichiers qu'il contient (pas le dossier parent). Fais-les glisser dans la page GitHub.
5. Accepte le remplacement des fichiers existants portant le même nom. Les nouveaux fichiers (`worker.js`, `wrangler.jsonc`, `CLOUD-AI-SETUP-FR.md`, `CHANGELOG.md`, ce guide et `.gitignore`) s'ajoutent au dépôt.
6. Clique **Commit changes** et valide sur la branche `main`.
7. Ne modifie pas **Settings → Pages** : la publication existante doit continuer à utiliser `main` et `/(root)`.
8. Une fois le déploiement GitHub Pages terminé, ferme complètement White-Room Project sur Android puis rouvre son adresse habituelle. Le Service Worker v4 récupère les nouveaux fichiers. Si l'ancienne version apparaît encore, recharge la page dans Chrome une seconde fois.

La clé locale `white-room-project-v1` est conservée : le profil, l'historique, le journal et les sauvegardes présentes sur chaque appareil ne sont pas volontairement effacés par la mise à jour.

## À propos de l'IA Cloud

La PWA et son générateur local fonctionnent sans serveur IA. Pour activer les générations Cloud, déploie séparément `worker.js` avec Cloudflare Workers en suivant `CLOUD-AI-SETUP-FR.md`. La clé API doit rester dans les secrets Cloudflare, jamais dans GitHub ou dans l'application.
