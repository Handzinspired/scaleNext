"use client";
import { useEffect, useRef } from "react";
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const smallScreen = window.matchMedia("(max-width: 620px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let heroVisible = false;
    const sync = () => {
      if (!heroVisible || smallScreen.matches || reducedMotion.matches) {
        video.pause();
        video.removeAttribute("src");
        video.load();
        return;
      }
      if (!video.hasAttribute("src")) {
        video.src = "/hero-guy-typing.mp4";
        video.load();
        void video.play().catch(() => {});
      }
    };
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          heroVisible = entry.isIntersecting;
          sync();
        }, { threshold: 0.05 })
      : undefined;
    if (observer) observer.observe(video);
    else {
      heroVisible = true;
      sync();
    }
    smallScreen.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      observer?.disconnect();
      smallScreen.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, []);
  return <video ref={videoRef} className="hero-video" autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} preload="none" poster="/business-owner-shop.jpg" />;
}
