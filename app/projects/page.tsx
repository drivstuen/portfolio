import type { Metadata } from "next";

import { projects } from "@config";
import { Eyebrow } from "@components";

import { Projects } from "./Projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function page() {
  return (
    <div className="space-y-8">
      <Eyebrow>Projects</Eyebrow>

      <Projects projects={projects} />
    </div>
  );
}
