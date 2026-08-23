"use client";

import { useState } from "react";
import { createReadingNote } from "../../actions";

type BookOption = { id: string; title: string; author_name: string | null };

export default function NewReadingNotePage() {
  return <NewReadingNoteForm />;
}

function NewReadingNoteForm() {
  return <NewReadingNoteFormInner />;
}

function NewReadingNoteFormInner() {
  const [books, setBooks] = useState<BookOption[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [selectedAuthor, setSelectedAuthor] = useState("");

  if (!loaded) {
    fetch("/api/books-list")
      .then((r) => r.json())
      .then((data) => {
        setBooks(data.books ?? []);
        setLoaded(true);
      });
  }

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-medium text-black">Catatan Baca Baru</h1>
      <p className="mt-1 text-sm text-neutral-500">Tulis progres bacaanmu hari ini.</p>

      <form action={createReadingNote} className="mt-8 flex flex-col gap-6">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="book_id" className="text-sm font-medium text-neutral-700">
            Buku
          </label>
          <select
            id="book_id"
            name="book_id"
            required
            onChange={(e) => {
              const book = books.find((b) => b.id === e.target.value);
              setSelectedAuthor(book?.author_name ?? "");
            }}
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          >
            <option value="">Pilih buku...</option>
            {books.map((book) => (
              <option key={book.id} value={book.id}>
                {book.title}
              </option>
            ))}
          </select>
          {selectedAuthor && <p className="text-xs text-neutral-500">Penulis: {selectedAuthor}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="page_number" className="text-sm font-medium text-neutral-700">
              Halaman
            </label>
            <input
              id="page_number"
              name="page_number"
              type="number"
              min={1}
              required
              className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="chapter" className="text-sm font-medium text-neutral-700">
              Bab (opsional)
            </label>
            <input
              id="chapter"
              name="chapter"
              placeholder="4"
              className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="content" className="text-sm font-medium text-neutral-700">
            Catatan
          </label>
          <textarea
            id="content"
            name="content"
            required
            rows={8}
            placeholder="Tulis apa yang kamu pikirkan tentang bagian yang baru dibaca..."
            className="rounded-lg border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>

        <button type="submit" className="self-start rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
          Simpan Catatan
        </button>
      </form>
    </div>
  );
}