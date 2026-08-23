"use client";

import { useTransition } from "react";
import { deleteWork } from "./actions";

export default function DeleteWorkButton({ workId }: { workId: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (!confirm("Yakin mau hapus work ini?")) return;
    startTransition(() => {
      deleteWork(workId);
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