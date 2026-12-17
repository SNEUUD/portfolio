import { Code2, Container, Monitor, Server, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "Front-end": Monitor,
  "Back-end": Server,
  "Infra & DevOps": Container,
};

// Une carte par catégorie, puis un bandeau qui fait défiler toutes les technologies.
export function SkillsSection({
  skillsByCategory,
}: {
  skillsByCategory: { category: string; skills: string[] }[];
}) {
  const allSkills = skillsByCategory.flatMap(({ skills }) => skills);

  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {skillsByCategory.map(({ category, skills }) => {
          const Icon = icons[category] ?? Code2;
          return (
            <div
              key={category}
              className="rounded-[14px] border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-gold"
            >
              <Icon className="size-5 stroke-[1.5] text-gold" aria-hidden="true" />
              <h3 className="mt-4 text-sm font-bold">{category}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border-strong px-2.5 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-border py-4 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {allSkills.map((skill) => (
                <span
                  key={skill}
                  className="flex items-center gap-8 pr-8 font-mono text-xs uppercase tracking-[0.18em] text-faint"
                >
                  {skill}
                  <span className="size-1 rounded-full bg-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
