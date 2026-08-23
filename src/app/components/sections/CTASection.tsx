import { Download } from "lucide-react";
import Image from "next/image";
import Button from "@/app/components/ui/Button";

export default function CTASection() {
  return (
    <section className="px-6 pb-20 md:px-section-x">
      <div className="relative isolate flex flex-col items-stretch overflow-hidden rounded-card bg-accent-green shadow-[0px_8px_0px_#63D908] md:h-[323px] md:flex-row">
        {/* Super graphic — dekorasi latar belakang, di belakang teks */}
        <div className="pointer-events-none absolute -right-10 -top-16 z-0 h-[380px] w-[380px] select-none opacity-40 md:h-[460px] md:w-[460px]">
          <Image
            src="/images/super-graphic.svg"
            alt=""
            aria-hidden
            fill
            className="object-contain"
          />
        </div>

        {/* Foto — mengisi penuh panel kiri, object-cover bukan contain */}
        <div className="relative z-10 h-64 w-full flex-shrink-0 overflow-hidden rounded-2xl md:h-full md:w-[318px]">
          <Image
            src="/images/me.png"
            alt="Foto Ali Imran"
            fill
            className="object-cover"
          />
        </div>

        {/* Teks & tombol */}
        <div className="relative z-10 flex flex-col justify-center gap-6 p-8 md:px-16 md:py-[52px]">
          <h3 className="max-w-md text-2xl leading-snug text-black md:text-[26px] md:leading-[40px]">
            Got an idea you want to develop? Let's talk about the future.
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-black/80">
            Feel free to share anything with me. We'll begin with light
            discussions and turn them into something significant for the
            future.
          </p>
          <div className="flex gap-2">
            <Button variant="primary">Get in Touch</Button>
            <Button variant="outline" icon={<Download size={16} />}>
              Download CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
