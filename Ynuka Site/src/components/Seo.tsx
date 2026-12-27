import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import pages from "@/config/seoPages.json";

const SITE_URL = "https://ynukalabs.com";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

type Meta = { title: string; description: string; image?: string | null; type?: "website" | "article"; noindex?: boolean };

/** Titres provisoires des pages de détail, remplacés par <PageMeta /> dès que le contenu est chargé. */
const DETAIL_PAGES: Array<[prefix: string, meta: Meta]> = [
  ["/blog/", { title: "Article Web3 | Ynuka Labs", description: "Découvrez cet article de Ynuka Labs sur le Web3, la blockchain et l’innovation numérique.", type: "article" }],
  ["/events/", { title: "Événement Ynuka Labs | Web3 et innovation", description: "Découvrez cet événement organisé par Ynuka Labs." }],
  ["/projects/", { title: "Projet numérique | Ynuka Labs", description: "Découvrez ce projet numérique porté par Ynuka Labs." }],
  ["/opportunities/", { title: "Opportunité | Ynuka Labs", description: "Découvrez cette opportunité proposée par Ynuka Labs." }],
  ["/team/", { title: "Membre de l’équipe | Ynuka Labs", description: "Découvrez le profil d’un membre de l’équipe Ynuka Labs." }],
];

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

function applyMeta(pathname: string, { title, description, image, type = "website", noindex = false }: Meta) {
  const canonical = `${SITE_URL}${pathname === "/" ? "/" : pathname.replace(/\/$/, "")}`;
  const picture = image || DEFAULT_IMAGE;

  document.title = title;
  upsertMeta("name", "description", description);
  upsertMeta("name", "robots", noindex ? "noindex, nofollow, noarchive" : "index, follow, max-image-preview:large");

  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = canonical;

  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:url", canonical);
  upsertMeta("property", "og:image", picture);
  upsertMeta("property", "og:type", type);
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", picture);
}

function metaFor(pathname: string): Meta {
  if (pathname.startsWith("/admin") || pathname === "/auth/callback") {
    return { title: "Espace privé | Ynuka Labs", description: "Espace privé de Ynuka Labs.", noindex: true };
  }
  const page = (pages as Record<string, Meta>)[pathname.replace(/(.)\/$/, "$1")];
  return page ?? DETAIL_PAGES.find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? pages["/"];
}

/** Métadonnées par défaut de chaque adresse. */
export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => applyMeta(pathname, metaFor(pathname)), [pathname]);
  return null;
}

/** À afficher dans une page de détail une fois son contenu chargé. */
export function PageMeta({ title, description, image, type }: { title?: string | null; description?: string | null; image?: string | null; type?: "website" | "article" }) {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!title) return;
    const text = (description ?? "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    applyMeta(pathname, {
      title: `${title} | Ynuka Labs`,
      description: text ? (text.length > 200 ? `${text.slice(0, 199).trimEnd()}…` : text) : metaFor(pathname).description,
      image: image?.startsWith("/") ? `${SITE_URL}${image}` : image,
      type,
    });
  }, [pathname, title, description, image, type]);
  return null;
}
