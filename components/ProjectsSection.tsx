'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, Check } from 'lucide-react';
import xosPreview from '@/public/images/xos-preview.png';

const XOS_FEATURES = [
  'Expense and income tracking',
  'Debt tracking',
  'Salary management and automated salary calculations',
  'Attendance tracking (Present, Leave, Absent, Holiday)',
  'Monthly attendance and work summaries',
  'Savings tracking',
  'Goal creation and progress tracking',
];

const XOS_TECH_STACK = [
  'React',
  'TypeScript',
  'Vite',
  'Supabase',
  'PostgreSQL',
  'Tailwind CSS',
];

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-20 sm:py-28 px-6 sm:px-12 max-w-5xl mx-auto relative z-10"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start gap-1.5 mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
          Selected Work
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">
          Projects
        </h2>
      </div>

      {/* Featured Project: XOS */}
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full glass-card rounded-3xl border border-black/5 dark:border-white/10 overflow-hidden"
      >
        {/* Real Application Screenshot */}
        <div className="p-4 sm:p-6 bg-[#f5f5f7] dark:bg-[#141416] border-b border-black/5 dark:border-white/10">
          <a
            href="https://xos-chi.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open XOS live website in a new tab"
            className="block relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-black/8 dark:border-white/10 bg-white group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
          >
            <Image
              src={xosPreview}
              alt="XOS — Personal Life Operating System web application landing screen"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 960px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.01]"
              referrerPolicy="no-referrer"
              priority
            />
          </a>
        </div>

        {/* Project Details */}
        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Overview, Tech Stack & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#0071e3] mb-2">
                Personal Life Operating System
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">
                XOS
              </h3>
              <p className="mt-3 text-base text-[#424245] dark:text-[#e5e5ea] leading-relaxed">
                XOS is a personal life-management application designed for young people to manage their finances, salary, work attendance, savings, and personal goals in one place.
              </p>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#86868b] dark:text-[#a1a1a6] mb-3">
                Technologies
              </h4>
              <ul className="flex flex-wrap gap-2" aria-label="Technologies used in XOS">
                {XOS_TECH_STACK.map((tech) => (
                  <li
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-[#f5f5f7] border border-black/5 dark:border-white/10"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Working Links */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href="https://xos-chi.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#0071e3] text-white font-semibold text-sm hover:bg-[#0077ed] active:scale-[0.98] transition-all duration-200 inline-flex items-center justify-center gap-2 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:ring-offset-2"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/musthafacz13-hub/XOS"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#f5f5f7] dark:bg-[#2c2c2e] text-[#1d1d1f] dark:text-white border border-black/5 dark:border-white/10 font-semibold text-sm hover:bg-[#e8e8ed] dark:hover:bg-[#3a3a3c] active:scale-[0.98] transition-all duration-200 inline-flex items-center justify-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:ring-offset-2"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Features List */}
          <div className="lg:col-span-5 lg:border-l lg:border-black/5 lg:dark:border-white/10 lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-black/5 dark:border-white/10">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#86868b] dark:text-[#a1a1a6] mb-4">
              Core Features
            </h4>
            <ul className="space-y-3">
              {XOS_FEATURES.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-[#424245] dark:text-[#d1d1d6] leading-snug"
                >
                  <Check className="w-4 h-4 text-[#0071e3] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.article>
    </section>
  );
}
