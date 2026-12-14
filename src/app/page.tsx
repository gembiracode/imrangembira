import Reveal from "@/app/components/ui/Reveal";
import HeroSection from "@/app/components/sections/HeroSection";
import StatsSection from "@/app/components/sections/StatsSection";
import ProjectsSection from "@/app/components/sections/ProjectsSection";
import ReadingListSection from "@/app/components/sections/ReadingListSection";
import CTASection from "@/app/components/sections/CTASection";
import QuoteSection from "@/app/components/sections/QuoteSection";
import BlogSection from "@/app/components/sections/BlogSection";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;

export default function Home() {
  return (
    <main className="mx-auto max-w-[1116px] overflow-hidden bg-white">
      <Reveal>
        <HeroSection />
      </Reveal>
      <Reveal>
        <StatsSection />
      </Reveal>
      <Reveal>
        <ProjectsSection />
      </Reveal>
      <Reveal>
        <ReadingListSection />
      </Reveal>
      <Reveal>
        <CTASection />
      </Reveal>
      <Reveal>
        <QuoteSection />
      </Reveal>
      <Reveal>
        <BlogSection />
      </Reveal>
    </main>
  );
}