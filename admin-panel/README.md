# Ynuka Labs admin panel

The admin panel, [admin.ynukalabs.com](https://admin.ynukalabs.com), which is also the **API** of the public website. For an overview, see the [repository README](../README.md).

## What it does

- Publish: articles, projects, events, opportunities, job offers, partners, team and gallery.
- Receive: messages, partnership requests, registrations and applications.
- Chat with people registered for an event.
- Manage the newsletter and see website visits.

There are two roles: **super administrator** and **administrator**. The emails listed in `SUPER_ADMIN_EMAILS` become super administrators.

## Install and run

You need Node.js 22 and a **CockroachDB** database.

Create an `admin-panel/.env` file (ignored by Git):

```bash
DATABASE_URL="postgresql://…"
SUPER_ADMIN_EMAILS="you@example.com"
```

Then:

```bash
npm ci
npm run dev      # http://localhost:3000
```

> [!CAUTION]
> `npm run build` applies the migrations to the database set in `DATABASE_URL`. Locally, use a test database, **never the production one**.

Create the first account with `scripts/ensure-admin-login.cjs`. Its header lists the variables to provide.

To make the local website use this API, set `VITE_ADMIN_API_URL=http://localhost:3000` in `Ynuka Site/.env.local`.

## Configuration

Keep all of these on the server and never commit them. `NEXT_PUBLIC_` values are visible to visitors, so they must not contain secrets.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | CockroachDB connection. Required |
| `CLOUDINARY_URL` | Image uploads |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` | Sending emails |
| `SUPER_ADMIN_EMAILS` | Super administrators, separated by commas |
| `ALLOWED_ORIGINS` | Sites allowed to call the API. Default: the `ynukalabs.com` addresses |
| `ADMIN_PANEL_URL` | Admin panel address, used in email links |
| `PUBLIC_SITE_URL`, `NEXT_PUBLIC_MAIN_SITE_URL` | Public website address |

## Project structure

```text
src/
├── app/          one folder per page; app/api/ holds the API
├── components/   interface elements
├── lib/          database, sessions, emails, anti-spam
└── proxy.ts      allowed origins and submission limits per IP
prisma/           database schema and migrations
scripts/          account creation, migrations, imports
```

## Public API

The website mainly reads these addresses with `GET`:

`/api/articles` · `/api/projects` · `/api/events` · `/api/opportunities` · `/api/partners` · `/api/team-members` · `/api/gallery-events`

The contact, newsletter, partnership and comment forms go through `src/lib/anti-spam.ts`. To protect a new form, call `findSpamReason` before saving, and add a limit in `src/proxy.ts`.

## Deployment

1. Back up the database if the change contains a migration.
2. Run `scripts/deploy.sh admin` from the root of the repository. It uploads, builds on the server, then restarts. See [Deployment](../README.md#deployment).
3. Open the admin panel and check that you can sign in, then check a page of the website.

To restart without deploying, run `scripts/deploy.sh restart`.

The move from the legacy PHP API to this one is described (in French) in [CUTOVER.md](CUTOVER.md).
