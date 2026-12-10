import { Compass } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { learning } from "@/lib/data/expertise";

const stageLabel: Record<string, string> = {
  exploring: "Exploring",
  practicing: "Practicing",
  building: "Building with",
};

export function Learning() {
  return (
    <section id="learning" className="py-15 md:py-15">
      <Container>
        <SectionHeading
          eyebrow="Beyond the day job"
          title="What I’m learning next."
          description="Clearly labeled by stage, so there’s no confusion about what I’ve shipped versus what I’m actively studying."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {learning.map((area) => (
            <article
              key={area.title}
              className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background text-accent">
                  <Compass size={18} />
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                  {stageLabel[area.stage]}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight md:text-xl">
                {area.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {area.summary}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
