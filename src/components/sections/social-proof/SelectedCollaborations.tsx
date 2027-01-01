import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";

type Brand = {
  id: string;
  name: string;
  renderLogo: (className?: string) => React.ReactNode;
};

const defaultLogoClass = "h-4 sm:h-6 md:h-8 lg:h-9 xl:h-10 w-auto max-w-none transition-colors duration-300";

const brands: Brand[] = [
  {
    id: "ferragamo",
    name: "Ferragamo",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 190 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Didot', serif" fontWeight="600" fontSize="16" letterSpacing="0.25em">FERRAGAMO</text>
      </svg>
    ),
  },
  {
    id: "samsung",
    name: "Samsung",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 160 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', 'Montserrat', sans-serif" fontWeight="800" fontSize="17" letterSpacing="0.18em">SAMSUNG</text>
      </svg>
    ),
  },
  {
    id: "acqua-di-parma",
    name: "Acqua di Parma",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 200 32" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', serif" fontWeight="600" fontSize="13" letterSpacing="0.2em">ACQUA DI PARMA</text>
      </svg>
    ),
  },
  {
    id: "shein",
    name: "SHEIN",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 120 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', 'Montserrat', sans-serif" fontWeight="800" fontSize="18" letterSpacing="0.2em">SHEIN</text>
      </svg>
    ),
  },
  {
    id: "coofandy",
    name: "COOFANDY",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 140 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="16" letterSpacing="0.2em">COOFANDY</text>
      </svg>
    ),
  },
  {
    id: "nyt",
    name: "The New York Times",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 240 32" className={cls}>
        <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'UnifrakturMaguntia', serif" fontWeight="400" fontSize="24">The New York Times</text>
      </svg>
    ),
  },
  {
    id: "cosmopolitan",
    name: "Cosmopolitan",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 210 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Anton', 'Inter Tight', sans-serif" fontWeight="900" fontSize="20" letterSpacing="0.08em">COSMOPOLITAN</text>
      </svg>
    ),
  },
  {
    id: "boucheron",
    name: "Boucheron",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 170 32" className={cls}>
        <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', 'Bodoni Moda', serif" fontWeight="600" fontSize="14" letterSpacing="0.25em">BOUCHERON</text>
        <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', serif" fontWeight="400" fontSize="7" letterSpacing="0.4em">PARIS</text>
      </svg>
    ),
  },
  {
    id: "cartier",
    name: "Cartier",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 130 36" className={cls}>
        <text x="50%" y="26" textAnchor="middle" fill="currentColor" fontFamily="'Italiana', 'Playfair Display', serif" fontStyle="italic" fontWeight="600" fontSize="26">Cartier</text>
      </svg>
    ),
  },
  {
    id: "dior",
    name: "Dior",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 90 32" className={cls}>
        <text x="50%" y="24" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Playfair Display', serif" fontWeight="700" fontSize="26" letterSpacing="0.02em">Dior</text>
      </svg>
    ),
  },
  {
    id: "tcl",
    name: "TCL",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 80 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="20" letterSpacing="0.1em">TCL</text>
      </svg>
    ),
  },
  {
    id: "chanel",
    name: "Chanel",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 140 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', 'Inter', sans-serif" fontWeight="700" fontSize="17" letterSpacing="0.32em">CHANEL</text>
      </svg>
    ),
  },
  {
    id: "lacoste",
    name: "Lacoste",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 150 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="800" fontSize="16" letterSpacing="0.18em">LACOSTE</text>
      </svg>
    ),
  },
  {
    id: "louis-vuitton",
    name: "Louis Vuitton",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 190 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', 'Inter', sans-serif" fontWeight="600" fontSize="15" letterSpacing="0.26em">LOUIS VUITTON</text>
      </svg>
    ),
  },
  {
    id: "fila",
    name: "FILA",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 90 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="21" letterSpacing="0.12em">FILA</text>
      </svg>
    ),
  },
  {
    id: "nylon",
    name: "NYLON",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 120 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="19" letterSpacing="0.2em">NYLON</text>
      </svg>
    ),
  },
  {
    id: "dayhok",
    name: "DAYHOK",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 130 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Syne', 'Inter', sans-serif" fontWeight="700" fontSize="17" letterSpacing="0.22em">DAYHOK</text>
      </svg>
    ),
  },
  {
    id: "pomellato",
    name: "Pomellato",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 140 32" className={cls}>
        <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'Italiana', 'Playfair Display', serif" fontStyle="italic" fontWeight="600" fontSize="22">Pomellato</text>
      </svg>
    ),
  },
  {
    id: "lining",
    name: "Li-Ning",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 130 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="17" letterSpacing="0.16em">LI-NING</text>
      </svg>
    ),
  },
  {
    id: "florasis",
    name: "Florasis",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 170 32" className={cls}>
        <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', 'Bodoni Moda', serif" fontWeight="600" fontSize="13" letterSpacing="0.25em">FLORASIS</text>
        <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="sans-serif" fontWeight="400" fontSize="9" letterSpacing="0.15em">花西子</text>
      </svg>
    ),
  },
  {
    id: "guvet",
    name: "GUVET (高梵)",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 160 32" className={cls}>
        <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="14" letterSpacing="0.24em">GUVET</text>
        <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="sans-serif" fontWeight="400" fontSize="9" letterSpacing="0.2em">高梵</text>
      </svg>
    ),
  },
  {
    id: "icon",
    name: "ICON",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 90 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Anton', 'Inter', sans-serif" fontWeight="900" fontSize="22" letterSpacing="0.14em">ICON</text>
      </svg>
    ),
  },
  {
    id: "jelenew",
    name: "JELENEW Paris",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 160 32" className={cls}>
        <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="14" letterSpacing="0.22em">JELENEW</text>
        <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="400" fontSize="8" letterSpacing="0.35em">PARIS</text>
      </svg>
    ),
  },
  {
    id: "thug-club",
    name: "THUG CLUB",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 160 32" className={cls}>
        <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'UnifrakturMaguntia', 'Inter', serif" fontWeight="700" fontSize="20" letterSpacing="0.1em">THUG CLUB</text>
      </svg>
    ),
  },
  {
    id: "balabala",
    name: "balabala",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 130 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="18" letterSpacing="0.04em">balabala</text>
      </svg>
    ),
  },
  {
    id: "casarte",
    name: "Casarte",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 130 30" className={cls}>
        <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'Cormorant Garamond', 'Playfair Display', serif" fontStyle="italic" fontWeight="600" fontSize="22">Casarte</text>
      </svg>
    ),
  },
  {
    id: "edition",
    name: "EDITION",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 140 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', 'Inter', serif" fontWeight="600" fontSize="16" letterSpacing="0.25em">EDITION</text>
      </svg>
    ),
  },
  {
    id: "niaparka",
    name: "NIAPARKA",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 140 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="16" letterSpacing="0.2em">NIAPARKA</text>
      </svg>
    ),
  },
  {
    id: "lemile",
    name: "LE MILE",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 130 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Playfair Display', serif" fontWeight="700" fontSize="18" letterSpacing="0.22em">LE MILE</text>
      </svg>
    ),
  },
  {
    id: "vgrass-studio",
    name: "VGRASS STUDIO",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 180 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', serif" fontWeight="600" fontSize="14" letterSpacing="0.25em">VGRASS STUDIO</text>
      </svg>
    ),
  },
  {
    id: "jeo16-paris",
    name: "JEO16 Paris",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 150 32" className={cls}>
        <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="15" letterSpacing="0.2em">JEO16</text>
        <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="400" fontSize="8" letterSpacing="0.35em">PARIS</text>
      </svg>
    ),
  },
  {
    id: "tics",
    name: "TICS",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 80 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="19" letterSpacing="0.25em">TICS</text>
      </svg>
    ),
  },
  {
    id: "daisy-fellowes",
    name: "DAISY FELLOWES",
    renderLogo: (cls = defaultLogoClass) => (
      <svg viewBox="0 0 190 28" className={cls}>
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Cinzel', serif" fontWeight="600" fontSize="14" letterSpacing="0.22em">DAISY FELLOWES</text>
      </svg>
    ),
  },
];

