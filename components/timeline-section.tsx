import { Briefcase } from "lucide-react";
import { monoLabel } from "@/lib/styles";
import type { timeline } from "@/lib/content";

// Frise verticale : trait fin, point doré, date en police mono et titre serif.
export function TimelineSection({
  timelineData,
}: {
  timelineData: typeof timeline;
}) {
  return (
    <ol className="relative ml-1 border-l border-border-strong">
      {timelineData.map((entry, index) => (
        <li key={entry.title} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
          <span
            aria-hidden="true"
            className={
              index === 0
                ? "absolute -left-[5px] top-1 size-[9px] rounded-full bg-gold shadow-[0_0_0_5px] shadow-gold/20"
                : "absolute -left-[5px] top-1 size-[9px] rounded-full border border-gold bg-background"
            }
          />
          <p className={`${monoLabel} text-gold`}>{entry.date}</p>
          <h3 className="mt-3 max-w-3xl font-serif text-xl font-medium leading-snug sm:text-2xl">
            {entry.title}
          </h3>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            {entry.content}
          </p>

          {entry.work && (
            <div className="mt-6 max-w-2xl rounded-[14px] border border-border bg-card p-5 sm:p-6">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                <Briefcase className="size-4 shrink-0 stroke-[1.5] text-gold" aria-hidden="true" />
                <span className="font-bold">{entry.work.role}</span>
                <span className="text-muted-foreground">
                  chez{" "}
                  <a
                    href={entry.work.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold"
                  >
                    {entry.work.company}
                  </a>{" "}
                  · Alternance
                </span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {entry.work.summary}
              </p>
              <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-muted-foreground">
                {entry.work.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {highlight}
                  </li>
                ))}
              </ul>
              {entry.work.tech.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {entry.work.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border-strong px-2.5 py-1 font-mono text-xs text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
