"use client";
import { motion } from "framer-motion";

const stats = [
  { value: "120K+", label: "Organic Instagram Views", sub: "Single Reel — Taideux" },
  { value: "50K+", label: "Instagram Views", sub: "FaithDigital video content" },
  { value: "12.2K+", label: "YouTube Views", sub: "5.5K above channel average" },
  { value: "159K", label: "Follower Brand Managed", sub: "The Videography Girl" },
  { value: "6+", label: "Years Experience", sub: "Across 7+ brands" },
  { value: "60+", label: "Content Ideas Delivered", sub: "Earl Brown Educational" },
];

export default function Results() {
  return (
    <section id="results" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginBottom: "80px" }}>
          <p className="section-label" style={{ marginBottom: "16px" }}>Measurable Impact</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "#f5f5f5" }}>
            Numbers that<br /><em style={{ color: "var(--gold)" }}>speak for themselves.</em>
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "var(--border)", marginBottom: "80px" }}>
          {stats.map((s, i) => (
            <motion.div key={s.value}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ background: "var(--surface)", padding: "48px 32px", textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 4vw, 3rem)", color: "var(--gold)", fontWeight: 400, lineHeight: 1, marginBottom: "10px" }}>{s.value}</div>
              <div style={{ fontSize: "0.82rem", color: "#f5f5f5", fontWeight: 500, marginBottom: "6px" }}>{s.label}</div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.05em" }}>{s.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Experience timeline */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="section-label" style={{ marginBottom: "40px" }}>Experience</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {[
              { period: "Jul 2026 – Present", role: "Video Editor", brand: "FaithDigital", desc: "Editing engaging video content for Instagram and YouTube. Produced content that exceeded 50,000 Instagram views and 12,200+ YouTube views. Optimised for retention through captions, pacing, and storytelling." },
              { period: "Apr 2026 – Jul 2026", role: "Social Media & Content Assistant", brand: "Taideux", desc: "Edited short-form videos for Instagram and TikTok. Published content per calendar. Supported email marketing campaigns. Edited a Reel that generated 120,000+ organic views." },
              { period: "Jan 2026 – Apr 2026", role: "Social Media & Client Relations Assistant", brand: "The Video Lab", desc: "Prospected and engaged potential clients via Instagram DMs. Converted qualified leads into paying customers through personalised conversations." },
              { period: "Feb 2024 – Present", role: "Social Media & Client Relations", brand: "The Videography Girl", desc: "Managed client communications, booking enquiries, and community engagement for a brand with 159,000+ Instagram followers. Promoted digital courses and supported lead conversion." },
              { period: "Sept 2024 – Jan 2025", role: "Social Media Manager", brand: "Liputa Fabrics", desc: "Developed content ideas, captions, and hashtags to increase engagement. Managed content scheduling and publishing across social platforms." },
              { period: "Apr 2021 – May 2022", role: "Content Strategist (Contract)", brand: "Earl Brown Educational Consulting", desc: "Developed 60+ tailored content ideas for Facebook and LinkedIn." },
              { period: "May 2021 – Aug 2021", role: "Social Media Assistant", brand: "Dionce Brand", desc: "Designed graphics, managed engagement, and nurtured online communities." },
            ].map((exp, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: "40px", padding: "32px 0", borderBottom: "1px solid var(--border)", alignItems: "start" }}>
                <div>
                  <div style={{ fontSize: "0.72rem", color: "var(--gold)", letterSpacing: "0.05em", fontWeight: 500 }}>{exp.period}</div>
                </div>
                <div>
                  <div style={{ fontSize: "0.95rem", fontWeight: 500, color: "#f5f5f5", marginBottom: "4px" }}>{exp.role}</div>
                  <div style={{ fontSize: "0.78rem", color: "var(--gold)", marginBottom: "10px", fontStyle: "italic" }}>{exp.brand}</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>{exp.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #results > div > div:nth-child(2) { grid-template-columns: 1fr 1fr !important; }
          #results > div > div:last-child > div { grid-template-columns: 1fr !important; gap: 8px !important; }
        }
        @media (max-width: 500px) {
          #results > div > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
