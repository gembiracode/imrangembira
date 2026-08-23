import Link from "next/link";
import { Post } from "@/app/lib/posts";

export default function RelatedPostsList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;

  return (
    <div>
      <p className="text-sm font-semibold text-black">Read More</p>
      <ul className="mt-3 flex flex-col gap-4">
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={`/writing/${post.slug}`}
              className="text-sm leading-snug text-neutral-600 underline decoration-neutral-300 underline-offset-2 hover:text-black"
            >
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}