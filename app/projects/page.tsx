import type { Metadata } from "next";

import { projects } from "@config";
import { Project } from "@types";

import { ProjectsGrid } from "./ProjectsGrid";
import { getProjectMetadata } from "./utils";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack, frontend, and backend projects built with Next.js, TypeScript, Go, and PostgreSQL.",
};

export default async function page() {
  const projectsUpdated: Project[] = await Promise.all(
    projects.map(async (project) => {
      const { isLive, ogImage } = await getProjectMetadata(
        project.liveUrl ?? "",
        project.image,
      );

      return {
        ...project,
        image: ogImage,
        isLive,
      };
    }),
  );

  return <ProjectsGrid projects={projectsUpdated} />;
}
