import { useRef } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { Moon, Sun } from "lucide-react";
import "@/components/motion/motion.css";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> };
};

/** Bascule clair / sombre : l'icône pivote et la nouvelle teinte s'ouvre en cercle depuis le bouton. */
const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useTranslation();
  const ref = useRef<HTMLButtonElement>(null);
  const isDark = resolvedTheme !== "light";
  const Icon = isDark ? Moon : Sun;

  const toggle = () => {
    const next = isDark ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      flushSync(() => setTheme(next));
      // next-themes pose la classe dans un effet : on la fixe ici pour que la capture soit juste.
      root.classList.remove("light", "dark");
      root.classList.add(next);
      root.style.colorScheme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#000000" : "#ffffff");
    };

    const doc = document as ViewTransitionDocument;
    const button = ref.current;
    if (!doc.startViewTransition || !button || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      apply();
      return;
    }

    const r = button.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    root.dataset.themeSwitch = "";
    const transition = doc.startViewTransition(apply);
    transition.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 550, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => undefined);
    transition.finished.finally(() => delete root.dataset.themeSwitch);
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={toggle}
      aria-label={t(isDark ? "common.themeToLight" : "common.themeToDark")}
      title={t(isDark ? "common.themeToLight" : "common.themeToDark")}
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink/80 transition-colors hover:bg-ink/10 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb800]"
    >
      <Icon key={isDark ? "moon" : "sun"} className="yn-theme-icon h-[1.05rem] w-[1.05rem]" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
};

export default ThemeToggle;
