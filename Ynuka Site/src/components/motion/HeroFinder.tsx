import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, Blocks, BookOpen, Calendar, GraduationCap, Handshake, Newspaper, Rocket, Search, ShieldCheck, Sparkles, Users, Wrench, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Place = { key: string; to: string; icon: LucideIcon; words: string };

/** `words` : mots-clés FR/EN sans accents, en plus du libellé traduit. */
const PLACES: Place[] = [
  { key: "projects", to: "/projects", icon: Rocket, words: "projet project startup incubation arbre nft environnement solution" },
  { key: "events", to: "/events", icon: Calendar, words: "evenement event atelier workshop hackathon meetup luma agenda inscription" },
  { key: "resources", to: "/resources", icon: GraduationCap, words: "formation cours course apprendre learn module video education ressource" },
  { key: "opportunity", to: "/opportunities", icon: Sparkles, words: "opportunite offre bourse emploi job appel programme candidature grant" },
  { key: "blockchains", to: "/blockchains", icon: Blocks, words: "blockchain cardano polkadot midnight web3 crypto communaute community" },
  { key: "team", to: "/team", icon: Users, words: "equipe team membre personne contactez" },
  { key: "validators", to: "/validators", icon: ShieldCheck, words: "validateur validator stake pool delegation noeud" },
  { key: "documentation", to: "/documentation", icon: BookOpen, words: "documentation guide support contenu tutoriel" },
  { key: "tools", to: "/tools", icon: Wrench, words: "outil tool developpeur cli dapp smart contract" },
  { key: "blog", to: "/blog", icon: Newspaper, words: "blog article actualite news publication" },
  { key: "partners", to: "/partners", icon: Handshake, words: "partenaire partner sponsor collaboration" },
];

const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Champ « Que cherches-tu ? » : filtre les rubriques du site, Entrée ouvre la première. */
export function HeroFinder() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [example, setExample] = useState(0);

  const raw = t("home.finderExamples", { returnObjects: true });
  const examples = Array.isArray(raw) ? (raw as string[]) : [];

  useEffect(() => {
    const id = window.setInterval(() => setExample((i) => i + 1), 3500);
    return () => window.clearInterval(id);
  }, []);

  const matches = useMemo(() => {
    const terms = fold(query).split(/[^a-z0-9]+/).filter((w) => w.length > 1);
    if (!terms.length) return PLACES;
    return PLACES.map((place) => {
      const words = fold(`${place.words} ${t(`nav.${place.key}`)}`).split(/\s+/);
      const score = terms.filter((term) =>
        words.some((w) => w.startsWith(term) || (term.length > 4 && w.length > 3 && term.startsWith(w))),
      ).length;
      return { place, score };
    })
      .filter((m) => m.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((m) => m.place);
  }, [query, t]);

  const typed = query.trim().length > 1;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (typed && matches.length) navigate(matches[0].to);
  };

  return (
    <div className="mx-auto mt-10 w-full max-w-3xl">
      <form
        onSubmit={submit}
        role="search"
        className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/50 p-2.5 pl-5 backdrop-blur-md transition-colors focus-within:border-[#ffb800]/70"
      >
        <Search className="h-5 w-5 shrink-0 text-zinc-500" aria-hidden="true" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={t("home.finderLabel")}
          placeholder={examples.length ? examples[example % examples.length] : t("home.finderLabel")}
          className="h-11 min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-zinc-500 focus:outline-none md:text-lg"
        />
        <button
          type="submit"
          aria-label={t("home.finderSubmit")}
          disabled={!typed || !matches.length}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ffb800] text-black transition-colors disabled:bg-white/15 disabled:text-white/50"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </form>

      <div aria-live="polite">
        {matches.length ? (
          <ul className="yn-chips m-0 mt-4 flex list-none gap-2 overflow-x-auto p-0 py-1">
            {matches.map(({ key, to, icon: Icon }, i) => (
              <li key={key} className="shrink-0">
                <Link
                  to={to}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border bg-black/40 px-4 py-2 text-sm text-white/80 transition-colors hover:border-white/40 hover:text-white",
                    typed && i === 0 ? "border-[#ffb800] text-white" : "border-white/10",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {t(`nav.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 text-sm text-zinc-400">
            {t("home.finderNone")}{" "}
            <Link to="/contact" className="text-white underline underline-offset-4 hover:text-[#ffb800]">
              {t("home.finderContact")}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
