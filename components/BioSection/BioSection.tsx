import { Separator } from "@heroui/react";

import { SkillCard } from "./SkillCard";
import { siteConfig } from "@config";

export function BioSection() {
  return (
    <section className="mx-auto w-full max-w-4xl py-16 text-left">
      <div className="space-y-2">
        <h1 className="text-xs font-semibold tracking-wider uppercase opacity-50">
          About
        </h1>

        {/* <h2 className="text-3xl font-bold tracking-tight">
          Building software for the web.
        </h2> */}
      </div>

      <Separator className="my-8" />

      <div className="grid items-start gap-8 md:grid-cols-12">
        {/* Main Bio Copy */}
        <div className="space-y-4 text-base leading-relaxed opacity-85 md:col-span-7">
          <p>
            I&apos;m Sigurd, a software developer based in {siteConfig.basedIn}.
            Alongside taking a one-year preparatory course for engineering
            education, I work part-time as a full-stack developer at{" "}
            <strong className="font-semibold">Trondheim kommune</strong>,
            building end-to-end web applications from backend APIs and data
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

        <SkillCard />
      </div>
    </section>
  );
}
