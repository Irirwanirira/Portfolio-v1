export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  stack: string[];
  highlights: string[];
  current?: boolean;
};

export const experience: Experience[] = [
  {
    company: "WeCreate GmbH",
    role: "Frontend Developer",
    period: "Jul 2024 — Present",
    location: "Berlin, Germany · Remote",
    stack: ["Next.js", "TypeScript", "MUI", "Apollo GraphQL"],
    highlights: [
      "Ship new product features in close collaboration with designers; own them from Figma through to production.",
      "Integrate frontend components with GraphQL APIs and backend services; triage and resolve user-reported bugs.",
      "Enforce responsive and cross-browser quality across the product.",
      "Focus on performance and perceived loading time on the critical rendering path.",
    ],
    current: true,
  },
  {
    company: "Ireme Health",
    role: "Full-stack developer",
    period: "Feb 2025 — Present",
    location: "Kigali,  Rwanda · Hybrid",
    stack: [
      "Next.js",
      "HTML",
      "TypeScript",
      "Tailwind",
      "REST API",
      "postgresql",
    ],
    highlights: [
      "Design and develop responsive, user-friendly interfaces that make health information accessible across desktop and mobile devices.",
      "Develop frontend and backend functionality to support user interactions and health-related question submissions.",
      "Implement and maintain REST API integrations and database operations to support application functionality.",
      "Apply software development best practices, including reusable components, clean code, debugging, and testing.",
      "Continuously improve application usability, reliability, and performance based on project requirements.",
    ],
    current: true,
  },
  {
    company: "Upwork",
    role: "Freelancer",
    period: "May 2021 — Present",
    location: "Remote",
    stack: [],
    highlights: [
      "Deliver client projects end-to-end scoping, implementation and handover.",
    ],
  },
  {
    company: "Andela Technical Leadership Program",
    role: "Full-stack Mobile Engineer",
    period: "Jan 2024 — Jul 2024",
    location: "Kigali, Rwanda",
    stack: ["React Native", "Next.js", "TypeScript", "Supabase"],
    highlights: [
      "Built mobile applications in React Native and full-stack web apps with React and Node.",
      "Designed and implemented databases for efficient storage and retrieval.",
      "Delivered inside a tight Agile cadence, sprint planning, standups, retros.",
    ],
  },
  {
    company: "Code of Africa",
    role: "Full-stack Developer Intern",
    period: "Sep 2023 — Feb 2024",
    location: "Kigali, Rwanda · Hybrid",
    stack: ["React", "Redux", "Node.js", "TypeScript", "PostgreSQL"],
    highlights: [
      "Built a shift-planning app for onboarded companies to manage employees across departments.",
      "Worked in a weekly Agile loop standups, sprint planning, retros, GitHub Projects for stories and bugs.",
      "Resolved reported bugs and maintained existing codebases.",
    ],
  },
  {
    company: "Microverse",
    role: "Software Developer (Program)",
    period: "Apr 2023 — Oct 2023",
    location: "Remote",
    stack: ["JavaScript", "React", "Ruby on Rails"],
    highlights: [
      "1,000+ hours of hands-on coding across full-stack web, algorithms and data structures.",
      "Daily remote pair programming and thorough code review.",
      "Shipped projects with cross-functional distributed teams on Agile workflows.",
    ],
  },
];
