import Link from "next/link";
import { createClient } from "@/app/lib/supabase/server";
import DeleteWorkButton from "./DeleteWorkButton";

export default async function AdminWorksPage() {
  const supabase = await createClient();
  const { data: works, error } = await supabase
    .from("works")
    .select("*, client:clients(name)")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-black">Works</h1>
          <p className="mt-1 text-sm text-neutral-500">{works?.length ?? 0} project</p>
        </div>
        <Link
          href="/admin/works/new"
          className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
        >
          + Work Baru
        </Link>
      </div>

      {error && (
        <p className="mt-6 text-sm text-red-600">Gagal memuat works: {error.message}</p>
      )}

      <div className="mt-6 flex flex-col divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
        {works?.length === 0 && (
          <p className="p-6 text-sm text-neutral-500">Belum ada work.</p>
        )}

        {works?.map((work) => (
          <div key={work.id} className="flex items-center justify-between gap-4 p-4">
            <div className="min-w-0">
              <p className="truncate font-medium text-black">{work.title}</p>
              <p className="text-xs text-neutral-500">
                {work.client?.name ?? "Tanpa client"} · {work.category} · {work.project_year}
              </p>
            </div>
            <div className="flex flex-shrink-0 items-center gap-3 text-sm">
              <Link href={`/admin/works/${work.id}/edit`} className="text-neutral-600 hover:text-black">
                Edit
              </Link>
              <DeleteWorkButton workId={work.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}