"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Délai avant le déclenchement de l'animation, en ms. */
  delay?: number;
}

// Fait apparaître son contenu (fondu + léger décalage) dès qu'il entre dans le viewport.
// À placer autour de chaque carte ou étape plutôt que d'une section entière,
// pour que chacune s'anime à son tour.
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      // Dès le premier pixel : un pourcentage retarderait les blocs plus hauts que l'écran.
      { threshold: 0 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
        // Sans animation : le contenu est affiché d'emblée.
        "motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0",
        // Sans JavaScript, rien ne déclencherait l'apparition.
        "noscript:opacity-100 noscript:translate-y-0",
        className
      )}
      style={{ transitionDelay: isVisible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
