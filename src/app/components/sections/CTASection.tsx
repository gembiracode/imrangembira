import { Download } from "lucide-react";
import Image from "next/image";
import Button from "@/app/components/ui/Button";
import { getDictionary, type Lang } from "@/app/i18n";

export default function CTASection({ lang }: { lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <section className="px-6 pb-20 md:px-section-x">
      <div className="relative isolate flex flex-col items-stretch overflow-hidden rounded-card bg-accent-green shadow-[0px_8px_0px_#63D908] md:h-[323px] md:flex-row">
        {/* Background super graphic, behind the text */}
        <div className="pointer-events-none absolute -right-10 -top-16 z-0 h-[380px] w-[380px] select-none opacity-40 md:h-[460px] md:w-[460px]">
          <Image
            src="/images/super-graphic.svg"
            alt=""
            aria-hidden
            fill
            className="object-contain"
          />
        </div>

        {/* Photo fills the left panel */}
        <div className="relative z-10 h-64 w-full flex-shrink-0 overflow-hidden rounded-2xl md:h-full md:w-[318px]">
          <Image
            src="/images/me.png"
            alt={t.cta.photoAlt}
            fill
            className="object-cover"
          />
        </div>

        {/* Text and buttons */}
        <div className="relative z-10 flex flex-col justify-center gap-6 p-8 md:px-16 md:py-[52px]">
          <h3 className="max-w-md text-2xl leading-snug text-on-light md:text-[26px] md:leading-[40px]">
            {t.cta.title}
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-on-light/80">
            {t.cta.body}
          </p>
          <div className="flex gap-2">
            <Button variant="primary" href="mailto:sapa@imrangembira.com">{t.buttons.getInTouch}</Button>
            <Button variant="outline" href="/cv/ali-imran.pdf" icon={<Download size={16} />}>
              {t.buttons.downloadCv}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
