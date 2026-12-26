"use client";

import { Download, Mail, MessageCircle, MapPin, Languages } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-black/40 py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left space-y-2">
            <div className="text-2xl font-bold tracking-tighter">
              Gonzalo Copes<span className="text-[var(--color-neon-purple)]">.</span>
            </div>
            <p className="text-sm text-gray-400 font-mono">{t.footer.role}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-gray-500 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[var(--color-neon-blue)]" />
                {t.footer.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-[var(--color-neon-purple)]" />
                {t.footer.languages}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:gonzalo.copes@hotmail.com"
              aria-label="Email"
              className="p-2.5 rounded-full glass hover:bg-[var(--color-neon-purple)]/20 hover:text-[var(--color-neon-purple)] transition-colors text-gray-400"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://wa.me/5491136424020"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="p-2.5 rounded-full glass hover:bg-green-500/20 hover:text-green-400 transition-colors text-gray-400"
            >
              <MessageCircle size={20} />
            </a>
            <a
              href="https://linkedin.com/in/gonzalo-copes7a9277205"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full glass hover:bg-blue-500/20 hover:text-blue-400 transition-colors text-gray-400"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a
              href="https://github.com/gonzalocopes"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-full glass hover:bg-white/20 hover:text-white transition-colors text-gray-400"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            </a>
            <a
              href={t.hero.cvFile}
              download={t.hero.cvDownloadName}
              className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/15 hover:border-[var(--color-neon-blue)]/60 text-sm font-semibold text-gray-200 hover:text-white transition-colors"
            >
              {t.footer.downloadCv} <Download size={15} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-gray-500">
          © 2026 Gonzalo Copes · {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
