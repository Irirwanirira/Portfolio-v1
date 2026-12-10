import Link from "next/link";
import { Github, Linkedin, Twitter } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-accent-foreground font-mono text-sm">
            J
          </span>
          <p className="text-sm text-muted">
            © {year} {site.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <IconLink
            href={site.social.github}
            label="GitHub"
            icon={<Github size={16} />}
          />
          <IconLink
            href={site.social.linkedin}
            label="LinkedIn"
            icon={<Linkedin size={16} />}
          />
          <IconLink
            href={site.social.twitter}
            label="Twitter / X"
            icon={<Twitter size={16} />}
          />
          <Link
            href="#home"
            className="ml-4 rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted hover:border-accent hover:text-accent"
          >
            Back to top ↑
          </Link>
        </div>
      </Container>
    </footer>
  );
}

function IconLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-accent hover:text-accent"
    >
      {icon}
    </a>
  );
}
