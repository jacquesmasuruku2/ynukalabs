# Administration Ynuka Labs

L'administration [admin.ynukalabs.com](https://admin.ynukalabs.com), qui sert aussi d'**API** au site public. Pour une vue d'ensemble, voir le [README du dépôt](../README.md).

## Ce qu'on y fait

- Publier : articles, projets, événements, opportunités, offres d'emploi, partenaires, équipe et galerie.
- Recevoir : messages, demandes de partenariat, inscriptions et candidatures.
- Échanger avec les inscrits d'un événement.
- Gérer la newsletter et voir les visites du site.

Il y a deux rôles : **super administrateur** et **administrateur**. Les emails de `SUPER_ADMIN_EMAILS` deviennent super administrateurs.

## Installer et lancer

Il faut Node.js 22 et une base **CockroachDB**.

Créez un fichier `admin-panel/.env` (ignoré par Git) :

```bash
DATABASE_URL="postgresql://…"
SUPER_ADMIN_EMAILS="vous@exemple.com"
```

Puis :

```bash
npm ci
npm run dev      # http://localhost:3000
```

> [!CAUTION]
> `npm run build` applique les migrations à la base indiquée dans `DATABASE_URL`. En local, utilisez une base de test, **jamais celle de production**.

Le premier compte se crée avec `scripts/ensure-admin-login.cjs`. Son en-tête indique les variables à fournir.

Pour que le site local utilise cette API, mettez `VITE_ADMIN_API_URL=http://localhost:3000` dans `Ynuka Site/.env.local`.

## Réglages

Ces valeurs sont secrètes, sauf celles qui commencent par `NEXT_PUBLIC_`. Ne les mettez jamais dans Git.

| Variable | Rôle |
| --- | --- |
| `DATABASE_URL` | Connexion à CockroachDB. Obligatoire |
| `CLOUDINARY_URL` | Envoi des images |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` | Envoi des emails |
| `SUPER_ADMIN_EMAILS` | Super administrateurs, séparés par des virgules |
| `ALLOWED_ORIGINS` | Sites autorisés à appeler l'API. Par défaut : les adresses `ynukalabs.com` |
| `ADMIN_PANEL_URL` | Adresse de l'administration, pour les liens des emails |
| `PUBLIC_SITE_URL`, `NEXT_PUBLIC_MAIN_SITE_URL` | Adresse du site public |

## Où se trouve quoi

```text
src/
├── app/          une page par dossier ; app/api/ contient l'API
├── components/   éléments de l'interface
├── lib/          base de données, sessions, emails, anti-spam
└── proxy.ts      origines autorisées et limite d'envois par IP
prisma/           schéma et migrations de la base
scripts/          création de compte, migrations, imports
```

## API publique

Le site lit surtout ces adresses, en `GET` :

`/api/articles` · `/api/projects` · `/api/events` · `/api/opportunities` · `/api/partners` · `/api/team-members` · `/api/gallery-events`

Les formulaires contact, newsletter, partenariat et commentaires passent par `src/lib/anti-spam.ts`. Pour protéger un nouveau formulaire, appelez `findSpamReason` avant d'enregistrer, et ajoutez une limite dans `src/proxy.ts`.

## Mettre en ligne

1. Sauvegardez la base si le changement contient une migration.
2. Sur le serveur, lancez `npm run deploy` dans `admin-panel/`. La commande installe, construit, puis demande le redémarrage.
3. Ouvrez l'administration et vérifiez la connexion, puis une page du site.

Le passage de l'ancienne API PHP à celle-ci est décrit dans [CUTOVER.md](CUTOVER.md).
