import type { Author, BookWithNotes } from "@/app/lib/reading";

// Edit these lists to add books and reading notes.
// A book only shows on /reading once it has at least one note.
export const authors: Author[] = [
  { id: "author-mark-manson", name: "Mark Manson", created_at: "2026-08-01" },
  { id: "author-morgan-housel", name: "Morgan Housel", created_at: "2026-08-01" },
  { id: "author-charles-duhigg", name: "Charles Duhigg", created_at: "2026-08-01" },
  { id: "author-steve-krug", name: "Steve Krug", created_at: "2026-08-01" },
];

const author = (id: string) => authors.find((a) => a.id === id) ?? null;

export const books: BookWithNotes[] = [
  {
    id: "book-subtle-art",
    title: "The Subtle Art of Not Giving a F*ck",
    slug: "the-subtle-art-of-not-giving-a-fck",
    author_id: "author-mark-manson",
    author: author("author-mark-manson"),
    cover_image_url: null,
    finished_at: null,
    created_at: "2026-08-01",
    reading_notes: [],
  },
  {
    id: "book-psychology-of-money",
    title: "The Psychology of Money",
    slug: "the-psychology-of-money",
    author_id: "author-morgan-housel",
    author: author("author-morgan-housel"),
    cover_image_url: null,
    finished_at: null,
    created_at: "2026-08-01",
    reading_notes: [],
  },
  {
    id: "book-power-of-habit",
    title: "The Power of Habit",
    slug: "the-power-of-habit",
    author_id: "author-charles-duhigg",
    author: author("author-charles-duhigg"),
    cover_image_url: null,
    finished_at: null,
    created_at: "2026-08-01",
    reading_notes: [],
  },
  {
    id: "book-dont-make-me-think",
    title: "Don't Make Me Think",
    slug: "dont-make-me-think",
    author_id: "author-steve-krug",
    author: author("author-steve-krug"),
    cover_image_url: null,
    finished_at: null,
    created_at: "2026-08-01",
    reading_notes: [],
  },
];
