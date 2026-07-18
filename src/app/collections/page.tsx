"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { collections } from "@/lib/data";
import {
  Section,
  SectionHeader,
  OrnateDivider,
  OrnateRule,
  fadeUp,
  scaleIn,
  useLightbox,
} from "@/components/victorian/client-layout";

export default function CollectionsPage() {
  const { openLightbox } = useLightbox();

  return (
    <Section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeader label="Our Curated Offerings" title="The Collections" />

        <motion.div
          variants={fadeUp}
          custom={1}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <p className="font-body text-base sm:text-lg text-ink-light leading-relaxed italic">
            Each of our collections has been assembled with the utmost care,
            drawing upon decades of expertise and an unrivalled network of
            agents across the civilised world.
          </p>
        </motion.div>

        <OrnateDivider />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-12 sm:mt-16">
          {collections.map((item, i) => (
            <motion.div
              key={item.slug}
              variants={scaleIn}
              custom={i}
              className="victorian-card overflow-hidden cursor-pointer group"
              onClick={() => openLightbox(item)}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden vignette">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6">
                <p className="font-heading text-[0.6rem] tracking-[0.3em] uppercase text-gold mb-1">
                  {item.subtitle}
                </p>

                <h3 className="font-heading text-xl sm:text-2xl tracking-[0.06em] text-ink mb-2">
                  {item.title}
                </h3>

                <p className="font-body text-sm text-ink-light leading-relaxed mb-4 italic">
                  {item.description}
                </p>

                <div className="ornate-rule-fancy mb-4">
                  <span className="text-gold text-xs">❦</span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-ink-light block mb-0.5">
                      Provenance
                    </span>
                    <span className="font-body text-xs text-ink-light italic">
                      {item.provenance}
                    </span>
                  </div>
                  <span className="font-heading text-sm tracking-[0.1em] text-burgundy">
                    {item.price}
                  </span>
                </div>

                <div className="mt-5 pt-4 border-t border-gold/20">
                  <Link
                    href={`/collections/${item.slug}`}
                    className="btn-victorian text-[0.65rem] w-full"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-gold mr-2">❦</span>
                    View Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16">
          <OrnateDivider />
        </div>

        <motion.div
          variants={fadeUp}
          custom={5}
          className="text-center mt-10"
        >
          <p className="font-heading text-[0.6rem] tracking-[0.25em] uppercase text-gold mb-2">
            Enquiries Welcome
          </p>
          <p className="font-body text-sm text-ink-light leading-relaxed max-w-lg mx-auto italic">
            Should you wish to enquire about any piece within our collections,
            our curators stand ready to assist by telegram or personal
            correspondence.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}