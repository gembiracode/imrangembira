import Image from "next/image";
import { contactInfo } from "@/app/data/content";
import { getDictionary, type Lang } from "@/app/i18n";

export default function Footer({ lang }: { lang: Lang }) {
  const t = getDictionary(lang).footer;
  // wa.me needs digits only: "(62) 851 5673 9506" → "6285156739506".
  const waHref = `https://wa.me/${contactInfo.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    t.whatsappMessage
  )}`;

  return (
    <footer className="mx-auto max-w-[1116px] bg-black px-6 pt-16  text-white md:px-section-x">
      <div className="grid gap-12 md:grid-cols-[1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Image
            src="/images/main-logo.svg"
            alt={contactInfo.brandName.replace("\n", " ")}
            width={77}
            height={40}
            className="h-8 [filter:brightness(0)_invert(1)]"
          />
          <p className="text-sm text-white/70">{t.tagline}</p>
        </div>

        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-2">
            <a href={`mailto:${contactInfo.email}`} className="text-2xl font-medium md:text-[32px]">
              {contactInfo.email}
            </a>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="text-2xl font-medium md:text-[32px]">
              {contactInfo.whatsapp}
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 text-sm font-medium">
            {contactInfo.socials.map((social) => (
              <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent-green">
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative  h-[18vw] w-full select-none md:h-[180px]">
        <Image
          src="/images/footer-logo.svg"
          alt={contactInfo.brandName.replace("\n", " ")}
          fill
          className="object-contain object-left"
        />
      </div>
    </footer>
  );
}