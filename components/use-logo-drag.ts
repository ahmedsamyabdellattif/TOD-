"use client";
import { useEffect, useRef, type HTMLAttributes } from "react";

/** Native horizontal scrolling with a seamless automatic loop, Home only. */
export function useLogoDrag(enabled: boolean, paused: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useRef({ paused, hovered: false, focused: false, dragging: false, lastX: 0, resumeAt: 0 });
  useEffect(() => { state.current.paused = paused; }, [paused]);
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    const set = el.querySelector<HTMLElement>(".client-set");
    if (!set) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let width = set.offsetWidth, frame = 0, last = 0, fractional = 0;
    el.scrollLeft = width;
    const loop = () => {
      if (!width) return;
      if (el.scrollLeft < width / 2) el.scrollLeft += width;
      else if (el.scrollLeft >= width * 2) el.scrollLeft -= width;
    };
    const resize = new ResizeObserver(() => {
      const next = set.offsetWidth;
      if (next && width && next !== width) el.scrollLeft = (el.scrollLeft / width) * next;
      width = next;
    });
    resize.observe(set);
    const tick = (time: number) => {
      const elapsed = last ? Math.min(time - last, 50) : 0; last = time;
      const s = state.current;
      if (!s.paused && !s.hovered && !s.focused && !s.dragging && time >= s.resumeAt && !reduced.matches && !document.hidden) {
        fractional += elapsed * 0.035;
        const pixels = Math.floor(fractional);
        if (pixels) { el.scrollLeft += pixels; fractional -= pixels; loop(); }
      }
      frame = requestAnimationFrame(tick);
    };
    el.addEventListener("scroll", loop, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); el.removeEventListener("scroll", loop); };
  }, [enabled]);
  const release = () => { state.current.dragging = false; state.current.resumeAt = performance.now() + 1800; };
  const handlers: HTMLAttributes<HTMLDivElement> = enabled ? {
    onMouseEnter: () => { state.current.hovered = true; },
    onMouseLeave: () => { state.current.hovered = false; },
    onFocus: e => { state.current.focused = e.currentTarget.matches(":focus-visible"); },
    onBlur: () => { state.current.focused = false; },
    onPointerDown: e => {
      state.current.dragging = true; state.current.lastX = e.clientX; state.current.focused = false;
      if (e.pointerType === "mouse") { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); }
    },
    onPointerMove: e => {
      if (state.current.dragging && e.pointerType === "mouse") {
        e.currentTarget.scrollLeft -= e.clientX - state.current.lastX;
        state.current.lastX = e.clientX;
      }
    },
    onPointerUp: release, onPointerCancel: release, onLostPointerCapture: release,
    onTouchMove: () => { state.current.resumeAt = performance.now() + 1800; },
    onWheel: () => { state.current.resumeAt = performance.now() + 1800; },
    onDragStart: e => e.preventDefault(),
    onKeyDown: e => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault(); state.current.focused = true;
        e.currentTarget.scrollLeft += (e.key === "ArrowLeft" ? -1 : 1) * e.currentTarget.clientWidth / 2;
      }
    },
  } : {};
  return { ref, handlers };
}
