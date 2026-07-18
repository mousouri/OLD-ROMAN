"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";
import { Section, SectionHeader, OrnateDivider, fadeUp } from "@/components/victorian/client-layout";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div className="py-16 sm:py-24">
      {/* Page Title */}
      <Section className="max-w-3xl mx-auto px-4 sm:px-6 mb-16 sm:mb-20">
        <SectionHeader label="At Your Service" title="Our Expertise" />
        <motion.div variants={fadeUp} custom={1} className="text-center">
          <p className="font-body text-base sm:text-lg text-ink-light leading-relaxed max-w-2xl mx-auto italic">
            From the procurement of rare artefacts to the meticulous art of restoration,
            Hawthorne &amp; Co. offer a comprehensive suite of services befitting the
            most discerning collector.
          </p>
        </motion.div>
      </Section>

      {/* Service Cards */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {services.map((service, index) => (
          <Section key={service.title} className="mb-12 sm:mb-16">
            <motion.div
              variants={fadeUp}
              custom={0}
              className="victorian-card p-6 sm:p-8 lg:p-10"
            >
              {/* Icon */}
              <div className="text-center mb-6">
                <span className="text-gold text-4xl sm:text-5xl inline-block">{service.icon}</span>
              </div>

              {/* Title */}
              <h3 className="font-heading text-xl sm:text-2xl lg:text-3xl tracking-[0.06em] text-ink text-center mb-4">
                {service.title}
              </h3>

              {/* Ornate Rule */}
              <div className="ornate-rule-fancy max-w-xs mx-auto mb-6">
                <span className="text-gold text-sm">✧</span>
              </div>

              {/* Long Description — split on \n\n into separate <p> tags */}
              <div className="font-body text-base sm:text-lg text-ink-light leading-relaxed space-y-4 mb-6">
                {service.longDescription.split("\n\n").map((paragraph, pIndex) => (
                  <p key={pIndex} className="drop-cap">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Short Description */}
              <div className="border-t border-gold/25 pt-5">
                <p className="font-body text-sm text-ink-light italic leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>

            {/* Ornate Divider between services (not after last) */}
            {index < services.length - 1 && (
              <motion.div
                variants={fadeUp}
                custom={1}
                className="my-10 sm:my-14"
              >
                <OrnateDivider />
              </motion.div>
            )}
          </Section>
        ))}
      </div>

      {/* CTA Section */}
      <Section className="max-w-3xl mx-auto px-4 sm:px-6 mt-8 sm:mt-12">
        <motion.div
          variants={fadeUp}
          custom={0}
          className="victorian-card p-8 sm:p-10 text-center"
        >
          <span className="text-gold text-2xl inline-block mb-4">✦</span>
          <h3 className="font-heading text-lg sm:text-xl lg:text-2xl tracking-[0.06em] text-ink mb-3">
            Shall We Assist You?
          </h3>
          <div className="ornate-rule-fancy max-w-xs mx-auto mb-5">
            <span className="text-gold text-sm">✧</span>
          </div>
          <p className="font-body text-base text-ink-light leading-relaxed mb-8 max-w-lg mx-auto">
            We invite you to correspond with our office regarding any matter of
            acquisition, appraisal, or restoration. Our curators stand ready to
            attend to your every requirement.
          </p>
          <Link href="/contact" className="btn-victorian">
            Contact Our Office
          </Link>
        </motion.div>
      </Section>
    </div>
  );
}