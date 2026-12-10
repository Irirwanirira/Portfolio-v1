"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { expertise } from "@/lib/data/expertise";
import { cn } from "@/lib/cn";

export function Expertise() {
  const [activeId, setActiveId] = useState(expertise[0].id);

  return (
    <section id="expertise" className="py-15 md:py-10">
      <Container>
        <SectionHeading
          eyebrow="Expertise"
          title="How I bring ideas to life."
          description="A grouped view of what I actually use day-to-day, with honest labels for what I am still learning."
        />

        <ul className="mt-14 flex flex-col gap-3">
          {expertise.map((group, idx) => {
            const isActive = group.id === activeId;
            return (
              <li key={group.id}>
                <button
                  onClick={() => setActiveId(group.id)}
                  aria-expanded={isActive}
                  className={cn(
                    "group flex w-full items-center justify-between gap-6 rounded-full border px-5 py-5 text-left transition-all duration-300 md:px-7 md:py-6",
                    isActive
                      ? "border-accent bg-accent text-accent-foreground"
                      : "border-border bg-surface hover:border-border-strong",
                  )}
                >
                  <div className="flex items-center gap-4 md:gap-6">
                    <span
                      className={cn(
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full border font-mono text-xs",
                        isActive
                          ? "border-accent-foreground/30 bg-accent-foreground/10 text-accent-foreground"
                          : "border-border bg-background text-muted",
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base font-semibold tracking-tight md:text-xl">
                      {group.title}
                    </span>
                  </div>
                  <span
                    className={cn(
                      "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-transform duration-300",
                      isActive
                        ? "rotate-90 border-accent-foreground/30 bg-accent-foreground text-accent"
                        : "border-border bg-background text-muted group-hover:text-foreground",
                    )}
                    aria-hidden
                  >
                    <ChevronRight size={16} />
                  </span>
                </button>

                {isActive && (
                  <div className="mt-3 rounded-3xl border border-border bg-surface p-6 md:p-8">
                    <p className="max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                      {group.summary}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border border-border bg-background px-3.5 py-1.5 font-mono text-xs text-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
