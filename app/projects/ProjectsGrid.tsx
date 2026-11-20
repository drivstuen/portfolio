"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Chip,
  Link,
} from "@heroui/react";
import { projectCategories, ProjectCategory } from "@types";
import { projects } from "@config";
import { Github } from "@icons";
import { ToggleButtonGroup } from "@components";

import { filterProjects } from "./utils";

export function ProjectsGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects = filterProjects(projects, selectedCategory);

  return (
    <div className="space-y-8">
      {/* Interactive Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {/* {projectCategories.map((category) => {
          const isActive = selectedCategory === category;

          return (
            <button
              key={category}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                isActive
                  ? "bg-white text-black"
                  : "bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          );
        })} */}

        <div className="max-w-100 w-full">
          <ToggleButtonGroup
            options={projectCategories.map((category) => ({
              value: category,
              label: category,
            }))}
            selected={selectedCategory}
            onChange={(value) => setSelectedCategory(value)}
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => (
          <Card
            key={project.slug}
            className="group flex flex-col justify-between overflow-hidden"
          >
            <div>
              {/* Optional Preview Image */}
              {project.image && (
                <div className="aspect-video w-full overflow-hidden bg-zinc-900 border-b border-zinc-800/80">
                  <Image
                    alt={`${project.title} preview`}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    src={project.image}
                  />
                </div>
              )}

              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                  {project.liveUrl && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                      <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                      Live
                    </span>
                  )}
                </div>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Chip key={tech} size="sm" variant="soft">
                      {tech}
                    </Chip>
                  ))}
                </div>

                {project.demoNote && (
                  <p className="text-xs text-zinc-400">{project.demoNote}</p>
                )}
              </CardContent>
            </div>

            <CardFooter className="flex gap-3 pt-2">
              {project.liveUrl && (
                <Link
                  className="button button--primary button--sm rounded-full inline-flex items-center gap-1.5"
                  href={project.liveUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  Try Live App
                  <Link.Icon />
                </Link>
              )}

              <Link
                className="button button--outline button--sm rounded-full inline-flex items-center gap-1.5"
                href={project.repoUrl}
                rel="noreferrer"
                target="_blank"
              >
                <Github size={16} />
                Source
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
