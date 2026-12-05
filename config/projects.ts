import { Project } from "@types";

export const projects: Project[] = [
  {
    badge: "Fagprøve",
    category: "Full-Stack",
    description:
      "A holiday-rental web application built for Feriehus AS as my trade certification exam (Fagprøve). Powered by a custom Go server that loads property data into an in-memory cache at startup with validated YAML configuration, serving both the Bootstrap frontend and REST endpoints that dynamically populate property listings and detail views.",
    featured: true,
    isLive: false,
    liveUrl: "https://feriehus.drivstuen.no",
    projectMonth: "2026-05",
    repos: [
      {
        label: "Source",
        url: "https://github.com/drivstuen/feriehus",
      },
    ],
    slug: "feriehus",
    stack: [
      "Go",
      "Gin",
      "REST API",
      "Logrus",
      "YAML",
      "JavaScript",
      "HTML/CSS",
      "Bootstrap",
    ],
    title: "Feriehus",
  },
  {
    badge: "Minifagprøve",
    category: "Full-Stack",
    demoNote:
      "Greyscale and collage endpoints are live in the API, with frontend UI views currently in progress.",
    description:
      "A full-stack image upload and processing platform for organizing photos in a thumbnail gallery with full-size previews. Built for my pre-vocational exam (Minifagprøve), it pairs a responsive web client with a custom Go REST API that validates uploads, generates thumbnails, converts images to greyscale, and composes multi-image collages.",
    isLive: false,
    liveUrl: "https://bildur.drivstuen.no",
    projectMonth: "2026-03",
    repos: [
      {
        label: "Frontend",
        url: "https://github.com/Sigdriv/bildur",
      },
      {
        label: "Backend",
        url: "https://github.com/Sigdriv/bildur-api",
      },
    ],
    slug: "bildur",
    stack: [
      "Next.js",
      "TypeScript",
      "HeroUI",
      "Tailwind CSS",
      "TanStack Query",
      "Go",
      "Gin",
      "golang.org/x/image",
      "PostgreSQL",
      "sqlx",
    ],
    title: "Bildur",
  },
  {
    badge: "Minifagprøve",
    category: "Full-Stack",
    description:
      "A full-stack blogging platform for publishing and browsing articles, authors, and tags alongside a statistics view. Built for my pre-vocational exam (Minifagprøve), it pairs a type-safe, schema-validated web client with a custom Go REST API, relational persistence, and multi-stage Docker deployment via Cloudflare Tunnel.",
    isLive: false,
    featured: true,
    liveUrl: "https://golb.drivstuen.no",
    projectMonth: "2025-12",
    repos: [
      {
        label: "Frontend",
        url: "https://github.com/Sigdriv/golb",
      },
      {
        label: "Backend",
        url: "https://github.com/Sigdriv/golb-api",
      },
    ],
    slug: "golb",
    stack: [
      "Next.js",
      "TypeScript",
      "HeroUI",
      "Tailwind CSS",
      "TanStack Query",
      "Zod",
      "Go",
      "Gin",
      "PostgreSQL",
      "sqlx",
      "Docker",
    ],
    title: "Golb",
  },
  {
    badge: "Minifagprøve",
    category: "Full-Stack",
    description:
      "A full-stack Kanban board featuring native drag-and-drop task management across workflow stages. Built for my pre-vocational exam (Minifagprøve), it pairs a responsive web client with a custom Go REST API, PostgreSQL persistence, and Claude AI integration that automatically classifies new issues as bugs, chores, or tasks.",
    isLive: false,
    liveUrl: "https://kanbanify.drivstuen.no",
    projectMonth: "2025-05",
    repos: [
      {
        label: "Frontend",
        url: "https://github.com/Sigdriv/kanbanify",
      },
      {
        label: "Backend",
        url: "https://github.com/Sigdriv/kanbanify-api",
      },
    ],
    slug: "kanbanify",
    stack: [
      "Next.js",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "Drag & Drop API",
      "Go",
      "Gin",
      "PostgreSQL",
      "Claude AI",
      "Docker",
    ],
    title: "Kanbanify",
  },
  {
    badge: "Minifagprøve",
    category: "Frontend",
    description:
      "Notis is one of my four pre-vocational exam projects, built with React and TypeScript. It is a simple web application that allows users to create and manage notes.",
    isLive: false,
    liveUrl: "https://notis.drivstuen.no",
    projectMonth: "2024-12",
    repos: [
      {
        label: "Source",
        url: "https://github.com/drivstuen/notis",
      },
    ],
    slug: "notis",
    stack: ["React", "TypeScript", "LocalStorage", "Tailwind CSS"],
    title: "Notis",
  },
  {
    category: "Full-Stack",
    description:
      "School project built with Next.js, TypeScript, and Tailwind CSS. Features a authentication system with login and registration functionality with next-auth and Prisma.",
    isLive: false,
    projectMonth: "2024-03",
    repos: [
      {
        label: "Source",
        url: "https://github.com/Sigdriv/nextjs-auth",
      },
    ],
    slug: "nextjs-auth",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Prisma",
      "next-auth",
      "PostgreSQL",
      "bcrypt",
    ],
    title: "Next.js Auth",
  },
  {
    category: "Backend",
    description:
      "A school project built with Pythin and SQLite. Features a terminal based interface for managing a restaurant's orders and menu items.",
    image: "/projects/burgerQueen.png",
    isLive: false,
    projectMonth: "2023-12",
    repos: [
      {
        label: "Source",
        url: "https://github.com/Sigdriv/BURGER-QUEEN",
      },
    ],
    slug: "burger-queen",
    stack: ["python", "sqlite"],
    title: "Burger Queen",
  },
  {
    category: "Frontend",
    description:
      "An interactive Norwegian election guide that helps users find their political alignment based on their answers to a series of questions built as a VG2 group project.",
    image: "/projects/image.png",
    isLive: false,
    liveUrl: "https://valgomat.drivstuen.no/Main/HTML",
    projectMonth: "2023-09",
    repos: [
      {
        label: "Source",
        url: "https://github.com/Sigdriv/Valgomat-demokrati-samfunnsfag",
      },
    ],
    slug: "valgomant-gruppeoppgave-vg2",
    stack: ["JavaScript", "HTML", "CSS"],
    title: "Valgomat (Gruppeoppgave VG2)",
  },
];
