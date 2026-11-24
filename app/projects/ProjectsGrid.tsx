"use client";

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
import { Project, projectCategories, ProjectCategory } from "@types";
import { Github } from "@icons";
import { ToggleButtonGroup } from "@components";
import Image from "next/image";

import { filterProjects } from "./utils";

interface Props {
  projects: Project[];
}

export function ProjectsGrid({ projects }: Props) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filteredProjects = filterProjects(projects, selectedCategory);
  const sortedProjects = filteredProjects.sort(
    (a, b) =>
      new Date(b.projectMonth).getTime() - new Date(a.projectMonth).getTime(),
  );

  return (
    <div className="space-y-8">
      {/* Interactive Filter Pills */}
      <div className="flex flex-wrap gap-2">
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
        {sortedProjects.map(
          ({
            category,
            description,
            isLive,
            repos,
            slug,
            stack,
            title,
            badge,
            demoNote,
            image,
            liveUrl,
          }) => (
            <Card
              key={slug}
              className="group flex flex-col justify-between overflow-hidden"
            >
              <div className="flex flex-col gap-2">
                {/* Optional Preview Image */}
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-zinc-100 border-zinc-200/80 dark:bg-zinc-900 dark:border-zinc-800/80">
                  {image ? (
                    <Image
                      fill
                      alt={`${title} preview`}
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      src={image}
                    />
                  ) : (
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-zinc-200/80 bg-zinc-100 dark:border-zinc-800/80 dark:bg-zinc-900">
                      <div className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] bg-size-[16px_16px] p-6 text-center">
                        <div className="absolute inset-0 bg-linear-to-t from-zinc-200/70 via-transparent to-transparent dark:from-zinc-950/80" />
                        <span className="relative font-mono text-xs uppercase tracking-widest text-zinc-500">
                          {category}
                        </span>

                        <span className="relative mt-1 text-base font-semibold text-zinc-800 dark:text-zinc-300">
                          {title}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 p-4">
                  <CardHeader className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <CardTitle className="text-lg">{title}</CardTitle>

                        {badge && (
                          <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400">
                            {badge}
                          </span>
                        )}
                      </div>

                      {liveUrl &&
                        (isLive ? (
                          <span className="inline-flex shrink-0 items-center gap-1.5 pt-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                            Live
                          </span>
                        ) : (
                          <span className="inline-flex shrink-0 items-center gap-1.5 pt-1 text-xs font-medium text-zinc-500">
                            <span className="h-2 w-2 rounded-full bg-zinc-600" />
                            Offline
                          </span>
                        ))}
                    </div>

                    <CardDescription>{description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {stack.map((tech) => (
                        <Chip key={tech} size="sm" variant="soft">
                          {tech}
                        </Chip>
                      ))}
                    </div>

                    {demoNote && (
                      <p className="text-xs text-zinc-400">{demoNote}</p>
                    )}
                  </CardContent>
                </div>
              </div>

              <CardFooter className="flex gap-3 pt-2">
                {liveUrl && isLive && (
                  <Link
                    className="button button--primary button--sm rounded-full inline-flex items-center gap-1.5"
                    href={liveUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    Try Live App
                    <Link.Icon />
                  </Link>
                )}

                {repos.map(({ label, url }) => (
                  <Link
                    key={url}
                    className="button button--outline button--sm rounded-full inline-flex items-center gap-1.5"
                    href={url}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Github size={16} />
                    {label}
                  </Link>
                ))}
              </CardFooter>
            </Card>
          ),
        )}
      </div>
    </div>
  );
}
