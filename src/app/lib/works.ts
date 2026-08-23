import { createPublicClient } from "@/app/lib/supabase/public";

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

export async function getAllClients(): Promise<Client[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase.from("clients").select("*").order("name", { ascending: true });

  if (error) {
    console.error("Gagal memuat clients:", error.message);
    return [];
  }

  return data ?? [];
}

export async function getAllWorks(): Promise<Work[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("works")
    .select("*, client:clients(*)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Gagal memuat works:", error.message);
    return [];
  }

  return (data ?? []) as Work[];
}

export async function getWorkBySlug(slug: string): Promise<Work | null> {
  const supabase = createPublicClient();
  const { data } = await supabase.from("works").select("*, client:clients(*)").eq("slug", slug).single();

  return data as Work | null;
}

export async function getWorksCount(): Promise<number> {
  const supabase = createPublicClient();
  const { count } = await supabase.from("works").select("*", { count: "exact", head: true });
  return count ?? 0;
}

export async function getClientsCount(): Promise<number> {
  const supabase = createPublicClient();
  const { count } = await supabase.from("clients").select("*", { count: "exact", head: true });
  return count ?? 0;
}