# Mettre à jour le Worker CÉBO

1. Décompresse le ZIP. Le dossier extrait contient `wrangler.jsonc`, `package.json`, `web/` et `worker/`.
2. Dans GitHub Desktop, ouvre ton dépôt CÉBO et clique sur **Show in Explorer**. Copie le contenu du dossier extrait à la racine du dépôt et accepte le remplacement des fichiers.
3. Dans GitHub Desktop, saisis `Mettre à jour CÉBO` dans **Summary**, puis clique sur **Commit to main** et **Push origin**.
4. Dans Cloudflare, vérifie que le nouveau déploiement du Worker `dz` passe à **Ready**. Si tu dois renseigner les commandes, utilise `npm run build` pour le build et `npx wrangler deploy` pour le déploiement.

Le fichier `wrangler.jsonc` reprend la liaison `DB` vers la base `cebo-db` du Worker existant. Le secret `ADMIN_PASSWORD` reste dans **Settings → Runtime variables and secrets**. Sa valeur doit comporter au moins 24 caractères.

Après le déploiement, vérifie la [boutique publique](https://dz.cebooran31.workers.dev/) et la [connexion admin](https://dz.cebooran31.workers.dev/admin). Dans la boutique admin, le lien **Tableau de bord** mène aux paramètres et à la **Session de travail**.
