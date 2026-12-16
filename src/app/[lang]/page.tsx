import Reveal from "@/app/components/ui/Reveal";
import HeroSection from "@/app/components/sections/HeroSection";
import StatsSection from "@/app/components/sections/StatsSection";
import ProjectsSection from "@/app/components/sections/ProjectsSection";
import ReadingListSection from "@/app/components/sections/ReadingListSection";
import CTASection from "@/app/components/sections/CTASection";
import QuoteSection from "@/app/components/sections/QuoteSection";
import BlogSection from "@/app/components/sections/BlogSection";
import { getDictionary, hasLocale } from "@/app/i18n";
import { pageMeta } from "@/app/lib/seo";
import { notFound } from "next/navigation";
import { MotionConfig } from "framer-motion";
import SmoothScroll from "@/app/components/motion/SmoothScroll";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : "en";
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "/", title: t.meta.title, description: t.meta.description });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    // reducedMotion="user": animations turn off when the visitor's device asks for less motion.
    <MotionConfig reducedMotion="user">
    <SmoothScroll />
    <main className="mx-auto max-w-[1116px] overflow-hidden bg-surface">
      <HeroSection lang={lang} />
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
    </MotionConfig>
  );
}