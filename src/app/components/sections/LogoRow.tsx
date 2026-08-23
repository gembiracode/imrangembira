import Image from "next/image";
import { Client } from "@/app/lib/works";

export default function LogoRow({
  logos,
  reverse = false,
}: {
  logos: Client[];
  reverse?: boolean;
}) {
  const list = [...logos, ...logos];

  return (
    <div className="relative w-full overflow-hidden">
      <div
        className="flex w-max gap-4"
        style={{
          animationName: "marquee",
          animationDuration: "60s",
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {list.map((logo, i) => (
          <div
            key={logo.id + i}
            className="flex h-[70px] w-[70px] flex-shrink-0 items-center justify-center rounded-2xl"
            style={{ background: logo.bg_color }}
            title={logo.name}
          >
            <Image src={logo.logo_url} alt={logo.name} width={40} height={40} />
          </div>
        ))}
      </div>
    </div>
  );
}