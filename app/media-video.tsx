"use client";

import { useEffect, useRef } from "react";

type MediaVideoProps = {
  src: string;
  poster: string;
  title: string;
  caption: string;
};

export function MediaVideo({ src, poster, title, caption }: MediaVideoProps) {
  const frameRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isVisible = false;
    let observer: IntersectionObserver | undefined;
    const stop = () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
    const start = () => {
      if (reducedMotion.matches || !isVisible) return;
      if (!video.src) {
        video.src = src;
        video.load();
      }
      void video.play().catch(() => {});
    };
    const syncMotionPreference = () => reducedMotion.matches ? stop() : start();

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        syncMotionPreference();
      }, { rootMargin: "160px 0px", threshold: 0.05 });
      observer.observe(frame);
    } else {
      isVisible = true;
      start();
    }

    reducedMotion.addEventListener("change", syncMotionPreference);
    return () => {
      observer?.disconnect();
      reducedMotion.removeEventListener("change", syncMotionPreference);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [src]);

  return <figure ref={frameRef} className="media-video media-video-background" data-reveal>
    <div className="media-video-visual" aria-hidden="true">
      <video ref={videoRef} muted autoPlay loop playsInline preload="none" poster={poster} aria-label={title} tabIndex={-1} />
      <div className="media-video-overlay" />
    </div>
    <figcaption>{caption}</figcaption>
  </figure>;
}
