# CÉBO — boutique et administration
Application Cloudflare Worker + D1, adaptée de la référence fournie. Les produits CÉBO existants sont initialisés en D1 lors du premier accès à l’API. Stocks réels et tarifs de livraison à compléter avant toute commande.

- / : boutique
- /admin : gestion réservée à l’identité ChatGPT connectée du propriétaire, vérifiée par le serveur à chaque accès et API administrative.
- ADMIN_EMAIL : secret runtime, jamais inclus dans le code. Le mot de passe est géré par le fournisseur d’identité ChatGPT.
- npm run test : vérification syntaxique
- npm run build : produit dist/server/index.js (Worker ESM) et le manifest
- drizzle/0000_initial.sql : migration D1, appliquée par Sites lors du déploiement.
- Les fichiers web/ sont embarqués dans le Worker par scripts/build.mjs.


## Archive cebo002

Ce dossier contient le code source et les visuels de la boutique CÉBO. La base de production, les commandes et les secrets de déploiement sont exclus de cet export.

Pour vérifier le code, exécutez `npm test`. La commande `npm run build` utilise Node.js et ImageMagick (`magick`) et génère le Worker dans `dist/server/index.js`.

Le serveur utilise la liaison Cloudflare D1 `DB` et les migrations de `drizzle/`. L’administration du site d’origine utilise l’identité fournie par Sites. Le manifeste de cet export porte la configuration de la liaison D1.

## Importer ce dossier dans GitHub

Décompressez le ZIP et ouvrez le dossier `cebo002`, qui contient `package.json`, `web/` et `worker/`. Dans GitHub Desktop, créez un dépôt privé `cebo002` à un autre emplacement. Copiez-y le contenu du dossier décompressé, y compris `.gitignore` et `.openai/`. Validez les fichiers avec **Commit to main**, puis cliquez sur **Publish repository**.
