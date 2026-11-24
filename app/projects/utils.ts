import { Project, ProjectCategory } from "@types";

export function filterProjects(
  projects: Project[],
  category: ProjectCategory,
): Project[] {
  if (category === "All") return projects;

  return projects.filter((project) => project.category === category);
}

export interface ProjectMetadata {
  isLive: boolean;
  ogImage: string | undefined;
}

export async function getProjectMetadata(
  url: string,
  shouldFetchOgImage: string | undefined,
): Promise<ProjectMetadata> {
  try {
    const res = await fetch(url, {
      next: { revalidate: 300 }, // Re-check every 5 minutes
      signal: AbortSignal.timeout(3500),
    });

    if (!res.ok) return { isLive: false, ogImage: shouldFetchOgImage };

    // Skip parsing HTML if you already provided a manual screenshot in config
    if (!!shouldFetchOgImage) {
      return { isLive: true, ogImage: shouldFetchOgImage };
    }

    const html = await res.text();
    const match =
      html.match(
        /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
      ) ??
      html.match(
        /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
      );

    const rawImage = match?.[1];
    const ogImage = rawImage ? new URL(rawImage, url).toString() : undefined;

    return { isLive: true, ogImage };
  } catch {
    // Catches timeouts, DNS issues, or unreachable tunnels
    return { isLive: false, ogImage: undefined };
  }
}
