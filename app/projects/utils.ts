import { Project, ProjectCategory } from "@types";

export function filterProjects(
  projects: Project[],
  category: ProjectCategory,
): Project[] {
  if (category === "All") return projects;

  return projects.filter((project) => project.category === category);
}
