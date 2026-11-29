"use server";

import { Project } from "@types";
import { ProjectsGrid } from "@components";

import { getProjectMetadata } from "./utils";

interface Props {
  projects: Project[];
  disableFilter?: boolean;
}

export async function Projects({ projects, disableFilter = false }: Props) {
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

  return (
    <ProjectsGrid disableFilter={disableFilter} projects={projectsUpdated} />
  );
}
