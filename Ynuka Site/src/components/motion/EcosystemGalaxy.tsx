import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Blocks, BookOpen, Calendar, GraduationCap, Handshake, Newspaper, Rocket, ShieldCheck, Sparkles, Users, type LucideIcon } from "lucide-react";
import logo from "@/assets/logo.png";
import { BlurFade } from "./BlurFade";
import "./motion.css";

type Planet = { key: string; to: string; icon: LucideIcon };

const INNER: Planet[] = [
  { key: "projects", to: "/projects", icon: Rocket },
  { key: "events", to: "/events", icon: Calendar },
  { key: "blockchains", to: "/blockchains", icon: Blocks },
  { key: "resources", to: "/resources", icon: GraduationCap },
];
const OUTER: Planet[] = [
  { key: "team", to: "/team", icon: Users },
  { key: "opportunity", to: "/opportunities", icon: Sparkles },
  { key: "validators", to: "/validators", icon: ShieldCheck },
  { key: "documentation", to: "/documentation", icon: BookOpen },
  { key: "blog", to: "/blog", icon: Newspaper },
  { key: "partners", to: "/partners", icon: Handshake },
];

const STARS = Array.from({ length: 46 }, (_, i) => ({
  left: `${(i * 61.8) % 100}%`,
  top: `${(i * 37.3 + (i % 5) * 9) % 100}%`,
  width: 1 + (i % 3) * 0.7,
  height: 1 + (i % 3) * 0.7,
  animationDelay: `${-(i % 9) * 0.6}s`,
}));

function Ring({ planets, inset, turn, offset }: { planets: Planet[]; inset: string; turn: string; offset: number }) {
  const { t } = useTranslation();
  return (
    <ul className="yn-ring m-0 list-none p-0" style={{ "--yn-inset": inset, "--yn-turn": turn } as CSSProperties}>
      {planets.map(({ key, to, icon: Icon }, i) => {
        const a = ((i / planets.length) * 360 + offset) * (Math.PI / 180);
        return (
          <li key={key} className="yn-planet" style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}>
            <Link to={to} className="group flex w-20 flex-col items-center gap-1 md:w-24 md:gap-1.5 text-center outline-none">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-ink/15 bg-night-card shadow-sm dark:bg-[#2a2440] text-ink transition-colors group-hover:border-[#ffb800] group-hover:text-gold group-focus-visible:border-[#ffb800] group-focus-visible:text-gold md:h-14 md:w-14 md:rounded-2xl">
                <Icon className="h-4 w-4 md:h-6 md:w-6" aria-hidden="true" />
              </span>
              <span className="text-[0.62rem] font-semibold leading-tight text-ink/85 md:text-sm">{t(`nav.${key}`)}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Les rubriques du site en orbite autour du logo. Pause au survol pour pouvoir cliquer. */
export function EcosystemGalaxy() {
  const { t } = useTranslation();
  return (
    <section className="relative z-10 overflow-hidden py-14 text-ink md:py-20">
      <BlurFade className="mx-auto mb-6 max-w-3xl px-6 text-center">
        <h2 className="impact-title font-display">
          {t("home.galaxyTitle")} <span className="yn-gradient-text">{t("home.galaxyHighlight")}</span>
        </h2>
        <p className="mt-4 text-base text-ink/60 md:text-lg">{t("home.galaxySubtitle")}</p>
      </BlurFade>
      <div className="px-6 md:px-10">
        <div className="yn-galaxy">
          {STARS.map((style, i) => (
            <span key={i} className="yn-star" style={style} aria-hidden="true" />
          ))}
          <span className="yn-rays" aria-hidden="true" />
          <Ring planets={OUTER} inset="3%" turn="100s" offset={-90} />
          <Ring planets={INNER} inset="23%" turn="100s" offset={-60} />
          <img src={logo} alt="" className="absolute left-1/2 top-1/2 w-[15%] -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>
    </section>
  );
}
