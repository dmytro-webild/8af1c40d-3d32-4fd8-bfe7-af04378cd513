"use client";

import { useEffect, useId, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export interface LanyardAnchorConfig {
  /** Horizontal anchor position (0..1) inside the natural image or stage */
  x: number;
  /** Vertical anchor position (0..1) inside the natural image or stage */
  y: number;
  /** Natural image aspect ratio (width / height) to match object-cover cropping */
  imageAspectRatio?: number;
  /** Strap length as a ratio of rendered image height */
  ropeRatio?: number;
  /** Minimum rope length in px */
  minRope?: number;
  /** Optional minimum clearance from the bottom edge of the stage when clamping the resting card */
  bottomMargin?: number;
  /** Distance from cord end to top edge of the badge in px */
  clipLength?: number;
  /** Strap SVG stroke width in px */
  strapWidth?: number;
  /** Horizontal sway offset when initialized in px */
  dropSway?: number;
  /** Scale factor for cast shadow offset relative to default full-size badge */
  shadowScale?: number;
  /** Shadow resting opacity */
  shadowOpacity?: number;
  /** Subtle ambient resting angle offset in degrees */
  restAngleDeg?: number;
  /** Lift z-translation when grabbed in px */
  grabLift?: number;
  /** Card mass/weight factor (smaller = heavier/steadier) */
  cardWeight?: number;
  /** Whether to drop the badge down from above on viewport entry */
  dropFromTop?: boolean;
  /** Whether to render a small matte loop/clasp at the anchor point */
  showAnchorLoop?: boolean;
  /** Custom className for the anchor loop */
  anchorLoopClassName?: string;
  /** Custom className for the strap path */
  strapClassName?: string;
  /** Custom className for the strap shadow path */
  strapShadowClassName?: string;
  /** Custom className for an optional thin highlight path along the strap */
  strapHighlightClassName?: string;
  /** Custom className for the card shadow */
  shadowClassName?: string;
  /** Custom className for the card thickness/extrusion back layer */
  edgeClassName?: string;
  /** Optional custom clip hardware node replacing the default top clip */
  clipNode?: React.ReactNode;
  /** Custom className for the dynamic specular sheen layer */
  sheenClassName?: string;
  /** Custom className for the dynamic radial shade layer */
  shadeClassName?: string;
  /** Custom className for the inner rim highlight layer */
  rimClassName?: string;
  /** Custom className for the inner card container */
  surfaceClassName?: string;
  /** Rotation sensitivity on horizontal drag/swing */
  ryScale?: number;
  /** Rotation sensitivity on vertical drag/swing */
  rxScale?: number;
  /** Whether the stage container should pass through pointer events outside the card */
  passThroughStage?: boolean;
}

interface LanyardBadgeProps {
  imageSrc?: string;
  title?: string;
  description?: string;
  label?: string;
  tag?: string;
  code?: string;
  strapText?: string;
  children?: React.ReactNode;
  className?: string;
  cardClassName?: string;
  imageClassName?: string;
  anchor?: LanyardAnchorConfig;
}

const SEGMENTS = 4;
const GRAVITY = 3600;
const STEP = 1 / 120;
const ITERATIONS = 14;
const RETAIN = 0.974;
const DEFAULT_CARD_WEIGHT = 0.3;
const DEFAULT_CLIP = 20;
const MAX_MOVE = 16;
const THROW = 0.25;
const DEFAULT_DROP_SWAY = 35;

const LanyardBadge = ({
  imageSrc,
  title,
  description,
  label,
  tag,
  code,
  strapText,
  children,
  className = "",
  cardClassName,
  imageClassName,
  anchor,
}: LanyardBadgeProps) => {
  const pathId = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const strapShadowRef = useRef<SVGPathElement>(null);
  const strapHighlightRef = useRef<SVGPathElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const anchorLoopRef = useRef<HTMLDivElement>(null);

  const clipOffset = anchor?.clipLength ?? DEFAULT_CLIP;
  const strapWidth = anchor?.strapWidth ?? 20;
  const cardWeight = anchor?.cardWeight ?? DEFAULT_CARD_WEIGHT;
  const dropSway = anchor?.dropSway ?? DEFAULT_DROP_SWAY;
  const shadowScale = anchor?.shadowScale ?? 1;
  const shadowOpacity = anchor?.shadowOpacity ?? 0.55;
  const grabLift = anchor?.grabLift ?? 60;
  const dropFromTop = anchor?.dropFromTop ?? true;
  const restAngleRad = ((anchor?.restAngleDeg ?? 0) * Math.PI) / 180;
  const ryScale = anchor?.ryScale ?? 0.03;
  const rxScale = anchor?.rxScale ?? 0.012;
  const passThroughStage = anchor?.passThroughStage ?? false;

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    const path = pathRef.current;
    const strapShadow = strapShadowRef.current;
    const strapHighlight = strapHighlightRef.current;
    const shadow = shadowRef.current;
    const anchorLoop = anchorLoopRef.current;
    if (!stage || !card || !path || !strapShadow || !shadow) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = SEGMENTS + 2;
    const clip = SEGMENTS;
    const bottom = SEGMENTS + 1;
    const x = new Float64Array(count);
    const y = new Float64Array(count);
    const px = new Float64Array(count);
    const py = new Float64Array(count);
    const sx = new Float64Array(count);
    const sy = new Float64Array(count);
    const inv = new Float64Array(count).fill(1);
    inv[0] = 0;
    inv[clip] = cardWeight;
    inv[bottom] = cardWeight;
    const lengths = new Float64Array(count - 1);
    const grab = { active: false, touch: false, x: 0, y: 0, tx: 0, ty: 0, dc: 0, db: 0 };
    let anchorX = 0;
    let anchorY = -10;
    let cardW = 0;
    let cardH = 0;
    let lift = 0;
    let droppedAt = -Infinity;
    let ry = 0;
    let rx = 0;
    let frame = 0;
    let last = 0;
    let acc = 0;
    let still = 0;
    let visible = false;
    let started = false;

    const measure = () => {
      const stageW = stage.clientWidth;
      const stageH = stage.clientHeight;
      let renderedH = stageH;

      if (anchor) {
        if (anchor.imageAspectRatio && stageW > 0 && stageH > 0) {
          const stageAspect = stageW / stageH;
          let renderedW = stageW;
          let offsetX = 0;
          let offsetY = 0;
          if (stageAspect > anchor.imageAspectRatio) {
            renderedH = stageW / anchor.imageAspectRatio;
            offsetY = (stageH - renderedH) / 2;
          } else {
            renderedW = stageH * anchor.imageAspectRatio;
            offsetX = (stageW - renderedW) / 2;
          }
          anchorX = offsetX + renderedW * anchor.x;
          anchorY = offsetY + renderedH * anchor.y;
        } else {
          anchorX = stageW * anchor.x;
          anchorY = stageH * anchor.y;
        }
      } else {
        anchorX = stageW / 2;
        anchorY = -10;
      }

      if (anchorLoop) {
        anchorLoop.style.transform = `translate3d(${anchorX}px, ${anchorY}px, 0) translate(-50%, -50%)`;
      }

      cardW = card.offsetWidth;
      cardH = card.offsetHeight;
      const ropeRatio = anchor?.ropeRatio ?? 0.28;
      const minRope = anchor?.minRope ?? 110;
      let rope = Math.max(minRope, renderedH * ropeRatio);
      if (anchor?.bottomMargin !== undefined && stageH > 0) {
        const maxRope = stageH - anchor.bottomMargin - anchorY - clipOffset - cardH;
        rope = Math.min(rope, Math.max(0, maxRope));
      }
      for (let i = 0; i < SEGMENTS; i++) lengths[i] = rope / SEGMENTS;
      lengths[SEGMENTS] = clipOffset + cardH;
    };

    const place = (drop: boolean) => {
      measure();
      let offset = 0;
      for (let i = 0; i < count; i++) {
        const swayOffset = !drop && restAngleRad !== 0 ? Math.sin(restAngleRad) * offset * 0.45 : 0;
        x[i] = anchorX + swayOffset;
        y[i] = anchorY + offset;
        if (i < count - 1) offset += lengths[i];
      }
      if (drop) {
        droppedAt = performance.now();
        if (dropFromTop) {
          const dropLift = y[bottom] - anchorY + 40;
          for (let i = 1; i < count; i++) {
            x[i] += dropSway * (i / (count - 1));
            y[i] -= dropLift;
          }
        } else {
          for (let i = 1; i < count; i++) {
            const ratio = i / (count - 1);
            x[i] += dropSway * ratio;
          }
        }
      }
      px.set(x);
      py.set(y);
      sx.set(x);
      sy.set(y);
    };

    const link = (a: number, b: number, length: number, rope: boolean) => {
      const dx = x[b] - x[a];
      const dy = y[b] - y[a];
      const d = Math.hypot(dx, dy) || 0.0001;
      if (rope && d <= length) return;
      const w = inv[a] + inv[b];
      if (!w) return;
      const diff = (d - length) / d;
      x[a] += dx * diff * (inv[a] / w);
      y[a] += dy * diff * (inv[a] / w);
      x[b] -= dx * diff * (inv[b] / w);
      y[b] -= dy * diff * (inv[b] / w);
    };

    const pin = (i: number, length: number) => {
      const dx = x[i] - grab.x;
      const dy = y[i] - grab.y;
      const d = Math.hypot(dx, dy) || 0.0001;
      x[i] = grab.x + (dx / d) * length;
      y[i] = grab.y + (dy / d) * length;
    };

    const simulate = () => {
      for (let i = 1; i < count; i++) {
        const vx = Math.max(-MAX_MOVE, Math.min(MAX_MOVE, (x[i] - px[i]) * RETAIN));
        const vy = Math.max(-MAX_MOVE, Math.min(MAX_MOVE, (y[i] - py[i]) * RETAIN));
        px[i] = x[i];
        py[i] = y[i];
        x[i] += vx;
        y[i] += vy + GRAVITY * STEP * STEP;
      }
      if (grab.active) {
        const ease = grab.touch ? 0.3 : 1;
        grab.x += (grab.tx - grab.x) * ease;
        grab.y += (grab.ty - grab.y) * ease;
      }
      for (let n = 0; n < ITERATIONS; n++) {
        x[0] = anchorX;
        y[0] = anchorY;
        for (let i = 0; i < count - 1; i++) link(i, i + 1, lengths[i], i < SEGMENTS);
        if (grab.active) {
          pin(clip, grab.dc);
          pin(bottom, grab.db);
        }
      }
    };

    const render = () => {
      for (let i = 0; i < count; i++) {
        const ease = i === 0 || i >= clip ? 1 : 0.5;
        sx[i] += (x[i] - sx[i]) * ease;
        sy[i] += (y[i] - sy[i]) * ease;
      }
      let d = `M${sx[0]},${sy[0]}`;
      for (let i = 0; i < clip; i++) {
        const a = Math.max(i - 1, 0);
        const c = i + 1;
        const e = Math.min(i + 2, clip);
        d += ` C${sx[i] + (sx[c] - sx[a]) / 6},${sy[i] + (sy[c] - sy[a]) / 6} ${sx[c] - (sx[e] - sx[i]) / 6},${sy[c] - (sy[e] - sy[i]) / 6} ${sx[c]},${sy[c]}`;
      }
      path.setAttribute("d", d);
      strapShadow.setAttribute("d", d);
      if (strapHighlight) strapHighlight.setAttribute("d", d);

      const angle = Math.atan2(x[bottom] - x[clip], y[bottom] - y[clip]) + restAngleRad;
      const vx = (x[clip] - px[clip] + x[bottom] - px[bottom]) / 2 / STEP;
      const vy = (y[clip] - py[clip] + y[bottom] - py[bottom]) / 2 / STEP;
      const calm = 0.25 + 0.75 * Math.min(Math.max((performance.now() - droppedAt) / 2500, 0), 1);
      ry += (Math.max(-40, Math.min(40, vx * ryScale)) * calm - ry) * 0.12;
      rx += (Math.max(-15, Math.min(15, -vy * rxScale)) * calm - rx) * 0.12;
      lift += ((grab.active ? 1 : 0) - lift) * 0.14;
      card.style.transform = `translate3d(${x[clip] - cardW / 2}px, ${y[clip] + clipOffset}px, ${lift * grabLift}px) rotate(${-angle}rad) rotateY(${ry}deg) rotateX(${rx}deg)`;
      const edgeScale = shadowScale < 1 ? 0.45 : 1;
      card.style.setProperty("--ex", `${Math.sin((ry * Math.PI) / 180) * -5 * edgeScale}px`);
      card.style.setProperty("--ey", `${Math.sin((rx * Math.PI) / 180) * 5 * edgeScale + 1.5 * edgeScale}px`);
      shadow.style.width = `${cardW}px`;
      shadow.style.height = `${cardH}px`;
      shadow.style.opacity = `${Math.max(0.12, shadowOpacity - lift * (shadowOpacity * 0.36))}`;
      shadow.style.transform = `translate3d(${x[clip] - cardW / 2 + (22 + lift * 34 - ry * 0.6) * shadowScale}px, ${y[clip] + clipOffset + (30 + lift * 46) * shadowScale}px, 0) rotate(${-angle}rad) scale(${Math.max(Math.cos((ry * Math.PI) / 180), 0.3) * (1 + lift * 0.05)}, ${1 + lift * 0.05})`;
      strapShadow.style.transform = `translate(${(12 + lift * 10) * shadowScale}px, ${(16 + lift * 14) * shadowScale}px)`;
      if (strapHighlight) strapHighlight.style.transform = `translate(-0.6px, -0.3px)`;
      card.style.setProperty("--sheen", `${50 - ry * 1.4 - angle * 40}%`);
      card.style.setProperty("--lx", `${50 - ry * 1.6 - angle * 30}%`);
      card.style.setProperty("--ly", `${15 + rx * 2}%`);
      card.style.setProperty("--shade", `${0.35 + Math.min(Math.abs(ry) / 40 + Math.abs(rx) / 30, 1) * 0.45}`);
    };

    const tick = (now: number) => {
      frame = 0;
      acc += Math.min((now - last) / 1000, 0.05);
      last = now;
      while (acc >= STEP) {
        simulate();
        acc -= STEP;
      }
      render();
      let motion = 0;
      for (let i = 1; i < count; i++) motion += Math.abs(x[i] - px[i]) + Math.abs(y[i] - py[i]);
      still = !grab.active && motion < 0.03 && Math.abs(ry) < 0.05 && Math.abs(rx) < 0.05 ? still + 1 : 0;
      if (still < 30 && visible && !document.hidden) frame = requestAnimationFrame(tick);
    };

    const wake = () => {
      still = 0;
      if (frame || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    if (reduce) {
      place(false);
      render();
      return;
    }

    place(true);
    render();

    const local = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      return [event.clientX - rect.left, event.clientY - rect.top];
    };

    const onDown = (event: PointerEvent) => {
      const [gx, gy] = local(event);
      card.setPointerCapture(event.pointerId);
      grab.active = true;
      grab.touch = event.pointerType === "touch";
      grab.x = grab.tx = gx;
      grab.y = grab.ty = gy;
      grab.dc = Math.hypot(x[clip] - gx, y[clip] - gy);
      grab.db = Math.hypot(x[bottom] - gx, y[bottom] - gy);
      wake();
    };
    const onMove = (event: PointerEvent) => {
      if (!grab.active) return;
      [grab.tx, grab.ty] = local(event);
      wake();
    };
    const onUp = () => {
      if (!grab.active) return;
      grab.active = false;
      for (let i = 1; i < count; i++) {
        px[i] = x[i] - (x[i] - px[i]) * THROW;
        py[i] = y[i] - (y[i] - py[i]) * THROW;
      }
      wake();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !started) {
        started = true;
        place(true);
      }
      wake();
    });
    const resize = new ResizeObserver(() => {
      const wasActive = grab.active;
      const oldAnchorX = anchorX;
      const oldAnchorY = anchorY;
      measure();
      if (!wasActive && (oldAnchorX !== anchorX || oldAnchorY !== anchorY)) {
        const dx = anchorX - oldAnchorX;
        const dy = anchorY - oldAnchorY;
        for (let i = 0; i < count; i++) {
          x[i] += dx;
          y[i] += dy;
          px[i] += dx;
          py[i] += dy;
          sx[i] += dx;
          sy[i] += dy;
        }
      }
      render();
      wake();
    });
    const onVisibility = () => wake();

    observer.observe(stage);
    resize.observe(stage);
    resize.observe(card);
    card.addEventListener("pointerdown", onDown);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", onUp);
    card.addEventListener("pointercancel", onUp);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      card.removeEventListener("pointerdown", onDown);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerup", onUp);
      card.removeEventListener("pointercancel", onUp);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [anchor, cardWeight, clipOffset, dropFromTop, dropSway, grabLift, restAngleRad, rxScale, ryScale, shadowOpacity, shadowScale]);

  return (
    <div
      ref={stageRef}
      className={cn(
        "relative w-full overflow-hidden perspective-[1200px]",
        passThroughStage && "pointer-events-none",
        className
      )}
    >
      <div
        ref={shadowRef}
        aria-hidden="true"
        style={{ transformOrigin: `50% ${-clipOffset}px` }}
        className={cn(
          "absolute top-0 left-0 rounded-xl bg-[color-mix(in_oklab,black_70%,transparent)] blur-xl pointer-events-none will-change-transform",
          anchor?.shadowClassName
        )}
      />
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible pointer-events-none">
        <path
          ref={strapShadowRef}
          fill="none"
          strokeWidth={strapWidth}
          strokeLinecap="round"
          className={cn("stroke-[color-mix(in_oklab,black_40%,transparent)] blur-[5px]", anchor?.strapShadowClassName)}
        />
        <path
          ref={pathRef}
          id={pathId}
          fill="none"
          strokeWidth={strapWidth}
          strokeLinecap="round"
          className={cn("stroke-foreground", anchor?.strapClassName)}
        />
        {anchor?.strapHighlightClassName && (
          <path
            ref={strapHighlightRef}
            fill="none"
            strokeWidth={Math.max(0.75, strapWidth * 0.25)}
            strokeLinecap="round"
            className={anchor.strapHighlightClassName}
          />
        )}
        {strapText && (
          <text className="fill-background text-[9px] font-semibold uppercase tracking-[0.3em]" dominantBaseline="central">
            <textPath href={`#${pathId}`}>{`${strapText}  •  `.repeat(40)}</textPath>
          </text>
        )}
      </svg>
      {anchor?.showAnchorLoop && (
        <div
          ref={anchorLoopRef}
          aria-hidden="true"
          className={cn(
            "absolute top-0 left-0 z-10 pointer-events-none",
            anchor.anchorLoopClassName ??
              "h-2 w-2.5 rounded-[2px] border border-white/15 bg-[#1a1918] shadow-[0_1px_3px_rgba(0,0,0,0.75)]"
          )}
        />
      )}
      <div
        ref={cardRef}
        style={{ transformOrigin: `50% ${-clipOffset}px` }}
        className={cn(
          "absolute top-0 left-0 w-64 md:w-72 cursor-grab touch-none select-none will-change-transform active:cursor-grabbing",
          passThroughStage && "pointer-events-auto",
          cardClassName
        )}
      >
        {anchor?.clipNode !== undefined ? (
          anchor.clipNode
        ) : (
          <div
            aria-hidden="true"
            className="absolute -top-6 left-1/2 z-10 flex h-10 w-8 -translate-x-1/2 items-end justify-center overflow-hidden rounded-md bg-foreground pb-2 shadow-[0_4px_8px_color-mix(in_oklab,black_45%,transparent)]"
          >
            <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-background/25" />
            <div className="absolute inset-x-0 top-0 h-px bg-background/15" />
            <div className="relative h-1.5 w-5 rounded-full bg-background shadow-[inset_0_1px_2px_color-mix(in_oklab,black_60%,transparent)]" />
          </div>
        )}
        <div
          aria-hidden="true"
          style={{ transform: "translate(var(--ex, 0px), var(--ey, 1.5px))" }}
          className={cn(
            "absolute inset-0 rounded bg-[color-mix(in_oklab,var(--color-card)_55%,black)]",
            anchor?.edgeClassName
          )}
        />
        <div
          className={cn(
            "relative flex flex-col gap-3 overflow-hidden p-3",
            !anchor?.surfaceClassName && "card rounded",
            anchor?.surfaceClassName
          )}
        >
          {children ?? (
            <>
              <div className="flex aspect-3/4 flex-col justify-between gap-5 p-2">
                <div className="flex items-start justify-between gap-3">
                  {imageSrc ? (
                    <div className={cn("size-16 md:size-20 overflow-hidden rounded-full border border-foreground/10", imageClassName)}>
                      <img src={imageSrc} alt="" draggable={false} className="h-full w-full object-cover pointer-events-none" />
                    </div>
                  ) : (
                    <span />
                  )}
                  {tag && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                      {tag}
                    </span>
                  )}
                </div>
                {title && <h3 className="text-4xl md:text-5xl font-semibold leading-[0.95] tracking-tight text-balance">{title}</h3>}
                <div className="flex flex-col gap-4">
                  {(label || description) && (
                    <div className="flex flex-col gap-1 font-mono text-[11px] uppercase leading-snug tracking-wide">
                      {label && <span>{label}</span>}
                      {description && <span className="text-foreground/50 text-balance">{description}</span>}
                    </div>
                  )}
                  {code && (
                    <div className="flex items-end justify-between gap-4 border-t border-dashed border-foreground/20 pt-4">
                      <div aria-hidden="true" className="flex h-9 flex-1 items-stretch gap-[2px]">
                        {Array.from({ length: 28 }, (_, index) => {
                          const char = code.charCodeAt(index % code.length) + index * 7;
                          return <span key={index} style={{ flexGrow: (char % 3) + 1 }} className="bg-foreground" />;
                        })}
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-wide text-foreground/60">{code}</span>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
          <div
            aria-hidden="true"
            style={{ opacity: "var(--shade, 0.35)" }}
            className={cn(
              "pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(130%_100%_at_var(--lx,50%)_var(--ly,15%),transparent_35%,color-mix(in_oklab,black_55%,transparent)_100%)]",
              anchor?.shadeClassName
            )}
          />
          <div
            aria-hidden="true"
            style={{ backgroundPosition: "var(--sheen, 50%) 0" }}
            className={cn(
              "pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(115deg,transparent_38%,color-mix(in_oklab,white_28%,transparent)_48%,color-mix(in_oklab,white_8%,transparent)_52%,transparent_62%)] bg-size-[300%_100%] mix-blend-soft-light",
              anchor?.sheenClassName
            )}
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_1px_0_color-mix(in_oklab,white_14%,transparent),inset_0_-1px_0_color-mix(in_oklab,black_30%,transparent)]",
              anchor?.rimClassName
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default LanyardBadge;
