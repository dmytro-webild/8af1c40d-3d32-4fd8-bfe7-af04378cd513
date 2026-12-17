import React, { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

type Particle = {
  rx: number;
  ry: number;
  scatterX: number;
  scatterY: number;
  color: string;
  stagger: number;
  baseSize: number;
};

type ParticleImageAssemblyProps = {
  imageSrc?: string;
  videoSrc?: string;
  className?: string;
  children?: React.ReactNode;
};

export const ParticleImageAssembly: React.FC<ParticleImageAssemblyProps> = ({
  imageSrc,
  videoSrc,
  className = "size-full object-cover",
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [imgAspect, setImgAspect] = useState<number>(1);
  const [isFullyAssembled, setIsFullyAssembled] = useState<boolean>(false);
  const assemblyRatioRef = useRef<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const updateAssemblyFromScroll = useCallback((progress: number) => {
    let raw = 0;
    if (progress <= 0.45) {
      raw = Math.max(0, (progress - 0.05) / 0.4);
    } else if (progress >= 0.55) {
      raw = Math.max(0, (0.95 - progress) / 0.4);
    } else {
      raw = 1;
    }
    const eased = 1 - Math.pow(1 - raw, 3);
    assemblyRatioRef.current = eased;
    const assembled = eased >= 0.95;
    setIsFullyAssembled((prev) => (prev !== assembled ? assembled : prev));
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    updateAssemblyFromScroll(latest);
  });

  useEffect(() => {
    if (!imageSrc) return;

    let isMounted = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    const generateParticles = (loadedImg?: HTMLImageElement) => {
      const cols = 85;
      const aspect = loadedImg ? loadedImg.naturalWidth / loadedImg.naturalHeight : 1;
      const rows = Math.round(cols / (aspect || 1));
      if (loadedImg && isMounted) setImgAspect(aspect);

      const sampleCanvas = document.createElement("canvas");
      sampleCanvas.width = cols;
      sampleCanvas.height = rows;
      const ctx = sampleCanvas.getContext("2d", { willReadFrequently: true });

      let parsedParticles: Particle[] = [];

      if (ctx && loadedImg) {
        try {
          ctx.drawImage(loadedImg, 0, 0, cols, rows);
          const imgData = ctx.getImageData(0, 0, cols, rows).data;

          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              const idx = (r * cols + c) * 4;
              const a = imgData[idx + 3];
              if (a < 20) continue;

              const red = imgData[idx];
              const green = imgData[idx + 1];
              const blue = imgData[idx + 2];

              const rx = (c + 0.5) / cols;
              const ry = (r + 0.5) / rows;

              const dx = (rx - 0.5) * 600 + (Math.random() - 0.5) * 250;
              const dy = (ry - 0.5) * 600 + (Math.random() - 0.5) * 250;

              parsedParticles.push({
                rx,
                ry,
                scatterX: dx,
                scatterY: dy,
                color: `rgba(${red}, ${green}, ${blue}, ${(a / 255).toFixed(2)})`,
                stagger: Math.random() * 0.25,
                baseSize: 1.3 + Math.random() * 1.4,
              });
            }
          }
        } catch {
          parsedParticles = createFallbackGrid(cols, rows);
        }
      } else {
        parsedParticles = createFallbackGrid(cols, rows);
      }

      if (isMounted) {
        setParticles(parsedParticles);
      }
    };

    const createFallbackGrid = (cols: number, rows: number): Particle[] => {
      const list: Particle[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const rx = (c + 0.5) / cols;
          const ry = (r + 0.5) / rows;
          const dx = (rx - 0.5) * 600 + (Math.random() - 0.5) * 250;
          const dy = (ry - 0.5) * 600 + (Math.random() - 0.5) * 250;

          list.push({
            rx,
            ry,
            scatterX: dx,
            scatterY: dy,
            color: `rgba(200, 200, 210, ${(0.3 + Math.random() * 0.5).toFixed(2)})`,
            stagger: Math.random() * 0.25,
            baseSize: 1.5,
          });
        }
      }
      return list;
    };

    img.onload = () => generateParticles(img);
    img.onerror = () => generateParticles();

    return () => {
      isMounted = false;
    };
  }, [imageSrc]);

  useEffect(() => {
    updateAssemblyFromScroll(scrollYProgress.get());
  }, [scrollYProgress, updateAssemblyFromScroll]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = false;

    const render = () => {
      if (!isVisible) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = rect.width;
      const height = rect.height;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      if (particles.length > 0) {
        const targetAspect = imgAspect || width / height;
        const containerAspect = width / height;
        let renderW = width;
        let renderH = height;
        let offsetX = 0;
        let offsetY = 0;

        if (containerAspect > targetAspect) {
          renderW = width;
          renderH = width / targetAspect;
          offsetY = (height - renderH) / 2;
        } else {
          renderH = height;
          renderW = height * targetAspect;
          offsetX = (width - renderH * targetAspect) / 2;
        }

        const assembly = assemblyRatioRef.current;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const pProg = Math.max(0, Math.min(1, (assembly - p.stagger) / (1 - p.stagger)));
          const easedP = 1 - Math.pow(1 - pProg, 3);

          const targetX = offsetX + p.rx * renderW;
          const targetY = offsetY + p.ry * renderH;

          const currentX = targetX + p.scatterX * (1 - easedP);
          const currentY = targetY + p.scatterY * (1 - easedP);

          const radius = p.baseSize * (1 + 0.5 * (1 - easedP));

          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(currentX, currentY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(render);
    };

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !animationFrameId) {
        render();
      } else if (!isVisible && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }
    });

    io.observe(container);

    return () => {
      io.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [particles, imgAspect]);

  return (
    <div ref={containerRef} className="relative size-full overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full pointer-events-none z-0"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 size-full transition-opacity duration-300 ease-out z-1"
        style={{ opacity: isFullyAssembled ? 1 : 0 }}
      >
        <ImageOrVideo
          imageSrc={imageSrc}
          videoSrc={videoSrc}
          className={className}
        />
      </div>

      {children && <div className="relative z-10 size-full pointer-events-auto">{children}</div>}
    </div>
  );
};

export default ParticleImageAssembly;
