import { useEffect, useRef } from "react";
import { cls } from "@/lib/utils";

interface ImageOrVideoProps {
  imageSrc?: string;
  videoSrc?: string;
  className?: string;
}

const isVideoUrl = (src?: string | null) =>
  !!src && /\.(?:mp4|webm|mov|m4v|ogv|ogg)(?:$|[?#&])/i.test(src.trim());

const ImageOrVideo = ({
  imageSrc,
  videoSrc,
  className = "",
}: ImageOrVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaUrl = videoSrc || imageSrc;

  const isVid = videoSrc || isVideoUrl(mediaUrl);

  useEffect(() => {
    if (!isVid) return;
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => undefined);
        } else {
          el.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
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
        preload="metadata"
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
};

export default ImageOrVideo;
