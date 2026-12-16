import Link from "next/link";
import { Post } from "@/app/lib/posts";
import { localePath, type Lang } from "@/app/i18n";

export default function RelatedPostsList({ posts, lang, title }: { posts: Post[]; lang: Lang; title: string }) {
  if (posts.length === 0) return null;

  return (
    <div>
      <p className="text-sm font-semibold text-ink">{title}</p>
      <ul className="mt-3 flex flex-col gap-4">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={localePath(lang, `/writing/${post.slug}`)}
              className="text-sm leading-snug text-ink-soft underline decoration-line-strong underline-offset-2 hover:text-ink"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}