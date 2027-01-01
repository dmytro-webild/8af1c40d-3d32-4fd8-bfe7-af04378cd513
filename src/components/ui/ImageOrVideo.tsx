import { memo, useEffect, useRef } from "react";
import { cls } from "@/lib/utils";

interface ImageOrVideoProps {
  imageSrc?: string;
  videoSrc?: string;
  className?: string;
}

const isVideoUrl = (src?: string | null) =>
  !!src && /\.(?:mp4|webm|mov|m4v|ogv|ogg)(?:$|[?#&])/i.test(src.trim());

const ImageOrVideo = memo(({
  imageSrc,
  videoSrc,
  className = "",
}: ImageOrVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(false);
  const mediaUrl = videoSrc || imageSrc;

  const isVid = videoSrc || isVideoUrl(mediaUrl);

  useEffect(() => {
    if (!isVid) return;
    const el = videoRef.current;
    if (!el) return;

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.preload = "metadata";
          preloadObserver.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !document.hidden) {
          el.play().catch(() => undefined);
        } else {
          el.pause();
        }
      },
      { threshold: 0.15 }
    );

    const onVisibility = () => {
      if (document.hidden) {
        el.pause();
      } else if (inViewRef.current) {
        el.play().catch(() => undefined);
      }
    };

    preloadObserver.observe(el);
    observer.observe(el);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      preloadObserver.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      el.pause();
    };
  }, [isVid, mediaUrl]);

  if (!mediaUrl) return null;

  if (isVid) {
    return (
      <video
        ref={videoRef}
        src={mediaUrl}
        aria-label={mediaUrl}
        className={cls("w-full h-full min-h-0 object-cover rounded", className)}
        loop
        muted
        playsInline
        preload="none"
      />
    );
  }

  return (
    <img
      src={mediaUrl}
      alt={mediaUrl}
      loading="lazy"
      decoding="async"
      className={cls("w-full h-full min-h-0 object-cover rounded", className)}
    />
  );
});

ImageOrVideo.displayName = "ImageOrVideo";

export default ImageOrVideo;
