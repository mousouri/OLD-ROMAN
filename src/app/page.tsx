"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { collections, services, testimonials } from "@/lib/data";
import { fadeUp, scaleIn, Section, SectionHeader, OrnateDivider, OrnateRule, useLightbox } from "@/components/victorian/client-layout";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.08]);
  const { openLightbox } = useLightbox();

  return (
    <>
      {/* ─── HERO ─── */}
      <div ref={heroRef} className="relative w-full h-[50vh] sm:h-[60vh] lg:h-[70vh] overflow-hidden">
        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="absolute inset-0">
          <Image src="/victorian-hero.png" alt="The grand interior of Hawthorne & Co." fill className="object-cover object-center" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/30 to-ink/20 vignette" />
        </motion.div>
        <div className="relative z-10 h-full flex flex-col items-center justify-end pb-10 sm:pb-14 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-heading text-gold text-[0.6rem] sm:text-xs tracking-[0.35em] uppercase mb-3">
              Where History Becomes Treasure
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl text-parchment tracking-[0.08em] leading-tight animate-shimmer">
              Curiosities of
              <br />
              Extraordinary Distinction
            </h2>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-6"
            >
              <Link
                href="/collections"
                className="btn-victorian btn-victorian-burgundy"
              >
                Explore Our Collections
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ─── FEATURED COLLECTIONS ─── */}
      <Section className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="Our Specialities" title="Featured Collections" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((item, i) => (
              <motion.div
                key={item.slug}
                variants={scaleIn}
                custom={i}
                className="victorian-card overflow-hidden cursor-pointer group"
                onClick={() => openLightbox(item)}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="font-heading text-[0.55rem] tracking-[0.25em] uppercase text-gold mb-1">
                    {item.subtitle}
                  </p>
                  <h3 className="font-heading text-sm sm:text-base tracking-[0.06em] text-ink mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-ink-light leading-relaxed line-clamp-2 mb-3">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between border-t border-gold/20 pt-2">
                    <span className="font-heading text-xs tracking-[0.1em] text-burgundy">
                      {item.price}
                    </span>
                    <Link href={`/collections/${item.slug}`} onClick={(e) => e.stopPropagation()} className="font-heading text-[0.5rem] tracking-[0.18em] uppercase text-gold hover:text-burgundy transition-colors">
                      View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <motion.div variants={fadeUp} custom={5} className="text-center mt-10">
            <Link href="/collections" className="btn-victorian">
              View All Collections
            </Link>
          </motion.div>
        </div>
      </Section>

      <OrnateDivider />

      {/* ─── SERVICES PREVIEW ─── */}
      <Section className="py-14 sm:py-20 bg-burgundy/[0.03]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="At Your Service" title="Our Expertise" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <motion.div key={i} variants={fadeUp} custom={i} className="victorian-card p-5 sm:p-6">
                <span className="text-gold text-2xl block mb-3">{svc.icon}</span>
                <h3 className="font-heading text-sm sm:text-base tracking-[0.06em] text-ink mb-2">
                  {svc.title}
                </h3>
                <p className="font-body text-sm text-ink-light leading-relaxed">
                  {svc.description}
                </p>
              </motion.div>
            ))}
          </div>
          <motion.div variants={fadeUp} custom={4} className="text-center mt-10">
            <Link href="/services" className="btn-victorian">
              Learn More
            </Link>
          </motion.div>
        </div>
      </Section>

      <OrnateDivider />

      {/* ─── TESTIMONIALS PREVIEW ─── */}
      <Section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="Words of Esteem" title="Testimonials" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.blockquote key={i} variants={fadeUp} custom={i} className="victorian-card p-5 sm:p-6 flex flex-col">
                <span className="font-heading text-4xl text-gold/40 leading-none mb-3">\u201C</span>
                <p className="font-body text-sm sm:text-base leading-relaxed text-ink-light italic flex-1">
                  {t.text}
                </p>
                <div className="mt-5 pt-4 border-t border-gold/20">
                  <p className="font-heading text-xs tracking-[0.08em] text-ink">{t.author}</p>
                  <p className="font-body text-xs text-ink-light italic mt-0.5">{t.title}</p>
                </div>
              </motion.blockquote>
            ))}
          </div>
          <motion.div variants={fadeUp} custom={4} className="text-center mt-10">
            <Link href="/press" className="btn-victorian">
              Read More Acclaim
            </Link>
          </motion.div>
        </div>
      </Section>

      <OrnateDivider />

      {/* ─── TRAVELLING COLLECTION CTA ─── */}
      <Section className="py-14 sm:py-20 bg-burgundy/[0.04]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div variants={fadeUp} custom={0} className="order-2 lg:order-1">
              <div className="ornate-frame p-2">
                <span className="corner corner-tl">\u2767</span>
                <span className="corner corner-tr">\u2767</span>
                <span className="corner corner-bl">\u2767</span>
                <span className="corner corner-br">\u2767</span>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src="/quill-inkwell.png" alt="The Travelling Collection" fill className="object-cover" />
                </div>
              </div>
            </motion.div>
            <motion.div variants={fadeUp} custom={1} className="order-1 lg:order-2">
              <p className="text-gold font-heading text-[0.65rem] tracking-[0.35em] uppercase mb-2">New Service</p>
              <h2 className="font-heading text-2xl sm:text-3xl tracking-[0.06em] text-ink mb-4">
                The Travelling Collection
              </h2>
              <p className="font-body text-base text-ink-light leading-relaxed mb-4">
                For those unable to visit our London emporium, we are pleased to offer The Travelling Collection \u2014 a curated selection of our finest pieces, presented in a bespoke leather trunk and delivered to your residence by our own couriers. Each trunk contains a hand-written catalogue, wax-sealed provenance documents, and a complimentary bottle of our signature bergamot ink.
              </p>
              <Link href="/contact" className="btn-victorian inline-flex">
                Enquire About This Service
              </Link>
            </motion.div>
          </div>
        </div>
      </Section>
    </>
  );
}