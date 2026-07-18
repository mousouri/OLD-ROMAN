"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, useEffect, useCallback, createContext, useContext, ReactNode } from "react";
import Image from "next/image";
import { navItems, collections, marqueeItems, type CollectionItem } from "@/lib/data";

/* ═══════════════════════════════════════════════════
   CONTEXT — Dark Mode & Toast
   ═══════════════════════════════════════════════════ */
const DarkModeCtx = createContext<{ darkMode: boolean; toggle: () => void }>({
  darkMode: false,
  toggle: () => {},
});
export const useDarkMode = () => useContext(DarkModeCtx);

const ToastCtx = createContext<{ showToast: (msg: string) => void }>({ showToast: () => {} });
export const useToast = () => useContext(ToastCtx);

const LightboxCtx = createContext<{ openLightbox: (item: CollectionItem) => void }>({ openLightbox: () => {} });
export const useLightbox = () => useContext(LightboxCtx);

/* ═══════════════════════════════════════════════════
   ANIMATION VARIANTS (re-exported for pages)
   ═══════════════════════════════════════════════════ */
export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: (i: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ═══════════════════════════════════════════════════
   REUSABLE SECTION WRAPPERS
   ═══════════════════════════════════════════════════ */
export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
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

export function OrnateRule() {
  return (
    <div className="ornate-rule-fancy max-w-sm mx-auto">
      <span className="text-gold text-sm">\u2767</span>
    </div>
  );
}

export function SectionHeader({ label, title }: { label: string; title: string }) {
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

export function OrnateDivider() {
  return (
    <div className="max-w-4xl mx-auto px-8">
      <div className="ornate-rule">
        <span className="text-gold/50 text-xs">\u2766</span>
        <span className="text-gold text-lg">\u2767</span>
        <span className="text-gold/50 text-xs">\u2766</span>
      </div>
    </div>
  );
}

export function OrnateImage({
  src,
  alt,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}) {
  return (
    <div className={`ornate-frame p-2 ${className}`}>
      <span className="corner corner-tl">\u2767</span>
      <span className="corner corner-tr">\u2767</span>
      <span className="corner corner-bl">\u2767</span>
      <span className="corner corner-br">\u2767</span>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
      {caption && (
        <p className="text-center mt-3 font-heading text-[0.6rem] tracking-[0.25em] uppercase text-gold/70">
          {caption}
        </p>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   HEADER
   ═══════════════════════════════════════════════════ */
function Header({
  darkMode,
  toggleDarkMode,
  onMenuOpen,
}: {
  darkMode: boolean;
  toggleDarkMode: () => void;
  onMenuOpen: () => void;
}) {
  const pathname = usePathname();
  return (
    <header className="masthead sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center pt-2 pb-1">
          <div className="flex-1 h-px bg-gold/50" />
          <span className="px-3 text-gold text-xs tracking-[0.3em] small-caps">
            Purveyors of the Finest Curiosities
          </span>
          <div className="flex-1 h-px bg-gold/50" />
        </div>

        <Link href="/" className="block text-center py-3 sm:py-4">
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
        </Link>

        {/* Desktop Nav */}
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="hidden lg:flex items-center justify-center gap-3 pb-3"
        >
          {navItems.map((item, i) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href.split("#")[0]));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`victorian-nav-link ${isActive ? "text-burgundy" : ""}`}
              >
                {i > 0 && <span className="text-gold/40 mx-1 text-xs">\u2767</span>}
                {item.label}
              </Link>
            );
          })}
        </motion.nav>

        {/* Mobile: Hamburger + Dark Toggle */}
        <div className="flex lg:hidden items-center justify-between pb-3">
          <button
            onClick={onMenuOpen}
            className="flex flex-col gap-[5px] p-2 bg-transparent border-none cursor-pointer"
            aria-label="Open menu"
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
          <button
            onClick={toggleDarkMode}
            className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-gold bg-transparent border-none cursor-pointer"
            aria-label="Toggle candlelight mode"
          >
            {darkMode ? "\u2728 Lamplight" : "\u2728 Candlelight"}
          </button>
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════ */
function Footer({ darkMode, toggleDarkMode }: { darkMode: boolean; toggleDarkMode: () => void }) {
  return (
    <footer className="mt-auto border-t border-gold/40 bg-gradient-to-b from-transparent to-burgundy/[0.06]">
      <div className="border-b border-gold/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="font-heading text-[0.6rem] tracking-[0.3em] uppercase text-gold text-center mb-4">
            Advertisements &amp; Notices
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-body text-xs text-ink-light leading-relaxed">
            <div className="border border-gold/15 p-3">
              <p className="font-heading text-[0.55rem] tracking-[0.15em] uppercase text-ink mb-1">Wanted</p>
              <p className="italic">
                Gentleman of means seeks a Victorian astronomical telescope of brass construction, circa 1870\u20131890. Generous remuneration for the correct instrument.
              </p>
            </div>
            <div className="border border-gold/15 p-3">
              <p className="font-heading text-[0.55rem] tracking-[0.15em] uppercase text-ink mb-1">For Sale</p>
              <p className="italic">
                A distinguished private library comprising 340 volumes of 18th and 19th century literature. Catalogues available upon application to the shop.
              </p>
            </div>
            <div className="border border-gold/15 p-3">
              <p className="font-heading text-[0.55rem] tracking-[0.15em] uppercase text-ink mb-1">Announcement</p>
              <p className="italic">
                Hawthorne &amp; Co. shall exhibit at the International Antiquarian Fair, Grosvenor Hall, 15\u201318 December 1893. Admission by invitation only.
              </p>
            </div>
          </div>
        </div>
      </div>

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
              <span className="italic text-gold-dark">Postal enquiries answered within 3 days</span>
            </p>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-gold/20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="font-body text-xs text-ink-light/60 italic">
              All rights reserved. Every artefact sold is accompanied by a certificate of provenance.
            </p>
            <button
              onClick={toggleDarkMode}
              className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-gold/60 hover:text-gold transition-colors cursor-pointer bg-transparent border-none hidden lg:block"
            >
              {darkMode ? "\u2728 Extinguish Lamplight" : "\u2728 Candlelight Mode"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════
   MARQUEE TICKER
   ═══════════════════════════════════════════════════ */
function MarqueeTicker() {
  return (
    <div className="border-y border-gold/30 bg-ink/[0.03] overflow-hidden py-2.5">
      <div className="marquee-track">
        {[...marqueeItems, ...marqueeItems].map((item, i) => (
          <span key={i} className="font-heading text-[0.6rem] tracking-[0.18em] uppercase text-ink-light whitespace-nowrap mx-6 sm:mx-10">
            <span className="text-gold mr-2">\u2726</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN CLIENT LAYOUT WRAPPER
   ═══════════════════════════════════════════════════ */
export default function VictorianClientLayout({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [lightboxItem, setLightboxItem] = useState<CollectionItem | null>(null);
  const [cursorParticles, setCursorParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const particleId = useRef(0);

  /* Loading screen */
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

  /* Dark mode */
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  /* Scroll-to-top visibility */
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Cursor trail */
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const id = particleId.current++;
    setCursorParticles((prev) => [...prev.slice(-8), { id, x: e.clientX, y: e.clientY }]);
    setTimeout(() => {
      setCursorParticles((prev) => prev.filter((p) => p.id !== id));
    }, 800);
  }, []);

  /* Toast */
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 4000);
  }, []);

  /* Lightbox */
  const openLightbox = useCallback((item: CollectionItem) => {
    setLightboxItem(item);
  }, []);

  /* Lock body scroll */
  useEffect(() => {
    document.body.style.overflow = drawerOpen || lightboxItem ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen, lightboxItem]);

  const toggleDarkMode = useCallback(() => setDarkMode((d) => !d), []);

  return (
    <DarkModeCtx.Provider value={{ darkMode, toggle: toggleDarkMode }}>
      <ToastCtx.Provider value={{ showToast }}>
        <LightboxCtx.Provider value={{ openLightbox }}>

          {/* ═══ LOADING SCREEN ═══ */}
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
                  <div className="loader-bar-fill" style={{ width: `${Math.min(loadProgress, 100)}%` }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ═══ CURSOR TRAIL ═══ */}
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

          {/* ═══ MOBILE DRAWER ═══ */}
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
                    <Link
                      key={item.href}
                      href={item.href}
                      className="drawer-link"
                      onClick={() => setDrawerOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="p-4 text-center border-t border-gold/20">
                    <button
                      onClick={() => { toggleDarkMode(); setDrawerOpen(false); }}
                      className="font-heading text-[0.6rem] tracking-[0.2em] uppercase text-gold hover:text-burgundy transition-colors cursor-pointer bg-transparent border-none"
                    >
                      {darkMode ? "\u2728 Extinguish Lamplight" : "\u2728 Candlelight Mode"}
                    </button>
                  </div>
                </motion.nav>
              </>
            )}
          </AnimatePresence>

          {/* ═══ LIGHTBOX MODAL ═══ */}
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
                    <Image src={lightboxItem.image} alt={lightboxItem.title} fill className="object-cover" />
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
                      <Link href={`/collections/${lightboxItem.slug}`} onClick={() => setLightboxItem(null)} className="font-heading text-[0.55rem] tracking-[0.2em] uppercase text-gold hover:text-burgundy transition-colors">
                        View Full Collection
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ═══ TOAST ═══ */}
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
                <p className="font-body text-sm text-ink-light leading-relaxed">{toastMessage}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ═══ SCROLL TO TOP ═══ */}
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

          {/* ═══ PAGE CONTENT ═══ */}
          <div className="min-h-screen flex flex-col bg-parchment text-ink" onMouseMove={handleMouseMove}>
            <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} onMenuOpen={() => setDrawerOpen(true)} />

            <MarqueeTicker />

            <main className="flex-1">
              {children}
            </main>

            <Footer darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          </div>

        </LightboxCtx.Provider>
      </ToastCtx.Provider>
    </DarkModeCtx.Provider>
  );
}