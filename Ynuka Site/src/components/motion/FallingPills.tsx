import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import type { Body, Constraint } from "matter-js";
import "./motion.css";

export type Pill = { label: string; icon: LucideIcon; bg: string; fg: string };

const WALL = 200;

/**
 * Pastilles qui tombent, s'empilent et peuvent être attrapées puis lancées.
 * Le moteur physique n'est chargé qu'à l'approche de la zone et s'arrête hors écran.
 * Avec « réduire les animations », les pastilles restent simplement alignées.
 */
export function FallingPills({ pills, className = "" }: { pills: Pill[]; className?: string }) {
  const pitRef = useRef<HTMLUListElement>(null);
  const [live, setLive] = useState(false);
  const signature = pills.map((p) => p.label).join("|");

  useEffect(() => {
    const pit = pitRef.current;
    if (!pit || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let teardown = () => {};

    const start = async () => {
      const Matter = await import("matter-js").then((m) => m.default ?? m).catch(() => null);
      if (!Matter || disposed) return;
      const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = Matter;

      setLive(true);
      pit.dataset.live = "true";
      const nodes = Array.from(pit.querySelectorAll<HTMLElement>(".yn-pill"));
      const engine = Engine.create({ enableSleeping: true });

      let width = pit.clientWidth;
      const height = pit.clientHeight;
      const makeWalls = () => {
        const opts = { isStatic: true, friction: 0.6 };
        return [
          Bodies.rectangle(width / 2, height + WALL / 2, width + WALL * 4, WALL, opts),
          Bodies.rectangle(-WALL / 2, 0, WALL, height * 8, opts),
          Bodies.rectangle(width + WALL / 2, 0, WALL, height * 8, opts),
        ];
      };
      let walls = makeWalls();
      Composite.add(engine.world, walls);

      const bodies: Body[] = nodes.map((node, i) => {
        const w = node.offsetWidth;
        const h = node.offsetHeight;
        const spread = Math.max(0, width - w);
        const x = w / 2 + spread * (0.15 + 0.7 * ((i * 0.618) % 1));
        return Bodies.rectangle(x, -60 - i * 75, w, h, {
          chamfer: { radius: 10 },
          angle: (((i * 37) % 50) - 25) * (Math.PI / 180),
          restitution: 0.25,
          friction: 0.5,
          density: 0.0015,
        });
      });
      Composite.add(engine.world, bodies);

      const paint = () =>
        bodies.forEach((body, i) => {
          const node = nodes[i];
          node.style.transform = `translate(${body.position.x - node.offsetWidth / 2}px, ${
            body.position.y - node.offsetHeight / 2
          }px) rotate(${body.angle}rad)`;
        });
      paint();

      // Pas de temps fixe : même vitesse sur un écran 60 Hz ou 120 Hz.
      const STEP = 1000 / 60;
      let frame = 0;
      let last = 0;
      let debt = 0;
      const tick = (now: number) => {
        debt = Math.min(debt + (last ? now - last : STEP), STEP * 4);
        last = now;
        while (debt >= STEP) {
          Engine.update(engine, STEP);
          debt -= STEP;
        }
        paint();
        frame = requestAnimationFrame(tick);
      };
      const run = () => {
        if (!frame) {
          last = 0;
          frame = requestAnimationFrame(tick);
        }
      };
      const stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
      };

      let grab: Constraint | null = null;
      const toPit = (e: PointerEvent) => {
        const r = pit.getBoundingClientRect();
        return {
          x: Math.min(Math.max(e.clientX - r.left, 0), width),
          y: Math.min(Math.max(e.clientY - r.top, 24), height),
        };
      };
      const down = (e: PointerEvent) => {
        const i = nodes.findIndex((n) => n.contains(e.target as Node));
        if (i < 0 || grab) return;
        const body = bodies[i];
        const p = toPit(e);
        bodies.forEach((b) => Sleeping.set(b, false));
        grab = Constraint.create({
          pointA: p,
          bodyB: body,
          pointB: { x: p.x - body.position.x, y: p.y - body.position.y },
          length: 0,
          stiffness: 0.12,
          damping: 0.1,
        });
        Composite.add(engine.world, grab);
        nodes[i].setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => {
        if (!grab) return;
        grab.pointA = toPit(e);
        if (grab.bodyB) Sleeping.set(grab.bodyB, false);
      };
      const up = () => {
        if (!grab) return;
        Composite.remove(engine.world, grab);
        grab = null;
      };
      pit.addEventListener("pointerdown", down);
      pit.addEventListener("pointermove", move);
      pit.addEventListener("pointerup", up);
      pit.addEventListener("pointercancel", up);

      const visibility = new IntersectionObserver(([entry]) => (entry.isIntersecting ? run() : stop()));
      visibility.observe(pit);

      const resize = new ResizeObserver(() => {
        if (pit.clientWidth === width) return;
        width = pit.clientWidth;
        Composite.remove(engine.world, walls);
        walls = makeWalls();
        Composite.add(engine.world, walls);
        bodies.forEach((body, i) => {
          Sleeping.set(body, false);
          const half = nodes[i].offsetWidth / 2;
          if (body.position.x > width - half) {
            Body.setPosition(body, { x: Math.max(half, width - half), y: body.position.y - 40 });
          }
        });
      });
      resize.observe(pit);

      teardown = () => {
        stop();
        visibility.disconnect();
        resize.disconnect();
        pit.removeEventListener("pointerdown", down);
        pit.removeEventListener("pointermove", move);
        pit.removeEventListener("pointerup", up);
        pit.removeEventListener("pointercancel", up);
        nodes.forEach((n) => n.style.removeProperty("transform"));
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      };
    };

    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        approach.disconnect();
        void start();
      },
      { threshold: 0.35 },
    );
    approach.observe(pit);

    return () => {
      disposed = true;
      approach.disconnect();
      teardown();
    };
  }, [signature]);

  return (
    <ul
      ref={pitRef}
      data-live={live}
      className={`yn-pit relative m-0 flex list-none flex-wrap content-end justify-center gap-2 p-0 ${className}`}
    >
      {pills.map(({ label, icon: Icon, bg, fg }) => (
        <li key={label} className="yn-pill text-sm md:text-lg" style={{ background: bg, color: fg }}>
          <Icon className="h-[1.1em] w-[1.1em]" aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}
