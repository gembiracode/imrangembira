import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/app/components/layout/SiteChrome";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ali Imran — AI Design Engineer",
  description: "Ali Imran is an AI Design Engineer who designs in Figma and ships product frontends with code and AI. 5+ years, SaaS, LMS and AI products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-black">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}