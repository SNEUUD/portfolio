"use client";

import { useEffect, useState } from "react";
import {
  Camera,
  House,
  LayoutGrid,
  Layers,
  Mail,
  Route,
  type LucideIcon,
} from "lucide-react";
import { IrisLink } from "@/components/iris-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

export const navItems: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "accueil", label: "Accueil", icon: House },
  { id: "projets", label: "Projets", icon: LayoutGrid },
  { id: "competences", label: "Compétences", icon: Layers },
  { id: "parcours", label: "Parcours", icon: Route },
  { id: "hors-ecran", label: "Hors écran", icon: Camera },
  { id: "contact", label: "Contact", icon: Mail },
];

// Suit la section au milieu de l'écran pour allumer le bouton correspondant.
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const ids = navItems.map((item) => item.id);

// Barre de navigation : colonne fixe à gauche sur ordinateur, barre en bas sur mobile.
export function SiteRail({ initial }: { initial: string }) {
  const active = useActiveSection(ids);

  return (
    <header className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-center justify-between border-t border-border bg-card/90 px-2 backdrop-blur-md md:inset-y-0 md:right-auto md:h-auto md:w-[var(--rail-w)] md:flex-col md:justify-start md:border-r md:border-t-0 md:bg-card md:px-0 md:py-5">
      <IrisLink
        href="#accueil"
        aria-label="Retour en haut"
        className="hidden size-[42px] place-items-center rounded-full bg-foreground font-serif text-lg text-background transition hover:scale-105 md:grid"
      >
        {initial}
      </IrisLink>

      <nav aria-label="Sections" className="flex-1 md:mt-9 md:flex-none">
        <ul className="flex items-center justify-around gap-1 md:flex-col md:gap-1.5">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <IrisLink
                  href={`#${id}`}
                  aria-label={label}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative grid size-[42px] place-items-center rounded-full border border-transparent transition duration-300 md:size-[46px]",
                    isActive
                      ? "border-gold bg-gold text-gold-foreground"
                      : "text-muted-foreground hover:border-border-strong hover:text-foreground"
                  )}
                >
                  <Icon className="size-[18px] stroke-[1.5]" aria-hidden="true" />
                  <span className="pointer-events-none absolute left-[60px] top-1/2 hidden -translate-x-1.5 -translate-y-1/2 whitespace-nowrap rounded-md border border-border bg-muted px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-foreground opacity-0 transition duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 md:block">
                    {label}
                  </span>
                </IrisLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <ThemeToggle className="size-[42px] shrink-0 md:mt-auto md:size-[46px]" />
    </header>
  );
}
