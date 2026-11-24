"use server";

import { projects } from "@config";
import { Project } from "@types";

import { ProjectsGrid } from "./ProjectsGrid";
import { getProjectMetadata } from "./utils";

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
