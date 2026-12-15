import { getDictionary, type Lang } from "@/app/i18n";

export default function QuoteSection({ lang }: { lang: Lang }) {
  return (
    <section className="px-6 pb-16 md:px-section-x">
      <p className="max-w-3xl text-2xl leading-snug text-black/50 md:text-[38px] md:leading-[48px]">
        {getDictionary(lang).quote}
      </p>
    </section>
  );
}
