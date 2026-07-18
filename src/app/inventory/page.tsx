"use client";

import { motion } from "framer-motion";
import { inventory } from "@/lib/data";
import { Section, SectionHeader, OrnateDivider, fadeUp } from "@/components/victorian/client-layout";

export default function InventoryPage() {
  return (
    <div className="py-16 sm:py-24">
      {/* Page Title */}
      <Section className="max-w-5xl mx-auto px-4 sm:px-6 mb-12 sm:mb-16">
        <SectionHeader label="Current Catalogue" title="Complete Inventory Ledger" />
        <motion.div variants={fadeUp} custom={1} className="text-center max-w-3xl mx-auto">
          <p className="font-body text-base sm:text-lg text-ink-light leading-relaxed mb-4 italic">
            Below is a comprehensive register of every article presently held in the
            Hawthorne &amp; Co. collection. Each item has been meticulously catalogued,
            examined, and documented by our team of specialists.
          </p>
          <p className="font-body text-sm sm:text-base text-ink-light leading-relaxed">
            Our inventory represents the culmination of decades of careful curation,
            spanning horological instruments, rare literary volumes, decorative arts,
            and scientific apparatus from the finest ateliers of Europe and beyond.
            We endeavour to maintain this ledger with the utmost accuracy; should you
            require further particulars regarding any article, we entreat you to
            enquire by letter or in person at our Curiosity Lane premises.
          </p>
        </motion.div>
      </Section>

      {/* Ornate Divider */}
      <Section className="max-w-5xl mx-auto px-4 sm:px-6 mb-10 sm:mb-14">
        <OrnateDivider />
      </Section>

      {/* Ledger Table */}
      <Section className="max-w-5xl mx-auto px-4 sm:px-6 mb-10 sm:mb-14">
        <motion.div variants={fadeUp} custom={0} className="border-double-ornate p-1 sm:p-2 overflow-x-auto">
          <table className="ledger-table min-w-[520px]">
            <thead>
              <tr>
                <th>Article</th>
                <th className="hidden sm:table-cell">Catalogue No.</th>
                <th className="hidden md:table-cell">Provenance</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item, index) => (
                <motion.tr
                  key={item.catalogue}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <td className="font-body text-ink font-medium">
                    {item.item}
                  </td>
                  <td className="hidden sm:table-cell">
                    <span className="font-heading text-xs tracking-[0.1em] text-gold">
                      {item.catalogue}
                    </span>
                  </td>
                  <td className="hidden md:table-cell font-body text-ink-light italic text-sm">
                    {item.provenance}
                  </td>
                  <td className="font-heading text-sm tracking-[0.06em] text-burgundy">
                    {item.price}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </Section>

      {/* Ornate Divider */}
      <Section className="max-w-5xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12">
        <OrnateDivider />
      </Section>

      {/* Note */}
      <Section className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div variants={fadeUp} custom={0} className="text-center">
          <span className="text-gold text-lg inline-block mb-4">✦</span>
          <p className="font-body text-sm sm:text-base text-ink-light italic leading-relaxed">
            All prices subject to prior sale. Please enquire for detailed condition reports.
          </p>
        </motion.div>
      </Section>
    </div>
  );
}