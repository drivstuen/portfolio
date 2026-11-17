import { Card, Chip, Separator } from "@heroui/react";

const skills = [
  "TypeScript",
  "Go",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "MSSQL",
  "Git",
  "GitHub",
  "Docker",
];

export function BioSection() {
  return (
    <section className="mx-auto w-full max-w-4xl py-16 text-left">
      <div className="space-y-2">
        <p className="text-xs font-semibold tracking-wider uppercase opacity-50">
          About
        </p>

        <h2 className="text-3xl font-bold tracking-tight">
          Building software for the web.
        </h2>
      </div>

      <Separator className="my-8" />

      <div className="grid items-start gap-8 md:grid-cols-12">
        {/* Main Bio Copy */}
        <div className="space-y-4 text-base leading-relaxed opacity-85 md:col-span-7">
          <p>
            I&apos;m Sigurd, a software developer based in Norway. Alongside
            taking a one-year preparatory course for engineering education, I
            work part-time as a full-stack developer at{" "}
            <strong className="font-semibold">Trondheim kommune</strong>,
            building end-to-end web applications from backend APIs and data
            models to responsive frontends.
          </p>

          <p>
            My focus is on writing clean, type-safe code and designing simple
            component architectures that scale without unnecessary complexity.
          </p>

          <p>
            Outside of work and studies, I spend my time building side projects
            and getting outdoors.
          </p>
        </div>

        {/* Focus & Stack Card */}
        <Card className="md:col-span-5">
          <Card.Header>
            <Card.Title>Focus &amp; Stack</Card.Title>

            <Card.Description>
              Technologies I work with the most
            </Card.Description>
          </Card.Header>

          <Card.Content className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Chip key={skill} size="sm" variant="soft">
                {skill}
              </Chip>
            ))}
          </Card.Content>
        </Card>
      </div>
    </section>
  );
}
