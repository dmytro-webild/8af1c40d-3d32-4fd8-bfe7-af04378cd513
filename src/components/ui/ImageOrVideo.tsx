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
  const mediaUrl = videoSrc || imageSrc;

  if (!mediaUrl) return null;

  if (videoSrc || isVideoUrl(mediaUrl)) {
    return (
      <video
        src={mediaUrl}
        aria-label={mediaUrl}
        className={cls("w-full h-full min-h-0 object-cover rounded", className)}
        autoPlay
        loop
        muted
        playsInline
      />
    );
  }

  return (
    <img
      src={mediaUrl}
      alt={mediaUrl}
      className={cls("w-full h-full min-h-0 object-cover rounded", className)}
    />
  );
};

export default ImageOrVideo;
