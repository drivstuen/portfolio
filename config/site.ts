export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  url: "https://drivstuen.no",
  name: "Sigurd Drivstuen",
  webName: "Sigurd Drivstuen | Portfolio",
  description:
    "Software developer building web applications and REST APIs with TypeScript, React, Next.js, Go, and PostgreSQL and MSSQL.",
  basedIn: "Trondheim, Norway",
  navItems: [
    {
      label: "Projects",
      href: "/projects",
    },
    {
      label: "About Me",
      href: "/about",
    },
  ],
  navMenuItems: [
    {
      label: "Projects",
      href: "/projects",
    },
    {
      label: "About Me",
      href: "/about",
    },
  ],
  links: {
    githubPrivate: "https://github.com/Sigdriv",
    githubOrganization: "https://github.com/drivstuen",
    linkedin: "https://www.linkedin.com/in/sigurd-drivstuen/",
  },
} as const;