const row1Brands = brands.slice(0, 9);
const row2Brands = brands.slice(9, 17);
const row3Brands = brands.slice(17, 25);
const row4Brands = brands.slice(25, 33);

interface MarqueeRowProps {
  items: Brand[];
  direction?: "left" | "right";
  speed?: number;
  isViewable?: boolean;
}

function MarqueeRow({ items, direction = "left", speed = 40, isViewable = true }: MarqueeRowProps) {
  const duplicatedItems = [...items, ...items];

  return (
    <div className="overflow-hidden w-full py-0 flex select-none [contain:layout_style]">
      <div
        className="flex items-center gap-6 sm:gap-9 md:gap-12 lg:gap-16 xl:gap-20 shrink-0 [@media(hover:hover)]:[&:has([data-brand]:hover)_[data-brand]:not(:hover)]:opacity-35"
        style={{
          animationName: direction === "left" ? "marquee-horizontal" : "marquee-horizontal-reverse",
          animationDuration: `${speed}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationPlayState: isViewable ? "running" : "paused",
          willChange: isViewable ? "transform" : "auto",
        }}
      >
        {duplicatedItems.map((brand, idx) => (
          <div
            key={`${brand.id}-${idx}`}
            data-brand=""
            className="shrink-0 flex items-center justify-center px-2 sm:px-3 py-0.5 transition-[transform,opacity,color] duration-300 ease-out cursor-pointer text-foreground/80 hover:text-foreground hover:opacity-100 hover:scale-[1.15]"
            aria-label={brand.name}
          >
            {brand.renderLogo()}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SelectedCollaborations() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isViewable, setIsViewable] = useState(false);
  const [isMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      ((window.matchMedia?.("(pointer: coarse)").matches ?? false) || window.innerWidth < 768)
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsViewable(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} aria-label="Selected collaborations section" className="py-20 bg-transparent text-foreground overflow-hidden w-full [contain:layout_style]">
      <div className="w-full flex flex-col items-center">
        {/* Header */}
        <motion.div
          initial={isMobile ? { opacity: 0, y: 14 } : { opacity: 0, y: 14, filter: "blur(4px)" }}
          whileInView={
            isMobile
              ? { opacity: 1, y: 0 }
              : {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transitionEnd: { filter: "none" },
                }
          }
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-4 text-center mb-12 md:mb-16 max-w-4xl px-4 mx-auto"
        >
          <div className="px-3.5 py-1 text-xs font-mono font-semibold tracking-[0.14em] card rounded-full w-fit uppercase text-foreground/80">
            <p>team a</p>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-[-0.025em] uppercase text-balance">
            SELECTED COLLABORATIONS
          </h2>

          <p className="text-base sm:text-lg font-normal leading-relaxed text-foreground/75 text-balance max-w-2xl">
            "A selection of brands, publications and creative partners we've had the pleasure of working with."
          </p>
        </motion.div>

        {/* Full-width 16:9 Widescreen Horizontal Logo Showcase */}
        <motion.div
          initial={isMobile ? { opacity: 0, y: 16 } : { opacity: 0, y: 16, filter: "blur(6px)" }}
          whileInView={
            isMobile
              ? { opacity: 1, y: 0 }
              : {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transitionEnd: { filter: "none" },
                }
          }
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full relative py-1 sm:py-2 md:py-3 flex flex-col justify-center gap-0.5 sm:gap-1 md:gap-1.5 overflow-hidden [contain:layout_paint]"
        >
          {/* Subtle gradient side edge masks for seamless entrance/exit */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-36 md:w-56 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-36 md:w-56 bg-gradient-to-l from-background via-background/80 to-transparent z-10" />

          {/* Row 1: Leftward marquee */}
          <MarqueeRow items={row1Brands} direction="left" speed={36} isViewable={isViewable} />

          {/* Row 2: Rightward marquee */}
          <MarqueeRow items={row2Brands} direction="right" speed={44} isViewable={isViewable} />

          {/* Row 3: Leftward marquee */}
          <MarqueeRow items={row3Brands} direction="left" speed={38} isViewable={isViewable} />

          {/* Row 4: Rightward marquee */}
          <MarqueeRow items={row4Brands} direction="right" speed={48} isViewable={isViewable} />
        </motion.div>
      </div>
    </section>
  );
}
