import { authors, books } from "@/app/data/reading";
import { fetchSheetTab, isShown, orNull, resolveImageUrl, toIsoDate, toNumber } from "@/app/lib/sheet";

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
async function loadBooks(): Promise<BookWithNotes[]> {
  const [bookRows, noteRows] = await Promise.all([fetchSheetTab("Books"), fetchSheetTab("Notes")]);
  if (bookRows === null) return books;
  const visible = bookRows.filter((r) => r.slug && r.title && isShown(r.show));
  const covers = await Promise.all(visible.map((r) => resolveImageUrl(r.cover_image_url)));
  return visible.map((r, idx) => {
      const authorName = orNull(r.author);
      const author: Author | null = authorName
        ? { id: `author-${r.slug}`, name: authorName, created_at: "2026-01-01" }
        : null;
      const reading_notes: ReadingNote[] = (noteRows ?? [])
        .filter((n) => n.book_slug === r.slug && n.content)
        .map((n, i) => ({
          id: `note-${r.slug}-${i + 1}`,
          book_id: `book-${r.slug}`,
          content: n.content,
          page_number: toNumber(n.page, 0),
          chapter: orNull(n.chapter),
          created_at: toIsoDate(n.date) ?? "2026-01-01",
        }));
      return {
        id: `book-${r.slug}`,
        title: r.title,
        slug: r.slug,
        author_id: author?.id ?? null,
        author,
        cover_image_url: covers[idx],
        finished_at: toIsoDate(r.finished_at),
        created_at: "2026-01-01",
        reading_notes,
      };
    });
}

export async function getAllAuthors(): Promise<Author[]> {
  const list = (await loadBooks()).flatMap((b) => (b.author ? [b.author] : []));
  return (list.length ? list : authors).sort((a, b) => a.name.localeCompare(b.name));
}

export async function getAllBooksWithNotes(): Promise<BookWithNotes[]> {
  const sorted = (await loadBooks()).map(withSortedNotes);

  sorted.sort((a, b) => {
    const aLatest = a.reading_notes[0]?.created_at ?? a.created_at;
    const bLatest = b.reading_notes[0]?.created_at ?? b.created_at;
    return new Date(bLatest).getTime() - new Date(aLatest).getTime();
  });

  return sorted;
}

export async function getBookBySlug(slug: string): Promise<BookWithNotes | null> {
  const book = (await loadBooks()).find((b) => b.slug === slug);
  return book ? withSortedNotes(book) : null;
}

export async function getBooksCount(): Promise<number> {
  return (await loadBooks()).length;
}

export function getLatestNote(book: BookWithNotes): ReadingNote | null {
  return book.reading_notes[0] ?? null;
}

export function getBookStatus(book: BookWithNotes): string {
  if (book.finished_at) return "Selesai baca";
  const latest = getLatestNote(book);
  if (!latest) return "Belum dibaca";
  return formatRelativeTime(latest.created_at);
}

export function formatReadingPosition(note: ReadingNote): string {
  const parts = [`Halaman ${note.page_number}`];
  if (note.chapter) parts.unshift(`Bab ${note.chapter}`);
  return parts.join(" | ");
}

export function formatRelativeTime(dateString: string): string {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 60) return `${Math.max(diffMinutes, 1)} menit lalu`;
  if (diffHours < 24) return `${diffHours} jam lalu`;
  if (diffDays < 7) return `${diffDays} hari lalu`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} minggu lalu`;
  return `${Math.floor(diffDays / 30)} bulan lalu`;
}