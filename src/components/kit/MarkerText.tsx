"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type MarkerDirection = "left" | "right" | "up" | "down";

type MarkerTextProps = {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div";
  children: ReactNode;
  className?: string;
  direction?: MarkerDirection;
  color?: string;
  trigger?: "scroll" | "manual";
  start?: string;
  stagger?: number;
  duration?: number;
  ease?: string;
  fromEnd?: boolean;
};

const directionOffset = {
  right: { x: -20, y: 0 },
  left: { x: 20, y: 0 },
  up: { x: 0, y: 20 },
  down: { x: 0, y: -20 },
} as const;

const MarkerText = ({
  as = "p",
  children,
  className,
  direction = "right",
  color = "var(--foreground)",
  trigger = "scroll",
  start = "top 90%",
  stagger = 100,
  duration = 0.6,
  ease = "power3.inOut",
  fromEnd = false,
}: MarkerTextProps) => {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const offset = directionOffset[direction] || { x: 0, y: 10 };
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { autoAlpha: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let tl: gsap.core.Timeline | null = null;
        let st: ScrollTrigger | null = null;

        const timeline = gsap.timeline({ paused: true });
        timeline.fromTo(el, { opacity: 0, ...offset }, { opacity: 1, x: 0, y: 0, duration, ease });
        gsap.set(el, { autoAlpha: 1 });
        tl = timeline;

        if (trigger === "scroll") {
          st = ScrollTrigger.create({ trigger: el, start, once: true, onEnter: () => timeline.play() });
        } else {
          timeline.play();
        }

        const play = () => {
          tl?.play();
        };
        const reset = () => {
          tl?.pause(0);
        };
        if (trigger === "manual") {
          el.addEventListener("marker:play", play);
          el.addEventListener("marker:reset", reset);
        }

        return () => {
          el.removeEventListener("marker:play", play);
          el.removeEventListener("marker:reset", reset);
          tl?.kill();
          st?.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [direction, color, trigger, start, stagger, duration, ease, fromEnd] },
  );

  const Tag = as;
  return (
    <Tag ref={(node: HTMLElement | null) => { ref.current = node; }} className={className} data-highlight-marker-reveal="" data-marker-manual={trigger === "manual" ? "" : undefined}>
      {children}
    </Tag>
  );
};

export default MarkerText;
