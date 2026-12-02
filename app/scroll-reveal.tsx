"use client";
import { useEffect } from "react";
export function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    root.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    const observe = (container: ParentNode) => {
      if (container instanceof HTMLElement && container.matches("[data-reveal]")) observer.observe(container);
      container.querySelectorAll<HTMLElement>("[data-reveal]").forEach((target) => observer.observe(target));
    };
    observe(document);
    const routeObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => mutation.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) observe(node);
      }));
    });
    routeObserver.observe(document.body, { childList: true, subtree: true });
    return () => {
      routeObserver.disconnect();
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);
  return null;
}
