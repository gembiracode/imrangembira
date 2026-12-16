import { Download } from "lucide-react";
import Button from "@/app/components/ui/Button";
import LogoRow from "@/app/components/sections/LogoRow";
import { getAllClients } from "@/app/lib/works";
import Image from "next/image";
import { getDictionary, type Lang } from "@/app/i18n";
import WordsReveal from "@/app/components/motion/WordsReveal";
import Magnetic from "@/app/components/motion/Magnetic";
import Reveal from "@/app/components/ui/Reveal";

export default async function HeroSection({ lang }: { lang: Lang }) {
  const clients = await getAllClients();
  const t = getDictionary(lang);

  return (
    <section className="relative overflow-hidden px-6 py-16 md:px-section-x md:py-20">
      <Image
        src="/images/super-graphic.svg"
        alt=""
        aria-hidden
        width={360}
        height={360}
        className="pointer-events-none absolute -right-10 -top-10 select-none  "
      />

      <div className="relative z-10 flex flex-col gap-8">
        <Reveal y={16} className="flex flex-wrap gap-2">
          <Magnetic>
            <Button variant="primary" href="mailto:sapa@imrangembira.com">{t.buttons.getInTouch}</Button>
          </Magnetic>
          <Magnetic>
            <Button variant="outline" href="/cv/ali-imran.pdf" icon={<Download size={16} />}>
              {t.buttons.downloadCv}
            </Button>
          </Magnetic>
        </Reveal>

        <h1 className="max-w-3xl text-3xl leading-tight text-black md:text-[38px] md:leading-[48px]">
          <WordsReveal
            delay={0.15}
            parts={[
              { text: t.hero.before },
              { text: t.hero.im, nowrap: true },
              { text: "Ali Imran", className: "text-primary", nowrap: true },
              { text: t.hero.after },
            ]}
          />
        </h1>
      </div>

      <Reveal delay={0.6} y={24} className="relative z-10 mt-14 space-y-4 overflow-hidden -mx-6 md:mx-[calc(var(--spacing-section-x)*-1)]">
        <LogoRow logos={clients} />
      </Reveal>
    </section>
  );
}