export type ExpertiseGroup = {
  id: string;
  title: string;
  summary: string;
  items: string[];
};

export const expertise: ExpertiseGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    summary:
      "Where I spend most of my time. Building accessible, responsive and performant interfaces.",
    items: [
      "React",
      "Next.js (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "Redux Toolkit",
      "React Native",
      "Framer Motion",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    summary:
      "Server-side work in Node and growing practice in Go and Java.",
    items: [
      "Node.js",
      "Express",
      "Nest.js",
      "GraphQL (Apollo)",
      "REST",
      "Java (Spring fundamentals)",
      "Go + Gin (learning)",
    ],
  },
  {
    id: "data",
    title: "Data & Persistence",
    summary: "Modeling data for real-world products, both relational and document.",
    items: ["PostgreSQL", "MongoDB", "SQL", "Supabase", "Firebase"],
  },
  {
    id: "quality",
    title: "Testing & Quality",
    summary:
      "I treat tests as a design tool they shape better code, not just verify it.",
    items: [
      "Jest",
      "React Testing Library",
      "Cypress",
      "Code review",
      "Accessibility (WCAG)",
    ],
  },
  {
    id: "devops",
    title: "DevOps & Workflow",
    summary:
      "Enough ops to ship, observe and iterate on real environments.",
    items: [
      "Git / GitHub",
      "GitHub Actions",
      "Docker",
      "Kubernetes (learning)",
      "ArgoCD (learning)",
      "AWS basics",
    ],
  },
];

export type LearningArea = {
  title: string;
  summary: string;
  stage: "exploring" | "practicing" | "building";
};

export const learning: LearningArea[] = [
  {
    title: "Go & Gin",
    summary:
      "Building HTTP services to understand idiomatic Go, error handling, concurrency, project layout.",
    stage: "building",
  },
  {
    title: "Kubernetes & ArgoCD",
    summary:
      "GitOps workflows, deployment strategies and cluster basics against real manifests.",
    stage: "practicing",
  },
  {
    title: "AI-assisted development",
    summary:
      "Using and evaluating LLM tooling as a day-to-day pair, prompting, reviewing output, knowing when not to trust it.",
    stage: "building",
  },
  {
    title: "Python & data analytics",
    summary:
      "Pandas, notebooks and exploratory analysis to broaden my toolkit beyond web.",
    stage: "exploring",
  },
];
