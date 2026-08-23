"use client";

import { useTransition } from "react";
import { deleteReadingNote } from "./actions";

export default function DeleteNoteButton({ noteId }: { noteId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!confirm("Yakin mau hapus catatan ini?")) return;
    startTransition(() => {
      deleteReadingNote(noteId);
    });
  };

  return (
    <button onClick={handleDelete} disabled={isPending} className="text-red-500 hover:text-red-700 disabled:opacity-50">
      {isPending ? "Menghapus..." : "Hapus"}
    </button>
  );
}