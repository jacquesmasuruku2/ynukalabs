import { useEffect, useState, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";

const RADIUS = 210;
const STEP_DEG = 17;

/**
 * Cadran vertical : les numéros tournent sur un arc et suivent
 * l'élément de `listRef` le plus proche du centre de l'écran.
 */
export function ScrollDial({ labels, listRef }: { labels: string[]; listRef: RefObject<HTMLElement> }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const items = Array.from(listRef.current?.children ?? []);
      const middle = window.innerHeight / 2;
      let best = 0;
      let bestGap = Infinity;
      items.forEach((item, i) => {
        const r = item.getBoundingClientRect();
        const gap = Math.abs((r.top + r.bottom) / 2 - middle);
        if (gap < bestGap) {
          bestGap = gap;
          best = i;
        }
      });
      setActive(best);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [listRef]);

  return (
    <div
      aria-hidden="true"
      className="relative h-[300px] w-24 overflow-hidden [mask-image:linear-gradient(transparent,#000_25%,#000_75%,transparent)]"
    >
      <div
        className="absolute top-1/2 -translate-y-1/2 rounded-full border border-white/20"
        style={{ width: RADIUS * 2, height: RADIUS * 2, right: 60 }}
      />
      <span className="absolute right-[57px] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#ffb800]" />
      <motion.div
        className="absolute top-1/2 h-0 w-0"
        style={{ right: 60 + RADIUS, transformOrigin: "0 0" }}
        animate={{ rotate: -active * STEP_DEG }}
        initial={false}
        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 20 }}
      >
        {labels.map((label, i) => (
          <span
            key={label}
            className={`absolute left-0 top-0 font-mono text-xl font-semibold transition-colors duration-300 ${
              i === active ? "text-white" : "text-slate-500"
            }`}
            style={{ transform: `rotate(${i * STEP_DEG}deg) translateX(${RADIUS + 16}px) translateY(-50%)`, transformOrigin: "0 0" }}
          >
            {label}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
