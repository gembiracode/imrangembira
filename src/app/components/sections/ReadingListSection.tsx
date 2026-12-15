import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllBooksWithNotes } from "@/app/lib/reading";
import { getDictionary, localePath, type Lang } from "@/app/i18n";

export default async function ReadingListSection({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  const allBooks = await getAllBooksWithNotes(lang);
  const books = allBooks.filter((b) => b.reading_notes.length > 0).slice(0, 3);

  return (
    <section className="grid gap-8 px-6 pb-20 md:grid-cols-[1fr_1.7fr] md:px-section-x">
      <h2 className="text-3xl leading-tight text-black md:text-[40px]">
        {t.readingSection.title}
      </h2>

      <ul>
        {books.length === 0 && (
          <li className="py-6 text-sm text-neutral-500">{t.readingSection.empty}</li>
        )}

        {books.map((book) => (
          <li key={book.id} className="border-b border-divider">
            <Link
              href={localePath(lang, `/reading/${book.slug}`)}
              className="group flex items-center justify-between gap-4 py-6"
            >
              <span className="text-xl font-medium text-black md:text-2xl">
                {book.title}
              </span>

              <span className="flex items-center gap-2">
                <span className="text-sm text-black">{book.author?.name ?? t.reading.noAuthor}</span>
                <ArrowRight
                  size={20}
                  className="-translate-x-1 opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}