import BlogCard from "@/app/components/ui/BlogCard";
import { getAllPosts } from "@/app/lib/posts";
import type { Lang } from "@/app/i18n";

export default async function BlogSection({ lang }: { lang: Lang }) {
  const posts = await getAllPosts(lang);
  const featuredPosts = posts.slice(0, 3);

  return (
    <section className="grid gap-4 px-6 pb-20 sm:grid-cols-3 md:px-section-x">
      {featuredPosts.map((post) => (
        <BlogCard key={post.id} {...post} lang={lang} />
      ))}
    </section>
  );
}