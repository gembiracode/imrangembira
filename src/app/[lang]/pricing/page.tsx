import Image from "next/image";
import { notFound } from "next/navigation";
import PricingTabs from "@/app/components/pricing/PricingTabs";
import { contactInfo } from "@/app/data/content";
import { pricingContent } from "@/app/data/pricing";
import { getDictionary, hasLocale } from "@/app/i18n";
import { pageMeta } from "@/app/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/pricing">) {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : "en";
  const t = getDictionary(lang);
  const p = pricingContent[lang];
  return pageMeta({ lang, path: "/pricing", title: t.meta.pricing, description: `${p.title}. ${p.ctaBody}` });
}

export default async function PricingPage({ params }: PageProps<"/[lang]/pricing">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const p = pricingContent[lang];
  const waNumber = contactInfo.whatsapp.replace(/\D/g, "");
  const waGeneral = `https://wa.me/${waNumber}?text=${encodeURIComponent(p.waGeneral)}`;

  return (
    <main className="mx-auto max-w-[1116px] overflow-hidden rounded-b-frame bg-surface">
      <section className="px-6 pb-20 pt-16 md:px-section-x md:pt-[72px]">
        <div className="flex flex-col items-center gap-4 text-center">
          <h1 className="text-3xl leading-tight text-ink md:text-[38px] md:leading-[48px]">{p.title}</h1>
          <p className="max-w-xl leading-relaxed text-ink-soft">
            {p.intro[0]} <span className="text-primary">Ali Imran</span>{p.intro[1]}
          </p>
        </div>
        <PricingTabs
          groups={p.groups}
          defaultGroup={p.defaultGroup}
          labels={{ tabs: p.tabsLabel, unit: p.unit, recommended: p.recommended, choose: p.choose, contactPrice: p.contactPrice, contactCta: p.contactCta }}
          waNumber={waNumber}
          waTemplate={p.waPackage}
        />
      </section>

      <section className="flex flex-wrap gap-12 px-6 pb-20 md:px-section-x">
        <div className="min-w-0 flex-[1_1_360px]">
          <h2 className="mb-4 text-2xl text-ink">{p.extrasTitle}</h2>
          <div className="divide-y divide-divider">
            {p.extras.map(([label, price]) => (
              <div key={label} className="flex justify-between gap-4 py-3.5 text-ink">
                <span>{label}</span>
                <span className="whitespace-nowrap text-ink-soft">{price}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-[1_1_360px]">
          <h2 className="mb-4 text-2xl text-ink">{p.termsTitle}</h2>
          <ul className="flex list-disc flex-col gap-3 pl-5 leading-relaxed text-ink-soft">
            {p.terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-section-x">
        <div className="relative isolate flex flex-col overflow-hidden rounded-card bg-accent-green shadow-[0px_8px_0px_#63D908] md:flex-row">
          <div className="pointer-events-none absolute -right-10 -top-16 z-0 h-[380px] w-[380px] select-none opacity-40 md:h-[460px] md:w-[460px]">
            <Image src="/images/super-graphic.svg" alt="" aria-hidden fill className="object-contain" />
          </div>
          <div className="relative z-10 h-64 w-full flex-shrink-0 overflow-hidden rounded-2xl md:h-auto md:min-h-[300px] md:w-[318px]">
            <Image src="/images/me.png" alt="Ali Imran" fill className="object-cover" />
          </div>
          <div className="relative z-10 flex flex-col justify-center gap-6 p-8 md:px-16 md:py-12">
            <h2 className="max-w-md text-2xl leading-snug text-on-light md:text-[26px] md:leading-[40px]">{p.ctaTitle}</h2>
            <p className="max-w-md text-sm leading-relaxed text-on-light/80">{p.ctaBody}</p>
            <div className="flex flex-wrap gap-2">
              <a
                href={waGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center rounded-btn bg-primary px-5 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
              >
                {p.ctaWhatsapp}
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center rounded-btn border border-border bg-surface px-5 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.02]"
              >
                {p.ctaEmail}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
