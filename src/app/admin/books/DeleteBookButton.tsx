"use client";

import { useTransition } from "react";
import { deleteBook } from "./actions";

export default function DeleteBookButton({ bookId }: { bookId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!confirm("Yakin mau hapus buku ini? Semua catatan baca untuk buku ini juga akan terhapus.")) return;
    startTransition(() => {
      deleteBook(bookId);
    });
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-red-500 hover:text-red-700 disabled:opacity-50"
    >
      {isPending ? "Menghapus..." : "Hapus"}
    </button>
  );
}