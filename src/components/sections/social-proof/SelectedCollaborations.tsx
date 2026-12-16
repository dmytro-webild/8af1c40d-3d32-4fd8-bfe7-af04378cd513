import { useState } from "react";
import { motion } from "motion/react";

type Brand = {
  id: string;
  name: string;
  renderLogo: () => React.ReactNode;
};

const brandRows: Brand[][] = [
  // Row 1
  [
    {
      id: "ferragamo",
      name: "Ferragamo",
      renderLogo: () => (
        <svg viewBox="0 0 190 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Didot', serif" fontWeight="600" fontSize="16" letterSpacing="0.25em">FERRAGAMO</text>
        </svg>
      ),
    },
    {
      id: "samsung",
      name: "Samsung",
      renderLogo: () => (
        <svg viewBox="0 0 160 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', 'Montserrat', sans-serif" fontWeight="800" fontSize="17" letterSpacing="0.18em">SAMSUNG</text>
        </svg>
      ),
    },
    {
      id: "acqua-di-parma",
      name: "Acqua di Parma",
      renderLogo: () => (
        <svg viewBox="0 0 200 32" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', serif" fontWeight="600" fontSize="13" letterSpacing="0.2em">ACQUA DI PARMA</text>
        </svg>
      ),
    },
    {
      id: "shein",
      name: "SHEIN",
      renderLogo: () => (
        <svg viewBox="0 0 120 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', 'Montserrat', sans-serif" fontWeight="800" fontSize="18" letterSpacing="0.2em">SHEIN</text>
        </svg>
      ),
    },
    {
      id: "coofandy",
      name: "COOFANDY",
      renderLogo: () => (
        <svg viewBox="0 0 140 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="16" letterSpacing="0.2em">COOFANDY</text>
        </svg>
      ),
    },
    {
      id: "nyt",
      name: "The New York Times",
      renderLogo: () => (
        <svg viewBox="0 0 240 32" className="h-6 md:h-7 w-auto transition-all duration-300">
          <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'UnifrakturMaguntia', serif" fontWeight="400" fontSize="24">The New York Times</text>
        </svg>
      ),
    },
    {
      id: "cosmopolitan",
      name: "Cosmopolitan",
      renderLogo: () => (
        <svg viewBox="0 0 210 28" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Anton', 'Inter Tight', sans-serif" fontWeight="900" fontSize="20" letterSpacing="0.08em">COSMOPOLITAN</text>
        </svg>
      ),
    },
  ],

  // Row 2
  [
    {
      id: "boucheron",
      name: "Boucheron",
      renderLogo: () => (
        <svg viewBox="0 0 170 32" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', 'Bodoni Moda', serif" fontWeight="600" fontSize="14" letterSpacing="0.25em">BOUCHERON</text>
          <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', serif" fontWeight="400" fontSize="7" letterSpacing="0.4em">PARIS</text>
        </svg>
      ),
    },
    {
      id: "cartier",
      name: "Cartier",
      renderLogo: () => (
        <svg viewBox="0 0 130 36" className="h-7 md:h-8 w-auto transition-all duration-300">
          <text x="50%" y="26" textAnchor="middle" fill="currentColor" fontFamily="'Italiana', 'Playfair Display', serif" fontStyle="italic" fontWeight="600" fontSize="26">Cartier</text>
        </svg>
      ),
    },
    {
      id: "dior",
      name: "Dior",
      renderLogo: () => (
        <svg viewBox="0 0 90 32" className="h-6 md:h-7 w-auto transition-all duration-300">
          <text x="50%" y="24" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Playfair Display', serif" fontWeight="700" fontSize="26" letterSpacing="0.02em">Dior</text>
        </svg>
      ),
    },
    {
      id: "tcl",
      name: "TCL",
      renderLogo: () => (
        <svg viewBox="0 0 80 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="20" letterSpacing="0.1em">TCL</text>
        </svg>
      ),
    },
    {
      id: "chanel",
      name: "Chanel",
      renderLogo: () => (
        <svg viewBox="0 0 140 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', 'Inter', sans-serif" fontWeight="700" fontSize="17" letterSpacing="0.32em">CHANEL</text>
        </svg>
      ),
    },
    {
      id: "lacoste",
      name: "Lacoste",
      renderLogo: () => (
        <svg viewBox="0 0 150 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="800" fontSize="16" letterSpacing="0.18em">LACOSTE</text>
        </svg>
      ),
    },
    {
      id: "louis-vuitton",
      name: "Louis Vuitton",
      renderLogo: () => (
        <svg viewBox="0 0 190 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', 'Inter', sans-serif" fontWeight="600" fontSize="15" letterSpacing="0.26em">LOUIS VUITTON</text>
        </svg>
      ),
    },
  ],

  // Row 3
  [
    {
      id: "fila",
      name: "FILA",
      renderLogo: () => (
        <svg viewBox="0 0 90 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="21" letterSpacing="0.12em">FILA</text>
        </svg>
      ),
    },
    {
      id: "nylon",
      name: "NYLON",
      renderLogo: () => (
        <svg viewBox="0 0 120 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="19" letterSpacing="0.2em">NYLON</text>
        </svg>
      ),
    },
    {
      id: "dayhok",
      name: "DAYHOK",
      renderLogo: () => (
        <svg viewBox="0 0 130 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Syne', 'Inter', sans-serif" fontWeight="700" fontSize="17" letterSpacing="0.22em">DAYHOK</text>
        </svg>
      ),
    },
    {
      id: "pomellato",
      name: "Pomellato",
      renderLogo: () => (
        <svg viewBox="0 0 140 32" className="h-6 md:h-7 w-auto transition-all duration-300">
          <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'Italiana', 'Playfair Display', serif" fontStyle="italic" fontWeight="600" fontSize="22">Pomellato</text>
        </svg>
      ),
    },
    {
      id: "lining",
      name: "Li-Ning",
      renderLogo: () => (
        <svg viewBox="0 0 130 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="17" letterSpacing="0.16em">LI-NING</text>
        </svg>
      ),
    },
    {
      id: "florasis",
      name: "Florasis",
      renderLogo: () => (
        <svg viewBox="0 0 170 32" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', 'Bodoni Moda', serif" fontWeight="600" fontSize="13" letterSpacing="0.25em">FLORASIS</text>
          <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="sans-serif" fontWeight="400" fontSize="9" letterSpacing="0.15em">花西子</text>
        </svg>
      ),
    },
    {
      id: "guvet",
      name: "GUVET (高梵)",
      renderLogo: () => (
        <svg viewBox="0 0 160 32" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="14" letterSpacing="0.24em">GUVET</text>
          <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="sans-serif" fontWeight="400" fontSize="9" letterSpacing="0.2em">高梵</text>
        </svg>
      ),
    },
  ],

  // Row 4
  [
    {
      id: "icon",
      name: "ICON",
      renderLogo: () => (
        <svg viewBox="0 0 90 28" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Anton', 'Inter', sans-serif" fontWeight="900" fontSize="22" letterSpacing="0.14em">ICON</text>
        </svg>
      ),
    },
    {
      id: "jelenew",
      name: "JELENEW Paris",
      renderLogo: () => (
        <svg viewBox="0 0 160 32" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="700" fontSize="14" letterSpacing="0.22em">JELENEW</text>
          <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="'Montserrat', sans-serif" fontWeight="400" fontSize="8" letterSpacing="0.35em">PARIS</text>
        </svg>
      ),
    },
    {
      id: "thug-club",
      name: "THUG CLUB",
      renderLogo: () => (
        <svg viewBox="0 0 160 32" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'UnifrakturMaguntia', 'Inter', serif" fontWeight="700" fontSize="20" letterSpacing="0.1em">THUG CLUB</text>
        </svg>
      ),
    },
    {
      id: "balabala",
      name: "balabala",
      renderLogo: () => (
        <svg viewBox="0 0 130 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="700" fontSize="18" letterSpacing="0.04em">balabala</text>
        </svg>
      ),
    },
    {
      id: "casarte",
      name: "Casarte",
      renderLogo: () => (
        <svg viewBox="0 0 130 30" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="22" textAnchor="middle" fill="currentColor" fontFamily="'Cormorant Garamond', 'Playfair Display', serif" fontStyle="italic" fontWeight="600" fontSize="22">Casarte</text>
        </svg>
      ),
    },
    {
      id: "edition",
      name: "EDITION",
      renderLogo: () => (
        <svg viewBox="0 0 140 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', 'Inter', serif" fontWeight="600" fontSize="16" letterSpacing="0.25em">EDITION</text>
        </svg>
      ),
    },
  ],

  // Row 5
  [
    {
      id: "niaparka",
      name: "NIAPARKA",
      renderLogo: () => (
        <svg viewBox="0 0 140 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="16" letterSpacing="0.2em">NIAPARKA</text>
        </svg>
      ),
    },
    {
      id: "lemile",
      name: "LE MILE",
      renderLogo: () => (
        <svg viewBox="0 0 130 28" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Playfair Display', serif" fontWeight="700" fontSize="18" letterSpacing="0.22em">LE MILE</text>
        </svg>
      ),
    },
    {
      id: "vgrass-studio",
      name: "VGRASS STUDIO",
      renderLogo: () => (
        <svg viewBox="0 0 180 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Cinzel', serif" fontWeight="600" fontSize="14" letterSpacing="0.25em">VGRASS STUDIO</text>
        </svg>
      ),
    },
    {
      id: "jeo16-paris",
      name: "JEO16 Paris",
      renderLogo: () => (
        <svg viewBox="0 0 150 32" className="h-5 md:h-6 w-auto transition-all duration-300">
          <text x="50%" y="16" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="15" letterSpacing="0.2em">JEO16</text>
          <text x="50%" y="28" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="400" fontSize="8" letterSpacing="0.35em">PARIS</text>
        </svg>
      ),
    },
    {
      id: "tics",
      name: "TICS",
      renderLogo: () => (
        <svg viewBox="0 0 80 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Inter', sans-serif" fontWeight="800" fontSize="19" letterSpacing="0.25em">TICS</text>
        </svg>
      ),
    },
    {
      id: "daisy-fellowes",
      name: "DAISY FELLOWES",
      renderLogo: () => (
        <svg viewBox="0 0 190 28" className="h-4 md:h-5 w-auto transition-all duration-300">
          <text x="50%" y="20" textAnchor="middle" fill="currentColor" fontFamily="'Bodoni Moda', 'Cinzel', serif" fontWeight="600" fontSize="14" letterSpacing="0.22em">DAISY FELLOWES</text>
        </svg>
      ),
    },
  ],
];

