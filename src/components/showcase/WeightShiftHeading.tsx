"use client";

import { useEffect, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type WeightShiftHeadingProps = {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p" | "span";
  min?: number;
  max?: number;
  reach?: number;
  speed?: number;
  inlineLetters?: boolean;
  applyFontWeight?: boolean;
  lockLetterWidth?: boolean;
  isFixed?: boolean;
  letterGap?: string;
  className?: string;
};

const WEIGHT_STEP = 10;

const WeightShiftHeading = ({
  lines,
  as: Tag = "h1",
  min = 200,
  max = 900,
  reach = 2.2,
  speed = 1,
  inlineLetters = false,
  applyFontWeight = false,
  lockLetterWidth = false,
  isFixed = false,
  letterGap,
  className,
}: WeightShiftHeadingProps) => {
  const ref = useRef<HTMLElement>(null);
  const text = lines.join("\n");

  useEffect(() => {
    const el = ref.current;
    if (!el || (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false)) return;
    const isMobile =
      (window.matchMedia?.("(pointer: coarse)").matches ?? false) || window.innerWidth < 768;
    const weightStep = isMobile ? 20 : WEIGHT_STEP;
    const minFrameMs = isMobile ? 33 : 0;
    const letters = Array.from(el.querySelectorAll<HTMLElement>("[data-letter]"), (node) => ({ node, x: 0, y: 0, heat: 0, written: -1 }));
    const focus = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0, on: false };
    let box = { left: 0, top: 0, width: 1, height: 1 };
    let width = 1;
    let height = 1;
    let size = 16;
    let time = 0;
    let last = 0;
    let frame = 0;
    let scrollRaf = 0;
    let visible = false;

    const updateBox = () => {
      const rect = el.getBoundingClientRect();
      box = { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
    };

    const measure = () => {
      width = el.offsetWidth;
      height = el.offsetHeight;
      size = parseFloat(getComputedStyle(el).fontSize) || 16;
      updateBox();
      letters.forEach((letter) => {
        letter.x = letter.node.offsetLeft + letter.node.offsetWidth / 2;
        letter.y = letter.node.offsetTop + letter.node.offsetHeight / 2;
      });
    };

    const draw = (now: number) => {
      if (!visible || document.hidden) {
        frame = 0;
        return;
      }
      frame = requestAnimationFrame(draw);
      const elapsed = now - last;
      if (minFrameMs && elapsed < minFrameMs) return;
      const delta = Math.min(0.05, Math.max(0, elapsed / 1000));
      last = now;
      time += delta * speed;
      const goalX = pointer.on ? pointer.x : width * (0.5 - 0.5 * Math.cos(time * 1.1));
      const goalY = pointer.on ? pointer.y : height * (0.5 - 0.38 * Math.cos(time * 0.55));
      const follow = 1 - Math.exp(-delta * 7);
      focus.x += (goalX - focus.x) * follow;
      focus.y += (goalY - focus.y) * follow;
      letters.forEach((letter) => {
        const near = Math.max(0, 1 - Math.hypot(letter.x - focus.x, (letter.y - focus.y) * 1.3) / (reach * size));
        letter.heat += (near * near * (3 - 2 * near) - letter.heat) * (1 - Math.exp(-delta * 12));
        const raw = min + (max - min) * letter.heat;
        const weight = Math.max(min, Math.min(max, Math.round(raw / weightStep) * weightStep));
        if (weight === letter.written) return;
        letter.written = weight;
        letter.node.style.fontVariationSettings = `"wght" ${weight}`;
        if (applyFontWeight) {
          letter.node.style.fontWeight = String(weight);
        }
      });
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX - box.left;
      pointer.y = event.clientY - box.top;
      pointer.on = pointer.x > -size && pointer.y > -size && pointer.x < box.width + size && pointer.y < box.height + size;
    };
    const onLeave = () => {
      pointer.on = false;
    };

    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        updateBox();
      });
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (visible && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      frame = 0;
      if (visible && !document.hidden) {
        updateBox();
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });
    view.observe(el);
    measure();
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }
    window.addEventListener("resize", measure, { passive: true });
    if (!isFixed) window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      view.disconnect();
      window.removeEventListener("resize", measure);
      if (!isFixed) window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      letters.forEach(({ node }) => node.removeAttribute("style"));
    };
  }, [text, min, max, reach, speed, applyFontWeight, isFixed]);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      aria-label={lines.join(" ")}
      className={cn(
        "relative leading-none whitespace-nowrap max-w-full overflow-visible",
        lockLetterWidth && letterGap ? "tracking-normal" : "tracking-tight",
        className,
      )}
    >
      {lines.map((line, i) => (
        <em
          key={`${line}-${i}`}
          aria-hidden="true"
          className={cn(
            "not-italic whitespace-nowrap",
            lockLetterWidth ? "flex leading-[inherit]" : "block",
            lockLetterWidth && letterGap && "tracking-normal",
          )}
        >
          {Array.from(line, (letter, k) => {
            const char = letter === " " ? "\u00A0" : letter;
            if (lockLetterWidth) {
              return (
                <span
                  key={`${line}-${i}-${letter}-${k}`}
                  className="grid shrink-0"
                  style={letterGap && k > 0 ? { marginLeft: letterGap } : undefined}
                >
                  <span
                    aria-hidden="true"
                    className="invisible col-start-1 row-start-1 select-none"
                    style={{
                      fontWeight: max,
                      fontVariationSettings: `"wght" ${max}`,
                    }}
                  >
                    {char}
                  </span>
                  <em
                    data-letter
                    className="not-italic col-start-1 row-start-1 text-center"
                  >
                    {char}
                  </em>
                </span>
              );
            }
            return (
              <em
                key={`${line}-${i}-${letter}-${k}`}
                data-letter
                className={inlineLetters ? "not-italic" : "not-italic inline-block min-w-[0.2em]"}
              >
                {char}
              </em>
            );
          })}
        </em>
      ))}
    </Tag>
  );
};

export default WeightShiftHeading;
