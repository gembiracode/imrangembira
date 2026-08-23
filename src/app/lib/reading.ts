import { createPublicClient } from "@/app/lib/supabase/public";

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

export async function getAllAuthors(): Promise<Author[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase.from("authors").select("*").order("name", { ascending: true });

  if (error) {
    console.error("Gagal memuat authors:", error.message);
    return [];
  }

  return data ?? [];
}

export async function getAllBooksWithNotes(): Promise<BookWithNotes[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("books")
    .select("*, author:authors(*), reading_notes(*)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Gagal memuat books:", error.message);
    return [];
  }

  const books = (data ?? []) as BookWithNotes[];

  books.forEach((book) => {
    book.reading_notes.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  });

  books.sort((a, b) => {
    const aLatest = a.reading_notes[0]?.created_at ?? a.created_at;
    const bLatest = b.reading_notes[0]?.created_at ?? b.created_at;
    return new Date(bLatest).getTime() - new Date(aLatest).getTime();
  });

  return books;
}

export async function getBookBySlug(slug: string): Promise<BookWithNotes | null> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("books")
    .select("*, author:authors(*), reading_notes(*)")
    .eq("slug", slug)
    .single();

  if (!data) return null;

  const book = data as BookWithNotes;
  book.reading_notes.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

  return book;
}

export async function getBooksCount(): Promise<number> {
  const supabase = createPublicClient();
  const { count } = await supabase.from("books").select("*", { count: "exact", head: true });
  return count ?? 0;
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