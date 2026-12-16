import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, Playfair_Display } from "next/font/google";
import "../globals.css";
import SiteChrome from "@/app/components/layout/SiteChrome";
import { getDictionary, hasLocale, locales } from "@/app/i18n";
import { SITE_URL } from "@/app/data/config";
import { themeScript } from "@/app/lib/theme";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang);
  // metadataBase turns the relative links in page metadata into full URLs.
  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    // Google Search Console ownership check for imrangembira.vercel.app.
    verification: { google: "Q2gZBurp3hAyPih1g172ra0_GloWAorzkaqf_fKBZaM" },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${inter.variable} ${playfair.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Set light/dark before the first paint (no white flash) */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-background text-ink">
        <SiteChrome lang={lang}>{children}</SiteChrome>
      </body>
    </html>
  );
}
