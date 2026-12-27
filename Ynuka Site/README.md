# Ynuka Labs website

The public website, [ynukalabs.com](https://ynukalabs.com). For an overview with screenshots, see the [repository README](../README.md).

![Website home page](../docs/screenshots/accueil-sombre.jpg)

## Install and run

You need Node.js 22.

```bash
npm ci
npm run dev      # http://localhost:8080
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm test` | Runs the tests |
| `npm run build` | Creates `dist/`, with a title for each page and the sitemap |
| `npm run preview` | Serves the contents of `dist/` |
| `npm run lint` | Checks the code style |

If colours look wrong after a change to `tailwind.config.ts`, restart with `npm run dev -- --force`.

## Configuration

The website runs without any configuration, but the live API rejects requests from `localhost`. To see published content, run the [admin panel](../admin-panel/README.md) and set `VITE_ADMIN_API_URL=http://localhost:3000`.

To change a setting, create a `.env.local` file (ignored by Git). These values are **public**: never put a secret in them.

| Variable | Purpose |
| --- | --- |
| `VITE_ADMIN_API_URL` | API address. Default: `https://admin.ynukalabs.com` |
| `VITE_GOOGLE_CLIENT_ID` | Google sign-in |
| `VITE_FLUTTERWAVE_PUBLIC_KEY` | Card and Mobile Money donations |
| `VITE_CARDANO_DONATION_ADDRESS_MAINNET`, `…_PREPROD` | Cardano donation addresses |
| `VITE_BLOCKFROST_PREPROD_PROJECT_ID` | Cardano donations on the test network |
| `VITE_LUMA_CALENDAR_ID`, `VITE_LUMA_EVENTS_URL` | Luma calendar |
| `VITE_GOMA_DREP_ID`, `…_PROFILE_URL`, `…_DELEGATE_URL`, `…_COMMUNITY_URL` | Goma DRep page |
| `VITE_COMMUNITY_WHATSAPP_URL` | WhatsApp group link |

## Project structure

```text
src/
├── pages/        one file per page (the home page is Index-final.tsx)
├── components/   reusable elements; motion/ holds the animations
├── data/         courses, team, social links, legal texts
├── config/       Luma, Goma DRep, legal identity, page titles
├── i18n/         French and English texts
├── lib/api.ts    calls to the content API
├── index.css     dark and light mode colours
└── test/         tests
public/
├── .htaccess       Apache rules: routes, cache, compression
├── luma-proxy.php  relays the Luma calendar
└── share.php       WhatsApp, Facebook and LinkedIn link previews
tools/
└── build-static-meta.mjs   page titles and sitemap, after the build
```

`strapi/`, `supabase/` and part of `php/` come from earlier versions. Content now goes through the [admin panel](../admin-panel/README.md), but donations and the site's own `/admin` page still use the legacy PHP API: do not delete these folders without checking first.

## How to

**Add a page**

1. Create `src/pages/MyPage.tsx`.
2. Add the route in `src/App.tsx`.
3. Add its title and description in `src/config/seoPages.json`.
4. Add the link in `Navbar.tsx` or `Footer.tsx`.

**Add a text**

Add the same key to `fr.json` and `en.json`, then use `t("section.key")`. A test fails if one language is missing.

**Add an image**

Put it in `public/`, under 500 KB, with a lowercase name. A test rejects images that are too heavy or missing.

**Choose a colour**

The palette comes from the logo:

| Colour | Value | Use |
| --- | --- | --- |
| Logo blue | `#1b4591` | Accents in light mode, tints for dark backgrounds |
| Logo yellow | `#f5e650` | Buttons, and accents in dark mode |
| Dark blue | `#0f2a5a` | Text on yellow or white |

Never put yellow text on white: it cannot be read. The `gold` token handles this by turning blue in light mode.

Use `text-ink`, `text-gold`, `bg-night` and `bg-night-card`, which adapt to both modes. Always check the result in light **and** dark mode.

## Deployment

See [Deployment](../README.md#deployment). The most common mistake is forgetting `.htaccess`, which is a hidden file: without it, pages return an error when opened directly.
