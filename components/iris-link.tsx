"use client";

import type { ComponentProps } from "react";

const DURATION = 560;
let switching = false;

// Navigue vers une section de la page avec la transition « iris » : un cercle doré
// part de l'élément cliqué, couvre l'écran, la page saute à la section, puis le
// cercle se referme. Sans animation (préférence système), le saut est direct.
export function irisNavigate(id: string, origin?: HTMLElement | null) {
  const target = document.getElementById(id);
  if (!target) return;

  const jump = () => {
    target.scrollIntoView({ behavior: "instant", block: "start" });
    target.focus({ preventScroll: true });
    history.replaceState(null, "", `#${id}`);
  };

  const overlay = document.getElementById("iris-overlay");
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (!overlay || reduceMotion) {
    jump();
    return;
  }
  if (switching) return;
  switching = true;

  const rect = origin?.getBoundingClientRect();
  overlay.style.setProperty(
    "--ox",
    rect ? `${rect.left + rect.width / 2}px` : "50%"
  );
  overlay.style.setProperty(
    "--oy",
    rect ? `${rect.top + rect.height / 2}px` : "50%"
  );
  overlay.dataset.state = "closing";

  window.setTimeout(() => {
    jump();
    requestAnimationFrame(() => {
      overlay.dataset.state = "open";
      window.setTimeout(() => {
        switching = false;
      }, DURATION);
    });
  }, DURATION);
}

// Lien d'ancre (#section) qui passe par la transition iris. Sans JS, c'est un lien normal.
export function IrisLink({
  href,
  onClick,
  ...props
}: ComponentProps<"a"> & { href: `#${string}` }) {
  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        irisNavigate(href.slice(1), e.currentTarget);
      }}
      {...props}
    />
  );
}

export function IrisOverlay() {
  return <div id="iris-overlay" className="iris-overlay" aria-hidden="true" />;
}
