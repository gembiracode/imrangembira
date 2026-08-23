import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";
import { formatReadingPosition, formatRelativeTime } from "@/app/lib/reading";
import { createReadingNote } from "../actions";
import NoteForm from "../NoteForm";
import DeleteNoteButton from "../DeleteNoteButton";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function BookDetailAdminPage({ params }: Props) {
  const { id } = await params;

  const supabase = await createClient();
  const { data: book } = await supabase
    .from("books")
    .select("*, author:authors(name), reading_notes(*)")
    .eq("id", id)
    .single();

  if (!book) notFound();

  const notes = [...(book.reading_notes ?? [])].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  return (
    <div>
      <Link href="/admin/books" className="text-sm text-neutral-500 hover:text-black">
        ← Kembali ke Reading
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-black">{book.title}</h1>
          <p className="mt-1 text-sm text-neutral-500">
            {book.author?.name ?? "Tanpa penulis"} <span className="mx-1">·</span>{" "}
            {book.finished_at ? "Selesai dibaca" : "Sedang dibaca"}
            {notes[0] && (
              <>
                {" "}
                <span className="mx-1">·</span> Terakhir di halaman {notes[0].page_number}
              </>
            )}
          </p>
        </div>
        <Link href={`/admin/books/${book.id}/edit`} className="text-sm text-neutral-600 hover:text-black">
          Edit Buku
        </Link>
      </div>

      <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6">
        <p className="text-sm font-medium text-black">Tambah Catatan Baru</p>
        <div className="mt-4">
          <NoteForm action={createReadingNote} bookId={book.id} />
        </div>
      </div>

      <div className="mt-8">
        <p className="text-sm font-medium text-neutral-500">{notes.length} catatan</p>
        <div className="mt-4 flex flex-col divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
          {notes.length === 0 && <p className="p-6 text-sm text-neutral-500">Belum ada catatan.</p>}

          {notes.map((note) => (
            <div key={note.id} className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs text-neutral-400">
                  {formatRelativeTime(note.created_at)} <span className="mx-1">·</span>{" "}
                  {formatReadingPosition(note)}
                </p>
                <div className="flex items-center gap-3 text-sm">
                  <Link href={`/admin/books/notes/${note.id}/edit`} className="text-neutral-600 hover:text-black">
                    Edit
                  </Link>
                  <DeleteNoteButton noteId={note.id} />
                </div>
              </div>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-black">{note.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}