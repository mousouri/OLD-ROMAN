"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Section, SectionHeader, OrnateDivider, scaleIn } from "@/components/victorian/client-layout";
import { galleryImages } from "@/lib/data";

export default function GalleryPage() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <Section className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader label="Visual Record" title="Our Gallery" />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.src}
              custom={i}
              variants={scaleIn}
              whileHover={{ scale: 1.03, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
              onHoverStart={() => setHoveredIndex(i)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="ornate-frame p-2"
            >
              <span className="corner corner-tl">❧</span>
              <span className="corner corner-tr">❧</span>
              <span className="corner corner-bl">❧</span>
              <span className="corner corner-br">❧</span>

              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  className="object-cover transition-transform duration-500"
                  style={{ transform: hoveredIndex === i ? "scale(1.05)" : "scale(1)" }}
                />
              </div>

              <div className="pt-3 pb-1 px-1">
                <h3 className="font-heading text-sm sm:text-base tracking-[0.08em] text-ink text-center mb-1">
                  {img.title}
                </h3>
                <p className="font-body text-xs text-ink-light text-center italic leading-relaxed">
                  {img.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 sm:mt-20">
          <OrnateDivider />
        </div>
      </div>
    </Section>
  );
}