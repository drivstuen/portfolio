export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  url: "https://drivstuen.no",
  name: "Sigurd Drivstuen",
  webName: "Sigurd Drivstuen | Portfolio",
  description:
    "Software developer building web applications and REST APIs with TypeScript, React, Next.js, and Go.",
  navItems: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Docs",
      href: "/docs",
    },
    {
      label: "Pricing",
      href: "/pricing",
    },
    {
      label: "Blog",
      href: "/blog",
    },
    {
      label: "About",
      href: "/about",
    },
  ],
  navMenuItems: [
    {
      label: "Profile",
      href: "/profile",
    },
    {
      label: "Dashboard",
      href: "/dashboard",
    },
    {
      label: "Projects",
      href: "/projects",
    },
    {
      label: "Team",
      href: "/team",
    },
    {
      label: "Calendar",
      href: "/calendar",
    },
    {
      label: "Settings",
      href: "/settings",
    },
    {
      label: "Help & Feedback",
      href: "/help-feedback",
    },
    {
      label: "Logout",
      href: "/logout",
    },
  ],
  links: {
    github: "https://github.com/Sigdriv",
    linkedin: "https://www.linkedin.com/in/sigurd-drivstuen/",
  },
};
