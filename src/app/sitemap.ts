import type { MetadataRoute } from "next";
import { SITE_URL } from "@/app/data/config";
import { localePath, locales } from "@/app/i18n";
import { getAllWorks } from "@/app/lib/works";
import { getAllPosts } from "@/app/lib/posts";
import { getAllBooksWithNotes } from "@/app/lib/reading";

// Rebuilt at most once an hour, so new projects, articles and books from the sheet show up.
export const revalidate = 3600;

const abs = (path: string) => `${SITE_URL}${path === "/" ? "" : path}` || SITE_URL;

// Every page in both languages, each pointing to its other-language version.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [works, posts, books] = await Promise.all([
    getAllWorks("en"),
    getAllPosts("en"),
    getAllBooksWithNotes("en"),
  ]);

  const pages: { path: string; lastModified?: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/works", priority: 0.8 },
    { path: "/writing", priority: 0.8 },
    { path: "/reading", priority: 0.6 },
    { path: "/information", priority: 0.7 },
    { path: "/pricing", priority: 0.7 },
    ...works.map((w) => ({ path: `/works/${w.slug}`, priority: 0.7 })),
    ...posts.map((p) => ({ path: `/writing/${p.slug}`, lastModified: p.updated_at, priority: 0.7 })),
    ...books.map((b) => ({ path: `/reading/${b.slug}`, priority: 0.5 })),
  ];

  return pages.flatMap(({ path, lastModified, priority }) =>
    locales.map((lang) => ({
      url: abs(localePath(lang, path)),
      lastModified,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, abs(localePath(l, path))])),
      },
    })),
  );
}
