import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/app/lib/supabase/server";
import DeleteClientButton from "./DeleteClientButton";

export default async function AdminClientsPage() {
  const supabase = await createClient();
  const { data: clients, error } = await supabase
    .from("clients")
    .select("*")
    .order("name", { ascending: true });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-black">Client</h1>
          <p className="mt-1 text-sm text-neutral-500">{clients?.length ?? 0} client</p>
        </div>
        <div className="flex gap-3">
  <Link
    href="/admin/clients/bulk-upload"
    className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
  >
    Bulk Upload
  </Link>
  <Link
    href="/admin/clients/new"
    className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
  >
    + Client Baru
  </Link>
</div>
      </div>

      {error && (
        <p className="mt-6 text-sm text-red-600">Gagal memuat client: {error.message}</p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {clients?.length === 0 && (
          <p className="text-sm text-neutral-500">Belum ada client.</p>
        )}

        {clients?.map((client) => (
          <div
            key={client.id}
            className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-4"
          >
            <div
              className="flex h-24 items-center justify-center rounded-xl"
              style={{ background: client.bg_color }}
            >
              <div className="relative h-12 w-32">
                <Image
                  src={client.logo_url}
                  alt={client.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <p className="truncate text-sm font-medium text-black">{client.name}</p>
              <div className="flex flex-shrink-0 items-center gap-3 text-sm">
                <Link
                  href={`/admin/clients/${client.id}/edit`}
                  className="text-neutral-600 hover:text-black"
                >
                  Edit
                </Link>
                <DeleteClientButton clientId={client.id} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}