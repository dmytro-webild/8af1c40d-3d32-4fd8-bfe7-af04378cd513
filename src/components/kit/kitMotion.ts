import { useEffect, useState, type RefObject } from "react";

export const usePreloadImages = (ref: RefObject<Element | null>, ahead = "150%") => {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        root.querySelectorAll("img").forEach((image) => {
          if (image.loading === "lazy") image.loading = "eager";
        });
        observer.disconnect();
      },
      { rootMargin: `${ahead} 0px` },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [ref, ahead]);
};

export type KitMotion = {
  ease: [number, number, number, number];
  easeInOut: [number, number, number, number];
  fast: number;
  base: number;
  slow: number;
  distance: string;
};

const FALLBACK: KitMotion = {
  ease: [0.22, 1, 0.36, 1],
  easeInOut: [0.65, 0, 0.35, 1],
  fast: 0.35,
  base: 0.9,
  slow: 1.3,
  distance: "1.5rem",
};

const parseBezier = (value: string, fallback: KitMotion["ease"]): KitMotion["ease"] => {
  const match = value.match(/cubic-bezier\(([^)]+)\)/);
  if (!match) return fallback;
  const parts = match[1].split(",").map((part) => Number(part.trim()));
  return parts.length === 4 && parts.every((part) => Number.isFinite(part)) ? (parts as KitMotion["ease"]) : fallback;
};

const parseSeconds = (value: string, fallback: number) => {
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  const number = parseFloat(trimmed);
  if (!Number.isFinite(number)) return fallback;
  return trimmed.endsWith("ms") ? number / 1000 : number;
};

export const readKitMotion = (element?: Element | null): KitMotion => {
  if (typeof window === "undefined") return FALLBACK;
  const style = getComputedStyle(element ?? document.documentElement);
  const read = (name: string) => style.getPropertyValue(name);
  return {
    ease: parseBezier(read("--ease-out"), FALLBACK.ease),
    easeInOut: parseBezier(read("--ease-in-out"), FALLBACK.easeInOut),
    fast: parseSeconds(read("--dur-fast"), FALLBACK.fast),
    base: parseSeconds(read("--dur-base"), FALLBACK.base),
    slow: parseSeconds(read("--dur-slow"), FALLBACK.slow),
    distance: read("--reveal-distance").trim() || FALLBACK.distance,
  };
};

export const useKitMotion = (): KitMotion => {
  const [motion, setMotion] = useState<KitMotion>(FALLBACK);
  useEffect(() => {
    setMotion(readKitMotion());
  }, []);
  return motion;
};
