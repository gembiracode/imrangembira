"use client";

import Link from "next/link";
import DeleteBookButton from "./DeleteBookButton";

export default function BookRowActions({ bookId }: { bookId: string }) {
  return (
    <div
      className="flex flex-shrink-0 items-center gap-3 text-sm"
      onClick={(e) => e.stopPropagation()}
    >
      <Link href={`/admin/books/${bookId}/edit`} className="text-neutral-600 hover:text-black">
        Edit
      </Link>
      <DeleteBookButton bookId={bookId} />
    </div>
  );
}