import { Download } from "lucide-react";
import Button from "@/app/components/ui/Button";
import LogoRow from "@/app/components/sections/LogoRow";
import { getAllClients } from "@/app/lib/works";
import Image from "next/image";

export default async function HeroSection() {
  const clients = await getAllClients();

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
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" href="mailto:sapa@imrangembira.com">Get in Touch</Button>
          <Button variant="outline" href="/cv/ali-imran.pdf" icon={<Download size={16} />}>
            Download CV
          </Button>
        </div>

        <h1 className="max-w-3xl text-3xl leading-tight text-black md:text-[38px] md:leading-[48px]">
          Hi there! Welcome to my personal site.{" "}
          <span className="whitespace-nowrap">
            I'm <span className="text-primary">Ali Imran</span>
          </span>{" "}
          — an AI Design Engineer who designs in Figma and ships with code and AI. It's a pleasure to meet you.
        </h1>
      </div>

      <div className="relative z-10 mt-14 space-y-4 overflow-hidden -mx-6 md:mx-[calc(var(--spacing-section-x)*-1)]">
        <LogoRow logos={clients} />
      </div>
    </section>
  );
}