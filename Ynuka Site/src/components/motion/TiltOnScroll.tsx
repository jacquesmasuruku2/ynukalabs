import { useRef, type ReactNode } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Bloc incliné en perspective qui se redresse à mesure qu'il monte dans l'écran. */
export function TiltOnScroll({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile(); // en une colonne, le bloc est trop haut pour la perspective
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.35"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  return (
    <div ref={ref} className={className} style={{ perspective: 1400 }}>
      <motion.div style={reduced || isMobile ? undefined : { rotateX, scale, transformOrigin: "50% 100%" }}>{children}</motion.div>
    </div>
  );
}
