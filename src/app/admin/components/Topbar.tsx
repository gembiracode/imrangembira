"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink } from "lucide-react";

const titles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/posts": "Semua Post",
  "/admin/posts/new": "Post Baru",
};

export default function Topbar() {
  const pathname = usePathname();
  const title =
    titles[pathname] ?? (pathname.includes("/edit") ? "Edit Post" : "Admin");

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-neutral-200 bg-white/80 px-8 backdrop-blur">
      <p className="text-sm font-medium text-black">{title}</p>
      <Link
        href="/"
        target="_blank"
        className="flex items-center gap-1.5 text-sm text-neutral-500 transition-colors hover:text-black"
      >
        Lihat Situs
        <ExternalLink size={14} />
      </Link>
    </header>
  );
}