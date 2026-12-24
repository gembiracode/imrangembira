import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getAllBooksWithNotes, getBookBySlug, getBookStatus, formatRelativeTime, formatReadingPosition } from "@/app/lib/reading";
import { BookCoverOnly } from "@/app/components/ui/BookCard";
import TableOfContents from "@/app/components/ui/TableOfContents";
import ShareStoryButton from "@/app/components/ui/ShareStoryButton";
import { pageMeta } from "@/app/lib/seo";
import { getBookColors } from "@/app/lib/book-color";
import { defaultLang, getDictionary, hasLocale, localePath, dateLocale } from "@/app/i18n";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;

type Props = PageProps<"/[lang]/reading/[slug]">;

export async function generateStaticParams() {
  const books = await getAllBooksWithNotes(defaultLang);
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug, lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : defaultLang;
  const book = await getBookBySlug(slug, lang);

  if (!book) return { title: getDictionary(lang).meta.bookNotFound };
  return pageMeta({
    lang,
    path: `/reading/${slug}`,
    title: `${book.title} — Ali Imran`,
    description: book.reading_notes[0]?.content ?? `${book.title}${book.author?.name ? ` — ${book.author.name}` : ""}`,
    image: book.cover_image_url,
  });
}

export default async function BookDetailPage({ params }: Props) {
  const { slug, lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).reading;
  const book = await getBookBySlug(slug, lang);

  if (!book) {
    notFound();
  }

  const colors = await getBookColors(book.cover_image_url, book.bg_color);
  const allBooks = await getAllBooksWithNotes(lang);
const otherRecentBooks = allBooks
  .filter((b) => b.id !== book.id && b.reading_notes.length > 0)
  .slice(0, 3);

  return (
    <>
      {/* Hero full-bleed */}
<div className="relative left-1/2 w-screen -translate-x-1/2">
<div className="isolate flex flex-col items-center overflow-hidden py-10 md:h-[485px] md:py-20" style={{ backgroundColor: colors.background }}>
  <div className="mx-auto flex w-full max-w-[1116px] flex-1 flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-section-x">     <div>
      <h1 className="text-3xl leading-tight md:text-[48px]" style={{ color: colors.text }}>{book.title}</h1>
<p className="mt-3 text-lg" style={{ color: colors.muted }}>{book.author?.name ?? t.noAuthor}</p>
    </div>

    {book.cover_image_url && (
      <div className="relative h-56 w-40 flex-shrink-0 md:h-72 md:w-52">
        <Image
          src={book.cover_image_url}
          alt={book.title}
          fill
          className="rounded-lg object-cover shadow-xl"
        />
      </div>
    )}
    </div>
  </div>
</div>

      <main className="mx-auto max-w-[1116px] rounded-b-frame bg-surface">
        <div className="px-6 py-16 md:px-section-x">
          {/* Notes list (20%) beside the notes (80%) */}
          <div className="grid gap-12 md:grid-cols-[1fr_4fr]">
            <aside className="hidden md:sticky md:top-24 md:block md:h-fit">
              <TableOfContents
                title={t.notesList}
                headings={book.reading_notes.map((note) => ({
                  id: `note-${note.id}`,
                  text: `${formatReadingPosition(note, lang)} · ${new Date(note.created_at).toLocaleDateString(dateLocale[lang], { day: "numeric", month: "short", year: "numeric" })}`,
                }))}
              />
            </aside>

          {/* Reading notes */}
<div className="flex min-w-0 flex-col divide-y divide-line-soft">
  {book.reading_notes.length === 0 && (
    <p className="py-6 text-sm text-ink-muted">{t.emptyNotes}</p>
  )}

  {book.reading_notes.map((note) => (
    <div key={note.id} id={`note-${note.id}`} className="flex scroll-mt-24 items-start py-10 first:pt-0">
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between text-sm text-ink-subtle">
          <span>{formatRelativeTime(note.created_at, lang)}</span>
          <span>{formatReadingPosition(note, lang)}</span>
        </div>
        <p className="mt-4 whitespace-pre-line font-body text-base leading-relaxed text-ink md:text-[17px]">
          {note.content}
        </p>
        <div className="mt-6">
          <ShareStoryButton
            imageUrl={localePath(lang, `/reading/${book.slug}/story/${note.id.slice(`note-${book.slug}-`.length)}`)}
            fileName={`${book.slug}-${note.id.slice(`note-${book.slug}-`.length)}.png`}
            label={t.shareStory}
          />
        </div>
      </div>
    </div>
  ))}
</div>
          </div>

          {/* Other recent books */}
{otherRecentBooks.length > 0 && (
  <div className="mt-16 border-t border-line-soft pt-16">
    <h2 className="text-2xl text-ink md:text-[32px]">{t.title}</h2>
    <div className="mt-8 flex flex-wrap gap-6">
      {otherRecentBooks.map((otherBook) => (
        <Link key={otherBook.id} href={localePath(lang, `/reading/${otherBook.slug}`)} className="w-[274.67px]">
          <div
            className="flex flex-row items-center justify-center"
            style={{
              width: "274.67px",
              height: "274.67px",
              background: "var(--color-surface-2)",
              boxShadow: "0px 4px 0px var(--color-surface-shadow)",
              borderRadius: "16px",
            }}
          >
            <BookCoverOnly
              title={otherBook.title}
              cover={otherBook.cover_image_url ?? "/images/image-blog/blog-thumb-1.png"}
            />
          </div>

          <p className="mt-4 text-lg font-medium text-ink">{otherBook.title}</p>
          <p className="mt-1 text-sm text-ink-muted">
            {otherBook.author?.name ?? t.noAuthor} <span className="mx-1">|</span>{" "}
            {getBookStatus(otherBook, lang)}
          </p>
        </Link>
      ))}
    </div>
  </div>
)}
        </div>
      </main>
    </>
  );
}