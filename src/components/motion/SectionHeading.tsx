"use client";

import { motion } from "framer-motion";
import { DrawnRule } from "./DrawnRule";

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHeading({
  number,
  title,
  aside,
}: {
  number: string;
  title: string;
  aside?: string;
}) {
  return (
    <div className="mb-10 md:mb-16">
      <div className="mb-5 flex items-end justify-between gap-6 md:mb-6">
        <motion.h2
          className="font-display text-3xl font-light sm:text-4xl md:text-6xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease }}
        >
          {title}
        </motion.h2>
        {aside && (
          <motion.p
            className="text-right font-mono text-[10px] uppercase tracking-[0.25em] text-[#6E6A62] sm:text-xs dark:text-[#A8A196]"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {aside}
          </motion.p>
        )}
      </div>
      <DrawnRule label={number} />
    </div>
  );
}
