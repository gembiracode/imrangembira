import Image from "next/image";
import { Download } from "lucide-react";
import Button from "@/app/components/ui/Button";
import SkillTag from "@/app/components/ui/SkillTag";
import { profileInfo, skillCategories } from "@/app/data/content";

export const metadata = {
  title: "Information — Ali Imran",
};

export default function InformationPage() {
  return (
    <>
      {/* Hero — di luar <main> supaya bebas dari overflow-hidden & max-w-[1116px] */}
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
            <h1 className="text-3xl text-white md:text-[40px]">{profileInfo.greeting}</h1>
            <p className="mt-4 max-w-md text-white/70">{profileInfo.tagline}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="primary">Get in Touch</Button>
              <Button variant="outline" icon={<Download size={16} />}>
                Download CV
              </Button>
            </div>
          </div>
        </section>
      </div>

      <main className="mx-auto max-w-[1116px] overflow-hidden rounded-b-frame bg-white">
        {/* Journey & Beyond */}
        <section className="px-6 py-16 md:px-section-x">
          <div className="grid gap-6 md:grid-cols-[200px_1fr]">
            <p className="text-2xl text-black">Journey</p>
            <div className="flex flex-col gap-4 text-neutral-600">
              {profileInfo.journey.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-[200px_1fr]">
            <p className="text-2xl text-black">Beyond</p>
            <div className="flex flex-col gap-4 text-neutral-600">
              {profileInfo.beyond.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <h2 className="mt-16 max-w-1xl text-2xl pl-56 leading-snug text-black md:text-[32px]">
            {profileInfo.missionTitle}
          </h2>
          <div className="mt-6 flex pl-56 flex-col gap-4">
            {profileInfo.missionParagraphs.map((p, i) => (
              <p key={i} className="max-w-2xl text-neutral-500">
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Foto full-width */}
        <section>
          <div className="relative h-[420px] w-full overflow-hidden">
            <Image src="/images/imran-img.png" alt="Ali Imran" fill className="object-cover" />
          </div>
        </section>

        {/* Skills */}
        <section className="px-6  py-16 md:px-section-x">
          <h2 className="max-w-1xl pl-56 text-2xl leading-snug text-black md:text-[32px]">
            {profileInfo.skillsTitle}
          </h2>

          <div className="mt-12 flex flex-col gap-12">
            {skillCategories.map((skill) => (
              <div key={skill.title} className="grid gap-6 md:grid-cols-[200px_1fr]">
                <p className="text-2xl text-black">{skill.title}</p>
                <div>
                  <p className="max-w-2xl text-neutral-600">{skill.description}</p>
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