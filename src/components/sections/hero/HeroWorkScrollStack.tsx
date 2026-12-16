import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import HeroBackgroundSlot from "@/components/ui/HeroBackgroundSlot";

interface HeroWorkScrollStackProps {
  tag?: string;
  title?: string;
  titleHighlight?: string;
  description?: string;
  descriptionMuted?: string;
  primaryButton?: { text: string; href: string; avatarSrc: string; avatarLabel: string };
  sectionTag?: string;
  sectionTitle?: string;
  sectionDescription?: string;
  items?: Array<{ title: string; description: string; imageSrc: string; tag: string }>;
  secondaryButton?: { text: string; href: string };
  heroAnimationDelay?: number;
  textAnimation?: "slide-up" | "fade-blur" | "fade";
}

// Creative Monogram for the Letter "A" as a Modern Identity Element
function CreativeMonogramA({ className = "" }: { className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 250, damping: 25 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 250, damping: 25 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative inline-flex items-center justify-center cursor-pointer group select-none transition-transform duration-300 hover:scale-105 ${className}`}
    >
      {/* Ambient background glow */}
      <div className="absolute -inset-6 bg-gradient-to-r from-amber-500/15 via-foreground/20 to-amber-200/15 rounded-full blur-3xl opacity-50 group-hover:opacity-90 transition-opacity duration-700 pointer-events-none" />

      {/* SVG Emblem for "A" */}
      <svg
        viewBox="0 0 120 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-[0_15px_30px_rgba(0,0,0,0.35)] overflow-visible"
      >
        <defs>
          <linearGradient id="aGradientMain" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-foreground)" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="var(--color-foreground)" />
          </linearGradient>
          <linearGradient id="aGradientStroke" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#f3e8c8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#888888" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="beamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="25%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="75%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Triangle Apex */}
        <motion.path
          d="M60 10 L112 118 H90 L60 50 L30 118 H8 L60 10 Z"
          fill="url(#aGradientMain)"
          stroke="url(#aGradientStroke)"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Inner Apex Triangle Cutout */}
        <polygon points="60,28 78,70 42,70" fill="var(--color-background)" opacity="0.95" />

        {/* Dynamic Lens / Anamorphic Laser Crossbar */}
        <g className="group-hover:scale-x-110 transition-transform duration-500 origin-center">
          <line
            x1="-5"
            y1="70"
            x2="125"
            y2="70"
            stroke="url(#beamGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#glow)"
          />
          <circle cx="60" cy="70" r="4.5" fill="#ffffff" filter="url(#glow)" />
          <circle cx="60" cy="70" r="2.5" fill="#f59e0b" />
        </g>
      </svg>
    </motion.div>
  );
}

const HeroWorkScrollStack: React.FC<HeroWorkScrollStackProps> = ({
  heroAnimationDelay = 0.2,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-background text-foreground transition-colors duration-500 selection:bg-foreground selection:text-background"
    >
      <HeroBackgroundSlot />

      {/* Ambient Spotlight following cursor */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-1000 opacity-40"
        style={{
          background: `radial-gradient(800px circle at ${mousePos.x * 100}% ${
            mousePos.y * 100
          }%, color-mix(in srgb, var(--color-foreground) 8%, transparent), transparent 70%)`,
        }}
      />

      {/* Subtle Hairline Viewfinder Corner Ticks */}
      <div className="pointer-events-none absolute inset-6 md:inset-10 z-20 flex justify-between flex-col">
        <div className="flex justify-between items-center">
          <div className="w-4 h-4 border-t-2 border-l-2 border-foreground/30" />
          <div className="hidden sm:flex items-center gap-3 text-[10px] tracking-[0.3em] font-mono text-foreground/40 uppercase">
            <span>[ 4K HDR CINEMA ]</span>
            <span>•</span>
            <span>PROD NO. 01</span>
          </div>
          <div className="w-4 h-4 border-t-2 border-r-2 border-foreground/30" />
        </div>
        <div className="flex justify-between items-center">
          <div className="w-4 h-4 border-b-2 border-l-2 border-foreground/30" />
          <div className="hidden sm:flex items-center gap-3 text-[10px] tracking-[0.3em] font-mono text-foreground/40 uppercase">
            <span>PARIS — MILAN</span>
          </div>
          <div className="w-4 h-4 border-b-2 border-r-2 border-foreground/30" />
        </div>
      </div>

      {/* Main Content Centerpiece */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center px-4 py-20 w-full max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: heroAnimationDelay }}
          className="flex flex-col items-center gap-8 md:gap-12 w-full"
        >
          {/* Main Brand Title with Integrated Creative "A" Monogram */}
          <div className="flex flex-col items-center justify-center w-full">
            <h1 className="sr-only">TEAM A PRODUCTIONS</h1>

            {/* Desktop & Mobile Responsive Typographic Display */}
            <div className="flex flex-col items-center justify-center gap-2 md:gap-4 w-full">
              {/* Row 1: TEAM + CREATIVE A EMBLEM + PRODUCTIONS */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 md:gap-x-8 lg:gap-x-12 leading-none font-black font-syne uppercase tracking-tight text-foreground">
                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl 2xl:text-[10rem] tracking-tighter">
                  TEAM
                </span>

                {/* Creative Interpretation of the letter "A" */}
                <div className="w-14 h-16 sm:w-20 sm:h-24 md:w-28 md:h-32 lg:w-36 lg:h-40 xl:w-44 xl:h-48 mx-1 md:mx-3 inline-flex items-center justify-center">
                  <CreativeMonogramA className="w-full h-full" />
                </div>

                <span className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl 2xl:text-[10rem] tracking-tighter">
                  PRODUCTIONS
                </span>
              </div>
            </div>
          </div>

          {/* Slogan / Location Subheading: PARIS & MILAN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: heroAnimationDelay + 0.3 }}
            className="flex items-center justify-center gap-4 md:gap-6 mt-2"
          >
            <div className="h-px w-8 sm:w-16 md:w-24 bg-gradient-to-r from-transparent to-foreground/40" />
            
            <p className="text-xs sm:text-sm md:text-base lg:text-lg font-mono font-normal uppercase tracking-[0.4em] sm:tracking-[0.6em] md:tracking-[0.8em] text-foreground/80 whitespace-nowrap">
              PARIS &amp; MILAN
            </p>

            <div className="h-px w-8 sm:w-16 md:w-24 bg-gradient-to-l from-transparent to-foreground/40" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroWorkScrollStack;
