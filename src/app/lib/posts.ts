import { posts } from "@/app/data/posts";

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

const byNewest = (a: Post, b: Post) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime();

export async function getAllPosts(): Promise<Post[]> {
  return [...posts].sort(byNewest);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return posts.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedPosts(currentPost: Post, limit = 2): Promise<Post[]> {
  const others = (await getAllPosts()).filter((p) => p.id !== currentPost.id);
  const sameCategory = others.filter((p) => p.category === currentPost.category);
  // Fallback: kalau tidak ada post lain di kategori yang sama, ambil post terbaru lainnya
  return (sameCategory.length > 0 ? sameCategory : others).slice(0, limit);
}

export async function getPostsCount(): Promise<number> {
  return posts.length;
}
