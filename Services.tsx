"use client";
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Social Media Management",
    description: "End-to-end management of your brand&apos;s presence across Instagram, TikTok, Facebook, LinkedIn, and YouTube. From content calendars to daily publishing, engagement, and reporting.",
    deliverables: ["Content calendar & strategy", "Daily posting & scheduling", "Community engagement", "Monthly analytics reports"],
  },
  {
    number: "02",
    title: "Content Strategy",
    description: "Data-informed content strategies built around your audience, business goals, and platform algorithms. Every piece of content has a reason for existing.",
    deliverables: ["Audience & competitor research", "Content pillars & frameworks", "Platform-specific planning", "Copy & caption writing"],
  },
  {
    number: "03",
    title: "Video Editing",
    description: "Short-form video editing optimised for performance on Instagram Reels, TikTok, and YouTube Shorts. Pacing, captions, transitions, and storytelling that holds attention.",
    deliverables: ["Reels & TikTok editing", "YouTube Shorts", "Captions & text overlays", "Trending audio integration"],
  },
  {
    number: "04",
    title: "Community Management",
    description: "Authentic community building and lead nurturing through direct messaging, comment management, and relationship-driven engagement that converts followers into customers.",
    deliverables: ["DM management & lead conversion", "Comment moderation", "Community relationship building", "Customer experience support"],
  },
  {
    number: "05",
    title: "Email Marketing",
    description: "Marketing email preparation and campaign support that complements your social strategy and keeps your audience warm across touchpoints.",
    deliverables: ["Email copywriting", "Campaign preparation", "Audience segmentation support", "Performance tracking"],
  },
  {
    number: "06",
    title: "Digital Marketing Support",
    description: "Broader digital marketing assistance including graphic content creation, scheduling tool management, and cross-platform campaign coordination.",
    deliverables: ["Canva graphics creation", "Hootsuite / Later management", "Cross-platform publishing", "Campaign coordination"],
  },
];

export default function Services() {
  return (
    <section id="services" style={{ padding: "120px 24px", background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginBottom: "80px" }}>
          <p className="section-label" style={{ marginBottom: "16px" }}>What I Do</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "#f5f5f5", maxWidth: "500px" }}>
            Services built for<br /><em style={{ color: "var(--gold)" }}>real business growth.</em>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "var(--border)" }}>
          {services.map((s, i) => (
            <motion.div key={s.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-hover"
              style={{ background: "var(--surface)", padding: "40px 32px", cursor: "default", transition: "background 0.3s" }}>
              <div style={{ fontSize: "0.7rem", color: "var(--gold)", letterSpacing: "0.2em", marginBottom: "20px", fontWeight: 500 }}>{s.number}</div>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 500, color: "#f5f5f5", marginBottom: "14px", lineHeight: 1.4 }}>{s.title}</h3>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: "24px" }} dangerouslySetInnerHTML={{ __html: s.description }} />
              <ul style={{ listStyle: "none" }}>
                {s.deliverables.map((d) => (
                  <li key={d} style={{ fontSize: "0.75rem", color: "var(--text-muted)", paddingTop: "8px", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "var(--gold)", fontSize: "0.6rem" }}>→</span> {d}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #services .grid-3 { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          #services .grid-3 { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
