export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem?: string;
  role?: string;
  stack: string[];
  decisions?: string[];
  challenges?: string[];
  outcomes?: string[];
  liveUrl?: string;
  sourceUrl?: string;
  image: string;
  featured: boolean;
  year: number;
  tier: "flagship" | "earlier";
};

export const projects: Project[] = [
  {
    slug: "ireme-life",
    title: "Ireme Life",
    tagline: "A trusted health-information platform for everyday Rwandans.",
    description:
      "Ireme Life is an online platform that connects users to verified health information. Patients can submit questions that are reviewed and answered by licensed health practitioners, and read curated health posts organized by condition.",
    problem:
      "Reliable, locally relevant health information is hard to find in Rwanda. Patients often turn to unverified sources and arrive at clinics with misinformation. Practitioners wanted a single channel to answer common questions at scale.",
    role: "Full-stack engineer — product shaping, frontend, API design and data modeling.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
    decisions: [
      "Chose Next.js App Router for server-rendered content so health articles are indexable and load fast on slow networks.",
      "Modeled questions and answers as a moderated workflow so no response reaches users without a verified practitioner approving it.",
      "Content-first UI: typographic reading experience over heavy visuals, since posts carry the value.",
    ],
    challenges: [
      "Practitioners had limited time. The answering flow had to be fast enough to fit into breaks between consultations.",
      "Content needed to be accessible on low-end devices and intermittent connections.",
    ],
    liveUrl:"https://ireme.life",
    outcomes: [
      "Delivered a working Application with end-to-end Q&A moderation and a public article feed.",
      "Reading view scores above 95 on Lighthouse mobile performance in testing.",
    ],
    image: "/images/ireme_project.jpg",
    featured: true,
    year: 2024,
    tier: "flagship",
  },

  {
    slug: "medica-app",
    title: "Medica App",
    tagline: "Mobile-first doctor appointments and consultations.",
    description:
      "MedicaApp is a mobile application that lets patients find doctors, book appointments and run consultations from their phone. It bridges the gap between first symptoms and reaching a clinic.",
    stack: ["React Native", "TypeScript", "Supabase", "Expo"],
    liveUrl: "https://www.loom.com/share/148ed8cb553a40098e20b3e5c329d510",
    sourceUrl: "",
    image: "",
    featured: false,
    year: 2023,
    tier: "earlier",
  },

  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    tagline: "MERN budgeting app with balance alerts.",
    description:
      "A user-friendly app for tracking expenses and income with alerts when expenses surpass balance.",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    liveUrl: "https://expense-tracker-ochre-ten.vercel.app/",
    sourceUrl: "", // https://github.com/Irirwanirira/expense-tracker
    image: "",
    featured: false,
    year: 2023,
    tier: "earlier",
  },

  {
    slug: "netflix-clone",
    title: "Netflix Clone",
    tagline: "Auth + TMDB-powered movie browser.",
    description:
      "A Netflix-style movie browser using TMDB with Firebase authentication and per-user profiles.",
    stack: ["React", "Firebase", "Styled Components"],
    liveUrl: "https://i-joseph-dev.netlify.app/",
    sourceUrl: "", //https://github.com/Irirwanirira/Netflix-clone
    image: "/images/project-netflix.png",
    featured: false,
    year: 2023,
    tier: "earlier",
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "flagship");
export const earlierProjects = projects.filter((p) => p.tier === "earlier");
