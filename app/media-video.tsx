type MediaVideoProps = {
  src: string;
  poster: string;
  title: string;
  caption: string;
};

export function MediaVideo({ src, poster, title, caption }: MediaVideoProps) {
  return <figure className="media-video" data-reveal>
    <video controls playsInline preload="none" poster={poster} aria-label={title}>
      <source src={src} type="video/mp4" />
      Your browser does not support embedded video.
    </video>
    <figcaption>{caption}</figcaption>
  </figure>;
}
