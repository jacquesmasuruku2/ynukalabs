import "./motion.css";

export type MarqueeLogo = { name: string; logo: string; url: string; /** Fond sombre pour un logo clair. */ dark?: boolean };

/** Bandeau de logos infini, fondu sur les bords, en pause au survol. */
export function LogoMarquee({ logos }: { logos: MarqueeLogo[] }) {
  // Assez de copies pour couvrir les grands écrans, puis deux moitiés identiques pour boucler sans saut.
  const half = Array.from({ length: Math.max(1, Math.ceil(10 / logos.length)) }, () => logos).flat();

  return (
    <div className="yn-marquee">
      <div className="yn-marquee-track">
        {[...half, ...half].map((item, i) => {
          const copy = i >= logos.length;
          return (
            <a
              key={i}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-hidden={copy || undefined}
              tabIndex={copy ? -1 : undefined}
              className={`mr-5 flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl p-4 transition-transform duration-300 hover:-translate-y-1 md:mr-6 ${
                item.dark ? "border border-white/20 bg-[#1b1926]" : "border border-ink/10 bg-white"
              }`}
            >
              <img src={item.logo} alt={copy ? "" : item.name} className="max-h-full max-w-full object-contain" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
