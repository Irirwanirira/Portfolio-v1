import { Star } from "lucide-react";

const items = [
  "Next.js",
  "TypeScript",
  "React",
  "GraphQL",
  "Node.js",
  "PostgreSQL",
  "React Native",
  "Tailwind",
  "Framer Motion",
  "Jest",
  "Docker",
  "Go",
];

export function Marquee() {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-border bg-background py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {doubled.map((label, i) => (
          <div key={`${label}-${i}`} className="flex items-center gap-10">
            <span className="font-mono text-sm uppercase tracking-[0.2em] text-muted">
              {label}
            </span>
            <Star size={14} className="text-accent" />
          </div>
        ))}
      </div>
    </div>
  );
}
