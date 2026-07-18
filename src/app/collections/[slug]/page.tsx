"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getCollectionBySlug } from "@/lib/data";
import {
  OrnateImage,
  OrnateDivider,
  OrnateRule,
  fadeUp,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/components/victorian/client-layout";

export default function CollectionDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-4">
        <span className="text-gold text-4xl mb-6">❦</span>
        <h1 className="font-heading text-2xl sm:text-3xl tracking-[0.06em] text-ink mb-3">
          Collection Not Found
        </h1>
        <p className="font-body text-base text-ink-light italic mb-8">
          The collection you seek appears to have eluded our catalogue.
          Pray return to our holdings and try again.
        </p>
        <Link
          href="/collections"
          className="btn-victorian text-[0.65rem]"
        >
          <span className="text-gold mr-2">❦</span>
          Back to Collections
        </Link>
      </div>
    );
  }

  const paragraphs = collection.longDescription.split("\n\n");

  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb / Back link */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-10"
        >
          <Link
            href="/collections"
            className="font-heading text-[0.6rem] tracking-[0.2em] uppercase text-gold hover:text-burgundy transition-colors inline-flex items-center gap-2"
          >
            <span>❦</span>
            <span>Back to Collections</span>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
          className="text-center mb-6"
        >
          <p className="font-heading text-[0.6rem] tracking-[0.3em] uppercase text-gold mb-2">
            {collection.subtitle}
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl tracking-[0.06em] text-ink mb-3">
            {collection.title}
          </h1>
          <OrnateRule />
        </motion.div>

        {/* Provenance & Price */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={2}
          className="text-center mb-10"
        >
          <p className="font-body text-sm text-ink-light italic mb-1">
            Provenance: {collection.provenance}
          </p>
          <span className="font-heading text-lg tracking-[0.12em] text-burgundy">
            {collection.price}
          </span>
        </motion.div>

        {/* Large Image */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-12"
        >
          <OrnateImage
            src={collection.image}
            alt={collection.title}
            caption={`${collection.title} — ${collection.provenance}`}
          />
        </motion.div>

        <OrnateDivider />

        {/* Long Description */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          custom={3}
          className="mt-12 mb-12"
        >
          <p className="font-heading text-[0.65rem] tracking-[0.3em] uppercase text-gold text-center mb-8">
            A Full Account
          </p>
          <div className="max-w-3xl mx-auto space-y-5">
            {paragraphs.map((para, i) => (
              <p
                key={i}
                className={`font-body text-base sm:text-lg text-ink-light leading-relaxed ${
                  i === 0 ? "drop-cap" : ""
                }`}
              >
                {para}
              </p>
            ))}
          </div>
        </motion.div>

        <OrnateDivider />

        {/* Highlights */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          custom={4}
          className="mt-12 mb-12"
        >
          <p className="font-heading text-[0.65rem] tracking-[0.3em] uppercase text-gold text-center mb-8">
            Notable Highlights
          </p>
          <div className="border-double-ornate p-6 sm:p-8 max-w-3xl mx-auto">
            <ul className="space-y-3">
              {collection.highlights.map((highlight, i) => (
                <li
                  key={i}
                  className="font-body text-base text-ink-light leading-relaxed flex items-start gap-3"
                >
                  <span className="text-gold mt-1 text-sm flex-shrink-0">◆</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <OrnateDivider />

        {/* Footer CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          custom={5}
          className="text-center mt-12"
        >
          <p className="font-heading text-[0.65rem] tracking-[0.3em] uppercase text-gold mb-4">
            Enquire About This Collection
          </p>
          <p className="font-body text-sm text-ink-light italic max-w-lg mx-auto mb-8">
            To arrange a private viewing or to receive a detailed catalogue of
            this collection, we invite you to contact our curators at your
            earliest convenience.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/collections"
              className="btn-victorian text-[0.65rem]"
            >
              <span className="text-gold mr-2">❦</span>
              All Collections
            </Link>
            <Link
              href="/contact"
              className="btn-victorian btn-victorian-burgundy text-[0.65rem]"
            >
              <span className="text-gold-light mr-2">❦</span>
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}