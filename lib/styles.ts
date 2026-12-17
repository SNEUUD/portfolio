// Classes partagées du style « laiton » : boutons pilule et boutons ronds.
export const pillSolid =
  "inline-flex items-center justify-center gap-2.5 rounded-full border border-gold bg-gold px-6 py-3.5 text-[13px] font-bold tracking-[0.03em] text-gold-foreground transition duration-300 ease-iris hover:-translate-y-0.5 hover:bg-transparent hover:text-gold disabled:pointer-events-none disabled:opacity-60";

export const pillGhost =
  "inline-flex items-center justify-center gap-2.5 rounded-full border border-border-strong bg-transparent px-6 py-3.5 text-[13px] font-bold tracking-[0.03em] text-foreground transition duration-300 ease-iris hover:-translate-y-0.5 hover:border-gold hover:text-gold";

export const iconCircle =
  "grid size-[38px] place-items-center rounded-full border border-border-strong text-muted-foreground transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold";

// Petit libellé technique (catégorie, date, numéro).
export const monoLabel =
  "font-mono text-[11px] uppercase tracking-[0.18em]";
