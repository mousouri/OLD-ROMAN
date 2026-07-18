"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Section,
  SectionHeader,
  OrnateDivider,
  OrnateImage,
  fadeUp,
  slideInLeft,
  slideInRight,
} from "@/components/victorian/client-layout";

const timeline = [
  { year: "1887", event: "Founded by Sir Edmund Hawthorne & Mr. Charles Whitmore" },
  { year: "1893", event: 'Featured in The Times as "without equal"' },
  { year: "1901", event: "Royal Warrant appointed" },
  { year: "1924", event: "Second generation: Arthur Hawthorne takes the reins" },
  { year: "1952", event: "Post-war expansion into Oriental antiquities" },
  { year: "1978", event: "Third generation: Victoria Hawthorne modernises the catalogue system" },
  { year: "1989", event: "Conservation workshop established" },
  { year: "Present", event: "Continuing the tradition of excellence" },
];

export default function AboutPage() {
  return (
    <>
      {/* ─── SECTION 1: OUR STORY ─── */}
      <Section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeader label="Established 1887" title="Our Story" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-12">
            {/* Left: Story text */}
            <motion.div variants={slideInLeft} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="space-y-6">
              <p className="font-body text-base sm:text-lg leading-relaxed text-ink-light drop-cap">
                In the autumn of 1887, as the gas lamps of Mayfair flickered to life against the encroaching London dusk, two gentlemen of uncommon vision opened the doors of a modest shop at number forty-two Curiosity Lane. Sir Edmund Hawthorne, a retired colonial administrator with an insatiable appetite for the beautiful and the rare, had spent the better part of two decades traversing the farthest reaches of the British Empire. His partner, Mr. Charles Whitmore, was a former auctioneer of Christie&apos;s whose discerning eye and encyclopaedic knowledge of provenance had earned him a reputation as one of the most trusted men in the London trade. Together, they envisioned an emporium that would serve as a bridge between the old world and the new, where every object told a story and every story was worthy of preservation.
              </p>

              <p className="font-body text-base sm:text-lg leading-relaxed text-ink-light">
                The golden age of the British Empire was at its zenith, and with it came an unprecedented flow of exquisite artefacts from every corner of the globe. Hawthorne &amp; Co. thrived in this atmosphere of restless curiosity and imperial ambition, attracting a clientele that included peers of the realm, celebrated authors, and discerning collectors from across the Continent. The shop&apos;s reputation for impeccable taste and unimpeachable integrity spread rapidly through the drawing rooms and gentlemen&apos;s clubs of London, and soon the modest premises on Curiosity Lane could barely contain the treasures within.
              </p>

              <p className="font-body text-base sm:text-lg leading-relaxed text-ink-light">
                Sir Edmund and Mr. Whitmore were not content to merely await the arrival of desirable objects; they pursued them with a missionary zeal that took them to the most remote and romantic corners of the civilised world. They journeyed to the isle of Jura in the Inner Hebrides, where a crumbling estate yielded a cache of eighteenth-century Scottish silver of extraordinary craftsmanship. In Constantinople, they spent three months negotiating with the custodians of an Ottoman warehouse filled with Iznik ceramics, Ottoman miniature paintings, and jewelled daggers of the Janissary corps. They visited monasteries in the Levant, where patient negotiation with elderly abbots revealed illuminated manuscripts of breathtaking beauty, and they attended estate sales across the English countryside, from the baronial halls of Northumberland to the crumbling manor houses of Devon, rescuing treasures that might otherwise have been lost to neglect or indifference.
              </p>

              <p className="font-body text-base sm:text-lg leading-relaxed text-ink-light">
                The second generation of the Hawthorne dynasty assumed stewardship of the firm in the autumn of 1924, when Arthur Hawthorne, Sir Edmund&apos;s eldest son, took the reins following his father&apos;s retirement to the country estate in Kent. Arthur had been groomed for the role from boyhood, accompanying his father on buying expeditions from the age of twelve and studying art history at Oxford under the tutelage of the eminent scholar Professor Kenneth Clark. Though the world had changed immeasurably since the shop&apos;s founding — the old certainties of empire had been shaken by the Great War, and the roaring twenties brought a new, more casual attitude to collecting — Arthur proved a worthy custodian of his father&apos;s legacy. He expanded the firm&apos;s specialisms to include modern first editions and Art Deco decorative arts, ensuring that Hawthorne &amp; Co. remained relevant to a new generation of collectors whilst never abandoning the classical principles upon which the firm had been built.
              </p>

              <p className="font-body text-base sm:text-lg leading-relaxed text-ink-light">
                The third and present generation is led by Victoria Hawthorne, Arthur&apos;s granddaughter, who assumed directorship of the firm in the late nineteen-seventies. Victoria recognised that the ancient arts of curation and provenance research could be enhanced, rather than supplanted, by modern technology. She oversaw the computerisation of the firm&apos;s vast catalogue system, which had previously existed only in a series of leather-bound ledgers filling an entire wall of the upstairs office. She also established the Hawthorne Conservation Workshop in 1989, bringing together master craftsmen in horology, bookbinding, and metals conservation under one roof for the first time. Yet for all her modernising influence, Victoria remains steadfastly committed to the principles that have guided the firm since its founding: that every object in the collection must possess genuine merit, that its provenance must be thoroughly documented, and that the client must always be treated with the courtesy and discretion befitting a house of this standing.
              </p>

              {/* Sir Edmund quote */}
              <motion.blockquote
                variants={fadeUp}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="border-l-4 border-gold pl-6 py-2 my-8"
              >
                <p className="font-body text-lg sm:text-xl italic text-ink leading-relaxed">
                  &ldquo;We do not merely sell objects, my dear Whitmore — we serve as custodians of memory, preserving the beauty of ages past for the edification of generations yet unborn. Let every piece that passes through our doors carry with it the weight of its history and the promise of its continued significance.&rdquo;
                </p>
                <footer className="mt-3 font-heading text-[0.65rem] tracking-[0.2em] uppercase text-gold-dark">
                  — Sir Edmund Hawthorne, 1887
                </footer>
              </motion.blockquote>

              <div className="pt-2">
                <Link href="/collections" className="btn-victorian">
                  View Our Collections
                </Link>
              </div>
            </motion.div>

            {/* Right: Ornate image */}
            <motion.div variants={slideInRight} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} className="flex flex-col items-center">
              <OrnateImage
                src="/quill-inkwell.png"
                alt="The Scribe's Instruments — silver inkwell by Garrard & Co. with mahogany writing slope"
                caption="The tools of correspondence, circa 1880"
                className="w-full max-w-md"
              />
              <motion.p
                variants={fadeUp}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="font-body text-sm italic text-ink-light mt-6 text-center max-w-sm leading-relaxed"
              >
                The writing instruments and inkwells of the Victorian scribe were objects of profound personal significance, each bearing the marks of correspondence that shaped empires and kindled romances across the breadth of the civilised world.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </Section>

      <OrnateDivider />

      {/* ─── SECTION 2: TIMELINE ─── */}
      <Section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <SectionHeader label="A Living History" title="Milestones" />

          <div className="space-y-4 mt-12">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                variants={fadeUp}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="victorian-card p-5 sm:p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                  <span className="font-heading text-lg sm:text-xl tracking-[0.08em] text-burgundy shrink-0 min-w-[6rem]">
                    {item.year}
                  </span>
                  <span className="font-body text-base text-ink-light leading-relaxed">
                    {item.event}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}