"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

gsap.registerPlugin(Observer, ScrollTrigger);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const WHEEL_SPEED = 0.75;
const DRAG_SPEED = 1.25;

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

// Pattern configuration for asymmetrical editorial grid composition
// 3 row patterns repeating across grid columns
const ROW_VISIBILITY_PATTERN: Record<number, number[]> = {
  // Row 0 (Top): 5 visible, 3 hidden out of 8 (gaps at 2, 5, 7)
  0: [1, 1, 0, 1, 1, 0, 1, 0],
  // Row 1 (Middle): 4 visible, 4 hidden out of 8 (gaps at 1, 3, 4, 6 - center open for headline)
  1: [1, 0, 1, 0, 0, 1, 0, 1],
  // Row 2 (Bottom): 5 visible, 3 hidden out of 8 (gaps at 0, 3, 5)
  2: [0, 1, 1, 0, 1, 0, 1, 1],
};

// Row-level horizontal stagger offsets
const ROW_X_OFFSETS: Record<number, string> = {
  0: "translate-x-3 sm:translate-x-5 md:translate-x-7",
  1: "-translate-x-4 sm:-translate-x-6 md:-translate-x-8",
  2: "translate-x-5 sm:translate-x-7 md:translate-x-9",
};

// Subtle per-tile vertical and horizontal micro-offsets for an organic, staggered editorial feel
const TILE_MICRO_OFFSETS: Record<string, string> = {
  "0-0": "-translate-y-2 translate-x-1",
  "0-1": "translate-y-3 -translate-x-2",
  "0-3": "-translate-y-3 translate-x-2",
  "0-4": "translate-y-4",
  "0-6": "-translate-y-2 -translate-x-3",

  "1-0": "translate-y-2 -translate-x-3",
  "1-2": "-translate-y-4 translate-x-3",
  "1-5": "translate-y-3 -translate-x-2",
  "1-7": "-translate-y-2 translate-x-3",

  "2-1": "translate-y-3 -translate-x-2",
  "2-2": "-translate-y-3 translate-x-2",
  "2-4": "translate-y-2 -translate-x-4",
  "2-6": "-translate-y-4 translate-x-3",
  "2-7": "translate-y-2 -translate-x-1",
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
  centerSubtext = "Hold and drag to explore.",
}: EndlessImageWallProps) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const collectionRef = useRef<HTMLDivElement>(null);
  const invertedCollectionRef = useRef<HTMLDivElement>(null);
  const maskCollectionRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<{ columns: number; count: number } | null>(null);

  // Scroll-triggered entrance animation linked to scroll progress
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start 90%", "center 45%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.001,
  });

  // Line 1 animations
  const line1Opacity = useTransform(smoothProgress, [0, 0.45], [0, 1]);
  const line1Y = useTransform(smoothProgress, [0, 0.45], [50, 0]);
  const line1BlurVal = useTransform(smoothProgress, [0, 0.45], [16, 0]);
  const line1Blur = useTransform(line1BlurVal, (v) => `blur(${v}px)`);
  const line1Scale = useTransform(smoothProgress, [0, 0.45], [0.91, 1]);

  // Line 2 animations (staggered sequence)
  const line2Opacity = useTransform(smoothProgress, [0.15, 0.65], [0, 1]);
  const line2Y = useTransform(smoothProgress, [0.15, 0.65], [55, 0]);
  const line2BlurVal = useTransform(smoothProgress, [0.15, 0.65], [16, 0]);
  const line2Blur = useTransform(line2BlurVal, (v) => `blur(${v}px)`);
  const line2Scale = useTransform(smoothProgress, [0.15, 0.65], [0.91, 1]);

  // Subtext animation (staggered after headline lines)
  const subtextOpacity = useTransform(smoothProgress, [0.38, 0.85], [0, 1]);
  const subtextY = useTransform(smoothProgress, [0.38, 0.85], [30, 0]);
  const subtextBlurVal = useTransform(smoothProgress, [0.38, 0.85], [10, 0]);
  const subtextBlur = useTransform(subtextBlurVal, (v) => `blur(${v}px)`);
  const subtextScale = useTransform(smoothProgress, [0.38, 0.85], [0.95, 1]);

  let line1Text = centerHeadlineLine1;
  let line2Text = centerHeadlineLine2;

  if (!line1Text && !line2Text) {
    if (centerHeadline) {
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
    } else {
      line1Text = "WHAT WE DO";
      line2Text = "WE DO WORLDWIDE.";
    }
  }

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const measure = measureRef.current;
    if (!wrapper || !measure) return;

    const update = () => {
      const itemWidth = measure.offsetWidth;
      const itemHeight = measure.offsetHeight;
      if (!itemWidth || !itemHeight) return;
      const columns = Math.max(1, Math.ceil(wrapper.clientWidth / itemWidth) + 1);
      const rows = Math.max(1, Math.ceil(wrapper.clientHeight / itemHeight) + 1);
      const count = Math.ceil(Math.max(columns * rows, items.length) / columns) * columns;
      setLayout((prev) => (prev && prev.columns === columns && prev.count === count ? prev : { columns, count }));
    };

    const observer = new ResizeObserver(update);
    observer.observe(wrapper);
    return () => observer.disconnect();
  }, [items.length]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const collection = collectionRef.current;
    const invertedCollection = invertedCollectionRef.current;
    const maskCollection = maskCollectionRef.current;
    if (!layout || !wrapper || !collection) return;

    const lists = Array.from(collection.children) as HTMLElement[];
    const invertedLists = invertedCollection ? (Array.from(invertedCollection.children) as HTMLElement[]) : [];
    const maskLists = maskCollection ? (Array.from(maskCollection.children) as HTMLElement[]) : [];
    const firstItem = lists[0]?.firstElementChild as HTMLElement | null;
    if (lists.length < 4 || !firstItem) return;

    const setStatus = (status: string) => wrapper.setAttribute("data-status", status);
    let observer: Observer | undefined;
    let scrollTimeout: ReturnType<typeof setTimeout>;
    let frame = 0;
    let stopDrift: (() => void) | undefined;

    const ctx = gsap.context(() => {
      const tileWidth = lists[0].offsetWidth;
      const tileHeight = lists[0].offsetHeight;

      gsap.set(lists[1], { xPercent: 100 });
      gsap.set(lists[2], { yPercent: 100 });
      gsap.set(lists[3], { xPercent: 100, yPercent: 100 });

      if (invertedLists.length >= 4) {
        gsap.set(invertedLists[1], { xPercent: 100 });
        gsap.set(invertedLists[2], { yPercent: 100 });
        gsap.set(invertedLists[3], { xPercent: 100, yPercent: 100 });
      }

      if (maskLists.length >= 4) {
        gsap.set(maskLists[1], { xPercent: 100 });
        gsap.set(maskLists[2], { yPercent: 100 });
        gsap.set(maskLists[3], { xPercent: 100, yPercent: 100 });
      }

      const wrapX = gsap.utils.wrap(-tileWidth, 0);
      const wrapY = gsap.utils.wrap(-tileHeight, 0);
      let currentX = wrapX((wrapper.clientWidth - tileWidth) * 0.5);
      let currentY = wrapY((wrapper.clientHeight - firstItem.offsetHeight) * 0.5);

      const moveTargets = [collection, invertedCollection, maskCollection].filter(Boolean);

      const xTo = gsap.quickTo(moveTargets, "x", { duration: 1.2, ease: "expo.out", modifiers: { x: gsap.utils.unitize(wrapX) } });
      const yTo = gsap.quickTo(moveTargets, "y", { duration: 1.2, ease: "expo.out", modifiers: { y: gsap.utils.unitize(wrapY) } });
      gsap.set(moveTargets, { x: currentX, y: currentY });

      const handleMovement = (self: Observer, axis: "x" | "y") => {
        const isWheel = self.event.type === "wheel";
        const isTouch = self.event.type.startsWith("touch") || (self.event as PointerEvent).pointerType === "touch";
        if (axis === "y" && (isWheel || isTouch) && !captureScroll) return;
        if (isWheel) {
          setStatus("scrolling");
          clearTimeout(scrollTimeout);
          scrollTimeout = setTimeout(() => setStatus("idle"), 200);
        }
        const delta = gsap.utils.clamp(-80, 80, (axis === "x" ? self.deltaX : self.deltaY) * (isWheel ? WHEEL_SPEED : DRAG_SPEED));
        if (axis === "x") {
          currentX += isWheel ? -delta : delta;
          xTo(currentX);
        } else {
          currentY += isWheel ? -delta : delta;
          yTo(currentY);
        }
      };

      observer = Observer.create({
        target: wrapper,
        type: "wheel,touch,pointer",
        preventDefault: captureScroll,
        dragMinimum: 3,
        onPress: () => setStatus("dragging"),
        onRelease: () => setStatus("idle"),
        onStop: () => setStatus("idle"),
        onChangeX: (self) => handleMovement(self, "x"),
        onChangeY: (self) => handleMovement(self, "y"),
      });
      const tiles = wrapper.querySelectorAll<HTMLElement>("[data-tile]");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !tiles.length) return;
      const centerX = wrapper.clientWidth / 2;
      const centerY = wrapper.clientHeight / 2;
      const wrapperRect = wrapper.getBoundingClientRect();
      const distances = Array.from(tiles, (tile) => {
        const rect = tile.getBoundingClientRect();
        return Math.hypot(rect.left - wrapperRect.left + rect.width / 2 - centerX, rect.top - wrapperRect.top + rect.height / 2 - centerY);
      });
      const maxDistance = Math.max(...distances, 1);

      gsap
        .timeline({ scrollTrigger: { trigger: wrapper, start: "top 80%", once: true } })
        .fromTo(
          tiles,
          { autoAlpha: 0, scale: 0.6 },
          { autoAlpha: 1, scale: 1, duration: 1.2, ease: "expo.out", stagger: (index) => (distances[index] / maxDistance) * 0.8 }
        )
        .fromTo(moveTargets, { scale: 1.15 }, { scale: 1, duration: 2, ease: "expo.out" }, 0);

      if (!drift) return;
      let visible = false;
      const view = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      view.observe(wrapper);
      const step = (_time: number, delta: number) => {
        if (!visible || observer?.isPressed) return;
        const distance = (drift * Math.min(delta, 64)) / 1000;
        currentX -= distance;
        currentY -= distance * 0.6;
        xTo(currentX);
        yTo(currentY);
      };
      gsap.ticker.add(step);
      stopDrift = () => {
        gsap.ticker.remove(step);
        view.disconnect();
      };
    }, wrapper);

    const onMouseLeave = () => {
      setStatus("idle");
      observer?.disable();
      observer?.enable();
    };

    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    frame = requestAnimationFrame(() => setStatus("idle"));

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(scrollTimeout);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      stopDrift?.();
      observer?.kill();
      ctx.revert();
      setStatus("loading");
    };
  }, [layout, captureScroll, drift]);

  const renderItem = (item: (typeof DEFAULT_ITEMS)[number], index: number) => (
    <div
      data-tile
      className="relative select-none w-full h-full rounded-lg md:rounded-xl overflow-hidden transition-transform duration-300 hover:scale-[1.03]"
    >
      {item.videoSrc ? (
        <video src={item.videoSrc} className="w-full h-full object-cover pointer-events-none" autoPlay loop muted playsInline />
      ) : (
        <img src={item.imageSrc} alt={`Portfolio asset ${index + 1}`} draggable={false} className="w-full h-full object-cover pointer-events-none" />
      )}
    </div>
  );

  const itemClassName = "flex items-center justify-center aspect-[3/4] w-[8em] sm:w-[9.5em] md:w-[10.5em] lg:w-[11.5em] p-1.5 md:p-2";

  const renderPhotoGrid = (
    ref: React.RefObject<HTMLDivElement | null>,
    ariaHidden?: boolean,
    isMask?: boolean
  ) => (
    <div ref={ref} aria-hidden={ariaHidden} className="absolute inset-0 will-change-transform">
      {layout &&
        Array.from({ length: 4 }, (_, listIndex) => {
          let visibleCount = 0;
          for (let l = 0; l < listIndex; l++) {
            for (let i = 0; i < layout.count; i++) {
              const col = i % layout.columns;
              const row = Math.floor(i / layout.columns) % 3;
              const pattern = ROW_VISIBILITY_PATTERN[row] || ROW_VISIBILITY_PATTERN[0];
              if (pattern[col % pattern.length] === 1) visibleCount++;
            }
          }

          return (
            <div
              key={listIndex}
              aria-hidden={listIndex > 0 || undefined}
              className="absolute top-0 left-0 grid"
              style={{ gridTemplateColumns: `repeat(${layout.columns}, auto)` }}
            >
              {Array.from({ length: layout.count }, (_, index) => {
                const col = index % layout.columns;
                const row = Math.floor(index / layout.columns) % 3;
                const colPatternIndex = col % 8;
                const pattern = ROW_VISIBILITY_PATTERN[row] || ROW_VISIBILITY_PATTERN[0];
                const isVisible = pattern[colPatternIndex] === 1;

                if (!isVisible) {
                  return (
                    <div
                      key={index}
                      aria-hidden="true"
                      className={cn(itemClassName, "pointer-events-none opacity-0")}
                    />
                  );
                }

                const currentItemIndex = visibleCount % items.length;
                visibleCount++;
                const key = `${row}-${colPatternIndex}`;
                const xOffset = ROW_X_OFFSETS[row] || "";
                const microOffset = TILE_MICRO_OFFSETS[key] || "";

                return (
                  <div
                    key={index}
                    className={cn(
                      itemClassName,
                      "transition-transform duration-300",
                      xOffset,
                      microOffset
                    )}
                  >
                    {isMask ? (
                      <div className="w-full h-full rounded-lg md:rounded-xl bg-white" />
                    ) : (
                      renderItem(items[currentItemIndex], currentItemIndex)
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
    </div>
  );

  return (
    <div
      ref={wrapperRef}
      data-status="loading"
      className={cn(
        "relative w-full h-full min-h-[500px] overflow-clip cursor-grab text-[clamp(1rem,1.4vw,2rem)] opacity-100 transition-opacity duration-500 data-[status=loading]:opacity-0 data-[status=dragging]:cursor-grabbing",
        captureScroll ? "touch-none" : "touch-pan-y",
        className
      )}
    >
      <div ref={measureRef} aria-hidden="true" className={cn(itemClassName, "absolute invisible pointer-events-none")} />
      
      {/* SVG Mask Definition synchronized with moving photo grid */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <mask id="photo-wall-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
            <rect width="100%" height="100%" fill="black" />
            <foreignObject width="100%" height="100%">
              {renderPhotoGrid(maskCollectionRef, true, true)}
            </foreignObject>
          </mask>
        </defs>
      </svg>

      {(tag || title || description) && (
        <div className="absolute inset-x-0 top-8 md:top-12 z-20 flex justify-center pointer-events-none px-4">
          <div className="card backdrop-blur-md bg-transparent border border-border/50 shadow-xl rounded-2xl p-5 md:p-6 max-w-md text-center pointer-events-auto flex flex-col items-center gap-2 transition-all duration-300">
            {tag && (
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-foreground/80 bg-foreground/10 rounded-full">
                {tag}
              </span>
            )}
            {title && (
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-foreground uppercase">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-xs md:text-sm text-foreground/75 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Main interactive photo grid backdrop */}
      {renderPhotoGrid(collectionRef)}

      {/* Base headline text layer (Pure white text with text shadow) */}
      {(line1Text || line2Text || centerSubtext) && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none px-6 text-center select-none">
          <div
            className="relative flex flex-col items-center justify-center max-w-5xl mx-auto pointer-events-none"
            style={{ perspective: 1200 }}
          >
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] font-bold tracking-[0.12em] sm:tracking-[0.16em] md:tracking-[0.2em] leading-[1.08] text-white uppercase drop-shadow-[0_8px_32px_rgba(0,0,0,0.85)] max-w-5xl text-center select-none">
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

            {centerSubtext && (
              <motion.div
                style={{
                  opacity: subtextOpacity,
                  y: subtextY,
                  filter: subtextBlur,
                  scale: subtextScale,
                }}
                className="mt-6 sm:mt-8 md:mt-10 flex items-center gap-3 text-xs sm:text-sm md:text-base text-white/90 font-medium tracking-[0.25em] sm:tracking-[0.32em] uppercase will-change-transform"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span>{centerSubtext}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* Dynamic image-based inverted typography compositing layer (Masked ONLY to moving photos) */}
      {(line1Text || line2Text) && (
        <div
          className="absolute inset-0 z-30 pointer-events-none isolate overflow-hidden"
          style={{
            mask: "url(#photo-wall-mask)",
            WebkitMask: "url(#photo-wall-mask)",
          }}
        >
          {renderPhotoGrid(invertedCollectionRef, true)}

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 text-center select-none">
            <div className="relative flex flex-col items-center justify-center max-w-5xl mx-auto pointer-events-none">
              <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[5.5rem] font-bold tracking-[0.12em] sm:tracking-[0.16em] md:tracking-[0.2em] leading-[1.08] text-white uppercase max-w-5xl text-center select-none">
                {line1Text && (
                  <motion.span
                    style={{
                      opacity: line1Opacity,
                      y: line1Y,
                      filter: line1Blur,
                      scale: line1Scale,
                      mixBlendMode: "difference",
                    }}
                    className="block will-change-transform mix-blend-difference"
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
                      mixBlendMode: "difference",
                    }}
                    className="block mt-1 sm:mt-2 md:mt-3.5 will-change-transform mix-blend-difference"
                  >
                    {line2Text}
                  </motion.span>
                )}
              </h2>

              {centerSubtext && (
                <motion.div
                  style={{
                    opacity: subtextOpacity,
                    y: subtextY,
                    filter: subtextBlur,
                    scale: subtextScale,
                    mixBlendMode: "difference",
                  }}
                  className="mt-6 sm:mt-8 md:mt-10 flex items-center gap-3 text-xs sm:text-sm md:text-base text-white font-medium tracking-[0.25em] sm:tracking-[0.32em] uppercase will-change-transform mix-blend-difference"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span>{centerSubtext}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                </motion.div>
              )}
            </div>
          </div>
        </div>
      )}

      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-8 md:h-12 pointer-events-none bg-gradient-to-b from-background/30 to-transparent z-40" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-8 md:h-12 pointer-events-none bg-gradient-to-t from-background/30 to-transparent z-40" />
    </div>
  );
};

export default EndlessImageWall;
