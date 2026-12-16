"use client";

import { useState } from "react";
import Image from "next/image";
import CountUp from "@/app/components/motion/CountUp";

type StatCardProps = {
  label: string;
  icon: string;
  bg: string;
  border: string;
  shadow: string;
  text: string;
};

export default function StatCard({ label, icon, bg, border, shadow, text }: StatCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="flex flex-col gap-4 rounded-card border p-8 transition-all duration-200 ease-out"
      style={{
        background: bg,
        borderColor: isHovered ? border : "var(--color-line)",
        borderWidth: isHovered ? "1px" : "1px",
        boxShadow: isHovered ? `0px 4px 0px ${shadow}` : "none",
        transform: isHovered ? "translateY(-2px)" : "translateY(0px)",
      }}
    >
      <Image src={icon} alt="" aria-hidden width={48} height={48} />
      <h3 className="text-2xl font-medium text-ink"><CountUp label={label} /></h3>
      <p className="text-sm">{text}</p>
    </div>
  );
}