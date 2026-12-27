# Ynuka Labs

The website and tools of **Ynuka Labs**, a Web3 innovation hub based in Goma, DR Congo.

**Website:** [ynukalabs.com](https://ynukalabs.com) · **Admin panel:** [admin.ynukalabs.com](https://admin.ynukalabs.com) · **Events:** [luma.com/goma](https://luma.com/goma)

![The website in dark and light mode, on desktop and mobile](docs/screenshots/apercu.jpg)

## Contents

- [What is in this repository](#what-is-in-this-repository)
- [How it works](#how-it-works)
- [Tour of the website](#tour-of-the-website)
- [Quick start](#quick-start)
- [Publishing content](#publishing-content)
- [Deployment](#deployment)
- [Security and data](#security-and-data)
- [Contributing](#contributing)
- [Known issues](#known-issues)
- [Team](#team)

## What is in this repository

| Folder | Purpose | Technologies |
| --- | --- | --- |
| [`Ynuka Site/`](Ynuka%20Site/README.md) | The public website | React 18, Vite, TypeScript, Tailwind |
| [`admin-panel/`](admin-panel/README.md) | The admin panel and the API that serves the content | Next.js 16, Prisma, CockroachDB |
| `mobile-app/` | The mobile app. It is still the Expo starter template | Expo, React Native |
| `api/` | An old PHP script for activities | PHP |
| `scripts/` | Deployment and restart script | Bash |
| `docs/` | Images and contributors chart used in this README | |

## How it works

```mermaid
flowchart LR
  V[Visitor] --> S[Public website<br/>ynukalabs.com]
  E[Team] --> A[Admin panel<br/>admin.ynukalabs.com]
  S -- reads content, sends forms --> API[Admin panel API]
  A --> API
  API --> DB[(CockroachDB)]
  API --> C[Cloudinary<br/>images]
  S -- PHP relay --> L[Luma<br/>events]
  S -- donations --> P[Legacy PHP API]
```

1. The team publishes an article, project or event in the admin panel.
2. The website requests it from the API and displays it. **No redeployment is needed.**
3. Messages, registrations and applications from visitors arrive in the admin panel.

## Tour of the website

The website is available in **French and English**, in **dark and light mode**. Both switches are at the top right. The screenshots below show the French version.

| Dark mode | Light mode |
| --- | --- |
| ![Home page in dark mode](docs/screenshots/accueil-sombre.jpg) | ![Home page in light mode](docs/screenshots/accueil-clair.jpg) |

### Discover Ynuka Labs

| Home: the community | About |
| --- | --- |
| ![Site sections orbiting around the logo](docs/screenshots/accueil-communaute.jpg) | ![About page](docs/screenshots/a-propos.jpg) |
| **Team** | **Partners** |
| ![Team page](docs/screenshots/equipe.jpg) | ![Partners page](docs/screenshots/partenaires.jpg) |

### Projects, events and opportunities

| Projects | Events |
| --- | --- |
| ![Projects page](docs/screenshots/projets.jpg) | ![Events page](docs/screenshots/evenements.jpg) |
| **Opportunities** | **Gallery** |
| ![Opportunities page](docs/screenshots/opportunites.jpg) | ![Gallery page](docs/screenshots/galerie.jpg) |

When a section has no published content, it says so. The website never shows sample content.

### Learn

| Resources | A course |
| --- | --- |
| ![Course catalogue](docs/screenshots/ressources.jpg) | ![Course page](docs/screenshots/cours.jpg) |

### Web3

| Blockchains | Validators |
| --- | --- |
| ![Blockchains page](docs/screenshots/blockchains.jpg) | ![Validators page](docs/screenshots/validateurs.jpg) |
| **Goma DRep** | **Developer tools** |
| ![Goma DRep page](docs/screenshots/goma-drep.jpg) | ![Tools page](docs/screenshots/outils.jpg) |

### Contact and support

| Contact | Support us |
| --- | --- |
| ![Contact page](docs/screenshots/contact.jpg) | ![Support page](docs/screenshots/soutenir.jpg) |

### On mobile

<p>
  <img src="docs/screenshots/telephone-sombre.jpg" alt="Home page on mobile, dark mode" width="260">
  <img src="docs/screenshots/telephone-clair.jpg" alt="Projects page on mobile, light mode" width="260">
</p>

### All routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about`, `/team`, `/team/:slug` | About, team, member profile |
| `/projects`, `/projects/:slug` | Projects |
| `/events`, `/events/:id`, `/events/:id/espace` | Events, event details, discussion space for attendees |
| `/luma-events` | Luma calendar |
| `/opportunities`, `/opportunities/:id` | Opportunities and applications |
| `/resources`, `/resources/courses/:slug` | Resources and courses |
| `/catalog`, `/documentation`, `/tools` | Catalogue, educational content, tools |
| `/blog`, `/blog/:id` | Blog |
| `/gallery` | Gallery |
| `/blockchains`, `/validators`, `/goma-drep` | Web3 ecosystem |
| `/partners`, `/contact`, `/soutenir` | Partners, contact, donations |
| `/confidentialite`, `/mentions-legales` | Privacy policy, legal notice |

## Quick start

You need **Node.js 22** and npm.

```bash
git clone https://github.com/jacquesmasuruku2/ynukalabs.git
cd "ynukalabs/Ynuka Site"
npm ci
npm run dev
```

The website opens at <http://localhost:8080>.

Every page opens, but published articles, projects and events do not load: the live API only accepts requests from `ynukalabs.com` addresses. To see them locally, also run the [admin panel](admin-panel/README.md) and set `VITE_ADMIN_API_URL`.

> [!WARNING]
> Donations still go through the **live** legacy PHP API, even in local development. Do not test that form with fake data.

Read more in the [website guide](Ynuka%20Site/README.md) and the [admin panel guide](admin-panel/README.md).

## Publishing content

| To change… | Go to |
| --- | --- |
| Articles, projects, events, opportunities, partners, gallery | Admin panel |
| Team | Admin panel, and `Ynuka Site/src/data/teamMembers.ts` for the core members |
| Courses | `Ynuka Site/src/data/learningCourses.ts` |
| Interface texts | `Ynuka Site/src/i18n/fr.json` **and** `en.json` |
| Social links | `Ynuka Site/src/data/socialLinks.tsx` |
| Legal pages | `Ynuka Site/src/config/legal.ts` and `src/data/legalContent.ts` |

## Deployment

Pushing to `main` runs the checks but does **not** update the website. Deployment starts by hand, from your computer or from GitHub.

| Command | What it does |
| --- | --- |
| `scripts/deploy.sh site` | Tests, builds and uploads the website |
| `scripts/deploy.sh admin` | Uploads the admin panel, builds it on the server, applies migrations, restarts it |
| `scripts/deploy.sh restart` | Restarts the admin panel without deploying anything |
| `scripts/deploy.sh all` | Deploys the admin panel, then the website |
| `scripts/deploy.sh check` | Checks that the live website and API respond |

Add `--dry-run` to see what would be uploaded without changing the server.

### From your computer

You need Node.js 22, `rsync` and SSH access to the server with a key. On Windows, use WSL.

```bash
cp scripts/deploy.env.example .env.deploy   # then fill it in, Git ignores it
scripts/deploy.sh site --dry-run
scripts/deploy.sh site
```

### From GitHub

1. In **Settings → Secrets and variables → Actions**, add the secrets `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY` and `SSH_KNOWN_HOSTS` (the output of `ssh-keyscan -p PORT HOST`, run from a trusted network).
2. In the **Variables** tab, add `SITE_DIR` and `ADMIN_DIR`. `SSH_PORT` and `ADMIN_NODE_SETUP` are optional.
3. Open **Actions → Deploy → Run workflow** and choose a command. Dry run is on by default.

### Good to know

- The website is static: it never needs a restart. Only the admin panel does.
- The script deletes nothing from the website folder, so `php/` and its configuration stay in place. It does not update `php/` either.
- If the admin panel fails to build, the previous build is put back. Migrations already applied are not undone: back up the database first.
- To go back to an earlier website version: `git switch --detach <commit>`, then `scripts/deploy.sh site`.
- Without SSH, run `npm run build` in `Ynuka Site/` and upload everything in `dist/`, including the hidden `.htaccess` file.

## Security and data

- **Never** commit passwords or keys. `.env` and `config.local.php` files are ignored by Git.
- `VITE_…` variables are **public**: they end up in the code sent to visitors.
- The API limits submissions per IP address, and filters bots on the contact, newsletter, partnership and comment forms.
- Visit statistics are internal and kept for 7 days.
- On every push to `main` and every pull request, GitHub looks for leaked secrets, audits dependencies, then runs the website tests and build.

## Contributing

```bash
git switch main && git pull
git switch -c feat/my-change
# … your changes …
(cd "Ynuka Site" && npm test && npm run build)
git add -A
git commit -m "feat(events): add a filter by city"
git push -u origin feat/my-change
```

Then open a pull request. Keep commits small, one per change, with a message in English: `feat(…)`, `fix(…)`, `docs`, `test`, `chore`.

## Known issues

- **Applicant CVs:** uploads fail for visitors, because `/api/upload` requires an admin account and only accepts images.
- **Cardano donations:** they probably fail in the browser, because some modules are missing from the build.
- **Home page figures** (members, events, projects, trees): they are hard-coded in `Ynuka Site/src/pages/Index-final.tsx` and must be updated by hand.
- **Validator figures:** they are a manual snapshot, not live data.
- **Legal notice:** the legal form, registration number and publication director still need to be filled in.

## Team

- **Development:** Jacques Masuruku, with Olivier Mwatsimulamo
- **Coordination:** Martin Musagara and Boaz Bandu Balume

![Bar chart of commits per contributor](docs/contributors.svg)

This chart only counts commits. Coordination, training, content and design work do not appear in it. GitHub redraws it after every push to `main`.

Contact: [contact@ynukalabs.com](mailto:contact@ynukalabs.com)
