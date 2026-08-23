"use client";

import { useState } from "react";
import CategoryTabs from "@/app/components/ui/CategoryTabs";
import BlogFeaturedCard from "@/app/components/ui/BlogFeaturedCard";
import BlogListItem from "@/app/components/ui/BlogListItem";
import { Post } from "@/app/lib/posts";

type Props = {
  posts: Post[];
};

export default function WritingContent({ posts }: Props) {
  const [category, setCategory] = useState("All Writing");

  const filtered =
    category === "All Writing"
      ? posts
      : posts.filter((post) => post.category === category);

  const featured = filtered.slice(0, 2);
  const rest = filtered.slice(2);

  return (
    <div className="px-6 md:px-section-x">
      <CategoryTabs onChange={setCategory} />

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {featured.map((post) => (
          <BlogFeaturedCard key={post.id} {...post} />
        ))}
      </div>

      {rest.length > 0 && (
        <div className="mt-10 flex flex-col">
          {rest.map((post) => (
            <BlogListItem key={post.id} {...post} />
          ))}
        </div>
      )}

      {filtered.length === 0 && (
        <p className="mt-10 text-sm text-neutral-500">
          Belum ada tulisan di kategori ini.
        </p>
      )}
    </div>
  );
}