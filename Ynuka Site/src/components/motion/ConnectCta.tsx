import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import "./motion.css";

const draw = (delay: number) => ({
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true },
  transition: { pathLength: { duration: 0.8, delay, ease: "easeInOut" as const }, opacity: { duration: 0.05, delay } },
});

const doodle = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Grand bouton en relief qui s'enfonce au clic, entouré de traits qui se dessinent. */
export function ConnectCta({ caption, label, to }: { caption: string; label: string; to: string }) {
  return (
    <section className="relative overflow-hidden px-4 py-24 text-center text-white md:py-32">
      <p className="mx-auto mb-10 max-w-sm -rotate-2 text-lg italic text-white/80">{caption}</p>
      <div className="relative mx-auto w-fit">
        <svg {...doodle} viewBox="0 0 120 120" className="absolute -left-12 -top-16 h-20 w-20 text-[#ffb800] md:-left-28 md:h-28 md:w-28">
          <motion.path d="M100 70 L72 14" {...draw(0.3)} />
          <motion.path d="M80 88 L22 48" {...draw(0.45)} />
          <motion.path d="M74 108 L8 104" {...draw(0.6)} />
        </svg>
        <Link to={to} className="yn-connect">
          <span className="yn-connect-face font-display">{label}</span>
        </Link>
        <svg {...doodle} viewBox="0 0 200 90" className="absolute -bottom-20 -right-2 h-16 w-36 text-[#00e7df] md:-right-24 md:h-20 md:w-44">
          <motion.path d="M6 30 C34 74 58 74 70 38 C80 6 108 12 100 44 C92 74 66 60 92 40 C122 16 158 30 190 72" {...draw(0.8)} />
        </svg>
      </div>
    </section>
  );
}
