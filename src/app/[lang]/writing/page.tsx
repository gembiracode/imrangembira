import WritingHero from "@/app/components/sections/WritingHero";
import WritingContent from "@/app/components/sections/WritingContent";
import { notFound } from "next/navigation";
import { getAllPosts } from "@/app/lib/posts";
import { getDictionary, hasLocale } from "@/app/i18n";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;
import { pageMeta } from "@/app/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/writing">) {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : "en";
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "/writing", title: t.meta.writing, description: t.meta.description });
}

export default async function WritingPage({ params }: PageProps<"/[lang]/writing">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const posts = await getAllPosts(lang);

  return (
    <>
      <WritingHero
        posts={posts.slice(0, 3)}
        lang={lang}
        prevLabel={t.writing.prevSlide}
        nextLabel={t.writing.nextSlide}
      />

      <main className="mx-auto max-w-[1116px] overflow-hidden rounded-b-frame bg-surface pb-16">
        <div className="mt-12">
          <WritingContent
            posts={posts}
            lang={lang}
            allLabel={t.writing.all}
            emptyLabel={t.writing.emptyCategory}
          />
        </div>
      </main>
    </>
  );
}