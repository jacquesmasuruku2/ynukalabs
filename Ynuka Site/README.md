# Site Ynuka Labs

Le site public [ynukalabs.com](https://ynukalabs.com). Pour une vue d'ensemble avec les images, voir le [README du dépôt](../README.md).

![Accueil du site](../docs/screenshots/accueil-sombre.jpg)

## Installer et lancer

Il faut Node.js 22.

```bash
npm ci
npm run dev      # http://localhost:8080
```

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Lance le site en développement |
| `npm test` | Lance les tests |
| `npm run build` | Produit `dist/`, avec les titres de chaque page et le sitemap |
| `npm run preview` | Affiche le contenu de `dist/` |
| `npm run lint` | Vérifie le style du code |

Si les couleurs semblent fausses après un changement de `tailwind.config.ts`, relancez avec `npm run dev -- --force`.

## Réglages

Le site s'ouvre sans réglage, mais l'API en ligne refuse les appels venant de `localhost`. Pour voir le contenu publié, lancez le [panneau admin](../admin-panel/README.md) et réglez `VITE_ADMIN_API_URL=http://localhost:3000`.

Pour changer un réglage, créez un fichier `.env.local` (ignoré par Git). Ces valeurs sont **publiques** : n'y mettez aucun secret.

| Variable | Rôle |
| --- | --- |
| `VITE_ADMIN_API_URL` | Adresse de l'API. Par défaut : `https://admin.ynukalabs.com` |
| `VITE_GOOGLE_CLIENT_ID` | Connexion Google |
| `VITE_FLUTTERWAVE_PUBLIC_KEY` | Dons par carte et Mobile Money |
| `VITE_CARDANO_DONATION_ADDRESS_MAINNET`, `…_PREPROD` | Adresses de don Cardano |
| `VITE_BLOCKFROST_PREPROD_PROJECT_ID` | Dons Cardano sur le réseau de test |
| `VITE_LUMA_CALENDAR_ID`, `VITE_LUMA_EVENTS_URL` | Calendrier Luma |
| `VITE_GOMA_DREP_ID`, `…_PROFILE_URL`, `…_DELEGATE_URL`, `…_COMMUNITY_URL` | Page Goma DRep |
| `VITE_COMMUNITY_WHATSAPP_URL` | Lien du groupe WhatsApp |

## Où se trouve quoi

```text
src/
├── pages/        une page par fichier (l'accueil est Index-final.tsx)
├── components/   éléments réutilisables ; motion/ contient les animations
├── data/         cours, équipe, réseaux sociaux, textes légaux
├── config/       Luma, Goma DRep, identité légale, titres des pages
├── i18n/         textes en français et en anglais
├── lib/api.ts    tous les appels à l'API
├── index.css     couleurs des modes sombre et clair
└── test/         tests
public/
├── .htaccess       règles Apache : adresses, cache, compression
├── luma-proxy.php  relaie le calendrier Luma
└── share.php       aperçus WhatsApp, Facebook et LinkedIn
tools/
└── build-static-meta.mjs   titres des pages et sitemap, après le build
```

`strapi/`, `supabase/` et une partie de `php/` viennent d'anciennes versions. Le contenu passe aujourd'hui par le [panneau admin](../admin-panel/README.md), mais les dons et la page `/admin` du site utilisent encore l'ancienne API PHP : ne supprimez pas ces dossiers sans vérifier.

## Recettes

**Ajouter une page**

1. Créez `src/pages/MaPage.tsx`.
2. Ajoutez la route dans `src/App.tsx`.
3. Ajoutez son titre et sa description dans `src/config/seoPages.json`.
4. Ajoutez le lien dans `Navbar.tsx` ou `Footer.tsx`.

**Ajouter un texte**

Ajoutez la même clé dans `fr.json` et `en.json`, puis utilisez `t("section.cle")`. Un test échoue si une langue est oubliée.

**Ajouter une image**

Mettez-la dans `public/`, à moins de 500 Ko et avec un nom en minuscules. Un test refuse les images trop lourdes ou introuvables.

**Choisir une couleur**

Utilisez `text-ink`, `text-gold`, `bg-night` et `bg-night-card`, qui s'adaptent seules aux deux modes. Vérifiez toujours le résultat en clair **et** en sombre.

## Mettre en ligne

Voir [Mettre en ligne](../README.md#mettre-en-ligne). L'erreur la plus fréquente est d'oublier `.htaccess`, qui est un fichier caché : sans lui, les pages donnent une erreur quand on ouvre leur lien direct.
