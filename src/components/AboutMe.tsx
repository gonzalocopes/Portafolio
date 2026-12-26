"use client";

import { motion } from "framer-motion";
import { Code2, Database, BrainCircuit, Rocket, MapPin, Languages } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function AboutMe() {
  const { t } = useLanguage();
  const icons = [
    <Database key="backend" className="w-8 h-8 text-[var(--color-neon-blue)]" />,
    <Rocket key="data" className="w-8 h-8 text-[var(--color-neon-purple)]" />,
    <BrainCircuit key="ai" className="w-8 h-8 text-pink-500" />,
    <Code2 key="frontend" className="w-8 h-8 text-emerald-400" />,
  ];
  const cards = t.about.cards.map((card, i) => ({ ...card, icon: icons[i] }));

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.15 }}
          className="max-w-5xl mx-auto"
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-4xl md:text-5xl font-bold">
              {t.about.titleA} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)]">{t.about.titleB}</span>
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-[var(--color-neon-blue)]/50 to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                {t.about.p1[0]}<span className="text-white font-semibold glow-text">{t.about.p1[1]}</span>{t.about.p1[2]}
              </p>
              <p>
                {t.about.p2[0]}<span className="text-[var(--color-neon-blue)] font-mono">{t.about.p2[1]}</span>{t.about.p2[2]}<span className="text-[var(--color-neon-purple)] font-mono">{t.about.p2[3]}</span>{t.about.p2[4]}
              </p>
              <p>{t.about.p3}</p>
              <p className="text-white font-medium">{t.about.p4}</p>

              <div className="flex flex-wrap gap-3 pt-2 text-sm font-mono">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-gray-300">
                  <MapPin className="w-4 h-4 text-[var(--color-neon-blue)]" />
                  <span>{t.about.locationValue}</span>
                </div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-gray-300">
                  <Languages className="w-4 h-4 text-[var(--color-neon-purple)]" />
                  <span>{t.about.languagesValue}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cards.map((card, idx) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="glass-panel p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300 border border-white/5 hover:border-[var(--color-neon-blue)]/50 group"
                >
                  <div className="mb-4 p-3 rounded-xl bg-white/5 inline-block group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <h3 className="text-white font-bold mb-2">{card.title}</h3>
                  <p className="text-sm text-gray-400">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
