"use client";
import { motion } from "framer-motion";

const skillGroups = [
  {
    label: "Platforms",
    items: ["Instagram", "TikTok", "YouTube", "Facebook", "LinkedIn"],
  },
  {
    label: "Content & Editing",
    items: ["CapCut", "Canva", "Short-Form Video", "Reels", "Copywriting"],
  },
  {
    label: "Strategy & Marketing",
    items: ["Content Strategy", "Community Management", "Email Marketing", "Lead Conversion", "Analytics"],
  },
  {
    label: "Tools & Scheduling",
    items: ["Meta Business Suite", "Hootsuite", "Later", "Google Workspace", "Microsoft Office"],
  },
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "120px 24px", background: "var(--surface)", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginBottom: "80px" }}>
          <p className="section-label" style={{ marginBottom: "16px" }}>Capabilities</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "#f5f5f5" }}>
            Tools & skills<br /><em style={{ color: "var(--gold)" }}>in my arsenal.</em>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2px", background: "var(--border)" }}>
          {skillGroups.map((group, gi) => (
            <motion.div key={group.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.1 }}
              style={{ background: "var(--bg)", padding: "36px 28px" }}>
              <div style={{ fontSize: "0.65rem", color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "24px", fontWeight: 500 }}>{group.label}</div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                {group.items.map((item) => (
                  <li key={item} style={{ fontSize: "0.85rem", color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ width: "3px", height: "3px", borderRadius: "50%", background: "var(--gold)", flexShrink: 0 }} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Certifications bar */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginTop: "2px", background: "var(--bg)", border: "none", borderTop: "1px solid var(--border)", padding: "28px", display: "flex", gap: "40px", alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontSize: "0.65rem", color: "var(--gold)", letterSpacing: "0.2em", textTransform: "uppercase" }}>Certified</span>
          {["HubSpot Social Media Marketing", "HubSpot Content Marketing"].map(cert => (
            <div key={cert} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--gold)", opacity: 0.6 }} />
              <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{cert}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #skills > div > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 500px) {
          #skills > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
