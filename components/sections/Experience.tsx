import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-15 md:py-15">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Where I’ve shipped."
          description="Three years across product teams, agencies and programs — remote and in-person."
        />

        <ol className="relative mt-14 space-y-6 border-l border-border pl-6 md:pl-10">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span
                aria-hidden
                className={`absolute -left-[33px] top-6 grid h-4 w-4 place-items-center rounded-full border md:-left-[45px] ${
                  job.current
                    ? "border-accent bg-accent"
                    : "border-border-strong bg-background"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    job.current ? "bg-accent-foreground" : "bg-muted"
                  }`}
                />
              </span>

              <article className="rounded-3xl border border-border bg-surface p-6 md:p-8">
                <header className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight md:text-xl">
                      {job.role}
                      <span className="text-muted"> · {job.company}</span>
                    </h3>
                    <p className="mt-1 text-sm text-muted">{job.location}</p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-2 self-start rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
                      job.current
                        ? "border-accent/40 bg-accent/10 text-accent"
                        : "border-border bg-background text-muted"
                    }`}
                  >
                    {job.current && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                    {job.period}
                  </span>
                </header>

                <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted">
                  {job.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span
                        aria-hidden
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {job.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
