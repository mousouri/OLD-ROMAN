"use client";

import { motion } from "framer-motion";
import {
  Section,
  SectionHeader,
  OrnateDivider,
  fadeUp,
} from "@/components/victorian/client-layout";
import { pressItems, testimonials } from "@/lib/data";

export default function PressPage() {
  return (
    <>
      {/* ─── SECTION 1: PRESS & ACCLAIM ─── */}
      <Section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="In the Public Eye" title="Press & Acclaim" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {pressItems.map((item, i) => (
              <motion.blockquote
                key={item.publication}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="victorian-card p-6 sm:p-8"
              >
                <p className="font-body text-base sm:text-lg italic text-ink-light leading-relaxed mb-4">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="border-t border-gold/25 pt-3">
                  <p className="font-heading text-[0.7rem] tracking-[0.15em] uppercase text-burgundy">
                    {item.publication}
                  </p>
                  <p className="font-body text-xs text-ink-light/70 mt-1">
                    {item.date}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </Section>

      <OrnateDivider />

      {/* ─── SECTION 2: TESTIMONIALS ─── */}
      <Section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="Words of Esteem" title="Testimonials" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {testimonials.map((item, i) => (
              <motion.blockquote
                key={item.author}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="victorian-card p-6 sm:p-8"
              >
                <span className="block font-heading text-4xl text-gold/30 leading-none mb-2 select-none">
                  &ldquo;
                </span>
                <p className="font-body text-base text-ink-light leading-relaxed mb-5">
                  {item.text}
                </p>
                <footer className="border-t border-gold/25 pt-3">
                  <p className="font-heading text-[0.7rem] tracking-[0.12em] uppercase text-burgundy">
                    {item.author}
                  </p>
                  <p className="font-body text-xs text-ink-light/70 mt-1">
                    {item.title}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}