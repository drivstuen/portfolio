import NextLink from "next/link";
import { projects, siteConfig } from "@config";
import { title, subtitle } from "@components";
import { Github } from "@icons";

import { Projects } from "./projects/Projects";

export default async function Home() {
  const projectsHref =
    siteConfig.navItems.find(({ label }) => label === "Projects")?.href ||
    "/projects";
  const aboutHref =
    siteConfig.navItems.find(({ label }) => label === "About Me")?.href ||
    "/about";

  return (
    <section className="flex flex-col items-center justify-center gap-8 py-8 md:py-10">
      <div className="inline-block max-w-xl text-center justify-center">
        <span className={title()}>Sigurd Drivstuen</span>

        <br />

        <div className={subtitle({ class: "mt-4" })}>
          Full-stack developer at Trondheim kommune, building web applications
          and Go APIs in {siteConfig.basedIn}.
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 ">
        <div className="flex gap-3">
          <NextLink
            className="button button--primary button--lg rounded-full"
            href={projectsHref}
          >
            Projects
          </NextLink>

          <NextLink
            className="button button--outline button--lg rounded-full"
            href={aboutHref}
          >
            About Me
          </NextLink>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            className="button button--tertiary button--md w-full justify-center rounded-full sm:w-auto"
            href={siteConfig.links.githubPrivate}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Github size={20} />
            Personal GitHub
          </a>

          <a
            className="button button--tertiary button--md w-full justify-center rounded-full sm:w-auto"
            href={siteConfig.links.githubOrganization}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Github size={20} />
            Organization GitHub (drivstuen)
          </a>
        </div>
      </div>

      <Projects
        disableFilter
        projects={
          projects.filter(({ featured }) => !!featured) || projects.slice(0, 3)
        }
      />
    </section>
  );
}
