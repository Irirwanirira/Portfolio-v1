import { ArrowUpRight, EyeIcon, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ContactForm } from "./ContactForm";
import { site } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col gap-10">
            <SectionHeading
              eyebrow="Contact"
              title={<>Let’s build something that matters.</>}
              description={
                <>
                  Open to full-stack roles.
                  Fastest reply is email or drop a message below.
                </>
              }
            />

            <ul className="flex flex-col gap-3">
              <ContactRow
                icon={<Mail size={16} />}
                label="Email"
                value={site.email}
                href={`mailto:${site.email}`}
              />
              <ContactRow
                icon={<Linkedin size={16} />}
                label="LinkedIn"
                value="joseph-irirwanirira"
                href={site.social.linkedin}
                external
              />
              <ContactRow
                icon={<Github size={16} />}
                label="GitHub"
                value="Irirwanirira"
                href={site.social.github}
                external
              />
              <ContactRow
                icon={<MapPin size={16} />}
                label="Based"
                value={site.location}
              />
            </ul>

            <div className="flex flex-wrap gap-3">
              <ButtonLink
                href={`mailto:${site.email}`}
                variant="accent"
                size="lg"
                external
              >
                Email me
                <ArrowUpRight size={16} />
              </ButtonLink>
              <ButtonLink
                href={"https://drive.google.com/file/d/1LrGXFK3KiI_M3ss8y43q3YyYNW9OJGGF/view?usp=sharing"}
                variant="outline"
                size="lg"
                external
              >
                <EyeIcon size={16} />
               View CV
              </ButtonLink>
            </div>
          </div>

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border bg-background text-accent">
        {icon}
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          {label}
        </span>
        <span className="truncate text-sm text-foreground">{value}</span>
      </span>
      {href && (
        <span className="ml-auto text-muted">
          <ArrowUpRight size={14} />
        </span>
      )}
    </>
  );

  const className =
    "flex items-center gap-4 rounded-2xl border border-border bg-surface px-4 py-3 transition-colors hover:border-border-strong";

  if (href) {
    return (
      <li>
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer noopener" : undefined}
          className={className}
        >
          {inner}
        </a>
      </li>
    );
  }
  return <li className={className}>{inner}</li>;
}
