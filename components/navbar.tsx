"use client";

import { useState } from "react";
import { Link } from "@heroui/react";
import NextLink from "next/link";
import clsx from "clsx";
import { siteConfig } from "@config";
import { Github, Linkedin } from "@icons";

import { ThemeSwitch } from "./theme-switch";
import { Avatar } from "./Avatar";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      <header className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-4">
          <NextLink className="flex items-center gap-1" href="/">
            <Avatar alt="Sigurd Drivstuen" fallback="SD" src="/og-image.jpeg" />

            <p className="font-bold text-inherit">Sigurd Drivstuen</p>
          </NextLink>

          <ul className="hidden lg:flex gap-4 ml-2">
            {siteConfig.navItems.map(({ href, label }) => (
              <li key={href}>
                <NextLink
                  className={clsx(
                    "text-foreground hover:text-accent transition-colors",
                    "data-[active=true]:text-accent data-[active=true]:font-medium",
                  )}
                  href={href}
                >
                  {label}
                </NextLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden sm:flex items-center gap-2">
          <Link
            aria-label="Github"
            href={siteConfig.links.githubPrivate}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Github className="text-muted" />
          </Link>

          <Link
            aria-label="Linkedin"
            href={siteConfig.links.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Linkedin className="text-muted" />
          </Link>

          <ThemeSwitch />
        </div>

        <div className="flex sm:hidden items-center gap-2">
          <Link
            aria-label="Github"
            href={siteConfig.links.githubPrivate}
            rel="noopener noreferrer"
            target="_blank"
          >
            <Github className="text-muted" />
          </Link>

          <ThemeSwitch />

          <button
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
            className="p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  d="M6 18L18 6M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              ) : (
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div className="border-t border-separator sm:hidden">
          <ul className="flex flex-col gap-2 px-4 pb-4">
            {siteConfig.navMenuItems.map(({ label }, index) => (
              <li key={`${label}-${index}`}>
                <Link
                  className={clsx(
                    "block py-2 text-lg no-underline",
                    // index === 2
                    //   ? "text-accent"
                    //   : index === siteConfig.navMenuItems.length - 1
                    //     ? "text-danger"
                    //     : "text-foreground",
                  )}
                  href="#"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
