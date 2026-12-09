# CÉBO — boutique et administration
Application Cloudflare Worker + D1, adaptée de la référence fournie. Cette édition reprend le code publié CÉBO v275 et les 368 produits visibles, leurs photos et les réglages publics au 9 décembre 2026.

- / : boutique
- /admin : gestion réservée à l’identité ChatGPT connectée du propriétaire, vérifiée par le serveur à chaque accès et API administrative.
- ADMIN_EMAIL : secret runtime, jamais inclus dans le code. Le mot de passe est géré par le fournisseur d’identité ChatGPT.
- npm run test : vérification syntaxique
- npm run build : produit dist/server/index.js (Worker ESM) et le manifest
- Les migrations D1 dans `drizzle/` créent les tables et initialisent le catalogue public sur une base neuve.
- La migration du catalogue s’abstient si la base contient déjà une configuration ou des produits.
- Les fichiers web/ sont embarqués dans le Worker par scripts/build.mjs.


## Mise en service

GitHub peut héberger le dépôt. Pour faire tourner la boutique complète, il faut un environnement Cloudflare Worker avec une base D1 liée à `DB`. L’administration utilise l’identité fournie par ChatGPT Sites et le secret `ADMIN_EMAIL`. Le build demande Node.js et ImageMagick (`magick`).

Cette copie contient le catalogue public et ses prix affichés au moment de l’export. Les produits masqués, coûts d’achat, commandes, inscriptions à la newsletter, brouillons et codes promotionnels privés restent dans la base d’origine. Une nouvelle base démarre sans commandes ni abonnés.
