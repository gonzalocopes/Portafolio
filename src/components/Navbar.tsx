"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Lang } from "@/i18n/translations";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const languages: Lang[] = ["es", "en"];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "glass-panel py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="#" className="text-xl font-bold tracking-tighter">
          GC<span className="text-[var(--color-neon-purple)]">.</span>
        </Link>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="#about" className="hover:text-[var(--color-neon-blue)] transition-colors">
            {t.nav.about}
          </Link>
          <Link href="#experience" className="hover:text-[var(--color-neon-blue)] transition-colors">
            {t.nav.experience}
          </Link>
          <Link href="#skills" className="hover:text-[var(--color-neon-blue)] transition-colors">
            {t.nav.skills}
          </Link>
          <Link href="#projects" className="hover:text-[var(--color-neon-blue)] transition-colors">
            {t.nav.projects}
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <div
            role="group"
            aria-label={t.nav.switchTo}
            className="flex items-center rounded-full border border-white/15 bg-white/5 p-0.5 text-xs font-mono font-semibold"
          >
            {languages.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`px-3 py-1.5 rounded-full transition-colors ${
                  lang === l
                    ? "bg-[var(--color-neon-blue)]/20 text-[var(--color-neon-blue)] shadow-[0_0_10px_rgba(0,240,255,0.25)]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new Event("open-chat"));
            }}
            className="px-4 py-2 rounded-full border border-[var(--color-neon-purple)] hover:bg-[var(--color-neon-purple)]/10 transition-colors text-sm font-semibold"
          >
            {t.nav.contact}
          </button>
        </div>
      </div>
    </nav>
  );
}
