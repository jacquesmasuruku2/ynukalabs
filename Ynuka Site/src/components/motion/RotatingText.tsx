import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/** Fait défiler des mots verticalement, avec un flou pendant le passage. */
export function RotatingText({ words, interval = 2600, wordClassName = "" }: { words: string[]; interval?: number; wordClassName?: string }) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || words.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), interval);
    return () => window.clearInterval(id);
  }, [reduced, words.length, interval]);

  const word = words[index % words.length] ?? "";

  return (
    <span className="inline-flex overflow-hidden align-bottom">
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={index}
          aria-hidden="true"
          layout="position"
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className={`inline-block whitespace-nowrap ${wordClassName}`}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
