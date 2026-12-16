import { useState } from "react";
import { motion } from "motion/react";

type Brand = {
  id: string;
  name: string;
  renderLogo: () => React.ReactNode;
};

const brands: Brand[] = [
  {
    id: "ferragamo",
    name: "Ferragamo",
    renderLogo: () => (
      <svg viewBox="0 0 190 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Didot', serif" fontWeight="600" fontSize="16" letterSpacing="0.25em">FERRAGAMO</text>
      </svg>
    ),
  },
  {
    id: "samsung",
    name: "Samsung",
    renderLogo: () => (
      <svg viewBox="0 0 160 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', 'Montserrat', sans-serif" fontWeight="800" fontSize="17" letterSpacing="0.18em">SAMSUNG</text>
      </svg>
    ),
  },
  {
    id: "acqua-di-parma",
    name: "Acqua di Parma",
    renderLogo: () => (
      <svg viewBox="0 0 200 32" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', serif" fontWeight="600" fontSize="13" letterSpacing="0.2em">ACQUA DI PARMA</text>
      </svg>
    ),
  },
  {
    id: "shein",
    name: "SHEIN",
    renderLogo: () => (
      <svg viewBox="0 0 120 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', 'Montserrat', sans-serif" fontWeight="800" fontSize="18" letterSpacing="0.2em">SHEIN</text>
      </svg>
    ),
  },
  {
    id: "coofandy",
    name: "COOFANDY",
    renderLogo: () => (
      <svg viewBox="0 0 140 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="16" letterSpacing="0.2em">COOFANDY</text>
      </svg>
    ),
  },
  {
    id: "nyt",
    name: "The New York Times",
    renderLogo: () => (
      <svg viewBox="0 0 240 32" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'UnifrakturMaguntia', serif" fontWeight="400" fontSize="24">The New York Times</text>
      </svg>
    ),
  },
  {
    id: "cosmopolitan",
    name: "Cosmopolitan",
    renderLogo: () => (
      <svg viewBox="0 0 210 28" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Anton', 'Inter Tight', sans-serif" fontWeight="900" fontSize="20" letterSpacing="0.08em">COSMOPOLITAN</text>
      </svg>
    ),
  },
  {
    id: "boucheron",
    name: "Boucheron",
    renderLogo: () => (
      <svg viewBox="0 0 170 32" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', 'Bodoni Moda', serif" fontWeight="600" fontSize="14" letterSpacing="0.25em">BOUCHERON</text>
        <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', serif" fontWeight="400" fontSize="7" letterSpacing="0.4em">PARIS</text>
      </svg>
    ),
  },
  {
    id: "cartier",
    name: "Cartier",
    renderLogo: () => (
      <svg viewBox="0 0 130 36" className="h-4.5 md:h-5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="26" textAnchor="middle" fill="currentColor" fontFamily="'Italiana', 'Playfair Display', serif" fontStyle="italic" fontWeight="600" fontSize="26">Cartier</text>
      </svg>
    ),
  },
  {
    id: "dior",
    name: "Dior",
    renderLogo: () => (
      <svg viewBox="0 0 90 32" className="h-4.5 md:h-5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="24" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Playfair Display', serif" fontWeight="700" fontSize="26" letterSpacing="0.02em">Dior</text>
      </svg>
    ),
  },
  {
    id: "tcl",
    name: "TCL",
    renderLogo: () => (
      <svg viewBox="0 0 80 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="20" letterSpacing="0.1em">TCL</text>
      </svg>
    ),
  },
  {
    id: "chanel",
    name: "Chanel",
    renderLogo: () => (
      <svg viewBox="0 0 140 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', 'Inter', sans-serif" fontWeight="700" fontSize="17" letterSpacing="0.32em">CHANEL</text>
      </svg>
    ),
  },
  {
    id: "lacoste",
    name: "Lacoste",
    renderLogo: () => (
      <svg viewBox="0 0 150 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="800" fontSize="16" letterSpacing="0.18em">LACOSTE</text>
      </svg>
    ),
  },
  {
    id: "louis-vuitton",
    name: "Louis Vuitton",
    renderLogo: () => (
      <svg viewBox="0 0 190 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', 'Inter', sans-serif" fontWeight="600" fontSize="15" letterSpacing="0.26em">LOUIS VUITTON</text>
      </svg>
    ),
  },
  {
    id: "fila",
    name: "FILA",
    renderLogo: () => (
      <svg viewBox="0 0 90 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="21" letterSpacing="0.12em">FILA</text>
      </svg>
    ),
  },
  {
    id: "nylon",
    name: "NYLON",
    renderLogo: () => (
      <svg viewBox="0 0 120 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="19" letterSpacing="0.2em">NYLON</text>
      </svg>
    ),
  },
  {
    id: "dayhok",
    name: "DAYHOK",
    renderLogo: () => (
      <svg viewBox="0 0 130 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Syne', 'Inter', sans-serif" fontWeight="700" fontSize="17" letterSpacing="0.22em">DAYHOK</text>
      </svg>
    ),
  },
  {
    id: "pomellato",
    name: "Pomellato",
    renderLogo: () => (
      <svg viewBox="0 0 140 32" className="h-4.5 md:h-5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'Italiana', 'Playfair Display', serif" fontStyle="italic" fontWeight="600" fontSize="22">Pomellato</text>
      </svg>
    ),
  },
  {
    id: "lining",
    name: "Li-Ning",
    renderLogo: () => (
      <svg viewBox="0 0 130 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="17" letterSpacing="0.16em">LI-NING</text>
      </svg>
    ),
  },
  {
    id: "florasis",
    name: "Florasis",
    renderLogo: () => (
      <svg viewBox="0 0 170 32" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', 'Bodoni Moda', serif" fontWeight="600" fontSize="13" letterSpacing="0.25em">FLORASIS</text>
        <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="sans-serif" fontWeight="400" fontSize="9" letterSpacing="0.15em">花西子</text>
      </svg>
    ),
  },
  {
    id: "guvet",
    name: "GUVET (高梵)",
    renderLogo: () => (
      <svg viewBox="0 0 160 32" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="14" letterSpacing="0.24em">GUVET</text>
        <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="sans-serif" fontWeight="400" fontSize="9" letterSpacing="0.2em">高梵</text>
      </svg>
    ),
  },
  {
    id: "icon",
    name: "ICON",
    renderLogo: () => (
      <svg viewBox="0 0 90 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Anton', 'Inter', sans-serif" fontWeight="900" fontSize="22" letterSpacing="0.14em">ICON</text>
      </svg>
    ),
  },
  {
    id: "jelenew",
    name: "JELENEW Paris",
    renderLogo: () => (
      <svg viewBox="0 0 160 32" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="14" letterSpacing="0.22em">JELENEW</text>
        <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="400" fontSize="8" letterSpacing="0.35em">PARIS</text>
      </svg>
    ),
  },
  {
    id: "thug-club",
    name: "THUG CLUB",
    renderLogo: () => (
      <svg viewBox="0 0 160 32" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'UnifrakturMaguntia', 'Inter', serif" fontWeight="700" fontSize="20" letterSpacing="0.1em">THUG CLUB</text>
      </svg>
    ),
  },
  {
    id: "balabala",
    name: "balabala",
    renderLogo: () => (
      <svg viewBox="0 0 130 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="18" letterSpacing="0.04em">balabala</text>
      </svg>
    ),
  },
  {
    id: "casarte",
    name: "Casarte",
    renderLogo: () => (
      <svg viewBox="0 0 130 30" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'Cormorant Garamond', 'Playfair Display', serif" fontStyle="italic" fontWeight="600" fontSize="22">Casarte</text>
      </svg>
    ),
  },
  {
    id: "edition",
    name: "EDITION",
    renderLogo: () => (
      <svg viewBox="0 0 140 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', 'Inter', serif" fontWeight="600" fontSize="16" letterSpacing="0.25em">EDITION</text>
      </svg>
    ),
  },
  {
    id: "niaparka",
    name: "NIAPARKA",
    renderLogo: () => (
      <svg viewBox="0 0 140 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="16" letterSpacing="0.2em">NIAPARKA</text>
      </svg>
    ),
  },
  {
    id: "lemile",
    name: "LE MILE",
    renderLogo: () => (
      <svg viewBox="0 0 130 28" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Playfair Display', serif" fontWeight="700" fontSize="18" letterSpacing="0.22em">LE MILE</text>
      </svg>
    ),
  },
  {
    id: "vgrass-studio",
    name: "VGRASS STUDIO",
    renderLogo: () => (
      <svg viewBox="0 0 180 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', serif" fontWeight="600" fontSize="14" letterSpacing="0.25em">VGRASS STUDIO</text>
      </svg>
    ),
  },
  {
    id: "jeo16-paris",
    name: "JEO16 Paris",
    renderLogo: () => (
      <svg viewBox="0 0 150 32" className="h-4 md:h-4.5 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="15" letterSpacing="0.2em">JEO16</text>
        <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="400" fontSize="8" letterSpacing="0.35em">PARIS</text>
      </svg>
    ),
  },
  {
    id: "tics",
    name: "TICS",
    renderLogo: () => (
      <svg viewBox="0 0 80 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="19" letterSpacing="0.25em">TICS</text>
      </svg>
    ),
  },
  {
    id: "daisy-fellowes",
    name: "DAISY FELLOWES",
    renderLogo: () => (
      <svg viewBox="0 0 190 28" className="h-3.5 md:h-4 w-auto max-w-full transition-all duration-300">
        <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Cinzel', serif" fontWeight="600" fontSize="14" letterSpacing="0.22em">DAISY FELLOWES</text>
      </svg>
    ),
  },
];

