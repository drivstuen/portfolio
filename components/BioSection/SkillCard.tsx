import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Chip,
} from "@heroui/react";

const skillGroups = [
  {
    category: "Frontend",
    items: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Material UI",
      "HeroUI",
      "shadcn/ui",
    ],
  },
  {
    category: "Backend & Data",
    items: ["Go", "Node.js", "PostgreSQL", "MSSQL"],
  },
  {
    category: "Tools & DevOps",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "GitHub Actions",
      "Vercel",
      "ArgoCD",
      "Grafana",
    ],
  },
];

export function SkillCard() {
  return (
    <Card className="md:col-span-5">
      <CardHeader>
        <CardTitle>Focus &amp; Stack</CardTitle>

        <CardDescription>Technologies I work with</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {skillGroups.map(({ category, items }) => (
          <div key={category} className="space-y-2">
            <h4 className="text-xs font-medium tracking-wider uppercase text-zinc-400">
              {category}
            </h4>

            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <Chip key={skill} size="sm" variant="soft">
                  {skill}
                </Chip>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
