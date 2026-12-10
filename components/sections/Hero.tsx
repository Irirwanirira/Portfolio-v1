import Image from "next/image";
import { ArrowUpRight, Download, EyeIcon, Github, Linkedin, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Pill } from "@/components/ui/Pill";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-20 md:pt-40 md:pb-32"
    >
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
      <div
        className="absolute -top-20 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-7">
            <Pill variant="outline" icon={<span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />}>
              Available for new work · 2026
            </Pill>

            <h1 className="text-balance font-sans text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-7xl md:leading-[1.02]">
              Hi, I’m <span className="text-accent">Joseph</span>.
              <br />
              I build reliable product experiences on the web.
            </h1>

            <p className="max-w-xl text-pretty text-base leading-relaxed text-muted md:text-lg">
              {site.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <ButtonLink href="#work" variant="accent" size="lg">
                View my work
                <ArrowUpRight size={16} />
              </ButtonLink>
              <ButtonLink
                href={"https://drive.google.com/file/d/1LrGXFK3KiI_M3ss8y43q3YyYNW9OJGGF/view?usp=sharing"}
                variant="outline"
                size="lg"
                
              >
                <EyeIcon size={16} />
                View CV
              </ButtonLink>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-accent" />
                {site.location} · Remote
              </span>
              <span className="text-border-strong">·</span>
              <a
                href={site.social.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground"
                aria-label="GitHub profile"
              >
                <Github size={14} />
                GitHub
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground"
                aria-label="LinkedIn profile"
              >
                <Linkedin size={14} />
                LinkedIn
              </a>
            </div>
          </div>

          <HeroCard />
        </div>

        <StatsRow />
      </Container>
    </section>
  );
}

function HeroCard() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="absolute -inset-4 rounded-[32px] bg-accent/10 blur-2xl" aria-hidden />
      <div className="relative overflow-hidden rounded-[28px] border border-border bg-surface shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]" />
          </div>
          <span className="font-mono text-xs text-muted">~/joseph</span>
        </div>

        <div className="relative aspect-[4/5] w-full">
          <Image
            src="/images/joseph.jpeg"
            alt="Portrait of Joseph Irirwanirira"
            fill
            priority
            sizes="(min-width: 1024px) 420px, 80vw"
            className="object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-border bg-background/70 px-4 py-3 backdrop-blur">
            <div>
              <p className="text-sm font-semibold">Joseph Irirwanirira</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Full-stack · Next.js · TypeScript
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Online
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const stats = [
  { label: "Years shipping", value: "3+" },
  { label: "Primary stack", value: "Next · TS · Node" },
  { label: "Currently at", value: "WeCreate · Berlin" },
  { label: "Based in", value: "Kigali, RW" },
];

function StatsRow() {
  return (
    <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-background px-5 py-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {s.label}
          </p>
          <p className="mt-1 text-lg font-semibold tracking-tight">{s.value}</p>
        </div>
      ))}
    </div>
  );
}
