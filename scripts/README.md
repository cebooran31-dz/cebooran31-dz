# CÉBO sur Cloudflare

Ce projet contient la boutique, la boutique admin et les visuels CÉBO. Le Worker `dz` utilise la base D1 existante via la liaison `DB`. Les données de production et les secrets sont gérés dans Cloudflare.

- `/` ouvre la boutique publique.
- `/admin` ouvre la connexion protégée par le secret Cloudflare `ADMIN_PASSWORD`.
- `npm test` vérifie la syntaxe.
- `npm run build` génère le Worker dans `dist/server/index.js` avec Node.js et Sharp.

Le fichier [INSTALLATION.md](INSTALLATION.md) explique la mise à jour du Worker connecté à GitHub.
