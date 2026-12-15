import Reveal from "@/app/components/ui/Reveal";
import HeroSection from "@/app/components/sections/HeroSection";
import StatsSection from "@/app/components/sections/StatsSection";
import ProjectsSection from "@/app/components/sections/ProjectsSection";
import ReadingListSection from "@/app/components/sections/ReadingListSection";
import CTASection from "@/app/components/sections/CTASection";
import QuoteSection from "@/app/components/sections/QuoteSection";
import BlogSection from "@/app/components/sections/BlogSection";
import { hasLocale } from "@/app/i18n";
import { notFound } from "next/navigation";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <main className="mx-auto max-w-[1116px] overflow-hidden bg-white">
      <Reveal>
        <HeroSection lang={lang} />
      </Reveal>
      <Reveal>
        <StatsSection lang={lang} />
      </Reveal>
      <Reveal>
        <ProjectsSection lang={lang} />
      </Reveal>
      <Reveal>
        <ReadingListSection lang={lang} />
      </Reveal>
      <Reveal>
        <CTASection lang={lang} />
      </Reveal>
      <Reveal>
        <QuoteSection lang={lang} />
      </Reveal>
      <Reveal>
        <BlogSection lang={lang} />
      </Reveal>
    </main>
  );
}