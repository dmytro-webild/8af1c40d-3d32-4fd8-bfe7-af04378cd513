"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface InteractivePixelGridProps {
  sizeDesktop?: number;
  sizeMobile?: number;
  borderSize?: number;
  borderColor?: string;
  colors?: string[];
  className?: string;
  position?: "fixed" | "absolute";
}

const defaultColors = [
  "var(--foreground)",
  "var(--primary-cta)",
  "var(--accent)",
  "color-mix(in srgb, var(--foreground) 75%, transparent)",
  "color-mix(in srgb, var(--foreground) 50%, transparent)",
  "color-mix(in srgb, var(--foreground) 30%, transparent)",
  "color-mix(in srgb, var(--foreground) 15%, transparent)",
];

interface Block {
  x: number;
  y: number;
  color: string;
  alpha: number;
  gen: number;
}

const InteractivePixelGrid = ({
  sizeDesktop = 20,
  sizeMobile = 8,
  borderSize = 1,
  borderColor = "color-mix(in srgb, var(--foreground) 6%, transparent)",
  colors = defaultColors,
  className,
  position = "absolute",
}: InteractivePixelGridProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!el || !canvas || !ctx) return;

    // Cache the static grid strokes so we never re-stroke hundreds of cells per frame.
    const gridCanvas = document.createElement("canvas");
    const gridCtx = gridCanvas.getContext("2d");
    if (!gridCtx) return;

    const resolve = (color: string) => {
      if (color.startsWith("#") || color.startsWith("rgb")) return color;
      const probe = document.createElement("div");
      probe.style.color = color;
      el.appendChild(probe);
      const out = getComputedStyle(probe).color;
      probe.remove();
      return out || color;
    };
    const palette = colors.map(resolve);
    const stroke = resolve(borderColor);
    const isTouchDevice =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(pointer: coarse)").matches ?? false);
    const interactive =
      !isTouchDevice &&
      (window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches ?? true);
    let blocks: Block[] = [];
    const active = new Set<Block>();
    let cols = 0;
    let square = 1;
    let width = 0;
    let height = 0;
    let rectLeft = 0;
    let rectTop = 0;
    let last = -1;
    let raf = 0;
    let visible = false;
    let lastWidth = 0;
    let lastHeight = 0;

    const updateRect = () => {
      if (position === "fixed") {
        rectLeft = 0;
        rectTop = 0;
        return;
      }
      const rect = canvas.getBoundingClientRect();
      rectLeft = rect.left;
      rectTop = rect.top;
    };

    const drawGridCache = () => {
      gridCanvas.width = width;
      gridCanvas.height = height;
      gridCtx.clearRect(0, 0, width, height);
      gridCtx.strokeStyle = stroke;
      gridCtx.lineWidth = borderSize;
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        gridCtx.strokeRect(b.x, b.y, square, square);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (active.size > 0) {
        active.forEach((b) => {
          if (b.alpha > 0.001) {
            ctx.fillStyle = b.color;
            ctx.globalAlpha = b.alpha;
            ctx.fillRect(b.x, b.y, square, square);
          }
        });
        ctx.globalAlpha = 1;
      }
      ctx.drawImage(gridCanvas, 0, 0);
    };

    const stopLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const loop = () => {
      raf = 0;
      draw();
      if (visible && !document.hidden && active.size > 0) {
        raf = requestAnimationFrame(loop);
      }
    };

    const ensureLoop = () => {
      if (visible && !document.hidden && active.size > 0 && !raf) {
        raf = requestAnimationFrame(loop);
      }
    };

    const setup = () => {
      const nextWidth = el.offsetWidth || window.innerWidth;
      const nextHeight = el.offsetHeight || window.innerHeight;
      if (nextWidth === lastWidth && blocks.length > 0) {
        if (nextHeight === lastHeight) {
          updateRect();
          return;
        }
        // Ignore mobile URL-bar / virtual keyboard height shifts when width is unchanged.
        if (isTouchDevice && position === "fixed" && Math.abs(nextHeight - lastHeight) < 180) {
          updateRect();
          return;
        }
      }
      lastWidth = nextWidth;
      lastHeight = nextHeight;
      width = nextWidth;
      height = nextHeight;
      canvas.width = width;
      canvas.height = height;
      cols = window.innerWidth < 768 ? sizeMobile : sizeDesktop;
      square = width / cols;
      const rows = Math.ceil(height / square);
      blocks.forEach((b) => gsap.killTweensOf(b));
      active.clear();
      blocks = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          blocks.push({ x: x * square, y: y * square, color: palette[0], alpha: 0, gen: 0 });
        }
      }
      last = -1;
      updateRect();
      drawGridCache();
      stopLoop();
      draw();
    };

    const onMove = (e: PointerEvent) => {
      if (!visible || document.hidden || e.pointerType === "touch") return;
      if (e.buttons > 0) return;
      const eventTarget = e.target as Element | null;
      if (eventTarget?.closest?.('[data-section="photo-wall"]')) return;
      const mx = e.clientX - rectLeft;
      const my = e.clientY - rectTop;
      if (mx < 0 || my < 0 || mx >= width || my >= height) return;
      const index = Math.floor(my / square) * cols + Math.floor(mx / square);
      if (index < 0 || index >= blocks.length || index === last) return;
      const b = blocks[index];
      if (!b) return;
      const gen = ++b.gen;
      b.color = palette[Math.floor(Math.random() * palette.length)];
      active.add(b);
      gsap.killTweensOf(b);
      gsap.to(b, { alpha: 1, duration: 0.1 });
      gsap.to(b, {
        alpha: 0,
        duration: 2,
        delay: 0.5,
        onComplete: () => {
          if (b.gen === gen) {
            b.alpha = 0;
            active.delete(b);
          }
        },
      });
      last = index;
      ensureLoop();
    };

    const onScroll = () => {
      if (position !== "fixed") updateRect();
    };

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        ensureLoop();
      }
    };

    let timeout = 0;
    const onResize = () => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(setup, 200);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        ensureLoop();
      } else {
        stopLoop();
      }
    });
    const ro = new ResizeObserver(onResize);
    io.observe(el);
    ro.observe(el);
    const target = position === "fixed" ? window : (el.parentElement || el);
    if (interactive) target.addEventListener("pointermove", onMove as EventListener, { passive: true });
    if (position !== "fixed") window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    setup();

    return () => {
      stopLoop();
      window.clearTimeout(timeout);
      io.disconnect();
      ro.disconnect();
      target.removeEventListener("pointermove", onMove as EventListener);
      if (position !== "fixed") window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      blocks.forEach((b) => gsap.killTweensOf(b));
      active.clear();
      gridCanvas.width = 0;
      gridCanvas.height = 0;
      canvas.width = 0;
      canvas.height = 0;
    };
  }, [sizeDesktop, sizeMobile, borderSize, borderColor, colors, position]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        position === "fixed" ? "fixed inset-0 -z-10 bg-background pointer-events-none select-none contain-layout" : "absolute inset-0 z-0 bg-background",
        className
      )}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full pointer-events-none" />
    </div>
  );
};

export default InteractivePixelGrid;
