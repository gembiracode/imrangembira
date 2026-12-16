import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllWorks } from "@/app/lib/works";
import { getDictionary, hasLocale, localePath } from "@/app/i18n";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;
import { pageMeta } from "@/app/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/works">) {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : "en";
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "/works", title: t.meta.works, description: t.meta.description });
}

const CATEGORY_COLORS: Record<string, string> = {
  "Product Design": "bg-accent-green text-on-light",
  Exhibition: "bg-amber-200 text-on-light",
  Branding: "bg-indigo-200 text-on-light",
  "Web Design": "bg-sky-200 text-on-light",
  "UI/UX": "bg-pink-200 text-on-light",
  "Mobile App": "bg-teal-200 text-on-light",
};

export default async function WorksPage({ params }: PageProps<"/[lang]/works">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const works = await getAllWorks(lang);

  return (
    <main className="mx-auto max-w-[1116px] overflow-hidden rounded-b-frame bg-surface">
      <div className="bg-surface-warm px-6 py-16 md:px-section-x md:py-24">
        <h1 className="text-4xl text-ink md:text-[56px]">{t.works.title}</h1>
      </div>

      <div className="grid gap-6 px-6 py-16 sm:grid-cols-2 md:px-section-x">
        {works.length === 0 && <p className="text-sm text-ink-muted">{t.works.empty}</p>}

        {works.map((work) => (
          <Link key={work.id} href={localePath(lang, `/works/${work.slug}`)} className="flex flex-col gap-4">
            <div
              className="relative flex flex-col overflow-hidden rounded-2xl pl-6 pt-6"
              style={{ background: work.bg_color ?? "var(--color-surface-2)" }}
            >
              {work.category ? (
                <span
                  className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                    CATEGORY_COLORS[work.category] ?? "bg-surface/70 text-ink"
                  }`}
                >
                  {work.category}
                </span>
              ) : (
                // Keeps cards the same height when a project has no category yet.
                <span className="h-6" aria-hidden />
              )}

              {/* Thumbnail sits flush against the card's right and bottom edges. */}
              <div className="relative mt-6 h-64 w-full overflow-hidden">
                {work.cover_image_url ? (
                  <Image
                    src={work.cover_image_url}
                    alt={work.title}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover object-left-top"
                  />
                ) : (
                  // No thumbnail yet: show the project name and year.
                  <div className="flex h-full flex-col justify-end pb-6 pr-6">
                    <p className="text-3xl font-medium leading-tight text-on-light/80 md:text-4xl">{work.title}</p>
                    {work.project_year && <p className="mt-2 text-sm text-on-light/50">{work.project_year}</p>}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {work.client?.logo_url && (
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg"
                  style={{ background: work.client.bg_color }}
                >
                  <Image src={work.client.logo_url} alt={work.client.name} width={24} height={24} />
                </div>
              )}
              <div>
                <p className="font-medium text-ink">{work.title}</p>
                <p className="text-sm text-ink-muted">{work.client?.name || work.client_name || work.project_year || "—"}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}