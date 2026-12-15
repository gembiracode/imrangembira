"use client";

import { useState } from "react";
import CategoryTabs from "@/app/components/ui/CategoryTabs";
import BlogFeaturedCard from "@/app/components/ui/BlogFeaturedCard";
import BlogListItem from "@/app/components/ui/BlogListItem";
import { Post } from "@/app/lib/posts";
import type { Lang } from "@/app/i18n";

type Props = {
  posts: Post[];
  lang: Lang;
  allLabel: string;
  emptyLabel: string;
};

export default function WritingContent({ posts, lang, allLabel, emptyLabel }: Props) {
  // Tabs come from the categories the articles actually use.
  const categories = [allLabel, ...new Set(posts.map((post) => post.category).filter(Boolean))];
  const [category, setCategory] = useState(allLabel);

  const filtered = category === allLabel ? posts : posts.filter((post) => post.category === category);

  const featured = filtered.slice(0, 2);
  const rest = filtered.slice(2);

  return (
    <div className="px-6 md:px-section-x">
      <CategoryTabs categories={categories} active={category} onChange={setCategory} />

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {featured.map((post) => (
          <BlogFeaturedCard key={post.id} {...post} lang={lang} />
        ))}
      </div>

      {rest.length > 0 && (
        <div className="mt-10 flex flex-col">
          {rest.map((post) => (
            <BlogListItem key={post.id} {...post} lang={lang} />
          ))}
        </div>
      )}

      {filtered.length === 0 && (
        <p className="mt-10 text-sm text-neutral-500">
          {emptyLabel}
        </p>
      )}
    </div>
  );
}