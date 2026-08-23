"use client";

import { usePathname } from "next/navigation";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import StickyFooterLayout from "@/app/components/layout/StickyFooterLayout";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <StickyFooterLayout footer={<Footer />}>{children}</StickyFooterLayout>
    </>
  );
}