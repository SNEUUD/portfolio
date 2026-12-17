"use client";

import { useState } from "react";
import Image from "next/image";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { ArrowUpRight, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { monoLabel, pillSolid } from "@/lib/styles";
import type {
  featuredProject as featuredProjectContent,
  projects as projectsContent,
} from "@/lib/content";

type FeaturedProject = typeof featuredProjectContent;
type Project = (typeof projectsContent)[number];

// Forme commune au projet principal et aux autres, pour les cartes et le panneau de détail.
interface Item {
  id: string;
  number: string;
  category: string;
  name: string;
  tagline: string;
  description: string;
  status?: string;
  role: string;
  tech: string[];
  features?: string[];
  links: { label: string; href: string }[];
  preview?: FeaturedProject["preview"];
}

function toItems(featured: FeaturedProject, projects: Project[]): Item[] {
  const items: Omit<Item, "number">[] = [
    {
      id: featured.name,
      category: "Projet principal",
      name: featured.name,
      tagline: featured.tagline,
      description: featured.description,
      status: featured.status,
      role: featured.role,
      tech: featured.tech,
      features: featured.features,
      links: featured.links,
      preview: featured.preview,
    },
    ...projects.map((p) => ({
      id: p.name,
      category: p.category,
      name: p.name,
      tagline: p.tagline,
      description: p.description,
      role: p.role,
      tech: p.tech,
      links: [{ label: p.linkLabel, href: p.link }],
    })),
  ];
  return items.map((item, i) => ({
    ...item,
    number: `No. ${String(i + 1).padStart(2, "0")}`,
  }));
}

// Vignette des projets sans capture : une fenêtre de terminal avec le nom de la commande.
function TerminalThumb({ item }: { item: Item }) {
  return (
    <div className="flex h-full flex-col bg-[#0f1216] font-mono text-[#eceef1]">
      <div className="flex gap-1.5 border-b border-white/10 px-4 py-3" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
      </div>
      <div className="flex flex-1 flex-col justify-center gap-3 px-6 sm:px-8">
        <p className="text-xl sm:text-2xl">
          <span className="text-[#c9a24b]">$</span> {item.name}
          <span className="ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] animate-pulse bg-[#c9a24b] motion-reduce:animate-none" />
        </p>
        <p className="text-xs text-white/40"># {item.tech.join(" · ")}</p>
      </div>
    </div>
  );
}

function Thumb({ item, sizes }: { item: Item; sizes: string }) {
  if (item.preview) {
    return (
      <Image
        src={item.preview.src}
        alt={item.preview.alt}
        placeholder="blur"
        sizes={sizes}
        quality={85}
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-iris group-hover:scale-[1.04]"
      />
    );
  }
  return <TerminalThumb item={item} />;
}

function ProjectCard({
  item,
  featured,
  onOpen,
}: {
  item: Item;
  featured: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={cn(
        "group flex flex-col overflow-hidden rounded-[14px] border border-border bg-card text-left transition duration-300 ease-iris hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_20px_60px_rgb(0_0_0/0.25)]",
        featured && "md:col-span-2 lg:grid lg:grid-cols-[1.5fr_1fr]"
      )}
    >
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden border-b border-border bg-muted",
          featured && "lg:aspect-auto lg:h-full lg:min-h-[360px] lg:border-b-0 lg:border-r"
        )}
      >
        <Thumb
          item={item}
          sizes={featured ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm">
          {item.number}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6 lg:justify-center">
        <div className="flex items-start justify-between gap-4">
          <p className={`${monoLabel} text-emerald`}>{item.category}</p>
          <ArrowUpRight
            className="size-5 shrink-0 text-faint transition duration-300 group-hover:rotate-45 group-hover:text-gold"
            aria-hidden="true"
          />
        </div>
        <h3 className={cn("font-serif font-medium", featured ? "text-3xl sm:text-4xl" : "text-2xl")}>
          {item.name}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{item.tagline}</p>
        {featured && (
          <p className="hidden text-sm leading-relaxed text-muted-foreground lg:block">
            {item.description}
          </p>
        )}
        <p className={`${monoLabel} mt-auto pt-3 text-faint transition-colors group-hover:text-gold`}>
          Voir le détail
        </p>
      </div>
    </button>
  );
}

// Panneau latéral qui glisse depuis la droite, avec le fond flouté.
function ProjectPanel({
  item,
  open,
  onOpenChange,
}: {
  item: Item | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[65] bg-background/60 backdrop-blur-md data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content className="fixed inset-y-0 right-0 z-[66] w-full overflow-y-auto border-l border-border bg-card p-6 shadow-2xl outline-none duration-500 data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right sm:max-w-xl sm:p-10">
          {item && (
            <>
              <DialogPrimitive.Close
                aria-label="Fermer"
                className="sticky top-0 z-10 float-right -mr-2 -mt-2 grid size-10 place-items-center rounded-full border border-border-strong bg-card text-muted-foreground transition hover:border-gold hover:text-gold"
              >
                <X className="size-4" />
              </DialogPrimitive.Close>

              <div className="group mt-12 aspect-[16/10] overflow-hidden rounded-[14px] border border-border bg-muted">
                <Thumb item={item} sizes="(min-width: 640px) 496px, 100vw" />
              </div>

              <p className={`${monoLabel} mt-8 text-gold`}>{item.category}</p>
              <DialogPrimitive.Title className="mt-2 font-serif text-3xl font-medium sm:text-4xl">
                {item.name}
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-2 text-muted-foreground">
                {item.tagline}
              </DialogPrimitive.Description>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 text-sm">
                {item.status && (
                  <div>
                    <dt className={`${monoLabel} text-[10px] text-faint`}>Statut</dt>
                    <dd className="mt-1.5">{item.status}</dd>
                  </div>
                )}
                <div className={item.status ? "" : "col-span-2"}>
                  <dt className={`${monoLabel} text-[10px] text-faint`}>Rôle</dt>
                  <dd className="mt-1.5">{item.role}</dd>
                </div>
                <div className="col-span-2">
                  <dt className={`${monoLabel} text-[10px] text-faint`}>Stack</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {item.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border-strong px-2.5 py-1 font-mono text-xs text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <p className="mt-6 leading-relaxed text-muted-foreground">{item.description}</p>

              {item.features && (
                <ul className="mt-6 grid gap-3 text-sm">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                      <span className="leading-relaxed text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-10 flex flex-wrap gap-3">
                {item.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={pillSolid}
                  >
                    {link.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

// Cartes numérotées ; un clic ouvre le détail du projet dans le panneau latéral.
export function ProjectsSection({
  featured,
  projects,
}: {
  featured: FeaturedProject;
  projects: Project[];
}) {
  const items = toItems(featured, projects);
  // Le projet affiché reste en place pendant l'animation de fermeture du panneau.
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const current = items.find((item) => item.id === selectedId) ?? null;

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {items.map((item, i) => (
          <ProjectCard
            key={item.id}
            item={item}
            featured={i === 0}
            onOpen={() => {
              setSelectedId(item.id);
              setOpen(true);
            }}
          />
        ))}
      </div>
      <ProjectPanel item={current} open={open} onOpenChange={setOpen} />
    </>
  );
}
