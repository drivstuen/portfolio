import type { Metadata } from "next";

import { Chip } from "@heroui/react";
import { education, experience, siteConfig, stackGroups } from "@config";

import { Info } from "./Info";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Full-stack developer based in Trondheim, Norway, building end-to-end web applications with TypeScript, Next.js, Go, and PostgreSQL.",
};

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
        About
      </p>

      <div className="grid grid-cols-1 items-start gap-y-8 lg:grid-cols-[1.35fr_1fr] lg:gap-x-10">
        {/* 1. Bio (Mobile: 1st | Desktop: Col 1, Row 1) */}
        <div className="space-y-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base lg:col-start-1">
          <p>
            I&apos;m Sigurd, a software developer based in {siteConfig.basedIn}.
            Alongside taking a one-year preparatory course for engineering
            education, I work part-time as a full-stack developer at{" "}
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">
              Trondheim kommune
            </span>
            , building end-to-end web applications from backend APIs and data
            models to responsive frontends.
          </p>

          <p>
            My focus is on writing clean, maintainable and self-explaining code
            and building scalable and performant applications.
          </p>

          <p>
            Outside of work and studies, I spend time on personal projects,
            exploring new tools and deepening my knowledge of my core stack. I
            also enjoy playing video games and spending time with friends and
            family.
          </p>
        </div>

        {/* 2. Focus & Stack (Mobile: 2nd | Desktop: Col 2, Sticky Sidebar) */}
        <aside className="space-y-5 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-6 dark:border-zinc-800/80 dark:bg-zinc-900/50 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1 lg:row-span-3">
          <div>
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Focus &amp; Stack
            </h2>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              Technologies I work with
            </p>
          </div>

          <div className="space-y-4">
            {stackGroups.map(({ label, items }) => (
              <div key={label} className="space-y-2">
                <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {label}
                </h3>

                <div className="flex flex-wrap gap-1.5">
                  {items.map((tech) => (
                    <Chip key={tech} size="sm" variant="soft">
                      {tech}
                    </Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        <Info experience={experience} title="Experience" />

        <Info experience={education} title="Education" />
      </div>
    </div>
  );
}
