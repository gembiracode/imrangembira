import Image from "next/image";
import { Work } from "@/app/lib/works";
import { getDictionary, type Lang } from "@/app/i18n";

export default function ProjectCard({ title, description, cover_image_url, bg_color, lang }: Work & { lang: Lang }) {
  return (
    <div
      className="flex h-[460px] flex-col overflow-hidden rounded-card pl-12 pt-12 text-white"
      style={{ background: bg_color }}
    >
      <h3 className="line-clamp-2 pr-12 text-2xl font-bold">{title}</h3>
      <p className="mt-2 line-clamp-4 pr-12 text-sm leading-relaxed text-white/90">
        {description}
      </p>

      {cover_image_url && (
        <div className="relative mt-8 w-full flex-1 overflow-hidden rounded-tl-lg">
          <Image
            src={cover_image_url}
            alt={getDictionary(lang).works.preview(title)}
            fill
            className="object-cover object-left-top"
          />
        </div>
      )}
    </div>
  );
}