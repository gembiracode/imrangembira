import Link from "next/link";
import Image from "next/image";
import { Post } from "@/app/lib/posts";
import { localePath, type Lang } from "@/app/i18n";

export default function BlogFeaturedCard({
  title,
  image_url,
  slug,
  category,
  published_at,
  lang,
}: Post & { lang: Lang }) {
  return (
    <Link href={localePath(lang, `/writing/${slug}`)} className="group flex flex-col gap-3">
      <div className="relative h-52 w-full overflow-hidden rounded-2xl md:h-64">
        <Image
          src={image_url ?? "/images/image-blog/blog-thumb-1.png"}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>
      <p className="text-sm text-neutral-500">
        {category} <span className="mx-1">|</span> {published_at}
      </p>
      <h3 className="text-lg leading-snug text-black transition-colors duration-200 group-hover:text-primary">
        {title}
      </h3>
    </Link>
  );
}