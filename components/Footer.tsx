import { Separator } from "@heroui/react";
import { siteConfig } from "@config";
import { Github, Linkedin } from "@icons";

import { Link } from "./Link";

export function Footer() {
  const socialLinks = [
    {
      label: "GitHub",
      href: siteConfig.links.githubPrivate,
      icon: <Github size={20} />,
    },
    {
      label: "LinkedIn",
      href: siteConfig.links.linkedin,
      icon: <Linkedin size={20} />,
    },
  ].filter(({ href }) => Boolean(href));

  return (
    <footer className="w-full">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <Separator className="mb-10" />

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Brand & short bio */}
          <div className="max-w-sm space-y-3">
            <Link href="/" variant="brand">
              {siteConfig.name}
            </Link>

            <p className="text-sm leading-relaxed opacity-70">
              {siteConfig.description}
            </p>
          </div>

          {/* Navigation & Socials */}
          <div className="flex flex-col gap-6 sm:flex-row sm:gap-16">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase opacity-50">
                Navigation
              </p>

              <ul className="flex flex-col gap-2">
                {siteConfig.navItems.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} variant="muted">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase opacity-50">
                Connect
              </p>

              <div className="-ml-2 flex items-center gap-1">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    aria-label={social.label}
                    href={social.href}
                    variant="icon"
                  >
                    {social.icon}
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider uppercase opacity-50">
                Contact
              </p>

              <div className="-ml-2 flex items-center gap-1">
                <Link
                  aria-label="Email"
                  href="mailto:sigurd@drivstuen.no"
                  variant="icon"
                >
                  sigurd@drivstuen.no
                </Link>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8" variant="secondary" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs opacity-60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>

          <p>
            Built with{" "}
            <Link showExternalIcon href="https://nextjs.org/">
              Next.js
            </Link>{" "}
            &amp;{" "}
            <Link showExternalIcon href="https://heroui.com/">
              HeroUI
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
