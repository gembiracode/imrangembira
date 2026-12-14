import Link from "next/link";
import Image from "next/image";
import {
  getAllBooksWithNotes,
  getLatestNote,
  getBookStatus,
  formatRelativeTime,
  formatReadingPosition,
} from "@/app/lib/reading";
import BookCard, { BookCoverOnly } from "@/app/components/ui/BookCard";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;

export const metadata = {
  title: "Reading — Ali Imran",
};

export default async function ReadingPage() {
  const allBooks = await getAllBooksWithNotes();
  const books = allBooks.filter((b) => b.reading_notes.length > 0);

  const heroBook = books[0];
  const heroNote = heroBook ? getLatestNote(heroBook) : null;

  const recentBooks = books.slice(0, 3);

  const bibliography = [...books].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );

  return (
    <main className="mx-auto max-w-[1116px] overflow-hidden rounded-b-frame bg-white py-16">
      <div className="px-6 md:px-section-x">
        <h1 className="text-3xl text-black md:text-[40px]">The last time I came across this!</h1>
        <p className="mt-4 max-w-md text-neutral-600">
          Because for the past five years, I&apos;ve stayed committed to one thing: helping the
          products and teams I work with keep moving forward.
        </p>

        {heroBook && heroNote && (
  <Link
    href={`/reading/${heroBook.slug}`}
    className="relative mt-8 flex flex-col items-start overflow-hidden rounded-2xl bg-accent-green-light p-0 md:h-[325px] md:w-[888px] md:flex-row"
  >
    {/* Elemen dekoratif hijau di belakang teks */}
    <Image
      src="/images/super-graphic.svg"
      alt=""
      aria-hidden
      width={400}
      height={400}
      className="pointer-events-none absolute left-40 top-1/2 z-0 hidden -translate-y-1/2 select-none opacity-40 mix-blend-multiply md:block"
    />

    <div className="relative z-10 flex-1 p-8 md:p-10">
      <div className="flex items-center justify-between text-sm text-neutral-500">
        <span>{formatRelativeTime(heroNote.created_at)}</span>
        <span>{formatReadingPosition(heroNote)}</span>
      </div>
      <p className="mt-6 line-clamp-6 whitespace-pre-line font-body text-lg leading-relaxed text-black">
        {heroNote.content}
      </p>
    </div>

                <div className="relative z-10 h-56 w-full flex-shrink-0 md:h-full md:w-64">
      {heroBook.cover_image_url && (
        <Image src={heroBook.cover_image_url} alt={heroBook.title} fill className="object-cover" />
      )}
    </div>
  </Link>
)}

        {recentBooks.length > 0 && (
  <div className="mt-10 flex flex-wrap gap-6">
    {recentBooks.map((book) => (
      <Link key={book.id} href={`/reading/${book.slug}`} className="w-[274.67px]">
        <div
          className="flex flex-row items-center justify-center"
          style={{
            width: "274.67px",
            height: "274.67px",
            background: "#F5F9FD",
            boxShadow: "0px 4px 0px #D6E4F2",
            borderRadius: "16px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <BookCoverOnly cover={book.cover_image_url ?? "/images/image-blog/blog-thumb-1.png"} title={book.title} />
        </div>

        <p className="mt-4 text-lg font-medium text-black">{book.title}</p>
        <p className="mt-1 text-sm text-neutral-500">
          {book.author?.name ?? "Tanpa penulis"} <span className="mx-1">|</span> {getBookStatus(book)}
        </p>
      </Link>
    ))}
  </div>
)}

        <h2 className="mt-16 max-w-2xl text-2xl leading-snug text-black md:text-[32px]">
          I always love talking about books I&apos;ve read. Here is a list of every review I have
          written, in chronological order:
        </h2>

        <div className="mt-10 flex flex-col">
  {bibliography.length === 0 && (
    <p className="py-6 text-sm text-neutral-500">Belum ada buku.</p>
  )}
  {bibliography.map((book, index) => (
    <Link
      key={book.id}
      href={`/reading/${book.slug}`}
      className="flex items-baseline justify-between gap-4 border-b border-neutral-100 py-8 last:border-none"
    >
      <span className="flex items-baseline gap-4">
        <span className="text-sm text-neutral-400">{index + 1}.</span>
        <span className="font-medium text-black hover:underline">{book.title}</span>
      </span>
      <span className="flex-shrink-0 text-sm text-neutral-500">
        {book.author?.name ?? "Tanpa penulis"}
      </span>
    </Link>
  ))}
</div>
      </div>
    </main>
  );
}