import { motion, useReducedMotion } from "motion/react";
import { useKitMotion } from "@/components/kit/kitMotion";

export default function CinematicEditorialHero() {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: "1.5rem" },
          animate: { opacity: 1, y: "0rem" },
          transition: { duration: kit.base, ease: kit.ease, delay },
        };

  return (
    <section
      id="hero"
      data-section="hero"
      aria-label="Cinematic Editorial Hero"
      className="relative w-full min-h-svh flex flex-col justify-between items-center bg-background text-foreground py-10 md:py-16 px-[var(--gutter)] overflow-hidden isolate"
    >
      {/* Background Arch Accent Element */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-1/3 flex justify-center -z-10 opacity-60">
        <div className="w-full max-w-5xl h-full rounded-t-full bg-linear-to-b from-card/80 to-transparent border-t border-border/40" />
      </div>

      {/* Top Editorial Metadata Header */}
      <motion.div
        {...rise(0.1)}
        className="w-full max-w-[var(--max-w)] flex items-center justify-between text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground border-b border-border/60 pb-4 z-10"
      >
        <div className="flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-foreground/80 animate-pulse" />
          <span>PARIS &amp; MILAN</span>
        </div>
        <div className="hidden sm:block text-[length:var(--text-label)] font-mono tracking-[var(--label-tracking)] text-muted-foreground">
          HIGH-END PRODUCTION HOUSE
        </div>
        <div>
          <span>FILM &amp; COMMERCIAL</span>
        </div>
      </motion.div>

      {/* Central Statement - Company Name & Slogan */}
      <div className="my-auto w-full max-w-[var(--max-w)] flex flex-col items-center justify-center text-center z-10 py-16 md:py-24">
        {/* Main Title: TEAM A PRODUCTIONS */}
        <motion.div {...rise(0.2)} className="flex flex-col items-center w-full">
          <h1 className="font-heading font-medium uppercase tracking-[var(--heading-tracking)] leading-[0.92] text-[length:var(--text-display)] text-foreground text-balance">
            <span className="block">TEAM A</span>
            <span className="block text-foreground/90 font-medium">
              PRODUCTIONS
            </span>
          </h1>
        </motion.div>

        {/* Minimalist Editorial Highlight Pill */}
        <motion.div
          {...rise(0.35)}
          className="my-8 md:my-12 px-4 py-1.5 rounded-full bg-tint-1 text-deep font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-medium"
        >
          DIRECTOR&apos;S CUT
        </motion.div>

        {/* Slogan Wording */}
        <motion.p
          {...rise(0.45)}
          className="font-heading font-medium text-[length:var(--text-h2)] text-foreground/90 text-center max-w-3xl leading-[1.2] tracking-[var(--heading-tracking)] px-4 text-balance"
        >
          &ldquo;Design engineered for performance, not just aesthetics.&rdquo;
        </motion.p>
      </div>

      {/* Bottom Editorial Footer Bar */}
      <motion.div
        {...rise(0.6)}
        className="w-full max-w-[var(--max-w)] flex items-center justify-between text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground border-t border-border/60 pt-4 z-10"
      >
        <span>© 2026 TEAM A PRODUCTIONS</span>
        <span className="hidden sm:inline-block tracking-[var(--label-tracking)]">
          SCENE 01 / ALL RIGHTS RESERVED
        </span>
        <span className="font-mono text-[length:var(--text-label)]">
          EST. 2026
        </span>
      </motion.div>
    </section>
  );
}
