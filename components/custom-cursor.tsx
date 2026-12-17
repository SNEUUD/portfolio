"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], input, textarea, label, select";

// Curseur décoratif : un point doré et un anneau qui le suit avec un léger retard.
// Seulement avec une souris (pointeur précis) et sans préférence « réduire les animations » ;
// le curseur système reste affiché.
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring || !finePointer.matches || reduceMotion.matches) return;

    let mx = -100;
    let my = -100;
    let rx = mx;
    let ry = my;
    let scale = 1;
    let frame = 0;
    let hovering = false;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      dot.style.opacity = "1";
      ring.style.opacity = "1";
    };
    const onOver = (e: MouseEvent) => {
      hovering = !!(e.target as Element | null)?.closest?.(INTERACTIVE);
    };
    const onLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };
    const loop = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      scale += ((hovering ? 1.6 : 1) - scale) * 0.2;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="hidden motion-reduce:hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[80] size-[34px] rounded-full border border-gold opacity-0 transition-opacity duration-300"
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[80] size-1.5 rounded-full bg-gold opacity-0 transition-opacity duration-300"
      />
    </div>
  );
}
