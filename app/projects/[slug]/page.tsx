import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Pill } from "@/components/ui/Pill";
import { Navbar } from "@/components/nav/Navbar";
import { Footer } from "@/components/sections/Footer";
import { projects } from "@/lib/data/projects";
import { site } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `${site.url}/projects/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.tagline,
      type: "article",
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-28 md:pt-36 pb-24">
        <Container>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground"
          >
            <ArrowLeft size={14} />
            Back to work
          </Link>

          <header className="mt-8 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <Pill variant="outline">{project.year}</Pill>
              <Pill variant="accent">
                {project.tier === "flagship" ? "Case study" : "Earlier work"}
              </Pill>
            </div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
              {project.title}
            </h1>
            <p className="max-w-2xl text-pretty text-lg text-accent">
              {project.tagline}
            </p>
            <p className="max-w-2xl text-pretty text-muted">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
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
          </header>

          <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-[28px] border border-border bg-surface">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_2fr]">
            <aside className="space-y-6">
              <MetaBlock label="Role" value={project.role ?? "—"} />
              <MetaBlock label="Year" value={String(project.year)} />
              <MetaBlock
                label="Stack"
                value={
                  <ul className="flex flex-wrap gap-1.5">
                    {project.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                }
              />
            </aside>

            <div className="space-y-10">
              <Block title="The problem" text={project.problem} />
              <ListBlock title="Key decisions" items={project.decisions} />
              <ListBlock title="Challenges" items={project.challenges} />
              <ListBlock title="Outcomes" items={project.outcomes} />
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

function MetaBlock({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
        {label}
      </p>
      <div className="mt-2 text-sm">{value}</div>
    </div>
  );
}

function Block({ title, text }: { title: string; text?: string }) {
  if (!text) return null;
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
        {title}
      </h2>
      <p className="mt-3 text-pretty text-muted">{text}</p>
    </section>
  );
}

function ListBlock({ title, items }: { title: string; items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <section>
      <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
        {title}
      </h2>
      <ul className="mt-3 space-y-2 text-muted">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-2">
            <span
              aria-hidden
              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
            />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
