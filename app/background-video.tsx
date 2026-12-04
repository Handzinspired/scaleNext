export function BackgroundVideo({ src, className = "ambient-video" }: { src: string; className?: string }) {
  return (
    <video className={className} autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} preload="metadata">
      <source src={src} type="video/mp4" />
    </video>
  );
}
