import { authors, books } from "@/app/data/reading";
import { getDictionary, pick, type Lang } from "@/app/i18n";
import { fetchSheetTab, isShown, orNull, resolveImageUrls, toIsoDate, toNumber } from "@/app/lib/sheet";

export type Author = {
  id: string;
  name: string;
  created_at: string;
};

export type ReadingNote = {
  id: string;
  book_id: string;
  content: string;
  page_number: number;
  chapter: string | null;
  created_at: string;
};

export type Book = {
  id: string;
  title: string;
  slug: string;
  author_id: string | null;
  cover_image_url: string | null;
  // Optional header color from the sheet (hex). Empty = taken from the cover.
  bg_color?: string | null;
  finished_at: string | null;
  created_at: string;
  author: Author | null;
};

export type BookWithNotes = Book & {
  reading_notes: ReadingNote[];
};

export function slugifyBook(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

const byNewestNote = (a: ReadingNote, b: ReadingNote) =>
  new Date(b.created_at).getTime() - new Date(a.created_at).getTime();

function withSortedNotes(book: BookWithNotes): BookWithNotes {
  return { ...book, reading_notes: [...book.reading_notes].sort(byNewestNote) };
}

// Books and reading notes: from the sheet's Books and Notes tabs, else the local data file.
async function loadBooks(lang: Lang): Promise<BookWithNotes[]> {
  const [bookRows, noteRows] = await Promise.all([fetchSheetTab("Books"), fetchSheetTab("Notes")]);
  if (bookRows === null) return books;
  const visible = bookRows.filter((r) => r.slug && (r.title || r.title_id) && isShown(r.show));
  const covers = await resolveImageUrls(visible.map((r) => r.cover_image_url));
  return visible.map((r, idx) => {
      const authorName = orNull(r.author);
      const author: Author | null = authorName
        ? { id: `author-${r.slug}`, name: authorName, created_at: "2026-01-01" }
        : null;
      const reading_notes: ReadingNote[] = (noteRows ?? [])
        .filter((n) => n.book_slug === r.slug && (n.content || n.content_id))
        .map((n, i) => ({
          id: `note-${r.slug}-${i + 1}`,
          book_id: `book-${r.slug}`,
          content: pick(n, "content", lang),
          page_number: toNumber(n.page, 0),
          chapter: orNull(pick(n, "chapter", lang)),
          created_at: toIsoDate(n.date) ?? "2026-01-01",
        }));
      return {
        id: `book-${r.slug}`,
        title: pick(r, "title", lang),
        slug: r.slug,
        author_id: author?.id ?? null,
        author,
        cover_image_url: covers[idx],
        bg_color: orNull(r.bg_color),
        finished_at: toIsoDate(r.finished_at),
        created_at: "2026-01-01",
        reading_notes,
      };
    });
}

export async function getAllAuthors(lang: Lang): Promise<Author[]> {
  const list = (await loadBooks(lang)).flatMap((b) => (b.author ? [b.author] : []));
  return (list.length ? list : authors).sort((a, b) => a.name.localeCompare(b.name));
}

export async function getAllBooksWithNotes(lang: Lang): Promise<BookWithNotes[]> {
  const sorted = (await loadBooks(lang)).map(withSortedNotes);

  sorted.sort((a, b) => {
    const aLatest = a.reading_notes[0]?.created_at ?? a.created_at;
    const bLatest = b.reading_notes[0]?.created_at ?? b.created_at;
    return new Date(bLatest).getTime() - new Date(aLatest).getTime();
  });

  return sorted;
}

export async function getBookBySlug(slug: string, lang: Lang): Promise<BookWithNotes | null> {
  const book = (await loadBooks(lang)).find((b) => b.slug === slug);
  return book ? withSortedNotes(book) : null;
}

export async function getBooksCount(lang: Lang): Promise<number> {
  return (await loadBooks(lang)).length;
}

export function getLatestNote(book: BookWithNotes): ReadingNote | null {
  return book.reading_notes[0] ?? null;
}

export function getBookStatus(book: BookWithNotes, lang: Lang): string {
  const t = getDictionary(lang).reading;
  if (book.finished_at) return t.finished;
  const latest = getLatestNote(book);
  if (!latest) return t.notStarted;
  return formatRelativeTime(latest.created_at, lang);
}

export function formatReadingPosition(note: ReadingNote, lang: Lang): string {
  const t = getDictionary(lang).reading;
  // Page is optional: notes written from a summary have a chapter but no page.
  const parts: string[] = [];
  if (note.chapter) parts.push(`${t.chapter} ${note.chapter}`);
  if (note.page_number > 0) parts.push(`${t.page} ${note.page_number}`);
  return parts.join(" | ");
}

export function formatRelativeTime(dateString: string, lang: Lang): string {
  const t = getDictionary(lang).reading;
  const diffMs = Date.now() - new Date(dateString).getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 60) return t.minutesAgo(Math.max(diffMinutes, 1));
  if (diffHours < 24) return t.hoursAgo(diffHours);
  if (diffDays < 7) return t.daysAgo(diffDays);
  if (diffDays < 30) return t.weeksAgo(Math.floor(diffDays / 7));
  return t.monthsAgo(Math.floor(diffDays / 30));
}