export default function SelectedCollaborations() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section aria-label="Selected collaborations section" className="py-16 md:py-24 bg-transparent text-foreground">
      <div className="w-content-width mx-auto flex flex-col items-center">
        {/* Understated Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-2 text-center mb-8 md:mb-10 max-w-xl"
        >
          <div className="px-3 py-1 text-xs tracking-widest card rounded w-fit uppercase font-medium text-foreground/80">
            <p>COLLABORATIONS</p>
          </div>

          <h2 className="text-3xl md:text-4xl font-semibold leading-tight tracking-tight uppercase text-balance">
            SELECTED COLLABORATIONS
          </h2>

          <p className="text-sm md:text-base leading-relaxed text-foreground/70 text-balance max-w-md">
            "A selection of brands, publications and creative partners we've had the pleasure of working with."
          </p>
        </motion.div>

        {/* Cinematic Widescreen Container (88% width, ~2:1 widescreen aspect frame) */}
        <motion.div
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-[88%] max-w-[1020px] mx-auto bg-white border border-neutral-200/80 rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] relative overflow-hidden flex flex-col justify-center items-center"
        >
          {/* Refined Grid: ~4-5 items per row (5 on lg, 4 on md, 3 on sm, 2 on xs) */}
          <div className="w-full flex flex-wrap justify-center items-center gap-x-4 sm:gap-x-6 md:gap-x-8 lg:gap-x-10 gap-y-3 sm:gap-y-4 md:gap-y-5">
            {brands.map((brand) => {
              const isHovered = hoveredId === brand.id;
              const isAnyHovered = hoveredId !== null;

              return (
                <div
                  key={brand.id}
                  onMouseEnter={() => setHoveredId(brand.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="w-[calc(50%-0.6rem)] sm:w-[calc(33.33%-1rem)] md:w-[calc(25%-1.25rem)] lg:w-[calc(20%-1.6rem)] max-w-[160px] h-9 md:h-10 flex items-center justify-center transition-all duration-300 ease-out cursor-pointer select-none px-1"
                  style={{
                    color: isHovered ? "#000000" : "#555555",
                    opacity: isHovered ? 1 : isAnyHovered ? 0.45 : 0.75,
                    transform: isHovered ? "translateY(-2px)" : "translateY(0px)",
                  }}
                  aria-label={brand.name}
                >
                  {brand.renderLogo()}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
