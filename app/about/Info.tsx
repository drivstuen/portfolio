import type { Experience } from "@types";

import { formatDateInterval } from "@utils";

interface Props {
  experience: Experience[];
  title: string;
}

export function Info({ experience, title }: Props) {
  return (
    <section className="space-y-4 border-t border-zinc-200/80 pt-6 dark:border-zinc-800/80 lg:col-start-1">
      <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500">
        {title}
      </h2>

      <div className="space-y-5">
        {experience.map(
          ({ program, organization, detail, startDate, endDate, present }) => (
            <div
              key={program}
              className="relative border-l border-zinc-200 pl-4 dark:border-zinc-800"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {program}
                </h3>

                <span className="font-mono text-xs text-zinc-500">
                  {formatDateInterval({
                    startDate,
                    endDate,
                    present,
                    format: "month",
                  })}
                </span>
              </div>

              <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {organization}
              </p>

              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {detail}
              </p>
            </div>
          ),
        )}
      </div>
    </section>
  );
}
