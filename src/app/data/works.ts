import type { Work } from "@/app/lib/works";
import { clients } from "@/app/data/clients";

const client = (name: string) => clients.find((c) => c.name === name) ?? null;

// Edit this list to add, remove or reorder projects. The first two appear on the home page.
// Images go in /public/images and are referenced like "/images/your-file.png".
const baseWorks: Omit<Work, "client_name" | "project_url" | "featured">[] = [
  {
    id: "work-licensing-platform",
    client_id: null,
    client: null,
    title: "AI-Assisted Licensing Platform",
    slug: "ai-assisted-licensing-platform",
    description:
      "A government licensing platform where an AI document check stops wrong uploads before submission, and a frontend built with Claude Code let developers focus only on the backend.",
    content:
      "<p>Applicants on a government licensing platform often uploaded the wrong documents. Every wrong upload meant a rejection, another round of back-and-forth, and a longer wait for a permit.</p><p>I designed an AI-powered document check that guides applicants and catches errors before they submit, then built the production frontend myself with Claude Code. Details are limited by an NDA.</p>",
    cover_image_url: null,
    hero_image_url: null,
    category: "AI Design Engineering",
    project_year: "2026",
    bg_color: "#1F4E79",
    objective:
      "Reduce rejected applications caused by wrong documents, and ship the platform faster with a smaller development effort.",
    challenges: [
      {
        title: "Wrong documents, repeated rejections",
        description:
          "Applicants could not easily tell which document each permit needed, so many submissions were rejected and had to start over.",
      },
      {
        title: "Limited development capacity",
        description:
          "The engineering team had to build both frontend and backend, which slowed down delivery.",
      },
    ],
    solutions: [
      {
        title: "AI document check before submission",
        description:
          "An AI feature reviews uploads and guides applicants to the right document before they submit, instead of after a rejection.",
      },
      {
        title: "Frontend built with Claude Code",
        description:
          "I took the design from Figma to a production frontend with Claude Code, cutting a major part of the development process so developers only had to handle the backend.",
      },
    ],
    timeline: [],
    gallery_urls: [],
    created_at: "2026-06-01",
    updated_at: "2026-06-01",
  },
  {
    id: "work-bank-bjb-lms",
    client_id: client("Bank Jawa Barat")?.id ?? null,
    client: client("Bank Jawa Barat"),
    title: "Bank BJB Learning Management System",
    slug: "bank-bjb-lms",
    description: "Learning management system for Bank BJB, built with AWS Indonesia.",
    content: "<p>Product design for Bank BJB's learning management system (BJB University), delivered through AWS Indonesia.</p>",
    cover_image_url: null,
    hero_image_url: null,
    category: "UI/UX",
    project_year: "2024",
    bg_color: "#0B6FB0",
    objective: null,
    challenges: [],
    solutions: [],
    timeline: [],
    gallery_urls: [],
    created_at: "2024-06-01",
    updated_at: "2024-06-01",
  },
  {
    id: "work-axiata-sisternet",
    client_id: client("Axiata")?.id ?? null,
    client: client("Axiata"),
    title: "Sisternet",
    slug: "axiata-sisternet",
    description: "E-learning app for XL Axiata, available on the App Store.",
    content: "<p>Product design for Sisternet, Axiata's digital learning platform.</p>",
    cover_image_url: null,
    hero_image_url: null,
    category: "UI/UX",
    project_year: "2023",
    bg_color: "#C2185B",
    objective: null,
    challenges: [],
    solutions: [],
    timeline: [],
    gallery_urls: [],
    created_at: "2023-06-01",
    updated_at: "2023-06-01",
  },
  {
    id: "work-mydigilearn",
    client_id: client("Telkom Indonesia")?.id ?? null,
    client: client("Telkom Indonesia"),
    title: "myDigiLearn",
    slug: "mydigilearn",
    description: "Learning management system for Telkom Indonesia.",
    content: "<p>Product design for myDigiLearn, Telkom Indonesia's learning management system.</p>",
    cover_image_url: null,
    hero_image_url: null,
    category: "UI/UX",
    project_year: "2021",
    bg_color: "#E30613",
    objective: null,
    challenges: [],
    solutions: [],
    timeline: [],
    gallery_urls: [],
    created_at: "2021-05-01",
    updated_at: "2021-05-01",
  },
  {
    id: "work-pakmo",
    client_id: client("Pemkot Mojokerto")?.id ?? null,
    client: client("Pemkot Mojokerto"),
    title: "Pakmo",
    slug: "pakmo",
    description: "Population administration services for the Mojokerto City Government.",
    content: "<p>Product design for Pakmo, the population administration service of the Mojokerto City Government.</p>",
    cover_image_url: null,
    hero_image_url: null,
    category: "UI/UX",
    project_year: "2022",
    bg_color: "#0B6FB0",
    objective: null,
    challenges: [],
    solutions: [],
    timeline: [],
    gallery_urls: [],
    created_at: "2022-08-01",
    updated_at: "2022-08-01",
  },
];

// Fallback data when the sheet can't be read: the first two are shown on the home page.
export const works: Work[] = baseWorks.map((work, i) => ({
  ...work,
  client_name: work.client?.name ?? "",
  project_url: null,
  featured: i < 2,
}));
