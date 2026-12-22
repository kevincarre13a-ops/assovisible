# Site Les Amis d'HandiMak
- `public/` : fichiers servis tels quels (images, styles, `/admin/`). `netlify/` : fonctions générées, ne pas modifier à la main.
- `src/build.py` : pages ; `src/contenu.json` : contenu d'origine ; `src/fn/` : affichage, API admin, contact, fichiers ; `src/admin/` : espace administrateur.
- Les modifications faites dans l'espace administrateur sont dans Netlify Blobs : un déploiement ne les efface pas.
- Construire : `cd src && npm install && npm run build`. Tester : `npm test`.
- Identifiants : variables Netlify `ADMIN_USER`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET` (jamais dans le dépôt).
