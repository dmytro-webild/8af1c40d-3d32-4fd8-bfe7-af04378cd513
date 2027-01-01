import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Volume2, VolumeX, ArrowUpRight } from "lucide-react";
import ImageOrVideo from "@/components/ui/ImageOrVideo";
import TextAnimation from "@/components/ui/TextAnimation";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { cls } from "@/lib/utils";

let activeMobileVideo: HTMLVideoElement | null = null;

const isMobileDevice = () =>
  typeof window !== "undefined" &&
  ((window.matchMedia?.("(pointer: coarse)").matches ?? false) || window.innerWidth < 768);

const FeatureVideo = ({ src, isMuted }: { src: string; isMuted: boolean }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(false);
  const [mobileMode] = useState<boolean>(() => isMobileDevice());
  const [shouldAttachSrc, setShouldAttachSrc] = useState<boolean>(() => !isMobileDevice());

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.defaultMuted = true;
    el.muted = isMuted;
  }, [isMuted]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.setAttribute("webkit-playsinline", "true");
    el.defaultMuted = true;

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (mobileMode) {
            if (!el.getAttribute("src")) {
              el.src = src;
            }
            setShouldAttachSrc(true);
          }
          el.preload = "metadata";
          preloadObserver.disconnect();
        }
      },
      { rootMargin: mobileMode ? "450px 0px" : "300px 0px" }
    );

    const startPlayback = () => {
      if (mobileMode && activeMobileVideo && activeMobileVideo !== el) {
        activeMobileVideo.pause();
      }
      if (mobileMode) {
        activeMobileVideo = el;
      }
      el.play().catch(() => undefined);
    };

    const stopPlayback = () => {
      el.pause();
      if (mobileMode && activeMobileVideo === el) {
        activeMobileVideo = null;
      }
    };

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !document.hidden) {
          if (mobileMode && !el.getAttribute("src")) {
            el.src = src;
            setShouldAttachSrc(true);
          }
          startPlayback();
        } else {
          stopPlayback();
        }
      },
      { threshold: 0.15 }
    );

    const onVisibility = () => {
      if (document.hidden) {
        stopPlayback();
      } else if (inViewRef.current && el.getAttribute("src")) {
        startPlayback();
      }
    };

    preloadObserver.observe(el);
    playObserver.observe(el);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      preloadObserver.disconnect();
      playObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      stopPlayback();
      if (mobileMode) {
        el.removeAttribute("src");
        el.load();
      }
    };
  }, [src, mobileMode]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldAttachSrc || !inViewRef.current || document.hidden) return;
    if (el.getAttribute("src") !== src) {
      el.src = src;
    }
    if (mobileMode && activeMobileVideo && activeMobileVideo !== el) {
      activeMobileVideo.pause();
    }
    if (mobileMode) {
      activeMobileVideo = el;
    }
    el.play().catch(() => undefined);
  }, [shouldAttachSrc, src, mobileMode]);

  return (
    <video
      ref={videoRef}
      src={shouldAttachSrc ? src : undefined}
      loop
      muted={isMuted}
      playsInline
      preload="none"
      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/media:scale-[1.03]"
    />
  );
};

export type FeatureItem = {
  title: string;
  description: string;
  imageSrc?: string;
  videoSrc?: string;
  tags?: string[];
};

export interface FeaturesBentoGridCtaProps {
  tag: string;
  title: string;
  description: string;
  features: FeatureItem[];
  ctaButton?: {
    text: string;
    href: string;
    avatarSrc?: string;
    avatarLabel?: string;
  };
  textAnimation?: "slide-up" | "fade-blur" | "fade";
}

const defaultTagsMap: Record<string, string[]> = {
  "CAMPAIGNS": ["CREATIVE DEVELOPMENT", "VISUAL DIRECTION", "COMMERCIAL PHOTOGRAPHY", "BRAND CAMPAIGNS"],
  "COMMERCIAL": ["TV COMMERCIALS", "BRAND FILMS", "FILM & DIGITAL FORMATS", "SHOOTING ON FILM"],
  "TVC": ["TV COMMERCIALS", "BRAND FILMS", "SHORT FILMS", "SHOOTING ON FILM"],
  "FILM": ["SHORT FILM PRODUCTION", "DIRECTOR COLLABORATION", "SHORT FILMS", "SCRIPT DEVELOPMENT"],
  "FASHION": ["COVER STORIES", "EDITORIAL PHOTOGRAPHY", "MODEL CASTING", "PARIS & MILAN PRODUCTION"],
  "LUXURY": ["MUSIC VIDEOS", "LOCAL DIRECTORS", "VISUAL DEVELOPMENT", "IN-HOUSE POST-PRODUCTION"],
  "MUSIC": ["MUSIC VIDEOS", "LOCAL DIRECTORS", "VISUAL DEVELOPMENT", "IN-HOUSE POST-PRODUCTION"],
};

