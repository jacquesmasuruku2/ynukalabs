import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import "./motion.css";

type BlurFadeProps = {
  children: ReactNode;
  className?: string;
  /** Délai en secondes, utile pour décaler les éléments d'une grille. */
  delay?: number;
};

/** Apparition flou → net avec léger glissement, une seule fois, à l'entrée dans l'écran. */
export function BlurFade({ children, className = "", delay = 0 }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={`yn-reveal ${className}`}
      style={{ "--yn-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
