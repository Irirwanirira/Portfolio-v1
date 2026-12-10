export const site = {
  name: "Joseph Irirwanirira",
  shortName: "Joseph I.",
  role: "Full-Stack Software Engineer",
  headline:
    "Full-stack engineer building reliable product experiences — currently shipping Next.js and GraphQL at WeCreate.",
  summary:
    "Three years of professional experience across full-stack work. I build with React, Next.js, TypeScript and Node.js, with a growing backend practice in Go and Java. I care about clean architecture, measurable performance, and shipping features users actually feel.",
  location: "Kigali, Rwanda",
  availability: "Open to remote frontend, Next.js, and full-stack roles.",
  email: "irijoseph41@gmail.com",
  phone: "+250 783 052 289",
  url: "https://josephirirwanirira.dev",
  cvPath: "/joseph-irirwanirira-cv.pdf",
  social: {
    github: "https://github.com/Irirwanirira",
    linkedin: "https://www.linkedin.com/in/joseph-irirwanirira/",
    twitter: "https://twitter.com/Iri_joseph",
  },
} as const;

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Expertise", href: "#expertise" },
  { label: "Contact", href: "#contact" },
] as const;
