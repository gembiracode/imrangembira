import { posts } from "@/app/data/posts";
import { fetchDocHtml } from "@/app/lib/google-doc";
import { fetchSheetTab, isShown, orNull, resolveImageUrl, toIsoDate } from "@/app/lib/sheet";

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

type SheetPost = Post & { doc_url: string | null };

// Articles: from the sheet's Articles tab, else the local data file.
// The article text lives in the Google Doc linked in "doc_url" and is loaded for the article page only.
async function loadPosts(): Promise<SheetPost[]> {
  const rows = await fetchSheetTab("Articles");
  if (rows === null) return posts.map((p) => ({ ...p, doc_url: null }));
  const visible = rows.filter((r) => r.slug && r.title && isShown(r.show));
  const images = await Promise.all(visible.map((r) => resolveImageUrl(r.image_url)));
  return visible.map((r, i) => {
      const date = toIsoDate(r.published_at) ?? "2026-01-01";
      return {
        id: `post-${r.slug}`,
        title: r.title,
        slug: r.slug,
        excerpt: r.excerpt ?? "",
        content: "",
        image_url: images[i],
        image_credit_name: orNull(r.image_credit_name),
        image_credit_url: orNull(r.image_credit_url),
        category: r.category ?? "",
        published_at: date,
        created_at: date,
        updated_at: date,
        doc_url: orNull(r.doc_url),
      };
    });
}

function stripDocUrl({ doc_url: _doc, ...post }: SheetPost): Post {
  void _doc;
  return post;
}

export async function getAllPosts(): Promise<Post[]> {
  return (await loadPosts()).sort(byNewest).map(stripDocUrl);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const post = (await loadPosts()).find((p) => p.slug === slug);
  if (!post) return null;
  if (post.doc_url) {
    post.content = (await fetchDocHtml(post.doc_url)) ?? "<p>Artikel ini belum bisa dimuat. Coba lagi nanti.</p>";
  }
  return stripDocUrl(post);
}

export async function getRelatedPosts(currentPost: Post, limit = 2): Promise<Post[]> {
  const others = (await getAllPosts()).filter((p) => p.id !== currentPost.id);
  const sameCategory = others.filter((p) => p.category === currentPost.category);
  // Fallback: kalau tidak ada post lain di kategori yang sama, ambil post terbaru lainnya
  return (sameCategory.length > 0 ? sameCategory : others).slice(0, limit);
}

export async function getPostsCount(): Promise<number> {
  return (await loadPosts()).length;
}
