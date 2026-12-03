"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Ligne de cote qui se trace à l’apparition, comme un trait de crayon
 * sur un plan : deux petites barres d’extrémité, le trait, puis la cote.
 */
export function DrawnRule({ label }: { label?: string }) {
  return (
    <div aria-hidden="true" className="relative h-4 w-full">
      {/* Barres d’extrémité */}
      <motion.span
        className="absolute left-0 top-0 h-4 w-px bg-[#8C6D46]"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.3, ease }}
      />
      <motion.span
        className="absolute right-0 top-0 h-4 w-px bg-[#8C6D46]"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 0.3, delay: 1.1, ease }}
      />
      {/* Trait */}
      <motion.span
        className="absolute left-0 right-0 top-1/2 h-px origin-left bg-[#8C6D46]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.2, delay: 0.1, ease }}
      />
      {label && (
        <motion.span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#F3F1EC] px-3 font-mono text-[10px] uppercase tracking-[0.25em] text-[#8C6D46] dark:bg-[#221f1d] dark:text-[#C2A27A]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 0.4, delay: 1.1 }}
        >
          {label}
        </motion.span>
      )}
    </div>
  );
}
