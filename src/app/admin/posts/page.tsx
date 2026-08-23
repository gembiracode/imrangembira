import Link from "next/link";
import { createClient } from "@/app/lib/supabase/server";
import DeletePostButton from "./DeletePostButton";

export default async function AdminPostsPage() {
  const supabase = await createClient();
  const { data: posts, error } = await supabase
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-medium text-black">Semua Post</h1>
          <p className="mt-1 text-sm text-neutral-500">{posts?.length ?? 0} tulisan</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
        >
          + Post Baru
        </Link>
      </div>

      {error && (
        <p className="mt-6 text-sm text-red-600">Gagal memuat post: {error.message}</p>
      )}

      <div className="mt-6 flex flex-col divide-y divide-neutral-200 rounded-2xl border border-neutral-200 bg-white">
        {posts?.length === 0 && (
          <p className="p-6 text-sm text-neutral-500">Belum ada post.</p>
        )}

        {posts?.map((post) => (
          <div key={post.id} className="flex items-center justify-between gap-4 p-4">
            <div className="min-w-0">
              <p className="truncate font-medium text-black">{post.title}</p>
              <p className="text-xs text-neutral-500">
                {post.category} · {post.published_at}
              </p>
            </div>
            <div className="flex flex-shrink-0 items-center gap-3 text-sm">
              <Link href={`/admin/posts/${post.id}/edit`} className="text-neutral-600 hover:text-black">
                Edit
              </Link>
              <DeletePostButton postId={post.id} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}