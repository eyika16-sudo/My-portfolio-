"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "120px 24px 80px", position: "relative", overflow: "hidden" }}>

      {/* Background radial */}
      <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Grid lines */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "80px 80px", pointerEvents: "none" }} />

      <div style={{ maxWidth: "900px", width: "100%", textAlign: "center", position: "relative" }}>
        
        {/* Status badge */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "100px", padding: "6px 16px", marginBottom: "40px" }}>
          <div style={{ position: "relative", width: "6px", height: "6px" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#4ade80" }} />
            <div className="pulse-dot" style={{ position: "absolute", inset: 0, borderRadius: "50%" }} />
          </div>
          <span style={{ fontSize: "0.7rem", color: "var(--gold)", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 500 }}>Available for Remote Opportunities</span>
        </motion.div>

        {/* Name */}
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.8rem, 7vw, 5.5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "8px", color: "#f5f5f5" }}>
          Itieoboro
        </motion.h1>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.8rem, 7vw, 5.5rem)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "32px" }}
          className="gold-gradient">
          Eyika
        </motion.h1>

        {/* Title */}
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          style={{ fontSize: "clamp(0.85rem, 2vw, 1rem)", color: "var(--text-secondary)", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 300, marginBottom: "24px" }}>
          Social Media Manager&nbsp;&nbsp;·&nbsp;&nbsp;Content Strategist&nbsp;&nbsp;·&nbsp;&nbsp;Video Editor
        </motion.p>

        {/* Tagline */}
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          style={{ fontSize: "clamp(1rem, 2.5vw, 1.2rem)", color: "var(--text-secondary)", maxWidth: "560px", margin: "0 auto 48px", lineHeight: 1.7, fontWeight: 300 }}>
          I help brands grow online through strategy-led content, community management, and video that converts.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#results"
            style={{ background: "var(--gold)", color: "#080808", padding: "14px 32px", borderRadius: "4px", fontSize: "0.85rem", fontWeight: 600, textDecoration: "none", letterSpacing: "0.05em", transition: "opacity 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
            View My Results
          </a>
          <a href="#contact"
            style={{ background: "transparent", color: "#f5f5f5", padding: "14px 32px", borderRadius: "4px", fontSize: "0.85rem", fontWeight: 400, textDecoration: "none", letterSpacing: "0.05em", border: "1px solid rgba(255,255,255,0.12)", transition: "border-color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)")}
            onMouseLeave={e => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)")}>
            Let&apos;s Work Together
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          style={{ marginTop: "80px", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.2em", textTransform: "uppercase" }}>Scroll</span>
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, var(--text-muted), transparent)" }} />
        </motion.div>
      </div>
    </section>
  );
}
