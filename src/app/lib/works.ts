import { clients } from "@/app/data/clients";
import { works } from "@/app/data/works";

export type Client = {
  id: string;
  name: string;
  logo_url: string;
  bg_color: string;
  website_url: string | null;
  created_at: string;
};

export type ChallengeItem = { title: string; description: string };
export type SolutionItem = { title: string; description: string };
export type TimelinePhase = { phase: string; start_week: number; duration_weeks: number; color: string };

export type Work = {
  id: string;
  client_id: string | null;
  title: string;
  slug: string;
  description: string;
  content: string;
  cover_image_url: string | null;
  hero_image_url: string | null;
  category: string;
  project_year: string;
  bg_color: string;
  objective: string | null;
  challenges: ChallengeItem[];
  solutions: SolutionItem[];
  timeline: TimelinePhase[];
  gallery_urls: string[];
  created_at: string;
  updated_at: string;
  client: Client | null;
};

export function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

// Project and client counts shown on the home page (from the CV, not the number of entries above).
export const PROJECT_COUNT = 45;
export const CLIENT_COUNT = 24;

export async function getAllClients(): Promise<Client[]> {
  return [...clients].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getAllWorks(): Promise<Work[]> {
  return works;
}

export async function getWorkBySlug(slug: string): Promise<Work | null> {
  return works.find((w) => w.slug === slug) ?? null;
}

export async function getWorksCount(): Promise<number> {
  return PROJECT_COUNT;
}

export async function getClientsCount(): Promise<number> {
  return CLIENT_COUNT;
}
