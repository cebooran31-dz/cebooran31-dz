# Installation CEBO sur Cloudflare

La boutique actuelle n'est pas modifiée. Garder Cloudflare Access activé sur All traffic pendant les tests.

1. Dans Cloudflare, ouvrir D1 → cebo-db → Overview et copier le Database ID (UUID).
2. Décompresser ce ZIP. Ouvrir wrangler.jsonc et remplacer REMPLACER_PAR_ID_D1 par cet UUID, sans modifier les guillemets.
3. Importer le contenu du dossier extrait dans un dépôt GitHub privé, à la racine (pas le ZIP seul).
4. Dans Cloudflare, ouvrir le Worker dz puis Settings → Builds / Git repository, connecter le dépôt et utiliser npm run build puis npx wrangler deploy comme commande de déploiement. Si la connexion au dépôt n'est pas proposée, utiliser Wrangler localement depuis ce dossier : npx wrangler login, puis npm run deploy.
5. Dans Settings → Variables and secrets, ajouter un secret ADMIN_PASSWORD : choisir un mot de passe unique et aléatoire de 24 caractères minimum. Ne jamais le mettre dans GitHub ni le transmettre par chat.
6. Les quatre tables D1 doivent déjà être créées (voir drizzle/0000_initial.sql). Le catalogue initial sera rempli automatiquement au premier accès API.
7. Tester https://dz.cebooran31.workers.dev et /admin. L'administration utilise le mot de passe sécurisé et non l'identité ChatGPT. Pour fermer la session : /admin/logout.
8. Garder l'accès privé tant que les données, les stocks et les livraisons ne sont pas vérifiés. Ne pas activer l'accès public avant validation.

Le dépôt contient les données d'initialisation, pas les commandes ni les modifications de production postérieures. Une exportation privée de la base d'origine est nécessaire pour reproduire exactement l'état actuel. Les images statiques et miniatures sont incluses. Ne pas importer de données personnelles clients dans GitHub.

Les tests de syntaxe ne remplacent pas les tests réels sur Cloudflare. Ce paquet doit être validé avant publication.
