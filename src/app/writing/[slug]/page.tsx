import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/app/lib/posts";
import { processContent, estimateReadingTime, formatIndonesianDate } from "@/app/lib/content-utils";
import WritingDetailHero from "@/app/components/sections/WritingDetailHero";
import TableOfContents from "@/app/components/ui/TableOfContents";
import RelatedPostsList from "@/app/components/ui/RelatedPostsList";
import ShareButtons from "@/app/components/ui/ShareButtons";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  return {
    title: post ? `${post.title} — Ali Imran` : "Tulisan tidak ditemukan",
  };
}

export default async function WritingDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post);
  const { html, headings } = processContent(post.content);
  const readingMinutes = estimateReadingTime(post.content);

  return (
    <>
      <WritingDetailHero post={post} />

      <main className="mx-auto max-w-[1116px] rounded-b-frame bg-white">
        <div className="grid gap-12 px-6 py-16 md:grid-cols-[240px_1fr] md:px-section-x">
          <aside className="flex flex-col gap-8 md:sticky md:top-24 md:h-fit">
  <p className="text-sm text-neutral-500">
    by Ali Imran <span className="mx-1">|</span> {readingMinutes} menit baca
  </p>

  <TableOfContents headings={headings} />
  <RelatedPostsList posts={relatedPosts} />
  <ShareButtons title={post.title} />
</aside>

          <article>
            <p className="text-sm text-neutral-400">
              Terakhir diedit: {formatIndonesianDate(post.updated_at)}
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
          <Link href="/writing" className="text-sm text-muted transition-colors hover:text-black">
            ← Kembali ke Writing
          </Link>
        </div>
      </main>
    </>
  );
}