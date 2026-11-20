export const projectCategories = [
  "All",
  "Full-Stack",
  "Frontend",
  "Backend",
] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  liveUrl?: string;
  repoUrl: string;
  image?: string;
  demoNote?: string;
  stack: string[];
};
