import type { PointerEvent } from "react";

/** À poser en `onPointerMove` sur un élément `.yn-spot` : le halo suit le curseur. */
export function trackSpotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--yn-x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--yn-y", `${e.clientY - r.top}px`);
}
