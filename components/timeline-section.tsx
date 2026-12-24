import { Briefcase } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { timeline } from "@/lib/content";

export function TimelineSection({
  timelineData,
}: {
  timelineData: typeof timeline;
}) {
  return (
    <div className="relative">
      <Separator
        orientation="vertical"
        className="bg-border absolute left-2 top-4 h-full"
      />
      {timelineData.map((entry, index) => (
        <Reveal key={index} className="relative mb-10 pl-8">
          <div className="bg-foreground absolute left-0 top-3.5 flex size-4 items-center justify-center rounded-full z-10" />
          <h4 className="text-sm text-muted-foreground tracking-tight mb-1 pl-3">
            {entry.date}
          </h4>
          <h3 className="py-1 text-lg font-semibold tracking-tight pl-3">
            {entry.title}
          </h3>
          <Card className="my-3 border-none shadow-none">
            <CardContent className="px-3">
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {entry.content}
              </p>
              {entry.work && (
                <div className="mt-4 rounded-lg border border-border p-4">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                    <Briefcase
                      className="size-4 shrink-0 text-foreground"
                      aria-hidden="true"
                    />
                    <span className="font-semibold text-foreground">
                      {entry.work.role}
                    </span>
                    <span className="text-muted-foreground">
                      chez{" "}
                      <a
                        href={entry.work.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-foreground"
                      >
                        {entry.work.company}
                      </a>{" "}
                      · Alternance
                    </span>
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {entry.work.summary}
                  </p>
                  <ul className="mt-3 grid gap-1.5 text-sm text-muted-foreground leading-relaxed">
                    {entry.work.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span
                          className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  {entry.work.tech.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {entry.work.tech.map((t) => (
                        <Badge
                          key={t}
                          variant="outline"
                          className="text-xs font-mono"
                        >
                          {t}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}
