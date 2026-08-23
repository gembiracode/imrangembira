import Link from "next/link";
import { createClient } from "@/app/lib/supabase/server";
import DeleteAuthorButton from "./DeleteAuthorButton";

export default async function AdminAuthorsPage() {
  const supabase = await createClient();
  const { data: authors, error } = await supabase.from("authors").select("*").order("name", { ascending: true });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-black">Penulis</h1>
          <p className="mt-1 text-sm text-neutral-500">{authors?.length ?? 0} penulis</p>
        </div>
        <Link
          href="/admin/authors/new"
          className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
        >
          + Penulis Baru
        </Link>
      </div>

      {error && <p className="mt-6 text-sm text-red-600">Gagal memuat penulis: {error.message}</p>}

      <div className="mt-6 flex flex-col divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
        {authors?.length === 0 && <p className="p-6 text-sm text-neutral-500">Belum ada penulis.</p>}
        {authors?.map((author) => (
          <div key={author.id} className="flex items-center justify-between gap-4 p-4">
            <p className="font-medium text-black">{author.name}</p>
            <div className="flex items-center gap-3 text-sm">
              <Link href={`/admin/authors/${author.id}/edit`} className="text-neutral-600 hover:text-black">
                Edit
              </Link>
              <DeleteAuthorButton authorId={author.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}