const getFeatureTags = (feature: FeatureItem): string[] => {
  if (feature.tags && feature.tags.length > 0) return feature.tags;
  const upperTitle = feature.title.toUpperCase();
  for (const [key, tags] of Object.entries(defaultTagsMap)) {
    if (upperTitle.includes(key)) return tags;
  }
  return ["Production", "Creative Direction", "Post Production", "Delivery"];
};

const FeaturesBentoGridCta = ({
  tag,
  title,
  description,
  features,
  ctaButton,
  textAnimation = "fade",
}: FeaturesBentoGridCtaProps) => {
  const [activeTab, setActiveTab] = useState<number | "all">("all");
  const [mutedStates, setMutedStates] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: true,
    4: true,
  });

  const toggleMute = (index: number) => {
    setMutedStates((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const visibleFeatures =
    activeTab === "all"
      ? features.map((feature, realIndex) => ({ feature, realIndex }))
      : features[activeTab]
        ? [{ feature: features[activeTab], realIndex: activeTab }]
        : [];

  return (
    <section aria-label="Creative Production Services" className="py-20 bg-transparent relative">
      <div className="w-content-width mx-auto flex flex-col gap-12 md:gap-16">
        {/* Apple-style Hero Header */}
        <div className="flex flex-col items-center gap-4 text-center max-w-4xl mx-auto">
          {/* Tag Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="px-3.5 py-1 text-xs font-mono font-semibold tracking-[0.14em] card rounded-full w-fit uppercase text-foreground/80"
          >
            <p>{tag}</p>
          </motion.div>

          {/* Main Title */}
          <TextAnimation
            text={title}
            variant={textAnimation}
            gradientText={true}
            tag="h2"
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase tracking-[-0.025em] leading-[1.05] text-balance pb-[0.1em] -mb-[0.1em]"
          />

          {/* Intro Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-base sm:text-lg font-normal text-foreground/75 leading-relaxed max-w-2xl text-balance"
          >
            {description}
          </motion.p>

          {/* Location & Metadata Badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-1 text-xs font-mono font-medium tracking-[0.14em] text-foreground/60 uppercase"
          >
            <span>PARIS</span>
            <span className="text-foreground/30">•</span>
            <span>MILAN</span>
            <span className="text-foreground/30">•</span>
            <span>INTERNATIONAL PRODUCTION</span>
          </motion.div>
        </div>

        {/* Apple Editorial Domain Filter Pills */}
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-2.5 p-1.5 card rounded max-w-fit mx-auto">
          <button
            onClick={() => setActiveTab("all")}
            className={cls(
              "px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.08em] transition-[background-color,color,box-shadow] duration-300 cursor-pointer",
              activeTab === "all"
                ? "bg-foreground text-background shadow-md"
                : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
            )}
          >
            ALL CAPABILITIES ({features.length})
          </button>
          {features.map((feature, idx) => {
            const shortName = feature.title.replace(/^\d+[\s.—-]*/, "").split("&")[0].trim();
            const num = (idx + 1).toString().padStart(2, "0");
            return (
              <button
                key={feature.title}
                onClick={() => setActiveTab(idx)}
                className={cls(
                  "px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.08em] transition-[background-color,color,box-shadow] duration-300 cursor-pointer flex items-center gap-1.5",
                  activeTab === idx
                    ? "bg-foreground text-background shadow-md"
                    : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
                )}
              >
                <span className="opacity-50 font-mono">{num}</span>
                <span>{shortName}</span>
              </button>
            );
          })}
        </div>

        {/* Editorial Feature Showcase Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab === "all" ? "all" : `tab-${activeTab}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-10 md:gap-16"
          >
            {visibleFeatures.map(({ feature, realIndex }) => {
              const isEven = realIndex % 2 === 0;
              const tags = getFeatureTags(feature);
              const isMuted = mutedStates[realIndex] ?? true;

              const numStr = (realIndex + 1).toString().padStart(2, "0");

              return (
                <div
                  key={feature.title}
                  className="group relative card rounded p-6 md:p-8 lg:p-10 transition-colors duration-500 [contain:layout_style]"
                >
                  <div
                    className={cls(
                      "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center",
                      !isEven && "lg:grid-flow-dense"
                    )}
                  >
                    {/* Media Container (7 cols) */}
                    <div
                      className={cls(
                        "lg:col-span-7 relative overflow-hidden isolate [contain:layout_paint] card rounded aspect-[16/10] md:aspect-[16/9] group/media",
                        !isEven && "lg:col-start-6"
                      )}
                    >
                      {feature.videoSrc ? (
                        <div className="relative w-full h-full">
                          <FeatureVideo src={feature.videoSrc} isMuted={isMuted} />
                          {/* Audio Control Pill */}
                          <button
                            onClick={() => toggleMute(realIndex)}
                            className="absolute bottom-4 right-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 text-xs font-mono tracking-wider transition-[background-color,color,opacity] duration-300 cursor-pointer"
                            aria-label={isMuted ? "Unmute video" : "Mute video"}
                          >
                            {isMuted ? (
                              <>
                                <VolumeX className="w-3.5 h-3.5" />
                                <span className="uppercase text-[10px]">MUTED</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5 text-accent" />
                                <span className="uppercase text-[10px]">SOUND ON</span>
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        <ImageOrVideo
                          imageSrc={feature.imageSrc}
                          videoSrc={feature.videoSrc}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/media:scale-[1.03]"
                        />
                      )}

                      {/* Scrim Overlay */}
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                      {/* Bottom Corner Tag */}
                      <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center gap-2 text-white/80 text-xs font-mono font-medium tracking-[0.14em] uppercase">
                        <span>PARIS & MILAN STUDIO</span>
                      </div>
                    </div>

                    {/* Content Editorial Container (5 cols) */}
                    <div
                      className={cls(
                        "lg:col-span-5 flex flex-col gap-6",
                        !isEven && "lg:col-start-1"
                      )}
                    >
                      {/* Number Identifier */}
                      <div className="flex items-center justify-between">
                        <span className="text-4xl md:text-5xl font-light font-mono tracking-tight text-foreground/30 group-hover:text-foreground/60 transition-colors duration-500">
                          {numStr}
                        </span>
                        <div className="p-2 card rounded-full text-foreground/60">
                          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>

                      {/* Title & Description */}
                      <div className="flex flex-col gap-3">
                        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] uppercase leading-[1.15]">
                          {feature.title}
                        </h3>
                        <p className="text-base font-normal text-foreground/75 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>

                      {/* Capability Tags */}
                      <div className="flex flex-col gap-2.5 pt-4 border-t border-foreground/10">
                        <span className="text-xs font-mono font-medium uppercase tracking-[0.14em] text-foreground/55">
                          PRODUCTION SCOPE
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {tags.map((t) => (
                            <span
                              key={t}
                              className="px-3 py-1 card rounded-full text-xs font-mono tracking-[0.06em] uppercase text-foreground/80"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Optional Call To Action */}
        {ctaButton && (
          <ScrollReveal variant="slide-up" delay={0.2} className="flex justify-center pt-4">
            <a
              href={ctaButton.href}
              className="group flex items-center gap-3 text-primary-cta-text rounded-full pl-4 pr-7 py-3.5 primary-button transition-all duration-300 shadow-xl"
            >
              {ctaButton.avatarSrc && (
                <div className="flex items-center">
                  <div className="card p-px rounded-full transition-transform duration-500 ease-out group-hover:-rotate-6">
                    <img
                      src={ctaButton.avatarSrc}
                      className="w-9 h-9 rounded-full object-cover"
                      alt=""
                    />
                  </div>
                  <div className="grid grid-cols-[0fr] group-hover:grid-cols-[1fr] transition-all duration-500 ease-out">
                    <div className="overflow-hidden flex items-center">
                      <span className="text-primary-cta-text text-sm font-semibold mx-2 transition-transform duration-500 ease-out -translate-x-3 group-hover:translate-x-0">
                        +
                      </span>
                      <div className="card p-px rounded-full shrink-0 transition-transform duration-500 ease-out -translate-x-5 group-hover:translate-x-0 group-hover:rotate-6">
                        <span className="w-9 h-9 rounded-full flex items-center justify-center">
                          <span className="text-foreground text-xs font-bold">
                            {ctaButton.avatarLabel || "You"}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <span className="text-base font-semibold tracking-wider uppercase whitespace-nowrap">
                {ctaButton.text}
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};

export default FeaturesBentoGridCta;
