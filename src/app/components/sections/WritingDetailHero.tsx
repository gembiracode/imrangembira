import Image from "next/image";
import { Post } from "@/app/lib/posts";

export default function WritingDetailHero({ post, photoBy, on }: { post: Post; photoBy: string; on: string }) {
  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2">
      <div className="relative h-[420px] w-full overflow-hidden md:h-[560px]">
        <Image
          src={post.image_url ?? "/images/image-blog/blog-thumb-1.png"}
          alt={post.title}
          fill
          priority
          className="object-cover"
        />

        {post.image_credit_name && (
          <>
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 to-transparent" />
            <p className="absolute bottom-6 left-6 text-sm text-white md:left-section-x">
              {photoBy}{" "}
              {post.image_credit_url ? (
                <a
                  href={post.image_credit_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white/80"
                >
                  {post.image_credit_name}
                </a>
              ) : (
                post.image_credit_name
              )}{" "}
              {on}{" "}
              <a
                href="https://unsplash.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white/80"
              >
                Unsplash
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  );
}