"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, BrainCircuit, Rocket } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function AboutMe() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1 1"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.3], [50, 0]);

  const { t } = useLanguage();
  const icons = [
    <Database key="backend" className="w-8 h-8 text-[var(--color-neon-blue)]" />,
    <Rocket key="data" className="w-8 h-8 text-[var(--color-neon-purple)]" />,
    <BrainCircuit key="ai" className="w-8 h-8 text-pink-500" />,
    <Code2 key="frontend" className="w-8 h-8 text-emerald-400" />,
  ];
  const cards = t.about.cards.map((card, i) => ({ ...card, icon: icons[i] }));

  return (
    <section id="about" ref={ref} className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div style={{ opacity, y }} className="max-w-4xl mx-auto">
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
