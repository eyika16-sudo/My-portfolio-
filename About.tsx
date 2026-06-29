"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" style={{ padding: "120px 24px", maxWidth: "1100px", margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ position: "relative" }}>
          <div style={{ position: "relative", borderRadius: "4px", overflow: "hidden", aspectRatio: "3/4" }}>
            <Image src="/headshot.jpg" alt="Itieoboro Eyika" fill style={{ objectFit: "cover", objectPosition: "center top" }} />
            {/* Gold overlay */}
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(201,168,76,0.15) 0%, transparent 50%)" }} />
          </div>
          {/* Decorative border */}
          <div style={{ position: "absolute", inset: "-12px", border: "1px solid rgba(201,168,76,0.15)", borderRadius: "4px", zIndex: -1 }} />
          {/* Years badge */}
          <div style={{ position: "absolute", bottom: "-20px", right: "-20px", background: "var(--gold)", color: "#080808", padding: "20px", borderRadius: "4px", textAlign: "center" }}>
            <div style={{ fontSize: "2rem", fontWeight: 700, fontFamily: "'Playfair Display', serif", lineHeight: 1 }}>6+</div>
            <div style={{ fontSize: "0.65rem", letterSpacing: "0.1em", fontWeight: 600, marginTop: "4px" }}>YEARS EXP</div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          <p className="section-label" style={{ marginBottom: "20px" }}>About Me</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 400, lineHeight: 1.2, marginBottom: "24px", color: "#f5f5f5" }}>
            Strategy meets<br /><em style={{ color: "var(--gold)" }}>creative execution.</em>
          </h2>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "0.95rem", marginBottom: "20px" }}>
            I&apos;m a results-driven Social Media Manager and Content Creator with over 6 years of experience helping brands grow through content strategy, video editing, community management, and digital marketing.
          </p>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "0.95rem", marginBottom: "40px" }}>
            I&apos;ve worked across Instagram, TikTok, YouTube, Facebook, and LinkedIn — producing content that&apos;s reached 120K+ organic views on a single Reel, 12,200+ YouTube views, and contributed to growing a brand to 159K followers. I don&apos;t just create content. I build systems that make brands grow.
          </p>

          {/* Certifications */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {["HubSpot Social Media Marketing Certified", "HubSpot Content Marketing Certified", "B.Sc. Finance — University of Ilorin"].map((cert) => (
              <div key={cert} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--gold)", flexShrink: 0 }} />
                <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)" }}>{cert}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div { grid-template-columns: 1fr !important; gap: 60px !important; }
        }
      `}</style>
    </section>
  );
}
