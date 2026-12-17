import { Reveal } from "@/components/reveal";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}

// Enveloppe commune des sections : ancre de navigation, libellé doré et grand titre serif.
export function Section({ id, eyebrow, title, children }: SectionProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-0 border-t border-border py-20 outline-none sm:py-28"
    >
      <Reveal>
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h2
          id={`${id}-title`}
          className="max-w-3xl font-serif text-3xl font-medium leading-[1.12] sm:text-4xl lg:text-5xl"
        >
          {title}
        </h2>
      </Reveal>
      <Reveal delay={100} className="mt-10 sm:mt-14">
        {children}
      </Reveal>
    </section>
  );
}
