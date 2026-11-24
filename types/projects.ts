export const projectCategories = [
  "All",
  "Full-Stack",
  "Frontend",
  "Backend",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Repo = {
  label: "Source" | "Frontend" | "Backend";
  url: string;
};

export type Project = {
  badge?: string; // e.g. "Minifagprøve"
  category: Exclude<ProjectCategory, "All">;
  demoNote?: string;
  description: string;
  featured?: boolean;
  image?: string;
  isLive: boolean;
  liveUrl?: string;
  projectMonth: string;
  repos: Repo[];
  slug: string;
  stack: string[];
  title: string;
};
