# CÉBO — boutique et administration
Application Cloudflare Worker + D1, adaptée de la référence fournie. Les produits CÉBO existants sont initialisés en D1 lors du premier accès à l’API. Stocks réels et tarifs de livraison à compléter avant toute commande.

- / : boutique
- /admin : gestion réservée à l’identité ChatGPT connectée du propriétaire, vérifiée par le serveur à chaque accès et API administrative.
- ADMIN_EMAIL : secret runtime, jamais inclus dans le code. Le mot de passe est géré par le fournisseur d’identité ChatGPT.
- npm run test : vérification syntaxique
- npm run build : produit dist/server/index.js (Worker ESM) et le manifest
- drizzle/0000_initial.sql : migration D1, appliquée par Sites lors du déploiement.
- Les fichiers web/ sont embarqués dans le Worker par scripts/build.mjs.
