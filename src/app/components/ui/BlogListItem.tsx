import Link from "next/link";
import Image from "next/image";
import { Post } from "@/app/lib/posts";
import { localePath, type Lang } from "@/app/i18n";

export default function BlogListItem({
  title,
  excerpt,
  image_url,
  slug,
  category,
  published_at,
  lang,
}: Post & { lang: Lang }) {
  return (
    <Link
      href={localePath(lang, `/writing/${slug}`)}
      className="group flex items-center justify-between gap-8 border-b border-neutral-200 py-8 first:pt-0 last:border-none"
    >
      <div className="flex-1">
        <p className="text-sm text-neutral-500">
          {category} <span className="mx-1">|</span> {published_at}
        </p>
        <h3 className="mt-2 text-xl leading-snug text-black transition-colors duration-200 group-hover:text-primary md:text-2xl">
          {title}
        </h3>
        <p className="mt-2 line-clamp-2 max-w-lg text-sm leading-relaxed text-muted">
          {excerpt}
        </p>
      </div>

      <div className="relative h-24 w-32 flex-shrink-0 overflow-hidden rounded-xl md:h-28 md:w-40">
        <Image
          src={image_url ?? "/images/image-blog/blog-thumb-1.png"}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>
    </Link>
  );
}