"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, type FormEvent } from "react";
import {
  Section,
  SectionHeader,
  OrnateDivider,
  OrnateImage,
  fadeUp,
  slideInLeft,
  slideInRight,
  useToast,
} from "@/components/victorian/client-layout";

export default function ContactPage() {
  const { showToast } = useToast();

  useEffect(() => {
    if (window.location.hash === "#visit") {
      const el = document.getElementById("visit");
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
      }
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    showToast(
      "Your enquiry has been received. A response shall be dispatched within three business days."
    );
  };

  return (
    <>
      {/* ── SECTION 1: Contact Form ── */}
      <Section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="Begin Your Collection" title="Correspondence" />

          <motion.div variants={fadeUp} custom={0}>
            <p className="font-body text-base sm:text-lg text-ink-light text-center leading-relaxed max-w-2xl mx-auto mb-10">
              We welcome all manner of enquiries from discerning collectors, institutions,
              and gentlemen and ladies of taste. Whether you seek a particular artefact or
              simply wish to peruse our latest acquisitions, we entreat you to correspond
              with us by means of the form below.
            </p>
          </motion.div>

          <motion.form
            variants={fadeUp}
            custom={1}
            onSubmit={handleSubmit}
            className="border-double-ornate p-6 sm:p-10 max-w-2xl mx-auto"
          >
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="fullName"
                  className="block font-heading text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  className="w-full bg-transparent border border-gold/40 px-4 py-3 font-body text-base text-ink focus:outline-none focus:border-gold transition-colors"
                  placeholder="e.g. Lord Pemberton-Smythe"
                />
              </div>

              <div>
                <label
                  htmlFor="address"
                  className="block font-heading text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-2"
                >
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  className="w-full bg-transparent border border-gold/40 px-4 py-3 font-body text-base text-ink focus:outline-none focus:border-gold transition-colors"
                  placeholder="Your postal address"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry"
                  className="block font-heading text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-2"
                >
                  Nature of Enquiry
                </label>
                <textarea
                  id="enquiry"
                  name="enquiry"
                  rows={6}
                  required
                  className="w-full bg-transparent border border-gold/40 px-4 py-3 font-body text-base text-ink focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Pray describe the nature of your business with us..."
                />
              </div>

              <div className="pt-2 text-center">
                <button type="submit" className="btn-victorian btn-victorian-burgundy">
                  Dispatch Enquiry
                </button>
              </div>
            </div>
          </motion.form>

          <div className="mt-16">
            <OrnateDivider />
          </div>
        </div>
      </Section>

      {/* ── SECTION 2: Visit Our Emporium ── */}
      <Section id="visit" className="py-16 sm:py-24 bg-burgundy-tint">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader label="Visit Our Emporium" title="In Person" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* Left: Address, Directions, Hours */}
            <motion.div
              variants={slideInLeft}
              className="space-y-6"
            >
              {/* Address */}
              <div className="border-double-ornate p-5 sm:p-6">
                <h3 className="font-heading text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-3">
                  Our Address
                </h3>
                <p className="font-body text-base sm:text-lg text-ink leading-relaxed">
                  42 Curiosity Lane, Mayfair<br />
                  London, W1K 3AB<br />
                  England
                </p>
              </div>

              {/* Directions */}
              <div className="border-double-ornate p-5 sm:p-6">
                <h3 className="font-heading text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-3">
                  Directions
                </h3>
                <div className="space-y-3 font-body text-sm sm:text-base text-ink-light leading-relaxed">
                  <div>
                    <p className="text-ink font-semibold mb-1">By Omnibus</p>
                    <p>
                      Alight at the Mayfair Green stop on routes 10, 14, and 27.
                      Proceed east along Curiosity Lane for two hundred paces.
                      Our establishment shall be found upon the left, distinguished
                      by the gilded sign of Hawthorne &amp; Co.
                    </p>
                  </div>
                  <div>
                    <p className="text-ink font-semibold mb-1">By Railway</p>
                    <p>
                      From Bond Street Station, exit onto Davies Street and proceed
                      north. Turn right upon reaching Curiosity Lane. The emporium
                      is a short walk of some five minutes&apos; duration.
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="border-double-ornate p-5 sm:p-6">
                <h3 className="font-heading text-[0.65rem] tracking-[0.2em] uppercase text-gold mb-3">
                  Hours of Business
                </h3>
                <div className="font-body text-sm sm:text-base text-ink-light leading-relaxed space-y-1">
                  <p>
                    <span className="text-ink">Monday &ndash; Saturday:</span>{" "}
                    10 o&apos;clock in the forenoon until 6 o&apos;clock in the afternoon
                  </p>
                  <p>
                    <span className="text-burgundy">Sundays &amp; Bank Holidays:</span>{" "}
                    Closed
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right: Map Image */}
            <motion.div variants={slideInRight}>
              <OrnateImage
                src="/mayfair-map.png"
                alt="A map of Mayfair showing the location of Hawthorne & Co. at 42 Curiosity Lane"
                caption="The environs of Curiosity Lane, Mayfair"
              />
            </motion.div>
          </div>
        </div>
      </Section>
    </>
  );
}