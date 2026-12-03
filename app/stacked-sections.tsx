"use client";
import { Children, ReactNode, RefObject, createRef, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

const SPRING = { stiffness: 140, damping: 30, mass: 0.4 };

/**
 * Stacks its children as full-screen layers: each layer pins while the next one
 * slides up and covers it. A covered layer recedes (scales down, dims, rounds).
 */
export function StackedSections({ children }: { children: ReactNode }) {
  const items = Children.toArray(children);
  const refs = useRef<RefObject<HTMLDivElement>[]>([]);
  if (refs.current.length !== items.length) {
    refs.current = items.map((_, i) => refs.current[i] ?? createRef<HTMLDivElement>());
  }
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <>{items}</>;

  return (
    <div className="stack">
      {items.map((child, i) => (
        <Layer
          key={i}
          index={i}
          selfRef={refs.current[i]}
          nextRef={refs.current[i + 1] ?? refs.current[i]}
          isLast={i === items.length - 1}
        >
          {child}
        </Layer>
      ))}
    </div>
  );
}

function Layer({
  children,
  index,
  selfRef,
  nextRef,
  isLast,
}: {
  children: ReactNode;
  index: number;
  selfRef: RefObject<HTMLDivElement>;
  nextRef: RefObject<HTMLDivElement>;
  isLast: boolean;
}) {
  const [stickyTop, setStickyTop] = useState<number | null>(null);

  // A layer taller than the viewport scrolls until its bottom is visible before
  // pinning, so none of its content is ever hidden behind the next layer.
  useEffect(() => {
    const el = selfRef.current;
    if (!el || isLast) return;
    const update = () => {
      const header =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 88;
      setStickyTop(Math.min(header, window.innerHeight - el.offsetHeight));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [selfRef, isLast]);

  // 0 → 1 as a layer's top travels from the bottom of the viewport to the top.
  const offset: ["start end", "start start"] = ["start end", "start start"];
  const enter = useSpring(useScroll({ target: selfRef, offset }).scrollYProgress, SPRING);
  const leave = useSpring(useScroll({ target: nextRef, offset }).scrollYProgress, SPRING);

  const recede = isLast ? 0 : 1;
  const scale = useTransform(leave, [0, 1], [1, 1 - 0.1 * recede]);
  const y = useTransform(leave, [0, 1], [0, -40 * recede]);
  const shade = useTransform(leave, [0, 1], [0, 0.55 * recede]);
  const topRadius = useTransform([enter, leave], (v: number[]) =>
    Math.max(index === 0 ? 0 : (1 - v[0]) * 32, v[1] * 28 * recede)
  );
  const bottomRadius = useTransform(leave, (l) => l * 28 * recede);

  return (
    <motion.div
      ref={selfRef}
      className={isLast ? "stack-layer stack-layer-last" : "stack-layer"}
      style={{
        zIndex: index + 1,
        top: isLast ? undefined : stickyTop ?? "var(--header-h)",
        scale,
        y,
        borderTopLeftRadius: topRadius,
        borderTopRightRadius: topRadius,
        borderBottomLeftRadius: bottomRadius,
        borderBottomRightRadius: bottomRadius,
      }}
    >
      {children}
      {!isLast && <motion.div aria-hidden className="stack-shade" style={{ opacity: shade }} />}
    </motion.div>
  );
}
