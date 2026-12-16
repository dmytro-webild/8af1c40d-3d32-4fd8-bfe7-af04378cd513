"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface LiquidGlassItem {
  image: string;
  title: string;
  subtitle?: string;
  alt?: string;
  href?: string;
}

export interface LiquidGlassCarouselProps {
  items?: LiquidGlassItem[];
  wheel?: "horizontal" | "all" | "off";
  lensColor?: string;
  className?: string;
}

const defaultItems: LiquidGlassItem[] = [
  { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-1.webp", title: "HydroFlow Product Launch", subtitle: "Beverage Brand Showcase" },
  { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-2.webp", title: "Webild Athlete Campaign", subtitle: "Sports Tech & Wearables" },
  { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-3.webp", title: "Maru Residence", subtitle: "Architectural Interior Design" },
  { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/product-design.webp", title: "SaaS Platform Concept", subtitle: "UI/UX & Product Design" },
];

export default function LiquidGlassCarousel({
  items = defaultItems,
  className,
}: LiquidGlassCarouselProps) {
  const [active, setActive] = useState(0);
  const total = items.length;

  const nextSlide = useCallback(() => {
    setActive((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    setActive((prev) => (prev - 1 + total) % total);
  }, [total]);

  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  const current = items[active] || items[0];

  return (
    <section
      aria-label="Carousel section"
      className={cn(
        "py-20 relative bg-background text-foreground overflow-hidden",
        className
      )}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="w-content-width mx-auto flex flex-col gap-8 md:gap-10 items-center justify-between">
        {/* Title & Subtitle Header */}
        <div className="flex flex-col items-center gap-2 text-center w-full">
          <div className="px-3 py-1 mb-1 text-sm card rounded w-fit">
            <p>Selected Work</p>
          </div>

          <div className="min-h-[5.5rem] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex flex-col items-center gap-2"
              >
                <h2 className="text-4xl md:text-6xl 2xl:text-7xl font-semibold leading-[1.15] text-balance text-foreground">
                  {current.title}
                </h2>
                {current.subtitle && (
                  <p className="text-lg md:text-xl leading-snug text-balance opacity-75 text-foreground">
                    {current.subtitle}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Main Image Viewport with site card frame & crisp original images */}
        <div className="relative w-full card rounded p-3 xl:p-3.5 2xl:p-4">
          <div className="relative w-full h-[45svh] sm:h-[52svh] md:h-[60svh] max-h-[650px] rounded overflow-hidden bg-foreground/5 shadow-inner">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="w-full h-full"
              >
                {current.href ? (
                  <a href={current.href} className="w-full h-full block">
                    <img
                      src={current.image}
                      alt={current.alt || current.title}
                      className="w-full h-full object-cover"
                    />
                  </a>
                ) : (
                  <img
                    src={current.image}
                    alt={current.alt || current.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex flex-col items-center gap-4 z-10">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={prevSlide}
              className="group/ctrl cursor-pointer rounded-full focus:outline-none"
            >
              <div className="flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full secondary-button text-secondary-cta-text transition-transform duration-300 group-hover/ctrl:-translate-x-0.5">
                <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className="w-4 h-4">
                  <path
                    d="M16 9H3M8 14l-5-5 5-5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>

            <div className="px-4 py-2 card rounded-full min-w-[5em] text-center text-sm md:text-base tabular-nums font-mono text-foreground font-medium">
              {`${String(active + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
            </div>

            <button
              type="button"
              aria-label="Next slide"
              onClick={nextSlide}
              className="group/ctrl cursor-pointer rounded-full focus:outline-none"
            >
              <div className="flex h-11 w-11 md:h-12 md:w-12 items-center justify-center rounded-full primary-button text-primary-cta-text transition-transform duration-300 group-hover/ctrl:translate-x-0.5">
                <svg viewBox="0 0 18 18" fill="none" aria-hidden="true" className="w-4 h-4">
                  <path
                    d="M2 9h13M10 4l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {items.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                  active === idx ? "w-8 bg-primary-cta" : "w-2 bg-foreground/20 hover:bg-foreground/40"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
