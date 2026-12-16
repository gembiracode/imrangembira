"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Post } from "@/app/lib/posts";
import { localePath, type Lang } from "@/app/i18n";

type Props = {
  posts: Post[];
  lang: Lang;
  prevLabel: string;
  nextLabel: string;
};

export default function WritingHero({ posts, lang, prevLabel, nextLabel }: Props) {
  const [active, setActive] = useState(0);

  if (posts.length === 0) return null;

  const slide = posts[active];

  const prev = () =>
    setActive((p) => (p === 0 ? posts.length - 1 : p - 1));
  const next = () =>
    setActive((p) => (p === posts.length - 1 ? 0 : p + 1));

  return (
    <div className="relative left-1/2 w-screen -translate-x-1/2 px-3 pt-6">
      <section className="relative h-[420px] overflow-hidden rounded-3xl md:h-[520px] md:rounded-[24px]">
        <Image
          key={slide.id}
          src={slide.image_url ?? "/images/image-blog/blog-thumb-1.png"}
          alt={slide.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.8)_75.25%)]" />

        <div className="absolute inset-0 mx-auto flex max-w-[1116px] flex-row items-end justify-between gap-[10px] px-6 py-8 md:px-section-x md:py-[80px]">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              {slide.category}
            </p>
            <Link href={localePath(lang, `/writing/${slide.slug}`)}>
              <h2 className="mt-3 text-2xl font-medium leading-snug text-white md:text-[32px]">
                {slide.title}
              </h2>
            </Link>
            <p className="mt-3 line-clamp-2 text-sm text-white/70">
              {slide.excerpt}
            </p>
          </div>

          <div className="flex flex-shrink-0 gap-3">
            <button
              onClick={prev}
              aria-label={prevLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink transition-transform hover:scale-105"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label={nextLabel}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink transition-transform hover:scale-105"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}