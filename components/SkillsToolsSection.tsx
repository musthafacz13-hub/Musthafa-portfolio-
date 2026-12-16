'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface LanguageItem {
  name: string;
  logo: string;
}

interface ToolItem {
  name: string;
  url: string;
  logo: string;
  invertInDark?: boolean;
}

const PROGRAMMING_LANGUAGES: LanguageItem[] = [
  { name: 'HTML', logo: '/logos/html.svg' },
  { name: 'CSS', logo: '/logos/css.svg' },
  { name: 'JavaScript', logo: '/logos/javascript.svg' },
  { name: 'SQL', logo: '/logos/sql.svg' },
];

const TOOLS_AND_PLATFORMS: ToolItem[] = [
  {
    name: 'ChatGPT',
    url: 'https://chatgpt.com/',
    logo: '/logos/chatgpt.svg',
    invertInDark: true,
  },
  {
    name: 'Claude',
    url: 'https://claude.ai/',
    logo: '/logos/claude.svg',
  },
  {
    name: 'Gemini',
    url: 'https://gemini.google.com/',
    logo: '/logos/gemini.svg',
  },
  {
    name: 'Google AI Studio',
    url: 'https://aistudio.google.com/',
    logo: '/logos/google-ai-studio.svg',
    invertInDark: true,
  },
  {
    name: 'Google Antigravity',
    url: 'https://antigravity.google/',
    logo: '/logos/google-antigravity.png',
  },
  {
    name: 'OpenCode',
    url: 'https://opencode.ai/',
    logo: '/logos/opencode.svg',
    invertInDark: true,
  },
  {
    name: 'Ollama',
    url: 'https://ollama.com/',
    logo: '/logos/ollama.svg',
    invertInDark: true,
  },
  {
    name: 'Supabase',
    url: 'https://supabase.com/',
    logo: '/logos/supabase.svg',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/',
    logo: '/logos/github.svg',
    invertInDark: true,
  },
  {
    name: 'Firebase',
    url: 'https://firebase.google.com/',
    logo: '/logos/firebase.svg',
  },
];

export function SkillsToolsSection() {
  return (
    <section
      id="skills-tools"
      className="py-20 sm:py-28 px-6 sm:px-12 max-w-5xl mx-auto relative z-10"
    >
      {/* Section Header */}
      <div className="flex flex-col items-start gap-1.5 mb-12">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
          Stack &amp; Ecosystem
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">
          Skills &amp; Tools
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-12"
      >
        {/* 1. Programming Languages */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#86868b] dark:text-[#a1a1a6] mb-5">
            Programming Languages
          </h3>
          <ul
            className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-4 border-t border-black/8 dark:border-white/10 pt-6"
            aria-label="Programming Languages"
          >
            {PROGRAMMING_LANGUAGES.map((lang) => (
              <li
                key={lang.name}
                className="flex items-center gap-3 py-2"
              >
                <Image
                  src={lang.logo}
                  alt={`${lang.name} logo`}
                  width={26}
                  height={26}
                  className="w-6 h-6 sm:w-7 sm:h-7 object-contain shrink-0"
                  referrerPolicy="no-referrer"
                />
                <span className="text-sm sm:text-base font-medium text-[#1d1d1f] dark:text-white tracking-tight">
                  {lang.name}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 2. Tools & Platforms */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-[#86868b] dark:text-[#a1a1a6] mb-5">
            Tools &amp; Platforms
          </h3>
          <ul
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-3 border-t border-black/8 dark:border-white/10 pt-6"
            aria-label="Tools and Platforms"
          >
            {TOOLS_AND_PLATFORMS.map((tool) => (
              <li key={tool.name}>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${tool.name} (opens official website in a new tab)`}
                  className="group flex items-center gap-2.5 sm:gap-3 px-2.5 py-2.5 -mx-2 rounded-xl hover:bg-[#f5f5f7] dark:hover:bg-[#1c1c1e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] transition-colors duration-200"
                >
                  <Image
                    src={tool.logo}
                    alt={`${tool.name} logo`}
                    width={24}
                    height={24}
                    className={`w-6 h-6 object-contain shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                      tool.invertInDark ? 'dark:invert' : ''
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-sm font-medium text-[#1d1d1f] dark:text-white group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-colors tracking-tight leading-snug">
                    {tool.name}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#86868b] opacity-0 -translate-x-0.5 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#0071e3] dark:group-hover:text-[#2997ff] transition-all duration-200 shrink-0 hidden sm:inline-block" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
