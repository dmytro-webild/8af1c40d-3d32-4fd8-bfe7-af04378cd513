import React, { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent } from "motion/react";
import ImageOrVideo from "@/components/ui/ImageOrVideo";

type Particle = {
  // Target position normalized [0, 1] relative to the rendered image bounds
  rx: number;
  ry: number;
  // Offset relative to center when scattered
  scatterX: number;
  scatterY: number;
  // Color string
  color: string;
  // Stagger threshold [0, 0.25]
  stagger: number;
  // Particle base radius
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
  const [assemblyRatio, setAssemblyRatio] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Calculate assembly ratio based on scroll progress (0 to 1)
  const updateAssemblyFromScroll = useCallback((progress: number) => {
    let raw = 0;
    // Designated position is when progress is around center (~0.42 to 0.58)
    if (progress <= 0.45) {
      raw = Math.max(0, (progress - 0.05) / 0.4);
    } else if (progress >= 0.55) {
      raw = Math.max(0, (0.95 - progress) / 0.4);
    } else {
      raw = 1;
    }
    // Cubic ease-out
    const eased = 1 - Math.pow(1 - raw, 3);
    setAssemblyRatio(eased);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    updateAssemblyFromScroll(latest);
  });

  // Generate particle grid by sampling image pixels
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

              // Scatter particles outward from center with random noise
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
          // Fallback if canvas is tainted by CORS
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

  // Initial scroll position update
  useEffect(() => {
    updateAssemblyFromScroll(scrollYProgress.get());
  }, [scrollYProgress, updateAssemblyFromScroll]);

  // Render particle animation to canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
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
        // Compute object-cover layout bounds inside the container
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

        const assembly = assemblyRatio;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          // Particle progress with stagger
          const pProg = Math.max(0, Math.min(1, (assembly - p.stagger) / (1 - p.stagger)));
          const easedP = 1 - Math.pow(1 - pProg, 3);

          const targetX = offsetX + p.rx * renderW;
          const targetY = offsetY + p.ry * renderH;

          const currentX = targetX + p.scatterX * (1 - easedP);
          const currentY = targetY + p.scatterY * (1 - easedP);

          // Interpolate particle radius slightly as it gathers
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

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [particles, imgAspect, assemblyRatio]);

  // Image visibility cross-fade when fully assembled
  const isFullyAssembled = assemblyRatio >= 0.95;
  const imageOpacity = isFullyAssembled ? Math.min(1, (assemblyRatio - 0.95) / 0.05) : 0;

  return (
    <div ref={containerRef} className="relative size-full overflow-hidden">
      {/* Canvas layer for particle assembly */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Main image layer smoothly fading in when 100% assembled for HD clarity */}
      <div
        className="absolute inset-0 size-full transition-opacity duration-300 ease-out z-1"
        style={{ opacity: imageOpacity }}
      >
        <ImageOrVideo
          imageSrc={imageSrc}
          videoSrc={videoSrc}
          className={className}
        />
      </div>

      {/* Overlay children like CTA buttons */}
      {children && <div className="relative z-10 size-full pointer-events-auto">{children}</div>}
    </div>
  );
};

export default ParticleImageAssembly;
