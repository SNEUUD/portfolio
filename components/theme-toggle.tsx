"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

// Bascule clair / sombre. Les deux icônes sont rendues et la classe `dark`
// choisit celle qui s'affiche, ce qui évite tout décalage à l'hydratation.
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "light" ? "dark" : "light")}
      aria-label="Changer de thème"
      className={cn(
        "relative grid size-[46px] place-items-center rounded-full border border-border-strong text-muted-foreground transition hover:border-gold hover:text-gold",
        className
      )}
    >
      <Sun className="size-[18px] stroke-[1.5] dark:hidden" aria-hidden="true" />
      <Moon className="hidden size-[18px] stroke-[1.5] dark:block" aria-hidden="true" />
    </button>
  );
}
