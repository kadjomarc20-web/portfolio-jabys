"use client";

import { motion } from "framer-motion";
import { competences, langues } from "@/lib/parcours";
import { SectionHeading } from "@/components/motion/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export function SkillsSection() {
  return (
    <section
      id="competences"
      className="border-b border-[#D6D1C7] px-4 py-16 sm:px-6 md:px-16 md:py-28 dark:border-[#3A352F]"
    >
      <SectionHeading number="03" title="Compétences" aside="Logiciels · Langues" />

      <div className="grid gap-10 md:grid-cols-4 md:gap-8">
        {competences.map((bloc, i) => (
          <motion.div
            key={bloc.group}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: i * 0.15, ease }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#6E6A62] sm:text-xs dark:text-[#A8A196]">
              {bloc.group}
            </p>
            <ul className="mt-4 border-t border-[#D6D1C7] dark:border-[#3A352F]">
              {bloc.items.map((item) => (
                <li
                  key={item}
                  className="border-b border-[#D6D1C7] py-3 font-display text-xl font-light sm:text-2xl dark:border-[#3A352F]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: competences.length * 0.15, ease }}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#6E6A62] sm:text-xs dark:text-[#A8A196]">
            Langues
          </p>
          <ul className="mt-4 border-t border-[#D6D1C7] dark:border-[#3A352F]">
            {langues.map((l) => (
              <li
                key={l.name}
                className="flex items-baseline justify-between border-b border-[#D6D1C7] py-3 dark:border-[#3A352F]"
              >
                <span className="font-display text-xl font-light sm:text-2xl">{l.name}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#6E6A62] sm:text-xs dark:text-[#A8A196]">
                  {l.level}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
