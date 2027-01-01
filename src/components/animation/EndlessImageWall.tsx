"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const WHEEL_SPEED = 0.8;
const DRAG_SPEED = 1.15;
const INERTIA_MS = 140;
const DRAG_THRESHOLD_PX = 3;
const TOUCH_LOCK_PX = 8;
const MAX_VELOCITY = 2.4;
const VELOCITY_WINDOW_MS = 85;
const PRELOAD_BATCH_SIZE = 4;

const mod = (n: number, m: number) => ((n % m) + m) % m;

const detectConstrainedDevice = () => {
  if (typeof window === "undefined") return false;
  const coarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;
  const narrow = window.innerWidth < 768;
  return coarse || narrow;
};

export interface EndlessImageWallProps {
  items?: ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never })[];
  captureScroll?: boolean;
  drift?: number;
  className?: string;
  tag?: string;
  title?: string;
  description?: string;
  centerHeadline?: string;
  centerHeadlineLine1?: string;
  centerHeadlineLine2?: string;
  centerSubtext?: string;
}

const DEFAULT_ITEMS: NonNullable<EndlessImageWallProps["items"]> = [
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523036547-k36tc6ky.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523036551-rroqk79o.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523036553-niavuk9r.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523036555-krb6r5jo.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523036557-wstf7gkt.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523334609-wlg4kr6a.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523334611-yf58ufrp.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523334613-ohtnj8qp.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523334615-id2dguja.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523334617-rf4lwdcv.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523574353-f3h5qyey.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523574356-we9g99sl.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523574358-2xgrokk1.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523574359-u87vibd4.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523574360-d4cs6ghi.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797524817876-93a58tns.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797524817878-cv5pig0s.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797524817879-wrx6wy2i.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797524817880-t3u5juin.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797524817881-77z5fio8.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527082640-endvt8ui.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527082642-63s8geat.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527082643-sicuyofg.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527082644-sdofg4fv.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527082645-utwyd3kg.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527235050-mj467v8r.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527235052-bd2fg80t.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527235052-hwr763yg.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527235053-m45kwh4u.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527235053-t7osx3f9.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527377367-5hc3p4e1.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527377368-mg6mla4t.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527377369-w9nrax4o.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527377369-kyrwnw45.jpg?_wi=1" },
  { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527377370-vl8e1egv.jpg?_wi=1" },
];

interface WallLayout {
  poolCols: number;
  poolRows: number;
  periodCols: number;
  periodRows: number;
  itemW: number;
  itemH: number;
  initialX: number;
  initialY: number;
}

const OverlayHeadline = ({
  wrapperRef,
  line1Text,
  line2Text,
  centerSubtext,
}: {
  wrapperRef: React.RefObject<HTMLDivElement | null>;
  line1Text?: string;
  line2Text?: string;
  centerSubtext?: string;
}) => {
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start 90%", "center 45%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.001,
  });

  const line1Opacity = useTransform(smoothProgress, [0, 0.45], [0, 1]);
  const line1Y = useTransform(smoothProgress, [0, 0.45], [50, 0]);
  const line1BlurVal = useTransform(smoothProgress, [0, 0.45], [16, 0]);
  const line1Blur = useTransform(line1BlurVal, (v) => `blur(${v}px)`);
  const line1Scale = useTransform(smoothProgress, [0, 0.45], [0.91, 1]);

  const line2Opacity = useTransform(smoothProgress, [0.15, 0.65], [0, 1]);
  const line2Y = useTransform(smoothProgress, [0.15, 0.65], [55, 0]);
  const line2BlurVal = useTransform(smoothProgress, [0.15, 0.65], [16, 0]);
  const line2Blur = useTransform(line2BlurVal, (v) => `blur(${v}px)`);
  const line2Scale = useTransform(smoothProgress, [0.15, 0.65], [0.91, 1]);

  const subtextOpacity = useTransform(smoothProgress, [0.38, 0.85], [0, 1]);
  const subtextY = useTransform(smoothProgress, [0.38, 0.85], [30, 0]);
  const subtextBlurVal = useTransform(smoothProgress, [0.38, 0.85], [10, 0]);
  const subtextBlur = useTransform(subtextBlurVal, (v) => `blur(${v}px)`);
  const subtextScale = useTransform(smoothProgress, [0.38, 0.85], [0.95, 1]);

  return (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none px-6 text-center select-none">
      <div
        className="relative flex flex-col items-center justify-center max-w-5xl mx-auto pointer-events-none"
        style={{ perspective: 1200 }}
      >
        {(line1Text || line2Text) && (
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-[-0.025em] leading-[1.05] text-white uppercase drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)] max-w-5xl text-center select-none mix-blend-difference">
            {line1Text && (
              <motion.span
                style={{
                  opacity: line1Opacity,
                  y: line1Y,
                  filter: line1Blur,
                  scale: line1Scale,
                }}
                className="block will-change-transform"
              >
                {line1Text}
              </motion.span>
            )}
            {line2Text && (
              <motion.span
                style={{
                  opacity: line2Opacity,
                  y: line2Y,
                  filter: line2Blur,
                  scale: line2Scale,
                }}
                className="block mt-1 sm:mt-2 md:mt-3.5 will-change-transform"
              >
                {line2Text}
              </motion.span>
            )}
          </h2>
        )}

        {centerSubtext && (
          <motion.div
            style={{
              opacity: subtextOpacity,
              y: subtextY,
              filter: subtextBlur,
              scale: subtextScale,
            }}
            className="mt-6 sm:mt-8 md:mt-10 flex items-center gap-3 text-base sm:text-lg md:text-xl text-white/80 font-normal leading-relaxed tracking-normal will-change-transform mix-blend-difference"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>{centerSubtext}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          </motion.div>
        )}
      </div>
    </div>
  );
};

