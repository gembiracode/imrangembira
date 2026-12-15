import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllWorks, getWorkBySlug } from "@/app/lib/works";
import { pageMeta } from "@/app/lib/seo";
import { defaultLang, getDictionary, hasLocale, localePath } from "@/app/i18n";
import TimelineChart from "@/app/components/ui/TimelineChart";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;

type Props = PageProps<"/[lang]/works/[slug]">;

// "https://www.riota.co.id/" → "riota.co.id" (a short label for the link).
function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export async function generateStaticParams() {
  const works = await getAllWorks(defaultLang);
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug, lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : defaultLang;
  const work = await getWorkBySlug(slug, lang);

  if (!work) return { title: getDictionary(lang).meta.workNotFound };
  return pageMeta({
    lang,
    path: `/works/${slug}`,
    title: `${work.title} — Ali Imran`,
    description: work.description || work.content,
    image: work.cover_image_url,
  });
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug, lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).works;
  const work = await getWorkBySlug(slug, lang);

  if (!work) notFound();

  return (
    <>
      {/* Hero full-bleed */}
      <div className="relative left-1/2 w-screen -translate-x-1/2">
        <div className="relative h-[420px] w-full overflow-hidden md:h-[520px]">
          {work.hero_image_url ? (
            <Image src={work.hero_image_url} alt={work.title} fill priority className="object-cover" />
          ) : (
            <div className="h-full w-full bg-neutral-900" />
          )}
          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute inset-0 mx-auto flex max-w-[1116px] flex-col justify-end px-6 py-10 md:px-section-x">
            {work.client?.logo_url && (
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ background: work.client.bg_color }}
              >
                <Image src={work.client.logo_url} alt={work.client.name} width={28} height={28} />
              </div>
            )}
            <h1 className="mt-4 text-3xl text-white md:text-[40px]">{work.title}</h1>
            <p className="mt-2 text-sm text-white/80">
              {work.project_year && (
                <>
                  {work.project_year} {(work.category || work.client?.name || work.client_name) && <span className="mx-1">·</span>}{" "}
                </>
              )}
              {work.category}
              {(work.client?.name || work.client_name) && (
                <>
                  {work.category && <span className="mx-1">·</span>} {work.client?.name || work.client_name}
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1116px] overflow-hidden rounded-b-frame bg-white">
        <div className="px-6 py-16 md:px-section-x">
          <Link href={localePath(lang, "/works")} className="text-sm text-muted hover:text-black">
            {t.back}
          </Link>

          {/* Overview */}
          <div
            className="prose prose-neutral mt-8 max-w-2xl text-black prose-p:text-lg prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: work.content }}
          />

          {/* Link to the live result */}
          {work.project_url && (
            <a
              href={work.project_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm text-black transition-colors hover:bg-neutral-100"
            >
              {t.viewProject} · {hostOf(work.project_url)} ↗
            </a>
          )}

          {/* Gallery */}
          {work.gallery_urls.length > 0 && (
            <div className="mt-12 -mx-6 flex gap-4 overflow-x-auto rounded-2xl bg-teal-50 p-6 md:-mx-section-x md:px-section-x">
              {work.gallery_urls.map((url, i) => (
                <div key={i} className="relative h-72 w-40 flex-shrink-0 overflow-hidden rounded-xl">
                  <Image src={url} alt={`${work.title} preview ${i + 1}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          )}

          {/* Objective */}
          {work.objective && (
            <div className="mt-16 grid gap-6 md:grid-cols-[200px_1fr]">
              <p className="text-sm font-medium text-neutral-500">{t.objective}</p>
              <p className="text-black">{work.objective}</p>
            </div>
          )}

          {/* Challenge */}
          {work.challenges.length > 0 && (
            <div className="mt-12 grid gap-6 md:grid-cols-[200px_1fr]">
              <p className="text-sm font-medium text-neutral-500">{t.challenge}</p>
              <div className="flex flex-col gap-8">
                {work.challenges.map((item, i) => (
                  <div key={i}>
                    <p className="font-semibold text-black">{item.title}</p>
                    <p className="mt-2 text-neutral-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Solution */}
          {work.solutions.length > 0 && (
            <div className="mt-12 grid gap-6 md:grid-cols-[200px_1fr]">
              <p className="text-sm font-medium text-neutral-500">{t.solution}</p>
              <div className="flex flex-col gap-8">
                {work.solutions.map((item, i) => (
                  <div key={i}>
                    <p className="font-semibold text-black">{item.title}</p>
                    <p className="mt-2 text-neutral-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Development Process */}
          {work.timeline.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl text-black md:text-[32px]">{t.process}</h2>
              <div className="mt-8">
                <TimelineChart phases={work.timeline} weeks={t.weeks} />
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}