import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type RotatingTextProps = { words: string[]; interval?: number; wordClassName?: string };

/** Fait défiler des mots verticalement. La largeur du plus long est réservée : rien ne bouge autour. */
export function RotatingText({ words, interval = 2600, wordClassName = "" }: RotatingTextProps) {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || words.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), interval);
    return () => window.clearInterval(id);
  }, [reduced, words.length, interval]);

  return (
    <span className="inline-grid overflow-hidden align-bottom">
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((word) => (
        <span key={word} aria-hidden="true" className={`invisible col-start-1 row-start-1 whitespace-nowrap ${wordClassName}`}>
          {word}
        </span>
      ))}
      <AnimatePresence initial={false}>
        <motion.span
          key={index}
          aria-hidden="true"
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-105%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`col-start-1 row-start-1 justify-self-center whitespace-nowrap ${wordClassName}`}
        >
          {words[index % words.length] ?? ""}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
