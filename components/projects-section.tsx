import { ArrowUpRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
    <article className="rounded-xl border border-border bg-card p-6 flex flex-col gap-4">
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

export function ProjectsSection({
  featured,
  projects,
}: {
  featured: FeaturedProject;
  projects: Project[];
}) {
  return (
    <div className="flex flex-col gap-6">
      <FeaturedProjectCard project={featured} />
      {projects.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
