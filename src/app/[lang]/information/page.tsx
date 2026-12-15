import Image from "next/image";
import { Download } from "lucide-react";
import Button from "@/app/components/ui/Button";
import SkillTag from "@/app/components/ui/SkillTag";
import { notFound } from "next/navigation";
import { skillCategories } from "@/app/data/content";
import { getDictionary, hasLocale } from "@/app/i18n";
import { pageMeta } from "@/app/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/information">) {
  const { lang: raw } = await params;
  const lang = hasLocale(raw) ? raw : "en";
  const t = getDictionary(lang);
  return pageMeta({ lang, path: "/information", title: t.meta.information, description: t.meta.description });
}

export default async function InformationPage({ params }: PageProps<"/[lang]/information">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const info = t.information;
  return (
    <>
      {/* Hero sits outside <main> so it can run full width */}
      <div className="relative left-1/2 w-screen -translate-x-1/2 bg-black">
        <section className="mx-auto flex max-w-[1116px] flex-col items-end gap-8 pt-16 pl-24 md:flex-row md:pt-20">
          <div className="relative h-64 w-64 flex-shrink-0 self-end md:h-72 md:w-72">
            <Image
              src="/images/hero-profile.png"
              alt="Ali Imran"
              fill
              className="object-contain object-bottom"
            />
          </div>

          <div className="px-6 pb-16 md:px-0 md:pb-20">
            <h1 className="text-3xl text-white md:text-[40px]">{info.greeting}</h1>
            <p className="mt-4 max-w-md text-white/70">{info.tagline}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="primary" href="mailto:sapa@imrangembira.com">{t.buttons.getInTouch}</Button>
              <Button variant="outline" href="/cv/ali-imran.pdf" icon={<Download size={16} />}>
                {t.buttons.downloadCv}
              </Button>
            </div>
          </div>
        </section>
      </div>

      <main className="mx-auto max-w-[1116px] overflow-hidden rounded-b-frame bg-white">
        {/* Journey & Beyond */}
        <section className="px-6 py-16 md:px-section-x">
          <div className="grid gap-6 md:grid-cols-[200px_1fr]">
            <p className="text-2xl text-black">{info.journeyTitle}</p>
            <div className="flex flex-col gap-4 text-neutral-600">
              {info.journey.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-[200px_1fr]">
            <p className="text-2xl text-black">{info.beyondTitle}</p>
            <div className="flex flex-col gap-4 text-neutral-600">
              {info.beyond.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <h2 className="mt-16 max-w-1xl text-2xl pl-56 leading-snug text-black md:text-[32px]">
            {info.missionTitle}
          </h2>
          <div className="mt-6 flex pl-56 flex-col gap-4">
            {info.missionParagraphs.map((p, i) => (
              <p key={i} className="max-w-2xl text-neutral-500">
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Full-width photo */}
        <section>
          <div className="relative h-[420px] w-full overflow-hidden">
            <Image src="/images/imran-img.png" alt="Ali Imran" fill className="object-cover" />
          </div>
        </section>

        {/* Skills */}
        <section className="px-6  py-16 md:px-section-x">
          <h2 className="max-w-1xl pl-56 text-2xl leading-snug text-black md:text-[32px]">
            {info.skillsTitle}
          </h2>

          <div className="mt-12 flex flex-col gap-12">
            {skillCategories.map((skill, i) => (
              <div key={skill.title} className="grid gap-6 md:grid-cols-[200px_1fr]">
                <p className="text-2xl text-black">{skill.title}</p>
                <div>
                  <p className="max-w-2xl text-neutral-600">{info.skills[i] ?? skill.description}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {skill.tags.map((tag) => (
                      <SkillTag key={tag} label={tag} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}