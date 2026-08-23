"use client";

import { useTransition } from "react";
import { deleteClientEntry } from "./actions";

export default function DeleteClientButton({ clientId }: { clientId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!confirm("Yakin mau hapus client ini? Project yang terhubung tidak akan ikut terhapus.")) return;
    startTransition(() => {
      deleteClientEntry(clientId);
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