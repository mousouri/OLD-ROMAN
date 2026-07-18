"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";

/* ═══════════════════════════════════════════════════
   ANIMATION VARIANTS
   ═══════════════════════════════════════════════════ */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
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

/* ═══════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════ */
const navItems = [
  { label: "Collections", href: "#collections" },
  { label: "Services", href: "#services" },
  { label: "Inventory", href: "#inventory" },
  { label: "Our Story", href: "#story" },
  { label: "Press", href: "#press" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Visit Us", href: "#visit" },
  { label: "Contact", href: "#contact" },
];

const collections = [
  {
    title: "Horological Marvels",
    subtitle: "Timekeeping Instruments",
    image: "/pocket-watch.png",
    price: "\u00a3 1,250",
    provenance: "London & Geneva, 1850\u20131900",
    description:
      "Exquisite gold pocket watches from the greatest ateliers of London and Geneva, each a masterwork of mechanical precision and ornamental artistry.",
    longDescription:
      "Our horological collection spans five decades of watchmaking excellence, from the early key-wound movements of the 1850s to the sophisticated complications of the fin de si\u00e8cle. Each piece has been meticulously inspected by our in-house horologist, Mr. Thomas Hargreaves, F.B.H.I., and carries a comprehensive certificate of authenticity detailing its movement calibre, case hallmarks, and service history.",
  },
  {
    title: "Bibliophile Treasures",
    subtitle: "Rare Manuscripts & Tomes",
    image: "/old-books.png",
    price: "\u00a3 890",
    provenance: "British Isles & the Continent",
    description:
      "Leather-bound first editions and illuminated manuscripts sourced from private estates across the British Isles and the Continent.",
    longDescription:
      "From the illuminated Book of Hours of a Norman abbey to first editions of Dickens, Bront\u00eb, and Tennyson, our bibliophilic treasures represent the pinnacle of the printer\u2019s and binder\u2019s art. Many volumes retain their original tooled-leather bindings by masters such as Zaehnsdorf and Riviere, and several contain fore-edge paintings of extraordinary delicacy.",
  },
  {
    title: "Essence & Floraison",
    subtitle: "Perfumery & Apothecary",
    image: "/perfume-bottle.png",
    price: "\u00a3 475",
    provenance: "Grasse, Paris & London",
    description:
      "Hand-blown crystal flacons filled with bespoke fragrances crafted in the Grasse tradition, adorned with gold filigree and silk cords.",
    longDescription:
      "Our perfumery collection celebrates the art of the nose in its most refined Victorian expression. Each flacon is a work of art in its own right \u2014 hand-blown by the glassmakers of Murano, adorned with 18-carat gold filigree, and sealed with our proprietary burgundy wax. The fragrances within have been faithfully reconstructed from original formulae discovered in the archives of Grasse perfumers.",
  },
  {
    title: "The Scribe\u2019s Art",
    subtitle: "Writing Instruments & Seals",
    image: "/quill-inkwell.png",
    price: "\u00a3 340",
    provenance: "Edinburgh, London & Bath",
    description:
      "Quill pens, inkwells of beaten silver, wax seal stamps, and correspondence sets for the discerning letter-writer and collector alike.",
    longDescription:
      "In an age before the typewriter claimed dominion over correspondence, the tools of the scribe were objects of great personal significance. Our collection includes silver inkwells by Garrard & Co., mahogany writing slopes fitted with secret compartments, and wax seal stamps bearing the crests of noble families. Each set tells the story of a life lived through the art of letter-writing.",
  },
];

const inventory = [
  { item: "Gold Pocket Watch, Waltham Co.", catalogue: "HW-0041", provenance: "London, 1892", price: "\u00a3 1,250" },
  { item: "First Edition \u2014 Dickens, Great Expectations", catalogue: "BK-1187", provenance: "Chapman & Hall, 1861", price: "\u00a3 2,800" },
  { item: "Burgundy Crystal Perfume Flacon", catalogue: "PF-0223", provenance: "Grasse, 1885", price: "\u00a3 475" },
  { item: "Silver-Thread Quill Pen Set", catalogue: "WR-0089", provenance: "Edinburgh, 1876", price: "\u00a3 340" },
  { item: "Mahogany Writing Slope", catalogue: "FN-0156", provenance: "Bath, 1880", price: "\u00a3 620" },
  { item: "Brass Astronomical Telescope", catalogue: "SC-0072", provenance: "Greenwich, 1874", price: "\u00a3 1,950" },
  { item: "Ivory & Tortoiseshell Chess Set", catalogue: "GM-0334", provenance: "Bombay, 1868", price: "\u00a3 3,400" },
  { item: "Victorian Mourning Locket, Hairwork", catalogue: "JW-0201", provenance: "York, 1889", price: "\u00a3 285" },
  { item: "Leather-Bound Botanical Folio", catalogue: "BK-0244", provenance: "Kew, 1871", price: "\u00a3 1,120" },
  { item: "Silver Candelabra, Pair", catalogue: "FN-0388", provenance: "Sheffield, 1883", price: "\u00a3 2,100" },
];

const services = [
  {
    title: "Commissioned Acquisitions",
    description: "Our network of agents across Europe, the Orient, and the Americas will search for specific artefacts upon your behalf. Simply provide a description and our curators shall endeavour to procure it.",
    icon: "\u2726",
  },
  {
    title: "Provenance Research",
    description: "Every item in our collection is accompanied by a certificate of provenance researched by our team of historians. We trace ownership back through auction records, estate documents, and institutional archives.",
    icon: "\u2736",
  },
  {
    title: "Conservation & Restoration",
    description: "Our master craftsmen specialise in the sympathetic restoration of horological, bibliophilic, and decorative arts. We employ only period-appropriate techniques and materials.",
    icon: "\u2742",
  },
  {
    title: "Private Viewings",
    description: "Discerning collectors may arrange exclusive viewings in our private salons, where our curators will present selected pieces accompanied by refreshments and detailed commentary.",
    icon: "\u2740",
  },
];

const pressItems = [
  { publication: "The Times", quote: "Without equal among the emporia of the capital. A treasure-house of the highest order.", date: "14 March 1893" },
  { publication: "The Illustrated London News", quote: "Hawthorne & Co. have assembled a collection that would grace the walls of any museum in Europe.", date: "7 June 1890" },
  { publication: "The Gentleman\u2019s Magazine", quote: "The purveyor of choice for those who seek objects of genuine distinction and impeccable provenance.", date: "November 1888" },
  { publication: "Punch", quote: "If old King Solomon were alive today, he would shop at Hawthorne\u2019s \u2014 and think it a bargain.", date: "22 December 1891" },
];

const testimonials = [
  {
    text: "The pocket watch I acquired from Hawthorne & Co. is nothing short of a mechanical masterpiece. The engraving is exquisite, and the movement keeps perfect time even after all these years. I have entrusted them with my entire collection.",
    author: "Lord Pemberton-Smythe",
    title: "Collector, Shropshire",
  },
  {
    text: "I have patronised many purveyors of antiquities, but none compare to the curation and provenance documentation provided by this esteemed establishment. Their attention to detail is truly without parallel in the realm.",
    author: "Lady Arabella Fortescue",
    title: "Patron of the Arts, London",
  },
  {
    text: "The presentation of each item is extraordinary. From the wax-sealed catalogue to the hand-illustrated certificates of authenticity, every detail speaks of an unwavering commitment to excellence that is rare in this modern age.",
    author: "Sir Reginald Ashworth, F.R.S.",
    title: "Antiquarian Society Fellow",
  },
];

const marqueeItems = [
  "New Arrival: Gold Repeaters by Breguet, c. 1870",
  "Private Viewing: The Ashworth Collection \u2014 By Appointment",
  "Catalogue No. 42 Now Available \u2014 Autumn Acquisitions",
  "Featured: Illuminated Book of Hours, Norman, c. 1450",
  "Sold: Ivory Chess Set to the Royal Collection",
  "Restoration Complete: Astronomical Telescope by Cooke",
  "Coming Soon: Oriental Antiquities Exhibition, December",
  "New Service: Commissioned Provenance Research Now Available",
];

/* ═══════════════════════════════════════════════════
   SECTION WRAPPER
   ═══════════════════════════════════════════════════ */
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
      viewport={{ once: true, amount: 0.1, margin: "-50px" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function OrnateRule() {
  return (
    <div className="ornate-rule-fancy max-w-sm mx-auto">
      <span className="text-gold text-sm">\u2767</span>
    </div>
  );
}

function SectionHeader({ label, title }: { label: string; title: string }) {
  return (
    <motion.div variants={fadeUp} custom={0} className="text-center mb-10 sm:mb-12">
      <p className="text-gold font-heading text-[0.65rem] tracking-[0.35em] uppercase mb-2">
        {label}
      </p>
      <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl tracking-[0.06em] text-ink mb-3">
        {title}
      </h2>
      <OrnateRule />
    </motion.div>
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

  /* ─── STATE ─── */
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<(typeof collections)[0] | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [cursorParticles, setCursorParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);

  /* ─── LOADING SCREEN ─── */
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 400);
          return 100;
        }
        return p + Math.random() * 25 + 10;
      });
    }, 300);
    return () => clearInterval(interval);
  }, []);

  /* ─── DARK MODE ─── */
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  /* ─── SCROLL TO TOP VISIBILITY ─── */
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ─── CURSOR TRAIL ─── */
  const particleId = useRef(0);
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const id = particleId.current++;
    setCursorParticles((prev) => [...prev.slice(-8), { id, x: e.clientX, y: e.clientY }]);
    setTimeout(() => {
      setCursorParticles((prev) => prev.filter((p) => p.id !== id));
    }, 800);
  }, []);

  /* ─── TOAST ─── */
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 4000);
  };

  /* ─── FORM SUBMIT ─── */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast("Your enquiry has been received. A response shall be dispatched within three business days.");
  };

  /* ─── LOCK BODY SCROLL ─── */
  useEffect(() => {
    document.body.style.overflow = drawerOpen || lightboxItem ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen, lightboxItem]);

  return (
    <>
      {/* ═══════ LOADING SCREEN ═══════ */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="victorian-loader"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 12, delay: 0.2 }}
              className="loader-seal"
            >
              <div className="text-center leading-tight">
                <span className="block text-[0.5rem]">HAWTHORNE</span>
                <span className="block text-[0.55rem] font-bold mt-0.5">&amp; CO.</span>
              </div>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="loader-text"
            >
              Preparing your experience
            </motion.p>
            <div className="loader-bar-track">
              <div
                className="loader-bar-fill"
                style={{ width: `${Math.min(loadProgress, 100)}%` }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════ CURSOR TRAIL PARTICLES ═══════ */}
      {cursorParticles.map((p) => (
        <motion.div
          key={p.id}
          className="cursor-particle"
          initial={{ opacity: 0.7, scale: 1, x: p.x, y: p.y }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ left: p.x - 8, top: p.y - 8, width: 16, height: 16, position: "fixed" }}
        />
      ))}

      {/* ═══════ MOBILE DRAWER ═══════ */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="victorian-drawer-overlay"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="victorian-drawer"
            >
              <div className="drawer-header">
                <p className="font-heading text-[0.6rem] tracking-[0.3em] uppercase text-gold mb-1">Est. 1887</p>
                <h3 className="font-heading text-base tracking-[0.06em] text-ink">Hawthorne &amp; Co.</h3>
              </div>
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="drawer-link"
                  onClick={() => setDrawerOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="p-4 text-center border-t border-gold/20">
                <button
                  onClick={() => { setDarkMode(!darkMode); setDrawerOpen(false); }}
                  className="font-heading text-[0.6rem] tracking-[0.2em] uppercase text-gold hover:text-burgundy transition-colors cursor-pointer bg-transparent border-none"
                >
                  {darkMode ? "\u2728 Extinguish Lamplight" : "\u2728 Candlelight Mode"}
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* ═══════ LIGHTBOX MODAL ═══════ */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lightbox-overlay"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="lightbox-close" onClick={() => setLightboxItem(null)}>
                Close
              </button>
              <div className="relative aspect-[4/3]">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="font-heading text-[0.6rem] tracking-[0.25em] uppercase text-gold mb-1">
                  {lightboxItem.subtitle}
                </p>
                <h3 className="font-heading text-xl sm:text-2xl tracking-[0.06em] text-ink mb-2">
                  {lightboxItem.title}
                </h3>
                <p className="font-body text-xs text-ink-light italic mb-3">
                  Provenance: {lightboxItem.provenance}
                </p>
                <p className="font-body text-sm sm:text-base text-ink-light leading-relaxed mb-4">
                  {lightboxItem.longDescription}
                </p>
                <div className="flex items-center justify-between border-t border-gold/20 pt-3">
                  <span className="font-heading text-sm tracking-[0.12em] text-burgundy">
                    {lightboxItem.price}
                  </span>
                  <span className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-gold">
                    Enquire Now
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════ TOAST NOTIFICATION ═══════ */}
      <AnimatePresence>
        {toastVisible && (
          <motion.div
            initial={{ opacity: 0, y: 40, x: 40 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20, x: 40 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="victorian-toast"
          >
            <p className="font-heading text-[0.6rem] tracking-[0.2em] uppercase text-gold mb-1">
              Correspondence Received
            </p>
            <p className="font-body text-sm text-ink-light leading-relaxed">
              {toastMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════ SCROLL TO TOP ═══════ */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="scroll-top-btn"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
          >
            \u2303
          </motion.button>
        )}
      </AnimatePresence>

      {/* ═══════════════════════════════════════════
         MAIN PAGE CONTENT
         ═══════════════════════════════════════════ */}
      <div
        className="min-h-screen flex flex-col bg-parchment text-ink"
        onMouseMove={handleMouseMove}
      >
        {/* ─── HEADER / MASTHEAD ─── */}
        <header className="masthead sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-center pt-2 pb-1">
              <div className="flex-1 h-px bg-gold/50" />
              <span className="px-3 text-gold text-xs tracking-[0.3em] small-caps">
                Purveyors of the Finest Curiosities
              </span>
              <div className="flex-1 h-px bg-gold/50" />
            </div>

            <div className="text-center py-3 sm:py-4">
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-gold font-heading text-[0.6rem] sm:text-xs tracking-[0.35em] uppercase mb-1"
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
                className="font-heading text-[0.55rem] sm:text-[0.7rem] tracking-[0.25em] uppercase text-ink-light mt-1"
              >
                Fine Curiosities &amp; Antiquities
              </motion.p>
            </div>

            {/* Desktop Nav */}
            <motion.nav
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="hidden lg:flex items-center justify-center gap-5 pb-3"
            >
              {navItems.map((item, i) => (
                <a key={item.href} href={item.href} className="victorian-nav-link">
                  {i > 0 && <span className="text-gold/40 mx-2 text-xs">\u2767</span>}
                  {item.label}
                </a>
              ))}
            </motion.nav>

            {/* Mobile: Hamburger + Dark Toggle */}
            <div className="flex lg:hidden items-center justify-between pb-3">
              <button
                onClick={() => setDrawerOpen(true)}
                className="flex flex-col gap-[5px] p-2 bg-transparent border-none cursor-pointer"
                aria-label="Open menu"
              >
                <span className="hamburger-line" />
                <span className="hamburger-line" />
                <span className="hamburger-line" />
              </button>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-gold bg-transparent border-none cursor-pointer"
                aria-label="Toggle candlelight mode"
              >
                {darkMode ? "\u2728 Lamplight" : "\u2728 Candlelight"}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1">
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
                <p className="text-parchment/80 font-heading text-[0.6rem] sm:text-xs tracking-[0.35em] uppercase mb-3">
                  Since the Reign of Queen Victoria
                </p>
                <h2 className="font-heading text-3xl sm:text-5xl lg:text-6xl tracking-[0.06em] text-parchment leading-tight mb-4">
                  Where History
                  <br />
                  <span className="animate-shimmer">Becomes Treasure</span>
                </h2>
                <div className="ornate-rule max-w-xs mx-auto mb-6">
                  <span className="text-lg text-gold/70">\u2766</span>
                </div>
                <p className="text-parchment/90 font-body text-base sm:text-lg lg:text-xl max-w-xl mx-auto leading-relaxed italic">
                  &ldquo;We deal not in mere objects, but in the whispered stories of ages past.&rdquo;
                </p>
              </motion.div>
            </div>
          </div>

          {/* ─── MARQUEE TICKER ─── */}
          <div className="border-y border-gold/30 py-3 overflow-hidden bg-burgundy/[0.03]">
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={i} className="flex items-center whitespace-nowrap px-6">
                  <span className="text-gold/60 text-xs mr-2">\u2726</span>
                  <span className="font-heading text-[0.6rem] tracking-[0.15em] uppercase text-ink-light">
                    {item}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* ─── FEATURED COLLECTIONS ─── */}
          <Section id="collections" className="py-14 sm:py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="Our Finest Wares" title="Featured Collections" />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                {collections.map((item, i) => (
                  <motion.article
                    key={item.title}
                    variants={scaleIn}
                    custom={i}
                    className="victorian-card overflow-hidden group cursor-pointer"
                    onClick={() => setLightboxItem(item)}
                  >
                    <div className="relative aspect-square overflow-hidden border-b-2 border-gold/30">
                      <Image src={item.image} alt={item.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <p className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-gold-light">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-heading text-sm tracking-[0.06em] text-ink mb-2">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-ink-light leading-relaxed mb-3 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="flex items-center justify-between border-t border-gold/20 pt-3">
                        <span className="font-heading text-xs tracking-[0.12em] text-burgundy">
                          {item.price}
                        </span>
                        <span className="font-heading text-[0.5rem] tracking-[0.2em] uppercase text-gold group-hover:text-gold-light transition-colors">
                          View Details
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </Section>

          <div className="max-w-4xl mx-auto px-8">
            <div className="ornate-rule">
              <span className="text-gold/50 text-xs">\u2766</span>
              <span className="text-gold text-lg">\u2767</span>
              <span className="text-gold/50 text-xs">\u2766</span>
            </div>
          </div>

          {/* ─── SERVICES ─── */}
          <Section id="services" className="py-14 sm:py-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="What We Offer" title="Our Services" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((svc, i) => (
                  <motion.div
                    key={svc.title}
                    variants={fadeUp}
                    custom={i}
                    className="victorian-card p-6 sm:p-8"
                  >
                    <span className="text-3xl text-gold/50 block mb-3">{svc.icon}</span>
                    <h3 className="font-heading text-sm sm:text-base tracking-[0.06em] text-ink mb-3">
                      {svc.title}
                    </h3>
                    <p className="font-body text-sm text-ink-light leading-relaxed">
                      {svc.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </Section>

          <div className="max-w-4xl mx-auto px-8">
            <div className="ornate-rule">
              <span className="text-gold/50 text-xs">\u2766</span>
              <span className="text-gold text-lg">\u2767</span>
              <span className="text-gold/50 text-xs">\u2766</span>
            </div>
          </div>

          {/* ─── INVENTORY LEDGER ─── */}
          <Section id="inventory" className="py-14 sm:py-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="Current Catalogue" title="Inventory Ledger" />
              <motion.div variants={fadeUp} custom={1} className="border-double-ornate overflow-hidden">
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
                          transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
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

          <div className="max-w-4xl mx-auto px-8">
            <div className="ornate-rule">
              <span className="text-gold/50 text-xs">\u2766</span>
              <span className="text-gold text-lg">\u2767</span>
              <span className="text-gold/50 text-xs">\u2766</span>
            </div>
          </div>

          {/* ─── OUR STORY ─── */}
          <Section id="story" className="py-14 sm:py-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
                <motion.div variants={slideInLeft}>
                  <p className="text-gold font-heading text-[0.65rem] tracking-[0.35em] uppercase mb-2">Our Heritage</p>
                  <h2 className="font-heading text-2xl sm:text-3xl tracking-[0.06em] text-ink mb-6">
                    A Legacy of
                    <br />
                    Extraordinary Taste
                  </h2>
                  <p className="drop-cap font-body text-base sm:text-lg leading-relaxed text-ink-light mb-5">
                    Founded in the heart of London during the golden age of the British Empire, Hawthorne &amp; Co. has served as a beacon of refinement for discerning collectors, aristocrats, and connoisseurs of the extraordinary. Our founders, Sir Edmund Hawthorne and his partner Mr. Charles Whitmore, established this emporium upon the principle that every artefact carries within it the soul of its era.
                  </p>
                  <p className="font-body text-base sm:text-lg leading-relaxed text-ink-light mb-5">
                    For over a century, we have travelled the world seeking objects of singular beauty and historical significance. From the clockmaker&apos;s workshops of the Jura to the silk markets of Constantinople, from the private libraries of dissolved monasteries to the estate sales of the landed gentry, our curators leave no stone unturned in pursuit of perfection.
                  </p>
                  <p className="font-body text-base sm:text-lg leading-relaxed text-ink-light mb-6">
                    Today, under the stewardship of the third generation of the Hawthorne family, we continue this noble tradition whilst embracing the conveniences of the modern age. Our commitment to provenance, authenticity, and the highest standards of curation remains unwavering.
                  </p>
                  <OrnateRule />
                  <p className="font-body text-sm italic text-ink-light leading-relaxed mt-4">
                    &ldquo;We do not merely sell objects; we facilitate the passage of history from one custodian to the next, ensuring these treasures endure for generations yet unborn.&rdquo;
                  </p>
                  <p className="font-heading text-[0.65rem] tracking-[0.2em] uppercase text-gold mt-3">
                    \u2014 Sir Edmund Hawthorne, 1887
                  </p>
                </motion.div>
                <motion.div variants={slideInRight} className="relative">
                  <div className="ornate-frame p-2">
                    <span className="corner corner-tl">\u2767</span>
                    <span className="corner corner-tr">\u2767</span>
                    <span className="corner corner-bl">\u2767</span>
                    <span className="corner corner-br">\u2767</span>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src="/quill-inkwell.png" alt="The Scribe&apos;s Collection" fill className="object-cover" />
                    </div>
                  </div>
                  <p className="text-center mt-4">
                    <p className="font-heading text-[0.6rem] tracking-[0.25em] uppercase text-gold/70">
                      Plate I. \u2014 The Scribe&apos;s Collection
                    </p>
                  </p>
                </motion.div>
              </div>
            </div>
          </Section>

          <div className="max-w-4xl mx-auto px-8">
            <div className="ornate-rule">
              <span className="text-gold/50 text-xs">\u2766</span>
              <span className="text-gold text-lg">\u2767</span>
              <span className="text-gold/50 text-xs">\u2766</span>
            </div>
          </div>

          {/* ─── PRESS & ACCLAIM ─── */}
          <Section id="press" className="py-14 sm:py-20 bg-burgundy/[0.03]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="As Noted In" title="Press &amp; Acclaim" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pressItems.map((item, i) => (
                  <motion.blockquote
                    key={i}
                    variants={fadeUp}
                    custom={i}
                    className="victorian-card p-5 sm:p-6"
                  >
                    <p className="font-body text-sm sm:text-base leading-relaxed text-ink-light italic mb-4">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <div className="border-t border-gold/20 pt-3 flex items-baseline justify-between">
                      <p className="font-heading text-xs tracking-[0.08em] text-ink">
                        {item.publication}
                      </p>
                      <p className="font-body text-xs text-ink-light italic">
                        {item.date}
                      </p>
                    </div>
                  </motion.blockquote>
                ))}
              </div>
            </div>
          </Section>

          <div className="max-w-4xl mx-auto px-8">
            <div className="ornate-rule">
              <span className="text-gold/50 text-xs">\u2766</span>
              <span className="text-gold text-lg">\u2767</span>
              <span className="text-gold/50 text-xs">\u2766</span>
            </div>
          </div>

          {/* ─── TESTIMONIALS ─── */}
          <Section id="testimonials" className="py-14 sm:py-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <SectionHeader label="Words of Esteem" title="Testimonials" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((t, i) => (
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
            </div>
          </Section>

          <div className="max-w-4xl mx-auto px-8">
            <div className="ornate-rule">
              <span className="text-gold/50 text-xs">\u2766</span>
              <span className="text-gold text-lg">\u2767</span>
              <span className="text-gold/50 text-xs">\u2766</span>
            </div>
          </div>

          {/* ─── VISIT US / MAP ─── */}
          <Section id="visit" className="py-14 sm:py-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
                <motion.div variants={slideInLeft}>
                  <p className="text-gold font-heading text-[0.65rem] tracking-[0.35em] uppercase mb-2">Find Us</p>
                  <h2 className="font-heading text-2xl sm:text-3xl tracking-[0.06em] text-ink mb-6">
                    Visit Our Emporium
                  </h2>
                  <div className="space-y-4 font-body text-base text-ink-light leading-relaxed">
                    <p>
                      Our premises are situated in the heart of Mayfair, at the corner of Curiosity Lane and Old Burlington Street. The shopfront, with its distinctive green-painted ironwork and gas-lit display windows, has been a landmark of the district since Queen Victoria&apos;s Golden Jubilee.
                    </p>
                    <div className="border-double-ornate p-5">
                      <p className="font-heading text-[0.6rem] tracking-[0.2em] uppercase text-gold mb-2">Address</p>
                      <p className="font-body text-sm text-ink">
                        42 Curiosity Lane, Mayfair<br />
                        London, W1K 3AB, England
                      </p>
                    </div>
                    <div className="border-double-ornate p-5">
                      <p className="font-heading text-[0.6rem] tracking-[0.2em] uppercase text-gold mb-2">Directions</p>
                      <p className="font-body text-sm text-ink-light leading-relaxed">
                        By omnibus: Routes 14, 19, and 38 alight at Grosvenor Square, thence a two-minute walk westward along Curiosity Lane. By railway: Bond Street Station (Central &amp; District Lines) is a five-minute walk north.
                      </p>
                    </div>
                    <div className="border-double-ornate p-5">
                      <p className="font-heading text-[0.6rem] tracking-[0.2em] uppercase text-gold mb-2">Hours of Business</p>
                      <p className="font-body text-sm text-ink-light">
                        Monday through Saturday<br />
                        10 of the Clock until 6 of the Clock<br />
                        <span className="italic text-gold-dark">
                          Closed Sundays &amp; Bank Holidays
                        </span>
                      </p>
                    </div>
                  </div>
                </motion.div>
                <motion.div variants={slideInRight}>
                  <div className="ornate-frame p-2">
                    <span className="corner corner-tl">\u2767</span>
                    <span className="corner corner-tr">\u2767</span>
                    <span className="corner corner-bl">\u2767</span>
                    <span className="corner corner-br">\u2767</span>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src="/mayfair-map.png" alt="Map of Mayfair, London, 1887" fill className="object-cover" />
                    </div>
                  </div>
                  <p className="text-center mt-4">
                    <p className="font-heading text-[0.6rem] tracking-[0.25em] uppercase text-gold/70">
                      Plate II. \u2014 Environs of Our Establishment
                    </p>
                  </p>
                </motion.div>
              </div>
            </div>
          </Section>

          <div className="max-w-4xl mx-auto px-8">
            <div className="ornate-rule">
              <span className="text-gold/50 text-xs">\u2766</span>
              <span className="text-gold text-lg">\u2767</span>
              <span className="text-gold/50 text-xs">\u2766</span>
            </div>
          </div>

          {/* ─── TRAVELLING COLLECTION / CTA ─── */}
          <Section className="py-14 sm:py-20 bg-burgundy/[0.04]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <motion.div variants={slideInLeft} className="order-2 lg:order-1">
                  <div className="ornate-frame p-2">
                    <span className="corner corner-tl">\u2767</span>
                    <span className="corner corner-tr">\u2767</span>
                    <span className="corner corner-bl">\u2767</span>
                    <span className="corner corner-br">\u2767</span>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src="/travelling-trunk.png" alt="The Travelling Collection" fill className="object-cover" />
                    </div>
                  </div>
                </motion.div>
                <motion.div variants={slideInRight} className="order-1 lg:order-2">
                  <p className="text-gold font-heading text-[0.65rem] tracking-[0.35em] uppercase mb-2">New Service</p>
                  <h2 className="font-heading text-2xl sm:text-3xl tracking-[0.06em] text-ink mb-4">
                    The Travelling Collection
                  </h2>
                  <p className="drop-cap font-body text-base text-ink-light leading-relaxed mb-4">
                    For those unable to visit our London emporium, we are pleased to offer The Travelling Collection \u2014 a curated selection of our finest pieces, presented in a bespoke leather trunk and delivered to your residence by our own couriers. Each trunk contains a hand-written catalogue, wax-sealed provenance documents, and a complimentary bottle of our signature bergamot ink.
                  </p>
                  <p className="font-body text-sm text-ink-light leading-relaxed mb-6">
                    The Travelling Collection is available by subscription or as a single commission. Terms and conditions apply. Please direct all enquiries to our correspondence department.
                  </p>
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-victorian"
                  >
                    Enquire About This Service
                  </motion.a>
                </motion.div>
              </div>
            </div>
          </Section>

          <div className="max-w-4xl mx-auto px-8">
            <div className="ornate-rule">
              <span className="text-gold/50 text-xs">\u2766</span>
              <span className="text-gold text-lg">\u2767</span>
              <span className="text-gold/50 text-xs">\u2766</span>
            </div>
          </div>

          {/* ─── CONTACT ─── */}
          <Section id="contact" className="py-14 sm:py-20">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <SectionHeader label="Correspondence Invited" title="Begin Your Collection" />
              <motion.p variants={fadeUp} custom={1} className="font-body text-base sm:text-lg leading-relaxed text-ink-light max-w-xl mx-auto mb-8">
                Whether you seek a particular artefact or wish to commission our curators for a bespoke acquisition, we welcome your enquiry. Correspondence is answered within three business days by post or telegram.
              </motion.p>
              <motion.form
                variants={fadeUp}
                custom={2}
                className="border-double-ornate p-6 sm:p-10 text-left"
                onSubmit={handleSubmit}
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
        <footer className="mt-auto border-t border-gold/40 bg-gradient-to-b from-transparent to-burgundy/[0.06]">
          {/* Newspaper-style notices */}
          <div className="border-b border-gold/20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <p className="font-heading text-[0.6rem] tracking-[0.3em] uppercase text-gold text-center mb-4">
                Advertisements &amp; Notices
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-body text-xs text-ink-light leading-relaxed">
                <div className="border border-gold/15 p-3">
                  <p className="font-heading text-[0.55rem] tracking-[0.15em] uppercase text-ink mb-1">
                    Wanted
                  </p>
                  <p className="italic">
                    Gentleman of means seeks a Victorian astronomical telescope of brass construction, circa 1870\u20131890. Generous remuneration for the correct instrument.
                  </p>
                </div>
                <div className="border border-gold/15 p-3">
                  <p className="font-heading text-[0.55rem] tracking-[0.15em] uppercase text-ink mb-1">
                    For Sale
                  </p>
                  <p className="italic">
                    A distinguished private library comprising 340 volumes of 18th and 19th century literature. Catalogues available upon application to the shop.
                  </p>
                </div>
                <div className="border border-gold/15 p-3">
                  <p className="font-heading text-[0.55rem] tracking-[0.15em] uppercase text-ink mb-1">
                    Announcement
                  </p>
                  <p className="italic">
                    Hawthorne &amp; Co. shall exhibit at the International Antiquarian Fair, Grosvenor Hall, 15\u201318 December 1893. Admission by invitation only.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Main footer content */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              <div className="text-center md:text-left">
                <h3 className="font-heading text-lg tracking-[0.06em] text-ink mb-1">
                  Hawthorne <span className="text-gold">&amp;</span> Co.
                </h3>
                <p className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-ink-light mb-3">
                  Fine Curiosities &amp; Antiquities
                </p>
                <p className="font-body text-sm text-ink-light leading-relaxed">
                  42 Curiosity Lane, Mayfair<br />
                  London, W1K 3AB, England
                </p>
              </div>

              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.2 }}
                  className="wax-seal"
                >
                  <div className="text-center leading-tight">
                    <span className="block text-[0.45rem]">HAWTHORNE</span>
                    <span className="block text-[0.5rem] font-bold mt-0.5">&amp; CO.</span>
                    <span className="block text-[0.4rem] mt-0.5">EST. 1887</span>
                  </div>
                </motion.div>
              </div>

              <div className="text-center md:text-right">
                <h4 className="font-heading text-[0.65rem] tracking-[0.2em] uppercase text-ink mb-3">
                  Telegrams &amp; Correspondence
                </h4>
                <p className="font-body text-sm text-ink-light leading-relaxed">
                  Telegrams: HAWTHORNE LONDON<br />
                  Telephone: Mayfair 042<br />
                  <span className="italic text-gold-dark">
                    Postal enquiries answered within 3 days
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-gold/20">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="font-body text-xs text-ink-light/60 italic">
                  All rights reserved. Every artefact sold is accompanied by a certificate of provenance.
                </p>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-gold/60 hover:text-gold transition-colors cursor-pointer bg-transparent border-none hidden lg:block"
                >
                  {darkMode ? "\u2728 Extinguish Lamplight" : "\u2728 Candlelight Mode"}
                </button>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
 
 
