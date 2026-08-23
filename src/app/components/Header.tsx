"use client";

import { useEffect, useRef, useState } from "react";
import { Sun, Moon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/app/data/content";

const SHRINK_THRESHOLD = 20;   // kapan header mulai mengecil
const HIDE_THRESHOLD = 300;    // kapan header baru boleh hilang saat scroll ke bawah

const languages = {
  id: { flag: "/images/icons/flag/indo.svg", label: "Bahasa Indonesia" },
  en: { flag: "/images/icons/flag/eng.svg", label: "English" },
} as const;

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  const [lang, setLang] = useState<"id" | "en">("id");
  const [isDark, setIsDark] = useState(false);

  // Baca preferensi tema tersimpan saat komponen pertama kali mount
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setIsDark(true);
  }, []);

  // Terapkan class "dark" ke <html> setiap kali isDark berubah, lalu simpan pilihannya
  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      setScrolled(currentY > SHRINK_THRESHOLD);

      if (currentY <= SHRINK_THRESHOLD) {
        setHidden(false);
      } else if (currentY > HIDE_THRESHOLD && currentY > lastScrollY.current) {
        setHidden(true);
      } else if (currentY < lastScrollY.current) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLang = () => setLang((prev) => (prev === "id" ? "en" : "id"));
  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <>
      <div className="h-[72px]" />

      <div
        className={`fixed inset-x-0 top-0 z-50 flex justify-center transition-transform duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <header
          className={`flex w-full items-center justify-between bg-white transition-[max-width,margin,padding,border-radius,box-shadow] duration-300 ease-out ${
            scrolled
              ? "mt-4 max-w-[888px] rounded-full px-6 py-3 shadow-[0px_6px_20px_rgba(79,107,134,0.2)] md:px-12"
              : "mt-0 max-w-full rounded-none px-6 py-4 shadow-[0px_6px_20px_rgba(79,107,134,0)] md:px-12"
          }`}
        >
          <Link href="/" className="flex flex-shrink-0 items-center">
            <Image
              src="/images/main-logo.svg"
              alt="Imran Gembira"
              width={77}
              height={32}
              priority
              className={`h-auto transition-[width] duration-300 ease-out ${
                scrolled ? "w-16" : "w-[77px]"
              }`}
            />
          </Link>

          <nav className="hidden gap-1 transition-[gap] duration-300 ease-out md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`whitespace-nowrap rounded-lg text-sm transition-[padding,font-weight,color] duration-300 ease-out ${
                    scrolled ? "px-3 py-2" : "px-4 py-3"
                  } ${
                    isActive
                      ? "font-medium text-black"
                      : "text-neutral-600 hover:text-black"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-shrink-0 items-center gap-3">
            {/* Toggle bahasa — klik untuk ganti ID <-> EN */}
            <button
              onClick={toggleLang}
              aria-label={`Ganti ke ${lang === "id" ? languages.en.label : languages.id.label}`}
              title={languages[lang].label}
              className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full transition-transform hover:scale-110"
            >
              <Image
                key={lang}
                src={languages[lang].flag}
                alt={languages[lang].label}
                fill
                className="animate-in fade-in zoom-in object-cover duration-200"
              />
            </button>

            {/* Toggle tema — klik untuk ganti Light <-> Dark, icon animasi sama seperti bendera */}
            <button
              onClick={toggleTheme}
              aria-label={isDark ? "Aktifkan light mode" : "Aktifkan dark mode"}
              title={isDark ? "Dark mode aktif" : "Light mode aktif"}
              className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full text-neutral-500 transition-transform hover:scale-110 hover:text-black"
            >
              <span
                key={isDark ? "dark" : "light"}
                className="animate-in fade-in zoom-in flex items-center justify-center duration-200"
              >
                {isDark ? (
                  <Sun size={20} strokeWidth={1.75} color="#FFD62C" />
                ) : (
                  <Moon size={20} strokeWidth={1.75} />
                )}
              </span>
            </button>
          </div>
        </header>
      </div>
    </>
  );
}
