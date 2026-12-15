import { clients } from "@/app/data/clients";
import { works } from "@/app/data/works";
import { pick, type Lang } from "@/app/i18n";
import { fetchSheetTab, isShown, orNull, parseItems, resolveImageUrls, textToHtml, toImageUrl, toNumber } from "@/app/lib/sheet";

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
  // Client name from the sheet, also when the client has no logo in the Clients tab.
  client_name: string;
  // Link to the live result (website, App Store, Dribbble, prototype).
  project_url: string | null;
  // Shown on the home page.
  featured: boolean;
};

export function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

// Fallback counts, used when the sheet's Settings tab can't be read.
export const PROJECT_COUNT = 45;
export const CLIENT_COUNT = 24;

// Clients: from the sheet's Clients tab, else the local data file.
// Clients without a logo are kept so projects can still show the client name.
async function loadClients(): Promise<Client[]> {
  const rows = await fetchSheetTab("Clients");
  if (rows === null) return clients;
  return rows
    .filter((r) => r.name && isShown(r.show))
    .map((r, i) => ({
      id: `client-${i + 1}`,
      name: r.name,
      logo_url: toImageUrl(r.logo_url) ?? "",
      bg_color: r.bg_color || "#FFFFFF",
      website_url: orNull(r.website_url),
      created_at: "2026-01-01",
    }));
}

// Projects: from the sheet's Projects tab (sorted by "order"), else the local data file.
async function loadWorks(lang: Lang): Promise<Work[]> {
  const rows = await fetchSheetTab("Projects");
  if (rows === null) return works;
  const allClients = await loadClients();
  const visible = rows
    .filter((r) => r.slug && (r.title || r.title_id) && isShown(r.show))
    .sort((a, b) => toNumber(a.order, 999) - toNumber(b.order, 999));
  const covers = await resolveImageUrls(visible.map((r) => r.cover_image_url));
  return visible.map((r, i) => {
      // The "client" column links to a row in the Clients tab by name.
      // A name that isn't in the Clients tab still shows, just without a logo.
      const clientName = (r.client ?? "").trim();
      const client: Client | null =
        allClients.find((c) => c.name.toLowerCase() === clientName.toLowerCase()) ??
        (clientName
          ? { id: `client-${slugify(clientName)}`, name: clientName, logo_url: "", bg_color: "#FFFFFF", website_url: null, created_at: "2026-01-01" }
          : null);
      return {
        id: `work-${r.slug}`,
        client_id: client?.id ?? null,
        client,
        client_name: r.client ?? "",
        project_url: orNull(r.project_url),
        featured: ["true", "1", "yes", "ya"].includes((r.featured ?? "").trim().toLowerCase()),
        title: pick(r, "title", lang),
        slug: r.slug,
        description: pick(r, "description", lang),
        content: textToHtml(pick(r, "content", lang)),
        cover_image_url: covers[i],
        hero_image_url: null,
        category: pick(r, "category", lang),
        project_year: r.year ?? "",
        bg_color: r.bg_color || "#0004FF",
        objective: orNull(pick(r, "objective", lang)),
        challenges: parseItems(pick(r, "challenges", lang)),
        solutions: parseItems(pick(r, "solutions", lang)),
        timeline: [],
        gallery_urls: [],
        created_at: "2026-01-01",
        updated_at: "2026-01-01",
      };
    });
}

async function loadSetting(key: string, fallback: number): Promise<number> {
  const rows = await fetchSheetTab("Settings");
  const row = rows?.find((r) => r.key === key);
  return row ? toNumber(row.value, fallback) : fallback;
}

// Clients with a logo, for the logo row on the home page.
export async function getAllClients(): Promise<Client[]> {
  return (await loadClients()).filter((c) => c.logo_url !== "").sort((a, b) => a.name.localeCompare(b.name));
}

export async function getAllWorks(lang: Lang): Promise<Work[]> {
  return loadWorks(lang);
}

export async function getWorkBySlug(slug: string, lang: Lang): Promise<Work | null> {
  return (await loadWorks(lang)).find((w) => w.slug === slug) ?? null;
}

export async function getWorksCount(): Promise<number> {
  return loadSetting("project_count", PROJECT_COUNT);
}

export async function getClientsCount(): Promise<number> {
  return loadSetting("client_count", CLIENT_COUNT);
}
