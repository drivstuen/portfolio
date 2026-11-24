import type { Experience, StackExperience } from "@types";

export const experience: Experience[] = [
  {
    program: "Full-Stack Developer (Part-Time Rmote)",
    organization: "Trondheim kommune",
    startDate: "2026-08",
    present: true,
    detail:
      "Building and maintaining end-to-end web applications, backend APIs, and relational data models. Transitioned from full-time employment to a part-time hybrid schedule while completing engineering preparatory studies.",
  },
  {
    program: "Full-Stack Developer (Full-Time)",
    organization: "Trondheim kommune",
    startDate: "2026-06",
    endDate: "2026-08",
    detail:
      "Building and maintaining end-to-end web applications, backend APIs, and relational data models. Transitioned from full-time employment to a part-time hybrid schedule while completing engineering preparatory studies.",
  },
  {
    program: "IT Developer Apprentice (Lærling)",
    organization: "Trondheim kommune",
    startDate: "2024-06",
    endDate: "2026-06",
    detail:
      "Developed full-stack internal applications and REST APIs using TypeScript, React, Go, and SQL, culminating in passing my official trade certification exam (Fagprøve).",
  },
] as const;

export const education: Experience[] = [
  {
    program: "Preparatory Course for Engineering Education (Forkurs)",
    organization: "NTNU – Norwegian University of Science and Technology",
    startDate: "2026-08",
    present: true,
    detail:
      "Mathematics, physics, and engineering fundamentals preparing for a bachelor's degree in engineering.",
  },
  {
    program: "Trade Certificate (Fagbrev) — IT Developer",
    organization: "Trondheim kommune",
    startDate: "2026-05",
    detail:
      "Completed the practical trade certification exam (Fagprøve) by building a custom Go web server, in-memory cache, and REST API.",
  },
  {
    program: "Information Technology (VG2)",
    organization: "Tiller videregående skole",
    startDate: "2023-08",
    endDate: "2024-06",
    detail:
      "Foundational studies in software development, databases, networking, and IT infrastructure.",
  },
  {
    program: "Information Technology and media production (VG1)",
    organization: "Tiller videregående skole",
    endDate: "2023-06",
    startDate: "2022-08",
    detail:
      "Foundational studies in software development, and media production.",
  },
] as const;

export const stackGroups: StackExperience[] = [
  {
    label: "Frontend",
    items: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Material UI",
      "HeroUI",
      "shadcn/ui",
    ],
  },
  {
    label: "Backend & Data",
    items: ["Go", "Node.js", "PostgreSQL", "MSSQL"],
  },
  {
    label: "Tools & DevOps",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "GitHub Actions",
      "Vercel",
      "ArgoCD",
      "Grafana",
    ],
  },
];
