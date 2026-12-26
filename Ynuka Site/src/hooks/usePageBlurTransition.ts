import { useEffect, useRef, type RefObject } from "react";
import { useLocation } from "react-router-dom";

/** Rejoue un court fondu flou sur `ref` à chaque changement de page (pas au premier affichage). */
export function usePageBlurTransition(ref: RefObject<HTMLElement>) {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ref.current?.animate(
      [
        { opacity: 0, filter: "blur(8px)" },
        { opacity: 1, filter: "blur(0px)" },
      ],
      { duration: 420, easing: "ease-out" },
    );
  }, [pathname, ref]);
}
