"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronRight, GraduationCap } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Experience() {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  const { t } = useLanguage();
  const experiences = t.experience.items;

  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex items-center gap-4 mb-16 justify-end">
          <div className="flex-1 h-px bg-gradient-to-l from-[var(--color-neon-purple)]/50 to-transparent"></div>
          <h2 className="text-4xl md:text-5xl font-bold text-right">
            {t.experience.titleA} <span className="text-transparent bg-clip-text bg-gradient-to-l from-[var(--color-neon-purple)] to-[var(--color-neon-blue)]">{t.experience.titleB}</span>
          </h2>
        </div>

        <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12 pb-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="relative pl-8 md:pl-12 group"
              onMouseEnter={() => setHoveredNode(idx)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              {/* Timeline Node */}
              <div className={`absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 transition-all duration-300 ${hoveredNode === idx ? "bg-[var(--color-neon-purple)] border-[var(--color-neon-purple)] shadow-[0_0_15px_var(--color-neon-purple)] scale-125" : "bg-black border-gray-600"}`}></div>

              <div className="glass-panel p-6 md:p-8 rounded-2xl relative overflow-hidden group-hover:border-[var(--color-neon-purple)]/50 transition-colors duration-500">
                {/* Glow effect that follows mouse can be implemented here, simplified for now with CSS */}
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-neon-purple)]/0 to-[var(--color-neon-blue)]/0 group-hover:from-[var(--color-neon-purple)]/5 group-hover:to-[var(--color-neon-blue)]/5 transition-colors duration-500"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
                      {exp.type === "education" ? (
                        <GraduationCap className="w-5 h-5 text-[var(--color-neon-blue)]" />
                      ) : (
                        <Briefcase className="w-5 h-5 text-[var(--color-neon-blue)]" />
                      )}
                      {exp.role}
                    </h3>
                    <h4 className="text-xl text-gray-400 font-mono">
                      {exp.company}
                      {exp.location && <span className="text-sm text-gray-500"> · {exp.location}</span>}
                    </h4>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-[var(--color-neon-purple)] font-semibold shrink-0">
                    <Calendar className="w-4 h-4" />
                    {exp.date}
                  </div>
                </div>

                {exp.highlights && (
                  <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {exp.highlights.map((h) => (
                      <div key={h.label} className="rounded-xl bg-white/5 border border-white/10 p-3 text-center">
                        <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)]">
                          {h.value}
                        </div>
                        <div className="text-xs text-gray-400 mt-1">{h.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                <ul className="relative z-10 space-y-3">
                  {exp.achievements.map((ach, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <ChevronRight className="w-5 h-5 text-[var(--color-neon-blue)] shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </motion.li>
                  ))}
                </ul>

                {exp.tech && (
                  <div className="relative z-10 flex flex-wrap gap-2 mt-6">
                    {exp.tech.map((t) => (
                      <span key={t} className="text-xs font-mono px-2 py-1 bg-white/5 rounded text-[var(--color-neon-purple)] border border-[var(--color-neon-purple)]/20">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
