import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/app/lib/posts";
import { processContent, estimateReadingTime, formatDate } from "@/app/lib/content-utils";
import { clip, isoDateTime, pageMeta } from "@/app/lib/seo";
import { SITE_URL } from "@/app/data/config";
import { defaultLang, getDictionary, hasLocale, localePath } from "@/app/i18n";
import WritingDetailHero from "@/app/components/sections/WritingDetailHero";
import TableOfContents from "@/app/components/ui/TableOfContents";
import RelatedPostsList from "@/app/components/ui/RelatedPostsList";
import ShareButtons from "@/app/components/ui/ShareButtons";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;

type Props = PageProps<"/[lang]/writing/[slug]">;

export async function generateStaticParams() {
  const posts = await getAllPosts(defaultLang);
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug, lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : defaultLang;
  const post = await getPostBySlug(slug, lang);

  if (!post) return { title: getDictionary(lang).meta.postNotFound };
  return pageMeta({
    lang,
    path: `/writing/${slug}`,
    title: `${post.title} — Ali Imran`,
    description: post.excerpt,
    image: post.image_url,
    type: "article",
    publishedTime: isoDateTime(post.published_at),
  });
}

export default async function WritingDetailPage({ params }: Props) {
  const { slug, lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).writing;
  const post = await getPostBySlug(slug, lang);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post, lang);
  const { html, headings } = processContent(post.content);
  const readingMinutes = estimateReadingTime(post.content);

  // Structured data so Google can show the title, date, author and image in results.
  const url = `${SITE_URL}${localePath(lang, `/writing/${slug}`)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: clip(post.excerpt),
    image: post.image_url ? [post.image_url] : undefined,
    datePublished: isoDateTime(post.published_at),
    dateModified: isoDateTime(post.updated_at || post.published_at),
    inLanguage: lang,
    url,
    mainEntityOfPage: url,
    articleSection: post.category || undefined,
    author: {
      "@type": "Person",
      name: "Ali Imran",
      jobTitle: "AI Design Engineer",
      url: SITE_URL,
      sameAs: ["https://www.linkedin.com/in/gembira", "https://dribbble.com/imrangembira"],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <WritingDetailHero post={post} photoBy={t.photoBy} on={t.on} />

      <main className="mx-auto max-w-[1116px] rounded-b-frame bg-white">
        <div className="grid gap-12 px-6 py-16 md:grid-cols-[240px_1fr] md:px-section-x">
          <aside className="flex flex-col gap-8 md:sticky md:top-24 md:h-fit">
  <p className="text-sm text-neutral-500">
    {t.by} <span className="mx-1">|</span> {t.minRead(readingMinutes)}
  </p>

  <TableOfContents headings={headings} title={t.inThisArticle} />
  <RelatedPostsList posts={relatedPosts} lang={lang} title={t.readMore} />
  <ShareButtons
    title={post.title}
    labels={{
      share: t.share,
      linkCopied: t.linkCopied,
      shareToX: t.shareTo("X"),
      shareToWhatsApp: t.shareTo("WhatsApp"),
      shareToInstagram: t.shareTo("Instagram"),
    }}
  />
</aside>

          <article>
            <p className="text-sm text-neutral-400">
              {t.lastEdited} {formatDate(post.updated_at, lang)}
            </p>

            <h1 className="mt-3 font-heading text-3xl leading-tight text-black md:text-[40px]">
  {post.title}
</h1>

            <div
  className="prose prose-neutral mt-8 max-w-none font-body text-black prose-p:text-xl prose-p:leading-relaxed prose-li:text-xl prose-blockquote:text-xl prose-h2:mt-10 prose-h2:font-sans prose-h2:text-2xl prose-h2:font-semibold"
  dangerouslySetInnerHTML={{ __html: html }}
/>
          </article>
        </div>

        <div className="border-t border-neutral-200 px-6 py-8 md:px-section-x">
          <Link href={localePath(lang, "/writing")} className="text-sm text-muted transition-colors hover:text-black">
            {t.back}
          </Link>
        </div>
      </main>
    </>
  );
}