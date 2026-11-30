import type { MetadataRoute } from "next";

import fs from "node:fs";
import path from "node:path";

export const dynamic = "force-static";

const BASE_URL = "https://drivstuen.no";
const APP_DIR = path.join(process.cwd(), "app");
const PAGE_FILES = new Set(["page.tsx", "page.ts", "page.jsx", "page.js"]);

const BUILD_DATE = process.env.BUILD_TIMESTAMP
  ? new Date(process.env.BUILD_TIMESTAMP)
  : new Date();

function collectAppRoutes(dir: string, segments: string[] = []): string[] {
  if (!fs.existsSync(dir)) return [];

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const routes: string[] = [];

  for (const entry of entries) {
    // Skip private folders (_foo), API routes, and dynamic segments ([slug])
    if (
      entry.name.startsWith("_") ||
      entry.name === "api" ||
      entry.name.includes("[")
    ) {
      continue;
    }

    // Route groups like (marketing) don't add a URL segment
    const isRouteGroup = entry.name.startsWith("(") && entry.name.endsWith(")");
    const nextSegments = isRouteGroup ? segments : [...segments, entry.name];

    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      routes.push(...collectAppRoutes(fullPath, nextSegments));
    } else if (entry.isFile() && PAGE_FILES.has(entry.name)) {
      const routePath = segments.length === 0 ? "/" : `/${segments.join("/")}`;

      routes.push(routePath);
    }
  }

  return routes;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const discoveredRoutes = Array.from(new Set(collectAppRoutes(APP_DIR)));

  // If you also have dynamic routes like /projects/[slug], fetch slugs/data here
  // and append `${BASE_URL}/projects/${slug}` to the returned array.
  return discoveredRoutes.map((route) => ({
    url: `${BASE_URL}${route === "/" ? "" : route}`,
    lastModified: BUILD_DATE,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