export default function SelectedCollaborations() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section aria-label="Selected collaborations section" className="py-20 bg-transparent text-foreground">
      <div className="w-content-width mx-auto flex flex-col items-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center gap-2 text-center mb-12 md:mb-16 max-w-3xl"
        >
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit uppercase">
            <p>COLLABORATIONS</p>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight uppercase text-balance">
            SELECTED COLLABORATIONS
          </h2>

          <p className="text-lg md:text-xl leading-snug text-foreground/75 text-balance max-w-2xl">
            "A selection of brands, publications and creative partners we've had the pleasure of working with."
          </p>
        </motion.div>

        {/* Logo Wall Rows */}
        <div className="w-full flex flex-col gap-8 md:gap-10 lg:gap-12">
          {brandRows.map((row, rowIndex) => (
            <motion.div
              key={rowIndex}
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.7,
                delay: rowIndex * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-wrap items-center justify-center gap-6 md:gap-10 lg:gap-14"
            >
              {row.map((brand) => {
                const isHovered = hoveredId === brand.id;
                const isAnyHovered = hoveredId !== null;

                return (
                  <div
                    key={brand.id}
                    onMouseEnter={() => setHoveredId(brand.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    className="relative cursor-pointer py-2 px-3 flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] select-none"
                    style={{
                      color: isHovered ? "#000000" : "#333333",
                      opacity: isHovered ? 1 : isAnyHovered ? 0.35 : 0.75,
                      transform: isHovered ? "scale(1.08)" : "scale(1)",
                    }}
                    aria-label={brand.name}
                  >
                    {brand.renderLogo()}
                  </div>
                );
              })}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
