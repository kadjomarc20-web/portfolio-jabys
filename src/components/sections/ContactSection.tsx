"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/profile";
import { DrawnRule } from "@/components/motion/DrawnRule";

const ease = [0.22, 1, 0.36, 1] as const;

export function ContactSection() {
  return (
    <footer id="contact" className="px-4 pb-10 pt-16 sm:px-6 md:px-16 md:pt-28">
      <motion.p
        className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#6E6A62] sm:text-xs dark:text-[#A8A196]"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        Contact
      </motion.p>

      <motion.h2
        className="mt-4 max-w-4xl font-display text-4xl font-light leading-tight sm:text-5xl md:text-7xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease }}
      >
        Un projet, un poste&nbsp;? Parlons-en.
      </motion.h2>

      <motion.div
        className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, delay: 0.2, ease }}
      >
        <a
          href={`mailto:${profile.email}`}
          className="break-all border-b border-[#1F1D1A] pb-1 text-base transition-colors hover:border-[#8C6D46] hover:text-[#8C6D46] sm:text-lg dark:border-[#F3F1EC] dark:hover:border-[#C2A27A] dark:hover:text-[#C2A27A]"
        >
          {profile.email}
        </a>
        <a
          href={profile.cvUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-3 border border-[#1F1D1A] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.25em] transition-colors hover:bg-[#1F1D1A] hover:text-[#F3F1EC] sm:text-xs dark:border-[#F3F1EC] dark:hover:bg-[#F3F1EC] dark:hover:text-[#141312]"
        >
          Télécharger le CV
          <span aria-hidden="true">↓</span>
        </a>
      </motion.div>

      <div className="mt-20 md:mt-28">
        <DrawnRule />
        <div className="mt-4 flex flex-col justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-[#6E6A62] sm:flex-row sm:text-xs dark:text-[#A8A196]">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>{profile.period}</span>
        </div>
      </div>
    </footer>
  );
}
