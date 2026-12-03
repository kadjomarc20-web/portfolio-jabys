"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { parcours } from "@/lib/parcours";
import { SectionHeading } from "@/components/motion/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export function ParcoursSection() {
  const listRef = useRef<HTMLOListElement>(null);

  // La ligne verticale se « construit » au fil du défilement
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section
      id="parcours"
      className="border-b border-[#D6D1C7] px-4 py-16 sm:px-6 md:px-16 md:py-28 dark:border-[#3A352F]"
    >
      <SectionHeading number="02" title="Parcours" aside="Formation · Expérience" />

      <ol ref={listRef} className="relative ml-2 max-w-3xl md:ml-[25%]">
        {/* Rail gris + trait qui se dessine */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 top-0 w-px bg-[#D6D1C7] dark:bg-[#3A352F]"
        />
        <motion.span
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute bottom-0 left-0 top-0 w-px origin-top bg-[#8C6D46] dark:bg-[#C2A27A]"
        />

        {parcours.map((etape) => (
          <motion.li
            key={etape.id}
            className="relative pb-12 pl-8 last:pb-0 md:pl-12"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease }}
          >
            {/* Jalon : carré (formation) ou losange (chantier) */}
            <motion.span
              aria-hidden="true"
              className={[
                "absolute -left-[6px] top-1.5 h-[13px] w-[13px] border border-[#8C6D46] bg-[#F3F1EC] dark:border-[#C2A27A] dark:bg-[#221f1d]",
                etape.kind === "experience" ? "rotate-45 bg-[#8C6D46] dark:bg-[#C2A27A]" : "",
              ].join(" ")}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 18, delay: 0.15 }}
            />

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#6E6A62] sm:text-xs dark:text-[#A8A196]">
              {etape.period}
            </p>

            <h3 className="mt-2 font-display text-xl font-light leading-snug sm:text-2xl">
              {etape.title}
            </h3>
            <p className="mt-1 text-sm text-[#6E6A62] dark:text-[#A8A196]">{etape.place}</p>

            {etape.details && (
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#1F1D1A] sm:text-base dark:text-[#F3F1EC]">
                {etape.details.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-[#8C6D46]" />
                    {d}
                  </li>
                ))}
              </ul>
            )}
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
