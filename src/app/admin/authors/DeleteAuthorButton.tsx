"use client";

import { useTransition } from "react";
import { deleteAuthor } from "./actions";

export default function DeleteAuthorButton({ authorId }: { authorId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!confirm("Yakin mau hapus penulis ini? Buku yang terhubung tidak akan ikut terhapus.")) return;
    startTransition(() => {
      deleteAuthor(authorId);
    });
  };

  return (
    <button onClick={handleDelete} disabled={isPending} className="text-red-500 hover:text-red-700 disabled:opacity-50">
      {isPending ? "Menghapus..." : "Hapus"}
    </button>
  );
}