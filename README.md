# Ynuka Labs

Le site et les outils de **Ynuka Labs**, un hub d'innovation Web3 basé à Goma, en RD Congo.

**Site :** [ynukalabs.com](https://ynukalabs.com) · **Administration :** [admin.ynukalabs.com](https://admin.ynukalabs.com) · **Événements :** [luma.com/goma](https://luma.com/goma)

![Le site en mode sombre et en mode clair, sur ordinateur et sur téléphone](docs/screenshots/apercu.jpg)

## Sommaire

- [Ce que contient ce dépôt](#ce-que-contient-ce-dépôt)
- [Comment ça marche](#comment-ça-marche)
- [Visite du site](#visite-du-site)
- [Démarrer en 5 minutes](#démarrer-en-5-minutes)
- [Publier du contenu](#publier-du-contenu)
- [Mettre en ligne](#mettre-en-ligne)
- [Sécurité et données](#sécurité-et-données)
- [Contribuer](#contribuer)
- [Problèmes connus](#problèmes-connus)
- [Équipe](#équipe)

## Ce que contient ce dépôt

| Dossier | Rôle | Technologies |
| --- | --- | --- |
| [`Ynuka Site/`](Ynuka%20Site/README.md) | Le site public | React 18, Vite, TypeScript, Tailwind |
| [`admin-panel/`](admin-panel/README.md) | L'administration et l'API qui fournit le contenu | Next.js 16, Prisma, CockroachDB |
| `mobile-app/` | L'application mobile. C'est encore le modèle de départ d'Expo | Expo, React Native |
| `api/` | Un ancien script PHP pour les activités | PHP |
| `docs/screenshots/` | Les images de ce README | |

## Comment ça marche

```mermaid
flowchart LR
  V[Visiteur] --> S[Site public<br/>ynukalabs.com]
  E[Équipe] --> A[Administration<br/>admin.ynukalabs.com]
  S -- lit le contenu, envoie les formulaires --> API[API du panneau admin]
  A --> API
  API --> DB[(CockroachDB)]
  API --> C[Cloudinary<br/>images]
  S -- relais PHP --> L[Luma<br/>événements]
  S -- dons --> P[Ancienne API PHP]
```

1. L'équipe publie un article, un projet ou un événement dans l'administration.
2. Le site le demande à l'API et l'affiche. Il n'y a **rien à redéployer**.
3. Les messages, inscriptions et candidatures des visiteurs arrivent dans l'administration.

## Visite du site

Le site existe en **français et en anglais**, en **mode sombre et en mode clair**. Les deux boutons sont en haut à droite.

| Mode sombre | Mode clair |
| --- | --- |
| ![Accueil en mode sombre](docs/screenshots/accueil-sombre.jpg) | ![Accueil en mode clair](docs/screenshots/accueil-clair.jpg) |

### Découvrir Ynuka Labs

| Accueil : la communauté | À propos |
| --- | --- |
| ![Rubriques en orbite autour du logo](docs/screenshots/accueil-communaute.jpg) | ![Page À propos](docs/screenshots/a-propos.jpg) |
| **Équipe** | **Partenaires** |
| ![Page Équipe](docs/screenshots/equipe.jpg) | ![Page Partenaires](docs/screenshots/partenaires.jpg) |

### Projets, événements et opportunités

| Projets | Événements |
| --- | --- |
| ![Page Projets](docs/screenshots/projets.jpg) | ![Page Événements](docs/screenshots/evenements.jpg) |
| **Opportunités** | **Galerie** |
| ![Page Opportunités](docs/screenshots/opportunites.jpg) | ![Page Galerie](docs/screenshots/galerie.jpg) |

Une rubrique sans contenu publié le dit clairement. Le site n'affiche pas de contenu d'exemple.

### Apprendre

| Ressources | Un cours |
| --- | --- |
| ![Catalogue de cours](docs/screenshots/ressources.jpg) | ![Page d'un cours](docs/screenshots/cours.jpg) |

### Web3

| Blockchains | Validateurs |
| --- | --- |
| ![Page Blockchains](docs/screenshots/blockchains.jpg) | ![Page Validateurs](docs/screenshots/validateurs.jpg) |
| **Goma DRep** | **Outils développeur** |
| ![Page Goma DRep](docs/screenshots/goma-drep.jpg) | ![Page Outils](docs/screenshots/outils.jpg) |

### Contacter et soutenir

| Contact | Soutenir |
| --- | --- |
| ![Page Contact](docs/screenshots/contact.jpg) | ![Page Soutenir](docs/screenshots/soutenir.jpg) |

### Sur téléphone

<p>
  <img src="docs/screenshots/telephone-sombre.jpg" alt="Accueil sur téléphone, mode sombre" width="260">
  <img src="docs/screenshots/telephone-clair.jpg" alt="Projets sur téléphone, mode clair" width="260">
</p>

### Toutes les adresses

| Adresse | Page |
| --- | --- |
| `/` | Accueil |
| `/about`, `/team`, `/team/:slug` | À propos, équipe, fiche d'un membre |
| `/projects`, `/projects/:slug` | Projets |
| `/events`, `/events/:id`, `/events/:id/espace` | Événements, détail, espace d'échange des inscrits |
| `/luma-events` | Calendrier Luma |
| `/opportunities`, `/opportunities/:id` | Opportunités et candidature |
| `/resources`, `/resources/courses/:slug` | Ressources et cours |
| `/catalog`, `/documentation`, `/tools` | Catalogue, contenus éducatifs, outils |
| `/blog`, `/blog/:id` | Blog |
| `/gallery` | Galerie |
| `/blockchains`, `/validators`, `/goma-drep` | Écosystème Web3 |
| `/partners`, `/contact`, `/soutenir` | Partenaires, contact, dons |
| `/confidentialite`, `/mentions-legales` | Pages légales |

## Démarrer en 5 minutes

Il faut **Node.js 22** et npm.

```bash
git clone https://github.com/jacquesmasuruku2/ynukalabs.git
cd "ynukalabs/Ynuka Site"
npm ci
npm run dev
```

Le site s'ouvre sur <http://localhost:8080>.

Toutes les pages s'ouvrent, mais les articles, projets et événements publiés ne se chargent pas : l'API en ligne n'accepte que les adresses `ynukalabs.com`. Pour les voir en local, lancez aussi [l'administration](admin-panel/README.md) et réglez `VITE_ADMIN_API_URL`.

> [!WARNING]
> Les dons passent encore par l'ancienne API PHP **en ligne**, même en local. Ne testez pas ce formulaire avec de fausses données.

La suite est dans le [guide du site](Ynuka%20Site/README.md) et le [guide de l'administration](admin-panel/README.md).

## Publier du contenu

| Pour changer… | Où |
| --- | --- |
| Articles, projets, événements, opportunités, partenaires, galerie | Administration |
| Équipe | Administration, et `Ynuka Site/src/data/teamMembers.ts` pour les membres de base |
| Cours | `Ynuka Site/src/data/learningCourses.ts` |
| Textes de l'interface | `Ynuka Site/src/i18n/fr.json` **et** `en.json` |
| Réseaux sociaux | `Ynuka Site/src/data/socialLinks.tsx` |
| Pages légales | `Ynuka Site/src/config/legal.ts` et `src/data/legalContent.ts` |

## Mettre en ligne

La mise en ligne est **manuelle**. Pousser sur `main` lance les vérifications, mais ne met pas le site à jour.

**Le site** (hébergement Apache/PHP chez InterServer, derrière Cloudflare)

1. Dans `Ynuka Site/`, lancez `npm run build`.
2. Envoyez **tout** le contenu de `dist/` à la racine du site, y compris le fichier caché `.htaccess`, `luma-proxy.php` et `share.php`.
3. Ne supprimez pas le dossier `php/` déjà présent sur le serveur.
4. Ouvrez `/about` et `/projects` directement dans le navigateur pour vérifier.

**L'administration** : voir [son guide](admin-panel/README.md#mettre-en-ligne).

## Sécurité et données

- Ne mettez **jamais** de mot de passe ou de clé dans Git. Les fichiers `.env` et `config.local.php` sont ignorés.
- Les variables `VITE_…` sont **publiques** : elles se retrouvent dans le code envoyé aux visiteurs.
- L'API limite le nombre d'envois par adresse IP et filtre les robots sur les formulaires contact, newsletter, partenariat et commentaires.
- Les statistiques de visite sont internes et conservées 7 jours.
- À chaque envoi sur `main` et à chaque pull request, GitHub cherche les secrets oubliés, vérifie les dépendances, puis lance les tests et le build du site.

## Contribuer

```bash
git switch main && git pull
git switch -c feat/ma-modification
# … vos changements …
cd "Ynuka Site" && npm test && npm run build
git commit -m "feat(events): add a filter by city"
git push -u origin feat/ma-modification
```

Ouvrez ensuite une pull request. Faites de petits commits, un par changement, avec un message en anglais : `feat(…)`, `fix(…)`, `docs`, `test`, `chore`.

## Problèmes connus

- **CV des candidats :** l'envoi échoue pour les visiteurs, car `/api/upload` demande un compte admin et n'accepte que des images.
- **Don en Cardano :** il échoue probablement dans le navigateur, car des modules manquent dans le build.
- **Chiffres de l'accueil** (membres, événements, projets, arbres) : ils sont écrits dans `src/pages/Index-final.tsx` et doivent être tenus à jour à la main.
- **Chiffres des validateurs :** c'est un relevé manuel, pas une mesure en direct.
- **Mentions légales :** la forme juridique, le numéro d'enregistrement et le responsable restent à compléter.

## Équipe

- **Développement :** Jacques Masuruku, avec Olivier Mwatsimulamo
- **Coordination :** Martin Musagara et Boaz Bandu Balume

Contact : [contact@ynukalabs.com](mailto:contact@ynukalabs.com)
