import { notFound } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";
import NoteForm from "../../../NoteForm";
import { updateReadingNote } from "../../../actions";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
};

export default async function EditNotePage({ params, searchParams }: Props) {
  const { id } = await params;
  const { error } = await searchParams;

  const supabase = await createClient();
  const { data: note } = await supabase
    .from("reading_notes")
    .select("*, book:books(id, title)")
    .eq("id", id)
    .single();

  if (!note) notFound();

  const updateWithId = updateReadingNote.bind(null, id);

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-medium text-black">Edit Catatan</h1>
      <p className="mt-1 text-sm text-neutral-500">
        Buku: {(note.book as unknown as { title: string })?.title}
      </p>

      <div className="mt-8">
        <NoteForm
          action={updateWithId}
          bookId={note.book_id}
          defaultValues={{
            page_number: note.page_number,
            chapter: note.chapter,
            content: note.content,
          }}
          errorMessage={error}
          submitLabel="Simpan Perubahan"
        />
      </div>
    </div>
  );
}