import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import i18n from "@/i18n";
import { ErrorBoundary, isMissingChunkError } from "@/components/ErrorBoundary";
import { HeroFinder } from "@/components/motion/HeroFinder";
import Legal from "@/pages/Legal";
import { findSpamReason } from "../../../admin-panel/src/lib/anti-spam";
import { applyMeta, buildSitemap } from "../../tools/build-static-meta.mjs";
import indexHtml from "../../index.html?raw";

beforeEach(async () => {
  await i18n.changeLanguage("fr");
});

const Where = () => <p data-testid="where">{useLocation().pathname}</p>;

describe("recherche de la page d'accueil", () => {
  const search = (text: string) => {
    render(
      <MemoryRouter>
        <HeroFinder />
        <Routes>
          <Route path="*" element={<Where />} />
        </Routes>
      </MemoryRouter>
    );
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: text } });
    fireEvent.submit(input.closest("form")!);
    return screen.getByTestId("where").textContent;
  };

  it("ouvre la bonne rubrique, avec ou sans accents", () => {
    expect(search("je cherche un évènement")).toBe("/events");
  });

  it("reste sur place quand rien ne correspond", () => {
    expect(search("zzzzzz")).toBe("/");
  });
});

describe("pages légales", () => {
  it.each([
    ["fr", "privacy", "Politique de confidentialité"],
    ["fr", "notice", "Mentions légales"],
    ["en", "privacy", "Privacy"],
    ["en", "notice", "Legal"],
  ] as const)("affiche la version %s de %s", async (lang, kind, title) => {
    await i18n.changeLanguage(lang);
    render(<MemoryRouter><Legal kind={kind} /></MemoryRouter>);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toMatch(new RegExp(title, "i"));
  });
});

describe("page d'erreur", () => {
  it("remplace un composant qui plante", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const Broken = () => {
      throw new Error("panne");
    };
    render(<MemoryRouter><ErrorBoundary><Broken /></ErrorBoundary></MemoryRouter>);
    expect(screen.getAllByRole("button").length + screen.queryAllByRole("link").length).toBeGreaterThan(0);
    vi.restoreAllMocks();
  });

  it("reconnaît un fichier de code disparu après un déploiement", () => {
    expect(isMissingChunkError(new TypeError("Failed to fetch dynamically imported module: /assets/a.js"))).toBe(true);
    expect(isMissingChunkError(new Error("x is undefined"))).toBe(false);
  });
});

describe("filtre anti-robot", () => {
  const fields = { short: ["name"], text: ["message"] };
  const human = { name: "Aline", message: "Bonjour https://a.cd", fax: "", elapsedMs: 9000 };

  it("laisse passer un humain", () => {
    expect(findSpamReason(human, fields)).toBeNull();
    expect(findSpamReason({ name: "Aline", message: "Bonjour" }, fields)).toBeNull();
  });

  it("bloque les robots", () => {
    expect(findSpamReason({ ...human, fax: "123" }, fields)).not.toBeNull();
    expect(findSpamReason({ ...human, elapsedMs: 200 }, fields)).not.toBeNull();
    expect(findSpamReason({ ...human, message: "https://a.b ".repeat(4) }, fields)).not.toBeNull();
  });
});

describe("aperçus de partage", () => {
  it("écrit les métadonnées de chaque page dans index.html", () => {
    const html = applyMeta(indexHtml, { title: 'Le "titre"', description: "A & B", url: "https://ynukalabs.com/about" });
    expect(html).toContain("<title>Le &quot;titre&quot;</title>");
    expect(html).toContain('property="og:description" content="A &amp; B"');
    expect(html).toContain('rel="canonical" href="https://ynukalabs.com/about"');
  });

  it("produit un sitemap valide", () => {
    const xml = new DOMParser().parseFromString(buildSitemap(["/", "/blog/a&b"]), "application/xml");
    expect(xml.querySelector("parsererror")).toBeNull();
    expect([...xml.querySelectorAll("loc")].map((loc) => loc.textContent)).toEqual([
      "https://ynukalabs.com/",
      "https://ynukalabs.com/blog/a&b",
    ]);
  });
});
