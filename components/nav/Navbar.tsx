"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-background/80 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <Container className="flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold tracking-tight"
          aria-label={`${site.name} — home`}
        >
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-full bg-accent text-accent-foreground font-mono text-sm"
          >
            J
          </span>
          <span className="hidden sm:inline">{site.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border bg-surface/60 px-2 py-1.5 backdrop-blur md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-1.5 text-sm text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ButtonLink
            href={"https://drive.google.com/file/d/1LrGXFK3KiI_M3ss8y43q3YyYNW9OJGGF/view?usp=sharing"}
            variant="outline"
            size="md"
            aria-label="View CV"
          >
            Resume
          </ButtonLink>
          <ButtonLink href="#contact" variant="accent" size="md">
            Get in touch
          </ButtonLink>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </Container>

      {open && (
        <div className="md:hidden">
          <Container className="pb-6 pt-2">
            <div className="rounded-3xl border border-border bg-surface p-3">
              <nav className="flex flex-col">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-2xl px-4 py-3 text-sm text-foreground hover:bg-surface-2"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <ButtonLink
                  href={"https://drive.google.com/file/d/1LrGXFK3KiI_M3ss8y43q3YyYNW9OJGGF/view?usp=sharing"}
                  variant="outline"
                  size="md"
                  className="w-full"
                >
                  Resume
                </ButtonLink>
                <ButtonLink
                  href="#contact"
                  variant="accent"
                  size="md"
                  className="w-full"
                  onClick={() => setOpen(false)}
                >
                  Contact
                </ButtonLink>
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
