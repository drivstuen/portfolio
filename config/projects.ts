import { Project } from "@types";

export const projects: Project[] = [
  {
    slug: "task-tracker-api",
    title: "Project Name",
    description:
      "Full-stack web application with role-based authentication, real-time updates, and a REST API built in Go.",
    category: "Full-Stack",
    featured: true,
    liveUrl: "https://demo.drivstuen.no",
    repoUrl: "https://github.com/drivstuen/project-repo",
    // image: "/projects/preview-1.png",
    demoNote: "Includes one-click guest demo login",
    stack: ["Next.js", "TypeScript", "Go", "PostgreSQL", "Docker"],
  },
  // Add 2–4 more projects here...
];
