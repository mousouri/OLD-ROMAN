"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

/* ─── ANIMATION VARIANTS ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i: number = 0) => ({
    opacity: 1,
    transition: { duration: 1, delay: i * 0.2, ease: "easeOut" },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ─── NAV ITEMS ─── */
const navItems = [
  { label: "Collections", href: "#collections" },
  { label: "Inventory", href: "#inventory" },
  { label: "Our Story", href: "#story" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

/* ─── COLLECTION DATA ─── */
const collections = [
  {
    title: "Horological Marvels",
    subtitle: "Timekeeping Instruments",
    image: "/pocket-watch.png",
    price: "\u00a3 1,250",
    description:
      "Exquisite gold pocket watches from the greatest ateliers of London and Geneva, each a masterwork of mechanical precision and ornamental artistry.",
  },
  {
    title: "Bibliophile Treasures",
    subtitle: "Rare Manuscripts & Tomes",
    image: "/old-books.png",
    price: "\u00a3 890",
    description:
      "Leather-bound first editions and illuminated manuscripts sourced from private estates across the British Isles and the Continent.",
  },
  {
    title: "Essence & Floraison",
    subtitle: "Perfumery & Apothecary",
    image: "/perfume-bottle.png",
    price: "\u00a3 475",
    description:
      "Hand-blown crystal flacons filled with bespoke fragrances crafted in the Grasse tradition, adorned with gold filigree and silk cords.",
  },
  {
    title: "The Scribe\u2019s Art",
    subtitle: "Writing Instruments & Seals",
    image: "/quill-inkwell.png",
    price: "\u00a3 340",
    description:
      "Quill pens, inkwells of beaten silver, wax seal stamps, and correspondence sets for the discerning letter-writer and collector alike.",
  },
];

/* ─── INVENTORY TABLE DATA ─── */
const inventory = [
  { item: "Gold Pocket Watch, Waltham Co.", catalogue: "HW-0041", provenance: "London, 1892", price: "\u00a3 1,250" },
  { item: "First Edition \u2014 Dickens, Great Expectations", catalogue: "BK-1187", provenance: "Chapman & Hall, 1861", price: "\u00a3 2,800" },
  { item: "Burgundy Crystal Perfume Flacon", catalogue: "PF-0223", provenance: "Grasse, 1885", price: "\u00a3 475" },
  { item: "Silver-Thread Quill Pen Set", catalogue: "WR-0089", provenance: "Edinburgh, 1876", price: "\u00a3 340" },
  { item: "Mahogany Writing Slope", catalogue: "FN-0156", provenance: " Bath, 1880", price: "\u00a3 620" },
  { item: "Brass Astronomical Telescope", catalogue: "SC-0072", provenance: "Greenwich, 1874", price: "\u00a3 1,950" },
  { item: "Ivory & Tortoiseshell Chess Set", catalogue: "GM-0334", provenance: "Bombay, 1868", price: "\u00a3 3,400" },
  { item: "Victorian Mourning Locket, Hairwork", catalogue: "JW-0201", provenance: "York, 1889", price: "\u00a3 285" },
];

/* ─── TESTIMONIALS ─── */
const testimonials = [
  {
    text: "The pocket watch I acquired from Hawthorne & Co. is nothing short of a mechanical masterpiece. The engraving is exquisite, and the movement keeps perfect time even after all these years.",
    author: "Lord Pemberton-Smythe",
    title: "Collector, Shropshire",
  },
  {
    text: "I have patronised many purveyors of antiquities, but none compare to the curation and provenance documentation provided by this esteemed establishment. Truly the finest in the realm.",
    author: "Lady Arabella Fortescue",
    title: "Patron of the Arts, London",
  },
  {
    text: "The presentation of each item is extraordinary. From the wax-sealed catalogue to the hand-illustrated certificates of authenticity, every detail speaks of an unwavering commitment to excellence.",
    author: "Sir Reginald Ashworth, F.R.S.",
    title: "Antiquarian Society Fellow",
  },
];

/* ─── SECTION COMPONENT ─── */
function Section({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15, margin: "-50px" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */
export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 1.08]);

  return (
    <div className="min-h-screen flex flex-col bg-parchment">
      {/* ─── HEADER / MASTHEAD ─── */}
      <header className="masthead sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top ornamental bar */}
          <div className="flex items-center justify-center pt-2 pb-1">
            <div className="flex-1 h-px bg-gold/50" />
            <span className="px-3 text-gold text-xs tracking-[0.3em] small-caps">
              Purveyors of the Finest Curiosities
            </span>
            <div className="flex-1 h-px bg-gold/50" />
          </div>

          {/* Logo / Title */}
          <div className="text-center py-4">
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gold font-heading text-[0.65rem] sm:text-xs tracking-[0.35em] uppercase mb-1"
            >
              Est. 1887
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-heading text-2xl sm:text-4xl lg:text-5xl tracking-[0.08em] text-ink leading-tight"
            >
              Hawthorne <span className="text-gold">&amp;</span> Co.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="font-heading text-[0.6rem] sm:text-[0.75rem] tracking-[0.25em] uppercase text-ink-light mt-1"
            >
              Fine Curiosities &amp; Antiquities
            </motion.p>
          </div>

          {/* Navigation */}
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pb-3"
          >
            {navItems.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                className="victorian-nav-link"
              >
                {i > 0 && <span className="hidden sm:inline text-gold/40 mx-2 text-xs">❧</span>}
                {item.label}
              </a>
            ))}
          </motion.nav>
        </div>
      </header>

      <main className="flex-1">
        {/* ─── HERO SECTION ─── */}
        <div ref={heroRef} className="relative w-full h-[50vh] sm:h-[65vh] lg:h-[75vh] overflow-hidden">
          <motion.div
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="absolute inset-0"
          >
            <Image
              src="/victorian-hero.png"
              alt="The grand interior of Hawthorne & Co."
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/30 to-ink/20 vignette" />
          </motion.div>

          <div className="relative z-10 h-full flex flex-col items-center justify-end pb-12 sm:pb-16 px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-parchment/80 font-heading text-[0.65rem] sm:text-xs tracking-[0.35em] uppercase mb-3">
                Since the Reign of Queen Victoria
              </p>
              <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl tracking-[0.06em] text-parchment leading-tight mb-4">
                Where History
                <br />
                <span className="animate-shimmer">Becomes Treasure</span>
              </h2>
              <div className="ornate-rule max-w-xs mx-auto mb-6">
                <span className="text-lg text-gold/70">❦</span>
              </div>
              <p className="text-parchment/90 font-body text-base sm:text-lg lg:text-xl max-w-xl mx-auto leading-relaxed italic">
                &ldquo;We deal not in mere objects, but in the whispered
                stories of ages past.&rdquo;
              </p>
            </motion.div>
          </div>
        </div>

        {/* ─── FEATURED COLLECTIONS ─── */}
        <Section id="collections" className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-12">
              <p className="text-gold font-heading text-[0.65rem] tracking-[0.35em] uppercase mb-2">
                Our Finest Wares
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl tracking-[0.06em] text-ink mb-3">
                Featured Collections
              </h2>
              <div className="ornate-rule-fancy max-w-sm mx-auto">
                <span className="text-gold text-sm">❧</span>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {collections.map((item, i) => (
                <motion.article
                  key={item.title}
                  variants={scaleIn}
                  custom={i}
                  className="victorian-card p-0 overflow-hidden group cursor-pointer"
                >
                  {/* Card Image */}
                  <div className="relative aspect-square overflow-hidden border-b-2 border-gold/30">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="font-heading text-[0.6rem] tracking-[0.2em] uppercase text-gold-light">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  {/* Card Body */}
                  <div className="p-4 sm:p-5">
                    <h3 className="font-heading text-sm sm:text-base tracking-[0.06em] text-ink mb-2">
                      {item.title}
                    </h3>
                    <p className="font-body text-sm text-ink-light leading-relaxed mb-3">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between border-t border-gold/20 pt-3">
                      <span className="font-heading text-xs tracking-[0.12em] text-burgundy">
                        {item.price}
                      </span>
                      <span className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-gold group-hover:text-gold-light transition-colors">
                        View Details
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </Section>

        {/* ─── ORNATE DIVIDER ─── */}
        <div className="max-w-4xl mx-auto px-8">
          <div className="ornate-rule">
            <span className="text-gold/50 text-xs">❦</span>
            <span className="text-gold text-lg">❧</span>
            <span className="text-gold/50 text-xs">❦</span>
          </div>
        </div>

        {/* ─── INVENTORY LEDGER TABLE ─── */}
        <Section id="inventory" className="py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-10">
              <p className="text-gold font-heading text-[0.65rem] tracking-[0.35em] uppercase mb-2">
                Current Catalogue
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl tracking-[0.06em] text-ink mb-3">
                Inventory Ledger
              </h2>
              <div className="ornate-rule-fancy max-w-sm mx-auto">
                <span className="text-gold text-sm">❧</span>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={1}
              className="border-double-ornate overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="ledger-table">
                  <thead>
                    <tr>
                      <th>Article</th>
                      <th className="hidden sm:table-cell">Catalogue No.</th>
                      <th className="hidden md:table-cell">Provenance</th>
                      <th className="text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory.map((row, i) => (
                      <motion.tr
                        key={row.catalogue}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: i * 0.08,
                          ease: "easeOut",
                        }}
                        className="cursor-pointer"
                      >
                        <td className="font-body font-medium">{row.item}</td>
                        <td className="hidden sm:table-cell text-ink-light font-body italic text-sm">
                          {row.catalogue}
                        </td>
                        <td className="hidden md:table-cell text-ink-light font-body text-sm">
                          {row.provenance}
                        </td>
                        <td className="text-right font-heading text-sm tracking-wide text-burgundy">
                          {row.price}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </Section>

        {/* ─── ORNATE DIVIDER ─── */}
        <div className="max-w-4xl mx-auto px-8">
          <div className="ornate-rule">
            <span className="text-gold/50 text-xs">❦</span>
            <span className="text-gold text-lg">❧</span>
            <span className="text-gold/50 text-xs">❦</span>
          </div>
        </div>

        {/* ─── OUR STORY / ABOUT ─── */}
        <Section id="story" className="py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              {/* Text Column */}
              <motion.div variants={slideInLeft}>
                <p className="text-gold font-heading text-[0.65rem] tracking-[0.35em] uppercase mb-2">
                  Our Heritage
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl tracking-[0.06em] text-ink mb-6">
                  A Legacy of
                  <br />
                  Extraordinary Taste
                </h2>
                <p className="drop-cap font-body text-base sm:text-lg leading-relaxed text-ink-light mb-5">
                  Founded in the heart of London during the golden age of the
                  British Empire, Hawthorne &amp; Co. has served as a beacon of
                  refinement for discerning collectors, aristocrats, and
                  connoisseurs of the extraordinary. Our founders, Sir Edmund
                  Hawthorne and his partner Mr. Charles Whitmore, established
                  this emporium upon the principle that every artefact carries
                  within it the soul of its era.
                </p>
                <p className="font-body text-base sm:text-lg leading-relaxed text-ink-light mb-6">
                  For over a century, we have travelled the world seeking
                  objects of singular beauty and historical significance. From
                  the clockmaker&apos;s workshops of the Jura to the silk
                  markets of Constantinople, from the private libraries of
                  dissolved monasteries to the estate sales of the landed
                  gentry, our curators leave no stone unturned in pursuit of
                  perfection.
                </p>
                <div className="ornate-rule-fancy max-w-xs mb-6">
                  <span className="text-gold text-sm">❧</span>
                </div>
                <p className="font-body text-sm italic text-ink-light leading-relaxed">
                  &ldquo;We do not merely sell objects; we facilitate the
                  passage of history from one custodian to the next, ensuring
                  these treasures endure for generations yet unborn.&rdquo;
                </p>
                <p className="font-heading text-[0.65rem] tracking-[0.2em] uppercase text-gold mt-3">
                  \u2014 Sir Edmund Hawthorne, 1887
                </p>
              </motion.div>

              {/* Image Column */}
              <motion.div variants={slideInRight} className="relative">
                <div className="ornate-frame p-2">
                  <span className="corner corner-tl">❧</span>
                  <span className="corner corner-tr">❧</span>
                  <span className="corner corner-bl">❧</span>
                  <span className="corner corner-br">❧</span>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src="/quill-inkwell.png"
                      alt="The Scribe's Art \u2014 writing instruments and seals"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                {/* Decorative label beneath */}
                <div className="text-center mt-4">
                  <p className="font-heading text-[0.6rem] tracking-[0.25em] uppercase text-gold/70">
                    Plate I. \u2014 The Scribe&apos;s Collection
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </Section>

        {/* ─── TESTIMONIALS ─── */}
        <Section id="testimonials" className="py-16 sm:py-24 bg-burgundy/[0.04]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={fadeUp} custom={0} className="text-center mb-12">
              <p className="text-gold font-heading text-[0.65rem] tracking-[0.35em] uppercase mb-2">
                Words of Esteem
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl tracking-[0.06em] text-ink mb-3">
                Testimonials
              </h2>
              <div className="ornate-rule-fancy max-w-sm mx-auto">
                <span className="text-gold text-sm">❧</span>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {testimonials.map((t, i) => (
                <motion.blockquote
                  key={i}
                  variants={fadeUp}
                  custom={i}
                  className="victorian-card p-6 sm:p-8 flex flex-col"
                >
                  {/* Decorative opening quote */}
                  <span className="font-heading text-4xl text-gold/40 leading-none mb-3">
                    \u201C
                  </span>
                  <p className="font-body text-sm sm:text-base leading-relaxed text-ink-light italic flex-1">
                    {t.text}
                  </p>
                  <div className="mt-5 pt-4 border-t border-gold/20">
                    <p className="font-heading text-xs tracking-[0.08em] text-ink">
                      {t.author}
                    </p>
                    <p className="font-body text-xs text-ink-light italic mt-0.5">
                      {t.title}
                    </p>
                  </div>
                </motion.blockquote>
              ))}
            </div>
          </div>
        </Section>

        {/* ─── CONTACT / CTA SECTION ─── */}
        <Section id="contact" className="py-16 sm:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div variants={fadeUp} custom={0}>
              <p className="text-gold font-heading text-[0.65rem] tracking-[0.35em] uppercase mb-2">
                Correspondence Invited
              </p>
              <h2 className="font-heading text-2xl sm:text-4xl tracking-[0.06em] text-ink mb-4">
                Begin Your Collection
              </h2>
              <p className="font-body text-base sm:text-lg leading-relaxed text-ink-light max-w-xl mx-auto mb-8">
                Whether you seek a particular artefact or wish to commission our
                curators for a bespoke acquisition, we welcome your enquiry.
                Correspondence is answered within three business days by
                post or telegram.
              </p>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              variants={fadeUp}
              custom={1}
              className="border-double-ornate p-6 sm:p-10 text-left"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="font-heading text-[0.65rem] tracking-[0.2em] uppercase text-ink-light block mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Lord Reginald Ashworth"
                    className="w-full bg-transparent border border-gold/40 px-3 py-2 font-body text-sm text-ink placeholder:text-ink-light/40 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div>
                  <label className="font-heading text-[0.65rem] tracking-[0.2em] uppercase text-ink-light block mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    placeholder="12 Belgravia Square, London"
                    className="w-full bg-transparent border border-gold/40 px-3 py-2 font-body text-sm text-ink placeholder:text-ink-light/40 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>
              <div className="mb-6">
                <label className="font-heading text-[0.65rem] tracking-[0.2em] uppercase text-ink-light block mb-2">
                  Nature of Enquiry
                </label>
                <textarea
                  rows={4}
                  placeholder="I am seeking a gold pocket watch of Swiss manufacture, circa 1880..."
                  className="w-full bg-transparent border border-gold/40 px-3 py-2 font-body text-sm text-ink placeholder:text-ink-light/40 focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>
              <div className="text-center">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-victorian btn-victorian-burgundy"
                >
                  Dispatch Enquiry
                </motion.button>
              </div>
            </motion.form>
          </div>
        </Section>
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="mt-auto border-t-3 border-double border-gold/40 bg-gradient-to-b from-transparent to-burgundy/[0.06]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Column 1: Brand */}
            <div className="text-center md:text-left">
              <h3 className="font-heading text-lg tracking-[0.06em] text-ink mb-1">
                Hawthorne <span className="text-gold">&amp;</span> Co.
              </h3>
              <p className="font-heading text-[0.6rem] tracking-[0.2em] uppercase text-ink-light mb-3">
                Fine Curiosities &amp; Antiquities
              </p>
              <p className="font-body text-sm text-ink-light leading-relaxed">
                42 Curiosity Lane, Mayfair
                <br />
                London, W1K 3AB, England
              </p>
            </div>

            {/* Column 2: Wax Seal */}
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  damping: 14,
                  delay: 0.2,
                }}
                className="wax-seal"
              >
                <div className="text-center leading-tight">
                  <span className="block text-[0.45rem]">HAWTHORNE</span>
                  <span className="block text-[0.5rem] font-bold mt-0.5">
                    &amp; CO.
                  </span>
                  <span className="block text-[0.4rem] mt-0.5">EST. 1887</span>
                </div>
              </motion.div>
            </div>

            {/* Column 3: Hours & Info */}
            <div className="text-center md:text-right">
              <h4 className="font-heading text-[0.65rem] tracking-[0.2em] uppercase text-ink mb-3">
                Hours of Business
              </h4>
              <p className="font-body text-sm text-ink-light leading-relaxed">
                Monday through Saturday
                <br />
                10 of the Clock until 6 of the Clock
                <br />
                <span className="italic text-gold-dark">
                  Closed Sundays &amp; Bank Holidays
                </span>
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-10 pt-5 border-t border-gold/20">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="font-body text-xs text-ink-light/60 italic">
                All rights reserved. Every artefact sold is accompanied by a
                certificate of provenance.
              </p>
              <div className="flex items-center gap-4">
                <span className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-gold/50">
                  Telegrams: HAWTHORNE LONDON
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}