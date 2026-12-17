import React, { useEffect, useRef } from "react";

type DotRepelTextProps = {
  lines?: string[];
  fontFamily?: string;
  fontWeight?: string | number;
  color?: string;
  className?: string;
  ariaLabel?: string;
  containerRef?: React.RefObject<HTMLElement | null>;
};

type Dot = {
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  sx: number;
  sy: number;
};

const DEFAULT_LINES = ["WHAT WE DO", "WE DO WORLDWIDE."];

const DotRepelText: React.FC<DotRepelTextProps> = ({
  lines = DEFAULT_LINES,
  fontFamily = '"Inter Tight", "Inter", sans-serif',
  fontWeight = 800,
  color = "#ffffff",
  className = "",
  ariaLabel,
  containerRef,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const text = lines.join("\n");

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    const eventTarget = containerRef?.current || section;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rows = text.split("\n").map((l) => l.toUpperCase());
    let dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let step = 6;
    let radius = 1.4;
    let reach = 160;
    let mx = -9999;
    let my = -9999;
    let raf = 0;
    let last = 0;
    let acc = 0;
    let visible = true;
    let alive = true;

    let rev = reduced ? 1 : 0;
    let revStart = 0;
    let started = reduced;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const e = 1 - Math.pow(1 - rev, 3);
      if (e <= 0) return;
      const k = 1 - e;

      ctx.save();
      ctx.fillStyle = color;
      ctx.globalAlpha = Math.min(1, 0.95 * e);
      ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 1;

      ctx.beginPath();
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const px = d.x + d.sx * k;
        const py = d.y + d.sy * k;
        ctx.moveTo(px + radius, py);
        ctx.arc(px, py, radius, 0, Math.PI * 2);
      }
      ctx.fill();

      if (rev >= 1 && mx > -9000) {
        const glow = reach * 1.15;
        ctx.shadowColor = "rgba(255, 255, 255, 0.9)";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#ffffff";
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const dist = Math.hypot(d.x - mx, d.y - my);
          if (dist >= glow) continue;
          const l = 1 - dist / glow;
          ctx.globalAlpha = Math.min(1, l * 1.25);
          ctx.beginPath();
          ctx.arc(d.x, d.y, radius * (1 + 1.4 * l), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    };

    const physics = () => {
      let moving = 0;
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.x - mx;
        const dy = d.y - my;
        const dist = Math.hypot(dx, dy);

        if (dist > 0 && dist < reach) {
          const f = 11 * Math.pow((reach - dist) / reach, 2) * (reach / 160);
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }

        d.vx = (d.vx + (d.hx - d.x) * 0.055) * 0.78;
        d.vy = (d.vy + (d.hy - d.y) * 0.055) * 0.78;
        d.x += d.vx;
        d.y += d.vy;

        moving = Math.max(moving, Math.abs(d.vx) + Math.abs(d.vy));
      }
      return moving;
    };

    const tick = (now: number) => {
      raf = 0;
      acc = Math.min(acc + (last ? now - last : 16.7), 100);
      last = now;

      if (started && rev < 1) {
        if (!revStart) revStart = now;
        rev = Math.min(1, (now - revStart) / 1200);
      }

      let moving = 0;
      while (acc >= 16.7) {
        moving = physics();
        acc -= 16.7;
      }

      draw();

      if (visible && (rev < 1 || mx > -9000 || moving > 0.02)) {
        raf = requestAnimationFrame(tick);
      } else {
        last = 0;
      }
    };

    const wake = () => {
      if (!reduced && visible && !raf) {
        raf = requestAnimationFrame(tick);
      }
    };

    const build = () => {
      w = section.clientWidth || window.innerWidth;
      h = section.clientHeight || 600;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;

      o.font = `${fontWeight} 100px ${fontFamily}`;
      const widest = Math.max(...rows.map((r) => o.measureText(r).width), 1);
      const size = Math.min(
        130,
        w < 640 ? 38 : w < 1024 ? 64 : w * 0.075,
        (w * 0.85 * 100) / widest,
        (h * 0.55) / (rows.length * 1.1)
      );

      step = Math.min(6, Math.max(3.5, Math.round(size / 18)));
      radius = Math.max(1.15, step * 0.23);
      reach = 160 * (step / 6);
      const lead = size * 1.08;

      o.font = `${fontWeight} ${size}px ${fontFamily}`;
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillStyle = "#ffffff";

      const top = h / 2 - (lead * (rows.length - 1)) / 2;
      rows.forEach((r, i) => o.fillText(r, w / 2, top + i * lead));

      const data = o.getImageData(0, 0, w, h).data;
      dots = [];
      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          const index = (Math.floor(y) * w + Math.floor(x)) * 4;
          if (data[index + 3] <= 40) continue;
          const a = Math.random() * Math.PI * 2;
          const r = (0.2 + Math.random() * 0.8) * Math.min(w, h) * 0.3;
          dots.push({
            hx: x,
            hy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            sx: Math.cos(a) * r,
            sy: Math.sin(a) * r,
          });
        }
      }
      draw();
    };

    const toLocal = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      wake();
    };

    const clear = () => {
      mx = -9999;
      my = -9999;
      wake();
    };

    const release = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") clear();
    };

    let lastW = 0;
    let lastH = 0;
    const ro = new ResizeObserver(() => {
      if (section.clientWidth === lastW && section.clientHeight === lastH && dots.length) return;
      lastW = section.clientWidth;
      lastH = section.clientHeight;
      build();
    });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) started = true;
      if (visible) wake();
    });

    document.fonts
      .load(`${fontWeight} 100px ${fontFamily}`)
      .catch(() => undefined)
      .then(() => {
        if (!alive) return;
        build();
        lastW = section.clientWidth;
        lastH = section.clientHeight;
        ro.observe(section);
        io.observe(section);
        if (reduced) return;

        eventTarget.addEventListener("pointermove", toLocal as EventListener);
        eventTarget.addEventListener("pointerdown", toLocal as EventListener);
        eventTarget.addEventListener("pointerleave", clear as EventListener);
        eventTarget.addEventListener("pointercancel", clear as EventListener);
        eventTarget.addEventListener("pointerup", release as EventListener);
      });

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      eventTarget.removeEventListener("pointermove", toLocal as EventListener);
      eventTarget.removeEventListener("pointerdown", toLocal as EventListener);
      eventTarget.removeEventListener("pointerleave", clear as EventListener);
      eventTarget.removeEventListener("pointercancel", clear as EventListener);
      eventTarget.removeEventListener("pointerup", release as EventListener);
    };
  }, [text, fontFamily, fontWeight, color, containerRef]);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? lines.join(" ")}
      className={`relative h-full w-full overflow-hidden bg-transparent ${className}`}
    >
      <h2 className="sr-only">{lines.join(" ")}</h2>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full pointer-events-none" />
    </section>
  );
};

export default DotRepelText;
