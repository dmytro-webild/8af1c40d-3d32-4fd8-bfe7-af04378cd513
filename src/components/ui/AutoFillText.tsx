import { useRef, useEffect, useState } from "react";
import { cls } from "@/lib/utils";

let sharedCtx: CanvasRenderingContext2D | null = null;
const getMeasureCtx = () => {
  if (!sharedCtx && typeof document !== "undefined") {
    sharedCtx = document.createElement("canvas").getContext("2d");
  }
  return sharedCtx;
};

const AutoFillText = ({
  children,
  className = "",
  paddingY = "py-10",
}: {
  children: string;
  className?: string;
  paddingY?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const lastWidthRef = useRef(0);
  const [fontSize, setFontSize] = useState<number | null>(null);

  const hasDescenders = /[gjpqy]/.test(children);
  const lineHeight = hasDescenders ? 1.2 : 0.8;

  useEffect(() => {
    const container = containerRef.current;
    const text = textRef.current;
    if (!container || !text) return;

    lastWidthRef.current = 0;

    const calculateSize = () => {
      const containerWidth = container.offsetWidth;
      if (containerWidth === 0 || containerWidth === lastWidthRef.current) return;
      lastWidthRef.current = containerWidth;

      const ctx = getMeasureCtx();
      if (!ctx) return;

      const styles = getComputedStyle(text);
      ctx.font = `${styles.fontWeight} 100px ${styles.fontFamily}`;
      const textWidth = ctx.measureText(children).width;

      if (textWidth > 0) {
        const nextSize = (containerWidth / textWidth) * 100;
        setFontSize((prev) => (prev !== null && Math.abs(prev - nextSize) < 0.25 ? prev : nextSize));
      }
    };

    calculateSize();

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready
        .then(() => {
          if (cancelled) return;
          lastWidthRef.current = 0;
          calculateSize();
        })
        .catch(() => undefined);
    }

    const observer = new ResizeObserver(calculateSize);
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [children]);

  return (
    <div ref={containerRef} className={cls("w-full min-w-0 flex-1 overflow-x-clip", !hasDescenders && paddingY)}>
      <h2
        ref={textRef}
        className={cls(
          "whitespace-nowrap transition-opacity duration-150",
          fontSize ? "opacity-100" : "opacity-0",
          className
        )}
        style={{ fontSize: fontSize ? `${fontSize}px` : undefined, lineHeight }}
      >
        {children}
      </h2>
    </div>
  );
};

export default AutoFillText;
