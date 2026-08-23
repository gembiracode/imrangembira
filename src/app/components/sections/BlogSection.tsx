import BlogCard from "@/app/components/ui/BlogCard";
import { getAllPosts } from "@/app/lib/posts";

export default async function BlogSection() {
  const posts = await getAllPosts();
  const featuredPosts = posts.slice(0, 3);

  return (
    <section className="grid gap-4 px-6 pb-20 sm:grid-cols-3 md:px-section-x">
      {featuredPosts.map((post) => (
        <BlogCard key={post.id} {...post} />
      ))}
    </section>
  );
}