"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function TeamCardMotion({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const card = ref.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!card || motion.matches || !window.IntersectionObserver) return;
    const animations: Animation[] = [];
    const cancel = () => animations.forEach(animation => animation.cancel());
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      const parts = [card.firstElementChild, ...Array.from(card.lastElementChild?.children ?? [])];
      parts.forEach((part, index) => {
        if (part && typeof part.animate === "function") animations.push(part.animate([
          { opacity: 0, transform: "translateY(24px)" },
          { opacity: 1, transform: "translateY(0)" }
        ], { duration: 650, delay: index * 85, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }));
      });
      observer.disconnect();
    }, { threshold: .12 });
    observer.observe(card);
    const stop = () => { if (motion.matches) { observer.disconnect(); cancel(); } };
    motion.addEventListener("change", stop);
    card.addEventListener("focusin", cancel);
    return () => { observer.disconnect(); cancel(); motion.removeEventListener("change", stop); card.removeEventListener("focusin", cancel); };
  }, []);
  return <article ref={ref} className={className}>{children}</article>;
}
