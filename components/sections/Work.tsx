import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featuredProjects, earlierProjects } from "@/lib/data/projects";
import type { Project } from "@/lib/data/projects";

export function Work() {
  return (
    <section id="work" className="py-15 md:py-15">
      <Container>
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects I’ve shaped end-to-end."
          description="Real products with real constraints problem, decisions, outcomes. Earlier sandbox projects are below for context."
        />

        <div className="mt-14 grid gap-6">
          {featuredProjects.map((p, i) => (
            <FeaturedCard key={p.slug} project={p} reverse={i % 2 === 1} />
          ))}
        </div>

        <EarlierWork />
      </Container>
    </section>
  );
}

function FeaturedCard({
  project,
  reverse,
}: {
  project: Project;
  reverse: boolean;
}) {
  return (
    <article
      className={`group relative grid overflow-hidden rounded-[32px] border border-border bg-surface transition-colors hover:border-border-strong md:grid-cols-2 ${
        reverse ? "md:[&>div:first-child]:order-2" : ""
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-auto md:min-h-[420px]">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(min-width: 200px) 50vw, 100vw"
          className=" transition-transform duration-700 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-background/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-muted backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {project.year}
        </span>
      </div>

      <div className="flex flex-col justify-between gap-6 p-7 md:p-10">
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {project.title}
          </h3>
          <p className="text-sm text-accent md:text-base">{project.tagline}</p>
          <p className="text-sm leading-relaxed text-muted md:text-base">
            {project.description}
          </p>

          {project.problem && (
            <div className="rounded-2xl border border-border bg-background/60 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Problem
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                {project.problem}
              </p>
            </div>
          )}

          {project.outcomes && project.outcomes.length > 0 && (
            <ul className="space-y-1.5 text-sm text-muted">
              {project.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2">
                  <span
                    aria-hidden
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                  />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-5">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li
                key={s}
                className="rounded-full border border-border bg-background px-3 py-1 font-mono text-[11px] text-muted"
              >
                {s}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent-strong"
              >
                Live site
                <ArrowUpRight size={14} />
              </a>
            )}
            {project.sourceUrl && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong px-4 py-2 text-sm font-medium hover:border-accent hover:text-accent"
              >
                <Github size={14} />
                Source
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function EarlierWork() {
  return (
    <div className="mt-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
          Earlier work
        </h3>
        <p className="max-w-md text-right text-sm text-muted">
          Where I started. Small, honest projects from bootcamp and
          self-learning days.
        </p>
      </div>
      <ul className="grid gap-3">
        {earlierProjects.map((p) => (
          <li key={p.slug}>
            <div className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 rounded-2xl border border-border bg-surface/60 px-5 py-4 transition-colors hover:border-border-strong">
              <span className="font-mono text-xs text-muted">{p.year}</span>
              <div className="flex min-w-0 flex-col gap-1 md:flex-row md:items-baseline md:gap-4">
                <span className="truncate font-medium">{p.title}</span>
                <span className="truncate text-sm text-muted">{p.tagline}</span>
              </div>
              <div className="flex items-center gap-2">
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted hover:border-accent hover:text-accent"
                    aria-label={`${p.title} live site`}
                  >
                    <ArrowUpRight size={14} />
                  </a>
                )}
                {p.sourceUrl && (
                  <a
                    href={p.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="grid h-8 w-8 place-items-center rounded-full border border-border text-muted hover:border-accent hover:text-accent"
                    aria-label={`${p.title} source code`}
                  >
                    <Github size={14} />
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
