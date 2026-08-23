import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/app/lib/supabase/server";
import BookRowActions from "./BookRowActions";

export default async function AdminBooksPage() {
  const supabase = await createClient();
  const { data: books, error } = await supabase
    .from("books")
    .select("*, author:authors(name), reading_notes(page_number, created_at)")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-black">Reading</h1>
          <p className="mt-1 text-sm text-neutral-500">{books?.length ?? 0} buku</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/authors" className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50">
            Kelola Penulis
          </Link>
          <Link href="/admin/books/new" className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800">
            + Buku Baru
          </Link>
        </div>
      </div>

      {error && <p className="mt-6 text-sm text-red-600">Gagal memuat buku: {error.message}</p>}

      <div className="mt-6 flex flex-col divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
        {books?.length === 0 && <p className="p-6 text-sm text-neutral-500">Belum ada buku.</p>}

        {books?.map((book) => {
          const notes = [...(book.reading_notes ?? [])].sort(
            (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
          const latestPage = notes[0]?.page_number;

          return (
            <Link
              key={book.id}
              href={`/admin/books/${book.id}`}
              className="flex items-center justify-between gap-4 p-4 transition-colors hover:bg-neutral-50"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative h-14 w-10 flex-shrink-0 overflow-hidden rounded bg-neutral-100">
                  {book.cover_image_url && (
                    <Image src={book.cover_image_url} alt={book.title} fill className="object-cover" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium text-black">{book.title}</p>
                  <p className="text-xs text-neutral-500">
                    {book.author?.name ?? "Tanpa penulis"} <span className="mx-1">·</span>{" "}
                    {book.finished_at ? "Selesai" : "Sedang dibaca"} <span className="mx-1">·</span>{" "}
                    {latestPage ? `Hal. ${latestPage}` : "Belum ada catatan"}
                  </p>
                </div>
              </div>

              <BookRowActions bookId={book.id} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}