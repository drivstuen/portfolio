import type { Metadata } from "next";

import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
};

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-40rem)] flex-col items-center justify-center px-4 text-center">
      <span className="rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 font-mono text-xs uppercase tracking-widest text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400">
        404
      </span>

      <h1 className="mt-5 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
        Page not found
      </h1>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
        The page you&apos;re looking for doesn&apos;t exist, may have been
        moved, or the URL might be mistyped.
      </p>

      <div className="mt-8 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
        <Link
          className="button button--primary button--md w-full justify-center rounded-full sm:w-auto"
          href="/"
        >
          Back to Home
        </Link>

        <Link
          className="button button--outline button--md w-full justify-center rounded-full sm:w-auto"
          href="/projects"
        >
          View Projects
        </Link>
      </div>
    </div>
  );
}
