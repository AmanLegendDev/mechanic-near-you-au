export default function BookingVideo({ src, className = "" }) {
  if (!src) return null;

  const isBunnyStream = src.includes("player.mediadelivery.net/embed/");

  if (isBunnyStream) {
    return (
      <iframe
        src={src}
        title="Customer vehicle video"
        loading="lazy"
        allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
        allowFullScreen
        className={className}
      />
    );
  }

  return (
    <video controls preload="metadata" playsInline className={className}>
      <source src={src} />
      Your browser does not support video playback.
    </video>
  );
}
