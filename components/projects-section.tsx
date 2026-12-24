import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type {
  featuredProject as featuredProjectContent,
  projects as projectsContent,
} from "@/lib/content";

type FeaturedProject = typeof featuredProjectContent;
type Project = (typeof projectsContent)[number];

function TechBadges({ tech }: { tech: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <Badge key={t} variant="outline" className="text-xs font-mono">
          {t}
        </Badge>
      ))}
    </div>
  );
}

function ExternalLink({
  href,
  label,
  variant,
  className,
}: {
  href: string;
  label: string;
  variant?: "default" | "outline";
  className?: string;
}) {
  return (
    <Button asChild variant={variant} className={className}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {label} <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
    </Button>
  );
}

// Capture du projet dans un cadre de navigateur ; un clic ouvre le site.
function BrowserPreview({
  preview,
  href,
}: {
  preview: FeaturedProject["preview"];
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-lg border border-border bg-muted/40 transition-colors hover:border-foreground/30"
    >
      <div className="flex items-center gap-3 px-3 py-2 border-b border-border">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
          <span className="size-2.5 rounded-full bg-muted-foreground/30" />
        </div>
        <span className="flex-1 truncate rounded-md bg-background px-3 py-0.5 text-center text-xs font-mono text-muted-foreground">
          {preview.url}
        </span>
        <span className="w-[42px]" aria-hidden="true" />
      </div>
      <Image
        src={preview.src}
        alt={preview.alt}
        placeholder="blur"
        sizes="(min-width: 768px) 704px, 100vw"
        quality={85}
        className="w-full h-auto transition-opacity group-hover:opacity-90"
      />
    </a>
  );
}

// Carte dédiée au projet principal : plus de place pour le contexte et les fonctionnalités.
function FeaturedProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="rounded-xl border border-border bg-card p-6 sm:p-8 flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Projet principal
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
            {project.name}
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground">
            {project.tagline}
          </p>
        </div>
        <Badge variant="secondary">{project.status}</Badge>
      </div>

      {project.preview && (
        <BrowserPreview preview={project.preview} href={project.links[0].href} />
      )}

      <p className="text-sm text-muted-foreground leading-relaxed">
        {project.description}
      </p>

      <ul className="grid gap-2.5 text-sm">
        {project.features.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <Check
              className="size-4 mt-0.5 shrink-0 text-foreground"
              aria-hidden="true"
            />
            <span className="text-muted-foreground leading-relaxed">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <TechBadges tech={project.tech} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground">{project.role}</p>
        <div className="flex flex-wrap gap-2">
          {project.links.map((link) => (
            <ExternalLink key={link.href} href={link.href} label={link.label} />
          ))}
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="h-full w-full rounded-xl border border-border bg-card p-6 flex flex-col gap-4">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold tracking-tight font-mono">
          {project.name}
        </h3>
        <p className="text-xs text-muted-foreground">{project.role}</p>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
        {project.description}
      </p>
      <TechBadges tech={project.tech} />
      <ExternalLink
        href={project.link}
        label={project.linkLabel}
        variant="outline"
        className="w-full mt-2"
      />
    </article>
  );
}

// Les autres projets défilent dans un carrousel : une carte et un aperçu de la suivante sur mobile pour
// inviter à faire glisser, deux cartes à partir de sm. Les flèches n'apparaissent
// que s'il y a plus de projets que de cartes visibles.
function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const scrollable = projects.length > 2;

  return (
    <Carousel opts={{ align: "start", loop: scrollable }} className="w-full">
      <CarouselContent className="-ml-4 sm:-ml-6">
        {projects.map((project) => (
          <CarouselItem
            key={project.name}
            className="pl-4 sm:pl-6 basis-[85%] sm:basis-1/2 flex"
          >
            <ProjectCard project={project} />
          </CarouselItem>
        ))}
      </CarouselContent>
      {scrollable && (
        <>
          <CarouselPrevious className="-left-12 hidden md:flex" />
          <CarouselNext className="-right-12 hidden md:flex" />
        </>
      )}
    </Carousel>
  );
}

export function ProjectsSection({
  featured,
  projects,
}: {
  featured: FeaturedProject;
  projects: Project[];
}) {
  return (
    <div className="flex flex-col gap-6">
      <Reveal delay={100}>
        <FeaturedProjectCard project={featured} />
      </Reveal>
      {projects.length > 0 && (
        <Reveal>
          <ProjectsCarousel projects={projects} />
        </Reveal>
      )}
    </div>
  );
}
