import { createPublicClient } from "@/app/lib/supabase/public";

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image_url: string | null;
  image_credit_name: string | null;
  image_credit_url: string | null;
  category: string;
  published_at: string;
  created_at: string;
  updated_at: string;
};

export function slugify(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export async function getAllPosts(): Promise<Post[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Gagal memuat posts:", error.message);
    return [];
  }

  return data ?? [];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const supabase = createPublicClient();
  const { data } = await supabase
    .from("posts")
    .select("*")
    .eq("slug", slug)
    .single();

  return data;
}

export async function getRelatedPosts(currentPost: Post, limit = 2): Promise<Post[]> {
  const supabase = createPublicClient();

  const { data } = await supabase
    .from("posts")
    .select("*")
    .eq("category", currentPost.category)
    .neq("id", currentPost.id)
    .order("published_at", { ascending: false })
    .limit(limit);

  if (data && data.length > 0) return data;

  // Fallback: kalau tidak ada post lain di kategori yang sama, ambil post terbaru lainnya
  const { data: fallback } = await supabase
    .from("posts")
    .select("*")
    .neq("id", currentPost.id)
    .order("published_at", { ascending: false })
    .limit(limit);

  return fallback ?? [];
}

export async function getPostsCount(): Promise<number> {
  const supabase = createPublicClient();
  const { count } = await supabase
    .from("posts")
    .select("*", { count: "exact", head: true });

  return count ?? 0;
}