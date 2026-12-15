import Link from "next/link";
import Image from "next/image";
import { Post } from "@/app/lib/posts";
import { localePath, type Lang } from "@/app/i18n";

export default function BlogCard({ title, excerpt, image_url, slug, lang }: Post & { lang: Lang }) {
  return (
    <Link href={localePath(lang, `/writing/${slug}`)} className="group flex flex-col gap-3">
      <div className="relative h-44 w-full overflow-hidden rounded-xl">
        <Image
          src={image_url ?? "/images/image-blog/blog-thumb-1.png"}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>
      <h4 className="text-base leading-snug text-black transition-colors duration-200 group-hover:text-primary">
        {title}
      </h4>
      <p className="line-clamp-2 text-xs leading-relaxed text-muted">
        {excerpt}
      </p>
    </Link>
  );
}