'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';

// ==========================================
// SOCIAL PROFILE CONFIGURATION SECTION
// ==========================================
const LINKEDIN_URL = 'https://www.linkedin.com/in/muhammed-musthafa-416706439';
const GITHUB_URL = 'https://github.com/musthafacz13-hub';
const INSTAGRAM_URL = 'https://instagram.com/musthafa.cd';
const X_URL = 'https://x.com/Musthafacd';
const WHATSAPP_URL =
  'https://wa.me/919061972131?text=Hello%20Musthafa%21';

interface SocialItem {
  name: string;
  url: string;
  logo: string;
  ariaLabel: string;
  title?: string;
}

const SOCIALS: SocialItem[] = [
  {
    name: 'LinkedIn',
    url: LINKEDIN_URL,
    logo: '/logos/social-linkedin.svg',
    ariaLabel: 'Connect with Muhammed Musthafa on LinkedIn (opens in a new tab)',
  },
  {
    name: 'GitHub',
    url: GITHUB_URL,
    logo: '/logos/github.svg',
    ariaLabel: 'Visit Muhammed Musthafa on GitHub (opens in a new tab)',
  },
  {
    name: 'Instagram',
    url: INSTAGRAM_URL,
    logo: '/logos/social-instagram.svg',
    ariaLabel: 'Visit Muhammed Musthafa on Instagram (opens in a new tab)',
  },
  {
    name: 'X',
    url: X_URL,
    logo: '/logos/social-x.svg',
    ariaLabel: 'Visit Muhammed Musthafa on X (opens in a new tab)',
  },
  {
    name: 'WhatsApp',
    url: WHATSAPP_URL,
    logo: '/logos/social-whatsapp.svg',
    ariaLabel: 'Contact me on WhatsApp (opens in a new tab)',
    title: 'Contact me on WhatsApp (+91 90619 72131)',
  },
];

export function SocialSection() {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  return (
    <section
      id="social"
      className="py-20 px-6 sm:px-12 max-w-5xl mx-auto relative z-10 flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center gap-4 text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-widest text-[#0071e3]">
          Connect
        </span>

        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1d1d1f] dark:text-white">
          Social Profiles
        </h2>

        {/* Unified Brand Icons Bar */}
        <nav
          aria-label="Social profiles and messaging"
          className="glass-pill px-4 sm:px-6 py-2.5 sm:py-3 rounded-full flex items-center justify-center gap-2 sm:gap-4 shadow-sm border border-black/10 dark:border-white/15"
        >
          {SOCIALS.map((social) => {
            const isTooltipVisible = activeTooltip === social.name;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActiveTooltip(social.name)}
                onMouseLeave={() => setActiveTooltip(null)}
                onFocus={() => setActiveTooltip(social.name)}
                onBlur={() => setActiveTooltip(null)}
                aria-label={social.ariaLabel}
                title={social.title ?? social.name}
                className="relative group w-11 h-11 inline-flex items-center justify-center rounded-full cursor-pointer hover:bg-[#0071e3]/10 dark:hover:bg-[#2997ff]/15 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
              >
                <Image
                  src={social.logo}
                  alt=""
                  width={20}
                  height={20}
                  className="w-5 h-5 object-contain dark:invert opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-200"
                  referrerPolicy="no-referrer"
                />

                {isTooltipVisible && (
                  <span
                    role="tooltip"
                    className="hidden sm:block absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#1d1d1f] dark:bg-white text-white dark:text-[#1d1d1f] text-[10px] font-semibold tracking-wider uppercase pointer-events-none whitespace-nowrap shadow-sm"
                  >
                    {social.name}
                  </span>
                )}
              </a>
            );
          })}
        </nav>
      </motion.div>
    </section>
  );
}
