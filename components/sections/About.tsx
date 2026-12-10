import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const principles = [
  {
    title: "Shipping over polishing",
    body: "I favor visible progress. Small, correct, deployable changes over large half-done refactors.",
  },
  {
    title: "Boring tech, clear architecture",
    body: "Pick the dullest tool that solves the problem. The excitement should live in the product, not the stack.",
  },
  {
    title: "Performance is a feature",
    body: "Core Web Vitals, bundle size and perceived latency are part of the spec, not an afterthought.",
  },
  {
    title: "Learn out loud",
    body: "I ask questions early, write things down, and leave the codebase a little cleaner than I found it.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <SectionHeading
            eyebrow="About"
            title={
              <>
                Full-stack engineer who likes the whole
                stack enough.
              </>
            }
            description={
              <>
                I started on the frontend because that is where users feel
                the product. Three years in, I work across the stack React
                and Next.js on the client, Node and GraphQL on the server,
                PostgreSQL and MongoDB for data with ongoing practice in Go,
                Kubernetes and AI-assisted development. My current focus at
                WeCreate is shipping Next.js features inside a GraphQL
                backend, collaborating closely with designers and product.
              </>
            }
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {principles.map((p) => (
              <li
                key={p.title}
                className="rounded-3xl border border-border bg-surface p-6 transition-colors hover:border-border-strong"
              >
                <p className="text-sm font-semibold text-accent">{p.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {p.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
