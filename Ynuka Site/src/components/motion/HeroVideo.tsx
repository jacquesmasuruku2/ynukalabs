import { useEffect, useState } from "react";

const VIDEO_ID = "3Lp9Zj2tSRo";

type NavigatorWithConnection = Navigator & { connection?: { saveData?: boolean; effectiveType?: string } };

/** La vidéo pèse plusieurs Mo : on l'évite sur mobile, en connexion lente ou économe. */
function canPlayVideo() {
  const { connection } = navigator as NavigatorWithConnection;
  return (
    window.matchMedia("(min-width: 768px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !connection?.saveData &&
    !/(^|-)[23]g$/.test(connection?.effectiveType ?? "")
  );
}

/** Vidéo décorative du haut de l'accueil, chargée une fois la page affichée. */
export function HeroVideo() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!canPlayVideo()) return;
    const start = () => setShow(true);
    if (document.readyState === "complete") {
      start();
      return;
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  if (!show) return null;

  return (
    <iframe
      src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&mute=1&loop=1&controls=0&playlist=${VIDEO_ID}&modestbranding=1&iv_load_policy=3&disablekb=1&rel=0&fs=0`}
      className="pointer-events-none absolute left-1/2 top-1/2 h-[150%] min-h-full w-[177.78%] min-w-full max-w-none -translate-x-1/2 -translate-y-1/2 opacity-20 mix-blend-luminosity dark:opacity-35 md:w-[200%]"
      allow="autoplay; encrypted-media"
      title="Ynuka Labs"
      tabIndex={-1}
      aria-hidden="true"
    />
  );
}