const EndlessImageWall = ({
  items = DEFAULT_ITEMS,
  captureScroll = false,
  drift = 10,
  className = "",
  tag,
  title,
  description,
  centerHeadline,
  centerHeadlineLine1,
  centerHeadlineLine2,
  centerSubtext,
}: EndlessImageWallProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const collectionRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<WallLayout | null>(null);
  const [isMobile] = useState<boolean>(() => detectConstrainedDevice());
  const [canHover] = useState<boolean>(
    () => typeof window !== "undefined" && (window.matchMedia?.("(hover: hover)").matches ?? false)
  );

  const hasVideo = useMemo(() => items.some((item) => Boolean(item.videoSrc)), [items]);

  let line1Text = centerHeadlineLine1;
  let line2Text = centerHeadlineLine2;

  if (!line1Text && !line2Text && centerHeadline) {
    if (centerHeadline.includes("\n")) {
      const parts = centerHeadline.split("\n");
      line1Text = parts[0].trim();
      line2Text = parts[1]?.trim() || "";
    } else if (centerHeadline.includes(",")) {
      const parts = centerHeadline.split(",");
      line1Text = parts[0].trim();
      line2Text = parts.slice(1).join(",").trim();
    } else {
      line1Text = centerHeadline;
      line2Text = "";
    }
  }

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const measure = measureRef.current;
    if (!wrapper || !measure) return;

    let rafId = 0;
    let lastWrapperW = 0;
    const isTouch = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    const update = () => {
      const rect = measure.getBoundingClientRect();
      const itemW = rect.width;
      const itemH = rect.height;
      const wrapperW = wrapper.clientWidth;
      const wrapperH = wrapper.clientHeight;
      if (!itemW || !itemH || !wrapperW || !wrapperH) return;
      // Ignore mobile height-only resizes (e.g. virtual keyboard or toolbar collapse)
      // so the photo wall is not rebuilt mid-session.
      if (isTouch && lastWrapperW > 0 && Math.abs(wrapperW - lastWrapperW) < 2) {
        return;
      }
      lastWrapperW = wrapperW;

      const poolCols = Math.max(1, Math.ceil(wrapperW / itemW) + 1);
      const poolRows = Math.max(1, Math.ceil(wrapperH / itemH) + 1);
      const periodCols = poolCols;
      const minPeriodRows = Math.max(
        1,
        itemH * 4 >= wrapperH - 1 ? 4 : Math.ceil(wrapperH / itemH) + 1
      );
      const periodRows = Math.ceil(Math.max(periodCols * minPeriodRows, items.length) / periodCols);

      const tileW = periodCols * itemW;
      const visibleRows = Math.max(1, Math.round(wrapperH / itemH));
      const rawTargetY =
        visibleRows % 2 === 0
          ? (wrapperH - visibleRows * itemH) * 0.5
          : (wrapperH - itemH) * 0.5;
      const initialX = (wrapperW - tileW) * 0.5;
      const initialY = rawTargetY >= 0 && rawTargetY < 1 ? -0.1 : rawTargetY;

      setLayout((prev) => {
        if (
          prev &&
          prev.poolCols === poolCols &&
          prev.poolRows === poolRows &&
          prev.periodCols === periodCols &&
          prev.periodRows === periodRows &&
          Math.abs(prev.itemW - itemW) < 0.5 &&
          Math.abs(prev.itemH - itemH) < 0.5 &&
          Math.abs(prev.initialX - initialX) < 0.5 &&
          Math.abs(prev.initialY - initialY) < 0.5
        ) {
          return prev;
        }
        return { poolCols, poolRows, periodCols, periodRows, itemW, itemH, initialX, initialY };
      });
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        update();
      });
    };

    update();
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(wrapper);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [items.length]);

  // Pre-decode all unique photos in small idle batches on desktop so wrapping edges hit
  // already-decoded bitmaps instantly. Skip pinning full-res bitmaps on mobile/constrained
  // devices so browsers can evict offscreen decoded images and stay under memory limits.
  useEffect(() => {
    if (!layout || hasVideo || isMobile || items.length === 0) return;

    const decodedCache: HTMLImageElement[] = [];
    let cancelled = false;
    let idleId = 0;
    let timeoutId = 0;

    const runPreload = () => {
      if (cancelled) return;
      const collection = collectionRef.current;
      const renderedUrls = new Set<string>();
      const domImgs = collection ? Array.from(collection.querySelectorAll<HTMLImageElement>("img")) : [];

      for (let i = 0; i < domImgs.length; i++) {
        const img = domImgs[i];
        const src = img.currentSrc || img.src;
        if (src) renderedUrls.add(src);
        if (typeof img.decode === "function") {
          img.decode().catch(() => undefined);
        }
      }

      const pendingUrls: string[] = [];
      const seen = new Set<string>();
      for (let i = 0; i < items.length; i++) {
        const src = items[i].imageSrc;
        if (!src || seen.has(src) || renderedUrls.has(src)) continue;
        seen.add(src);
        pendingUrls.push(src);
      }

      if (pendingUrls.length === 0) return;

      let cursor = 0;
      const loadNext = () => {
        if (cancelled || cursor >= pendingUrls.length) return;
        const src = pendingUrls[cursor++];
        const img = new Image();
        img.decoding = "async";
        img.src = src;
        decodedCache.push(img);

        const done = () => {
          if (!cancelled) loadNext();
        };

        if (typeof img.decode === "function") {
          img.decode().then(done, done);
        } else {
          img.onload = done;
          img.onerror = done;
        }
      };

      const workers = Math.min(PRELOAD_BATCH_SIZE, pendingUrls.length);
      for (let w = 0; w < workers; w++) loadNext();
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(runPreload, { timeout: 1000 });
    } else {
      timeoutId = window.setTimeout(runPreload, 250);
    }

    return () => {
      cancelled = true;
      if (idleId && typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleId);
      if (timeoutId) window.clearTimeout(timeoutId);
      decodedCache.length = 0;
    };
  }, [layout, hasVideo, isMobile, items]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const collection = collectionRef.current;
    const scaleLayer = scaleRef.current;
    if (!layout || !wrapper || !collection || !scaleLayer || items.length === 0) return;

    const { poolCols, poolRows, periodCols, periodRows, itemW, itemH, initialX, initialY } = layout;
    const tileW = periodCols * itemW;
    const tileH = periodRows * itemH;
    const maxOffsetX = tileW * 3;
    const maxOffsetY = tileH * 3;

    const slotNodes = Array.from(collection.children) as HTMLElement[];
    if (slotNodes.length !== poolCols * poolRows) return;

    const slots = slotNodes.map((el, i) => ({
      el,
      cx: i % poolCols,
      cy: Math.floor(i / poolCols),
      img: el.querySelector("img"),
      video: el.querySelector("video"),
      worldCol: Number.NaN,
      worldRow: Number.NaN,
      itemIdx: Number.parseInt(el.dataset.itemIdx || "-1", 10),
    }));

    let targetX = initialX;
    let targetY = initialY;
    let displayX = initialX;
    let displayY = initialY;
    let lastMinCol = Number.NaN;
    let lastMinRow = Number.NaN;

    const getItemIndex = (worldCol: number, worldRow: number) =>
      (mod(worldRow, periodRows) * periodCols + mod(worldCol, periodCols)) % items.length;

    const updateSlotsForOffset = (x: number, y: number) => {
      const minCol = Math.floor(-x / itemW);
      const minRow = Math.floor(-y / itemH);
      if (minCol === lastMinCol && minRow === lastMinRow) return;
      lastMinCol = minCol;
      lastMinRow = minRow;

      for (let i = 0; i < slots.length; i++) {
        const slot = slots[i];
        const colOffset = mod(slot.cx - minCol, poolCols);
        const rowOffset = mod(slot.cy - minRow, poolRows);
        const worldCol = minCol + colOffset;
        const worldRow = minRow + rowOffset;

        if (worldCol !== slot.worldCol || worldRow !== slot.worldRow) {
          slot.worldCol = worldCol;
          slot.worldRow = worldRow;
          slot.el.style.transform = isMobile
            ? `translate(${worldCol * itemW}px, ${worldRow * itemH}px)`
            : `translate3d(${worldCol * itemW}px, ${worldRow * itemH}px, 0)`;

          const nextIdx = getItemIndex(worldCol, worldRow);
          if (nextIdx !== slot.itemIdx) {
            slot.itemIdx = nextIdx;
            const nextItem = items[nextIdx];
            if (nextItem.imageSrc && slot.img) {
              if (slot.img.getAttribute("src") !== nextItem.imageSrc) {
                slot.img.decoding = "async";
                slot.img.src = nextItem.imageSrc;
              }
              slot.img.alt = `Team A Productions portfolio photo ${nextIdx + 1}`;
            } else if (nextItem.videoSrc && slot.video) {
              if (slot.video.getAttribute("src") !== nextItem.videoSrc) {
                slot.video.src = nextItem.videoSrc;
              }
            }
          }
        }
      }
    };

    const rebaseIfNeeded = () => {
      let shifted = false;
      if (Math.abs(displayX) > maxOffsetX) {
        const shiftX = Math.trunc(displayX / tileW) * tileW;
        displayX -= shiftX;
        targetX -= shiftX;
        shifted = true;
      }
      if (Math.abs(displayY) > maxOffsetY) {
        const shiftY = Math.trunc(displayY / tileH) * tileH;
        displayY -= shiftY;
        targetY -= shiftY;
        shifted = true;
      }
      if (shifted) {
        lastMinCol = Number.NaN;
        lastMinRow = Number.NaN;
      }
    };

    const applyTransform = () => {
      rebaseIfNeeded();
      updateSlotsForOffset(displayX, displayY);
      collection.style.transform = `translate3d(${displayX}px, ${displayY}px, 0)`;
    };

    applyTransform();

    // Pointer / drag state (zero React re-renders)
    let activePointerId: number | null = null;
    let activePointerType = "mouse";
    let gestureLock: "pending" | "horizontal" | "vertical" | "both" = "pending";
    let isDragging = false;
    let dragActiveUI = false;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let lastMoveTime = 0;
    let pointerSamples: { t: number; dx: number; dy: number }[] = [];
    let introTimeline: gsap.core.Timeline | undefined;

    let visible = true;
    let rafId = 0;
    let lastFrameTime = 0;

    const finishIntroImmediately = () => {
      if (introTimeline && introTimeline.isActive()) {
        introTimeline.progress(1);
        introTimeline.kill();
        introTimeline = undefined;
      }
    };

    const computeReleaseVelocity = (now: number) => {
      const cutoff = now - VELOCITY_WINDOW_MS;
      let sumDx = 0;
      let sumDy = 0;
      let oldest = now;
      for (let i = pointerSamples.length - 1; i >= 0; i--) {
        const s = pointerSamples[i];
        if (s.t < cutoff) break;
        sumDx += s.dx;
        sumDy += s.dy;
        oldest = s.t;
      }
      const span = Math.max(8, now - oldest);
      return {
        vx: Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, sumDx / span)),
        vy: Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, sumDy / span)),
      };
    };

    const setDragUI = (active: boolean) => {
      if (dragActiveUI === active) return;
      dragActiveUI = active;
      wrapper.style.cursor = active ? "grabbing" : "";
      wrapper.dataset.dragging = active ? "true" : "false";
      collection.style.pointerEvents = active ? "none" : "";
      if (active) finishIntroImmediately();
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastFrameTime = 0;
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!visible || document.hidden) {
        lastFrameTime = 0;
        return;
      }

      const dt = lastFrameTime ? Math.min(now - lastFrameTime, 64) : 16.67;
      lastFrameTime = now;

      if (isDragging) {
        // Lock grid directly to pointer while dragging for instant, zero-lag response.
        displayX = targetX;
        displayY = targetY;
        applyTransform();
        return;
      }

      if (drift) {
        const distance = (drift * dt) / 1000;
        targetX -= distance;
        targetY -= distance * 0.6;
      }

      const k = 1 - Math.exp(-dt * 0.011);
      const dx = targetX - displayX;
      const dy = targetY - displayY;
      displayX += dx * k;
      displayY += dy * k;

      const settled = !drift && Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05;
      if (settled) {
        displayX = targetX;
        displayY = targetY;
        applyTransform();
        lastFrameTime = 0;
        return;
      }

      applyTransform();
      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (rafId || !visible || document.hidden) return;
      rafId = requestAnimationFrame(tick);
    };

    const endDrag = (applyInertia: boolean) => {
      if (activePointerId !== null) {
        try {
          if (typeof wrapper.hasPointerCapture === "function" && wrapper.hasPointerCapture(activePointerId)) {
            wrapper.releasePointerCapture(activePointerId);
          }
        } catch {
          // ignore if capture already released or unsupported
        }
      }
      if (applyInertia && dragActiveUI) {
        const allowX = gestureLock === "both" || gestureLock === "horizontal";
        const allowY = gestureLock === "both" || gestureLock === "vertical" || captureScroll;
        const now = performance.now();
        const stale = now - lastMoveTime > 90;
        if (!stale) {
          const { vx, vy } = computeReleaseVelocity(now);
          if (allowX) targetX += vx * INERTIA_MS;
          if (allowY) targetY += vy * INERTIA_MS;
        }
      }
      activePointerId = null;
      gestureLock = "pending";
      isDragging = false;
      pointerSamples = [];
      setDragUI(false);
      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      activePointerId = e.pointerId;
      activePointerType = e.pointerType;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      lastMoveTime = performance.now();
      pointerSamples = [];

      if (e.pointerType === "touch") {
        gestureLock = captureScroll ? "both" : "pending";
        isDragging = captureScroll;
      } else {
        gestureLock = "both";
        isDragging = true;
        // Stop any residual coast cleanly when grabbing the wall.
        targetX = displayX;
        targetY = displayY;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (activePointerId === null || e.pointerId !== activePointerId) return;

      // Never wake the background pixel-grid canvas listener while dragging inside the photo wall.
      e.stopPropagation();

      const totalDx = e.clientX - startX;
      const totalDy = e.clientY - startY;

      if (gestureLock === "pending") {
        if (Math.abs(totalDx) < TOUCH_LOCK_PX && Math.abs(totalDy) < TOUCH_LOCK_PX) return;
        if (Math.abs(totalDy) >= Math.abs(totalDx) * 0.85) {
          // Yield completely to native vertical page scroll.
          gestureLock = "vertical";
          isDragging = false;
          activePointerId = null;
          pointerSamples = [];
          return;
        }
        gestureLock = "horizontal";
        isDragging = true;
        targetX = displayX;
        targetY = displayY;
        lastX = e.clientX;
        lastY = e.clientY;
        lastMoveTime = performance.now();
      }

      if (!dragActiveUI && Math.hypot(totalDx, totalDy) >= DRAG_THRESHOLD_PX) {
        setDragUI(true);
        if (activePointerType === "mouse") {
          try {
            if (typeof wrapper.hasPointerCapture !== "function" || !wrapper.hasPointerCapture(e.pointerId)) {
              wrapper.setPointerCapture(e.pointerId);
            }
          } catch {
            // ignore synthetic events or unsupported capture
          }
        }
      }

      const now = performance.now();
      const dx = (e.clientX - lastX) * DRAG_SPEED;
      const dy = (e.clientY - lastY) * DRAG_SPEED;
      lastX = e.clientX;
      lastY = e.clientY;
      lastMoveTime = now;

      const moveDx = gestureLock === "both" || gestureLock === "horizontal" ? dx : 0;
      const moveDy = gestureLock === "both" || captureScroll ? dy : 0;

      if (moveDx) targetX += moveDx;
      if (moveDy) targetY += moveDy;

      pointerSamples.push({ t: now, dx: moveDx, dy: moveDy });
      if (pointerSamples.length > 16) pointerSamples.shift();

      ensureLoop();
    };

    const onPointerUp = (e: PointerEvent) => {
      if (activePointerId !== e.pointerId) return;
      endDrag(true);
    };

    const onPointerCancel = (e: PointerEvent) => {
      if (activePointerId !== e.pointerId) return;
      endDrag(false);
    };

    const onWheel = (e: WheelEvent) => {
      if (captureScroll) {
        e.preventDefault();
        targetX -= e.deltaX * WHEEL_SPEED;
        targetY -= e.deltaY * WHEEL_SPEED;
        ensureLoop();
        return;
      }
      // Passive listener: only pan horizontally for horizontal trackpad swipes; vertical scroll stays untouched.
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 0) {
        targetX -= e.deltaX * WHEEL_SPEED;
        ensureLoop();
      }
    };

    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && (drift || Math.abs(targetX - displayX) >= 0.05 || Math.abs(targetY - displayY) >= 0.05)) {
        ensureLoop();
      } else if (!visible) {
        stopLoop();
      }
    });
    viewObserver.observe(wrapper);

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else if (visible && (drift || Math.abs(targetX - displayX) >= 0.05 || Math.abs(targetY - displayY) >= 0.05)) {
        ensureLoop();
      }
    };

    wrapper.addEventListener("pointerdown", onPointerDown, { passive: true });
    wrapper.addEventListener("pointermove", onPointerMove, { passive: true });
    wrapper.addEventListener("pointerup", onPointerUp, { passive: true });
    wrapper.addEventListener("pointercancel", onPointerCancel, { passive: true });
    wrapper.addEventListener("lostpointercapture", onPointerCancel, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerCancel, { passive: true });
    wrapper.addEventListener("wheel", onWheel, { passive: !captureScroll });
    document.addEventListener("visibilitychange", onVisibility);

    // One-time radial entrance reveal (uses lightweight IntersectionObserver instead of ScrollTrigger).
    let introPlayed = false;
    let introObserver: IntersectionObserver | undefined;
    const ctx = gsap.context(() => {
      const playIntro = () => {
        if (introPlayed) return;
        introPlayed = true;
        const tiles = collection.querySelectorAll<HTMLElement>("[data-tile]");
        if ((window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false) || !tiles.length) return;
        const centerX = wrapper.clientWidth / 2;
        const centerY = wrapper.clientHeight / 2;
        const wrapperRect = wrapper.getBoundingClientRect();
        const distances = Array.from(tiles, (tile) => {
          const rect = tile.getBoundingClientRect();
          return Math.hypot(
            rect.left - wrapperRect.left + rect.width / 2 - centerX,
            rect.top - wrapperRect.top + rect.height / 2 - centerY
          );
        });
        const maxDistance = Math.max(...distances, 1);

        introTimeline = gsap
          .timeline()
          .fromTo(
            tiles,
            { autoAlpha: 0, scale: isMobile ? 0.85 : 0.6 },
            {
              autoAlpha: 1,
              scale: 1,
              duration: isMobile ? 0.8 : 1.1,
              ease: "expo.out",
              force3D: !isMobile,
              stagger: (index) => (distances[index] / maxDistance) * (isMobile ? 0.45 : 0.65),
              clearProps: "transform,opacity,visibility",
            }
          )
          .fromTo(
            scaleLayer,
            { scale: isMobile ? 1.06 : 1.15 },
            { scale: 1, duration: isMobile ? 1.1 : 1.8, ease: "expo.out", force3D: !isMobile, clearProps: "transform" },
            0
          );
      };

      introObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            playIntro();
            introObserver?.disconnect();
          }
        },
        { threshold: 0.05 }
      );
      introObserver.observe(wrapper);
    }, wrapper);

    const readyFrame = requestAnimationFrame(() => {
      wrapper.setAttribute("data-status", "idle");
      if (drift) ensureLoop();
    });

    return () => {
      cancelAnimationFrame(readyFrame);
      stopLoop();
      setDragUI(false);
      viewObserver.disconnect();
      introObserver?.disconnect();
      wrapper.removeEventListener("pointerdown", onPointerDown);
      wrapper.removeEventListener("pointermove", onPointerMove);
      wrapper.removeEventListener("pointerup", onPointerUp);
      wrapper.removeEventListener("pointercancel", onPointerCancel);
      wrapper.removeEventListener("lostpointercapture", onPointerCancel);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      wrapper.removeEventListener("wheel", onWheel);
      document.removeEventListener("visibilitychange", onVisibility);
      ctx.revert();
      wrapper.setAttribute("data-status", "loading");
    };
  }, [layout, captureScroll, drift, isMobile, items]);

  const itemClassName = "flex items-center justify-center aspect-[3/4] w-[6.75em] sm:w-[7.5em] md:w-[18.75svh] p-1.5 md:p-2";

  const initialSlots = useMemo(() => {
    if (!layout || items.length === 0) return [];
    const { poolCols, poolRows, periodCols, periodRows, itemW, itemH, initialX, initialY } = layout;
    const minCol = Math.floor(-initialX / itemW);
    const minRow = Math.floor(-initialY / itemH);
    const total = poolCols * poolRows;
    const centerRow = Math.floor(poolRows / 2);
    return Array.from({ length: total }, (_, i) => {
      const cx = i % poolCols;
      const cy = Math.floor(i / poolCols);
      const worldCol = minCol + mod(cx - minCol, poolCols);
      const worldRow = minRow + mod(cy - minRow, poolRows);
      const itemIdx = (mod(worldRow, periodRows) * periodCols + mod(worldCol, periodCols)) % items.length;
      return {
        key: `${cx}-${cy}`,
        worldCol,
        worldRow,
        itemIdx,
        isPriority: isMobile ? cy === centerRow : Math.abs(cy - centerRow) <= 1,
      };
    });
  }, [layout, isMobile, items.length]);

  return (
    <div
      ref={wrapperRef}
      data-status="loading"
      data-dragging="false"
      className={cn(
        "group/wall relative w-full h-full min-h-[500px] overflow-clip isolate [contain:layout_style_paint] cursor-grab select-none text-[clamp(1rem,1.4vw,2rem)] opacity-100 transition-opacity duration-500 data-[status=loading]:opacity-0",
        captureScroll ? "touch-none" : "touch-pan-y",
        className
      )}
    >
      <div ref={measureRef} aria-hidden="true" className={cn(itemClassName, "absolute invisible pointer-events-none")} />

      {(tag || title || description) && (
        <div className="absolute inset-x-0 top-8 md:top-12 z-20 flex justify-center pointer-events-none px-4">
          <div className="card backdrop-blur-md bg-transparent rounded-[var(--radius)] p-5 md:p-6 max-w-md text-center pointer-events-auto flex flex-col items-center gap-2 transition-all duration-300">
            {tag && (
              <span className="px-3.5 py-1 text-xs font-mono font-semibold uppercase tracking-[0.14em] text-foreground/80 card rounded-full">
                {tag}
              </span>
            )}
            {title && (
              <h3 className="text-xl md:text-2xl font-bold tracking-[-0.02em] text-foreground uppercase leading-[1.15]">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-sm text-foreground/75 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Main interactive photo grid backdrop with transparent edge fade so background grid stays visible */}
      <div
        className="absolute inset-0 mask-[linear-gradient(to_bottom,transparent,black_8%,black_88%,transparent)]"
        style={{
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 8%, black 88%, transparent)",
        }}
      >
        <div ref={scaleRef} className="absolute inset-0">
          <div ref={collectionRef} className="absolute inset-0 will-change-transform">
            {layout &&
              initialSlots.map((slot) => {
                const item = items[slot.itemIdx];
                return (
                  <div
                    key={slot.key}
                    data-item-idx={slot.itemIdx}
                    className={cn(itemClassName, "absolute top-0 left-0", !isMobile && "[contain:layout_style_paint]")}
                    style={{
                      width: `${layout.itemW}px`,
                      height: `${layout.itemH}px`,
                      transform: isMobile
                        ? `translate(${slot.worldCol * layout.itemW}px, ${slot.worldRow * layout.itemH}px)`
                        : `translate3d(${slot.worldCol * layout.itemW}px, ${slot.worldRow * layout.itemH}px, 0)`,
                    }}
                  >
                    <div
                      data-tile
                      className={cn(
                        "group/tile relative select-none w-full h-full card rounded-[5px] overflow-hidden",
                        !isMobile && "[contain:layout_paint]"
                      )}
                    >
                      {item.videoSrc ? (
                        <video
                          src={item.videoSrc}
                          className="w-full h-full object-cover pointer-events-none"
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                        />
                      ) : (
                        <img
                          src={item.imageSrc}
                          alt={`Team A Productions portfolio photo ${slot.itemIdx + 1}`}
                          loading="eager"
                          fetchPriority={slot.isPriority ? "high" : isMobile ? "low" : "auto"}
                          decoding="async"
                          draggable={false}
                          className={cn(
                            "w-full h-full object-cover pointer-events-none",
                            (!isMobile || canHover) && "transition-transform duration-500 ease-out group-hover/tile:scale-[1.03] group-data-[dragging=true]/wall:transition-none"
                          )}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Optional headline text layer (only rendered when explicitly supplied) */}
      {(line1Text || line2Text || centerSubtext) && (
        <OverlayHeadline
          wrapperRef={wrapperRef}
          line1Text={line1Text}
          line2Text={line2Text}
          centerSubtext={centerSubtext}
        />
      )}
    </div>
  );
};

export default EndlessImageWall;
