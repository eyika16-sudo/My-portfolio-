"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transition: "background 0.4s ease, border-color 0.4s ease",
          background: scrolled ? "rgba(8,8,8,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
        }}
      >
        <a href="#" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "#f5f5f5", textDecoration: "none", letterSpacing: "0.02em" }}>
          IE<span style={{ color: "var(--gold)" }}>.</span>
        </a>

        {/* Desktop */}
        <ul style={{ display: "flex", gap: "32px", listStyle: "none", alignItems: "center" }} className="hidden-mobile">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.8rem", letterSpacing: "0.05em", transition: "color 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "#f5f5f5")}
                onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/EYIKA_ITIEOBORO_CV.pdf" download style={{ background: "var(--gold)", color: "#080808", padding: "8px 18px", borderRadius: "4px", fontSize: "0.75rem", fontWeight: 600, textDecoration: "none", letterSpacing: "0.05em" }}>
              Download CV
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} aria-label="Menu"
          style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "8px" }}
          className="show-mobile">
          <div style={{ width: "22px", height: "1.5px", background: "#f5f5f5", marginBottom: "5px", transition: "transform 0.3s", transform: open ? "rotate(45deg) translateY(6.5px)" : "none" }} />
          <div style={{ width: "22px", height: "1.5px", background: "#f5f5f5", opacity: open ? 0 : 1, transition: "opacity 0.3s" }} />
          <div style={{ width: "22px", height: "1.5px", background: "#f5f5f5", marginTop: "5px", transition: "transform 0.3s", transform: open ? "rotate(-45deg) translateY(-6.5px)" : "none" }} />
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{ position: "fixed", inset: 0, zIndex: 99, background: "rgba(8,8,8,0.98)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "32px" }}>
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                style={{ color: "#f5f5f5", textDecoration: "none", fontSize: "1.5rem", fontFamily: "'Playfair Display', serif" }}>
                {l.label}
              </a>
            ))}
            <a href="/EYIKA_ITIEOBORO_CV.pdf" download style={{ background: "var(--gold)", color: "#080808", padding: "12px 28px", borderRadius: "4px", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none", marginTop: "16px" }}>
              Download CV
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
          .hidden-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}
