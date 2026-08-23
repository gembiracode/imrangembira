import Link from "next/link";
import Image from "next/image";
import { Post } from "@/app/lib/posts";

export default function DashboardPostRow({ post }: { post: Post }) {
  return (
    <Link
      href={`/admin/posts/${post.id}/edit`}
      className="flex items-start justify-between gap-6 border-b border-neutral-100 py-6 last:border-none"
    >
      <div className="min-w-0 flex-1">
        <p className="text-sm text-neutral-500">
          {post.category} <span className="mx-1">|</span> {post.published_at}
        </p>
        <h3 className="mt-2 text-lg font-medium text-black">{post.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-500">
          {post.excerpt}
        </p>
      </div>

      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl">
        <Image
          src={post.image_url ?? "/images/image-blog/blog-thumb-1.png"}
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>
    </Link>
  );
}