'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Palette, Code } from 'lucide-react';

const SERVICES = [
  {
    icon: Palette,
    title: 'UI/UX Design',
  },
  {
    icon: Code,
    title: 'Web Development',
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-28 px-6 sm:px-12 max-w-5xl mx-auto relative z-10">
      {/* Services Header */}
      <div className="flex flex-col items-start gap-1.5 mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
          What I Do
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">
          Services &amp; Capabilities
        </h2>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {SERVICES.map((service, idx) => {
          const Icon = service.icon;
          const xOffset = idx === 0 ? -25 : 25;
          return (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: xOffset, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card p-8 sm:p-10 rounded-3xl border border-black/5 dark:border-white/10 hover:border-black/15 dark:hover:border-white/20 transition-all duration-300 flex flex-col justify-center"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#0071e3]/10 text-[#0071e3] flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1d1d1f] dark:text-white tracking-tight">
                  {service.title}
                </h3>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

