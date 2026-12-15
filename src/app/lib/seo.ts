import type { Metadata } from "next";
import { localePath, type Lang } from "@/app/i18n";

type PageMetaInput = {
  lang: Lang;
  // Path without the language prefix, e.g. "/writing/my-post".
  path: string;
  title: string;
  description?: string | null;
  image?: string | null;
  // "article" for blog posts, "website" for everything else.
  type?: "website" | "article";
  publishedTime?: string;
};

// Shortens text for search results (Google shows about 155–160 characters).
export function clip(text: string | null | undefined, max = 160): string | undefined {
  const plain = (text ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (!plain) return undefined;
  return plain.length <= max ? plain : `${plain.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

// Title, description, canonical link, links to the other language (hreflang)
// and link preview (Open Graph / X) for one page.
export function pageMeta({ lang, path, title, description, image, type = "website", publishedTime }: PageMetaInput): Metadata {
  const url = localePath(lang, path);
  const desc = clip(description);
  const images = image ? [{ url: image }] : undefined;

  return {
    title,
    description: desc,
    alternates: {
      canonical: url,
      languages: {
        en: localePath("en", path),
        id: localePath("id", path),
        "x-default": localePath("en", path),
      },
    },
    openGraph:
      type === "article"
        ? { type: "article", url, title, description: desc, siteName: "Ali Imran", locale: lang === "id" ? "id_ID" : "en_US", images, publishedTime }
        : { type: "website", url, title, description: desc, siteName: "Ali Imran", locale: lang === "id" ? "id_ID" : "en_US", images },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description: desc,
      images: image ? [image] : undefined,
    },
  };
}

// Full date-time with Jakarta time zone, as Google expects for structured data.
// A sheet date like "2026-12-15" becomes "2026-12-15T00:00:00+07:00".
export function isoDateTime(date: string | null | undefined): string | undefined {
  if (!date) return undefined;
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T00:00:00+07:00` : date;
}
