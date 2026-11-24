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
  slug: string;
  title: string;
  badge?: string; // e.g. "Minifagprøve"
  description: string;
  category: Exclude<ProjectCategory, "All">;
  liveUrl?: string;
  isLive: boolean;
  repos: Repo[];
  image?: string;
  demoNote?: string;
  stack: string[];
  projectMonth: string;
};
