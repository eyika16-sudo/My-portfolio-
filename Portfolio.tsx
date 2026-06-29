"use client";
import { motion } from "framer-motion";
import Image from "next/image";

type Work = { img: string; brand: string; result: string; type: string; note: string; contain?: boolean };
const works: Work[] = [
  {
    img: "/result-reel-120k.jpg",
    brand: "Taideux",
    result: "120K+ Organic Views",
    type: "Instagram Reel Edit",
    note: "Organic reach — no paid promotion",
    contain: true,
  },
  {
    img: "/result-videographygirl.jpg",
    brand: "The Videography Girl",
    result: "159K Followers Managed",
    type: "Social Media & Client Relations",
    note: "Community management & lead conversion",
  },
  {
    img: "/result-youtube.jpg",
    brand: "FaithDigital",
    result: "12.2K YouTube Views",
    type: "YouTube Short Edit",
    note: "5.5K above channel average",
  },
  {
    img: "/result-golf.jpg",
    brand: "Client Account",
    result: "50.6K Views",
    type: "Instagram Content",
    note: "Organic reach",
    contain: true,
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" style={{ padding: "120px 24px", background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginBottom: "80px" }}>
          <p className="section-label" style={{ marginBottom: "16px" }}>Portfolio</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "#f5f5f5" }}>
            Work that<br /><em style={{ color: "var(--gold)" }}>performed.</em>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
          {works.map((w, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: "6px", overflow: "hidden", transition: "border-color 0.3s" }}
              className="portfolio-card">

              {/* Screenshot — clean, no overlay text */}
              <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", overflow: "hidden", background: "#0a0a0a" }}>
                <Image
                  src={w.img}
                  alt={`${w.brand} — ${w.result}`}
                  fill
                  style={{
                    objectFit: w.contain ? "contain" : "cover",
                    objectPosition: "top",
                    transition: "transform 0.5s ease",
                    padding: w.contain ? "12px" : "0",
                  }}
                  className="portfolio-img"
                />
              </div>

              {/* Info below the image — completely separate, always readable */}
              <div style={{ padding: "24px 28px 28px" }}>
                <div style={{ fontSize: "0.65rem", color: "var(--gold)", letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 500, marginBottom: "8px" }}>
                  {w.type}
                </div>
                <div style={{ fontSize: "1.15rem", fontFamily: "'Playfair Display', serif", color: "#f5f5f5", marginBottom: "6px", fontWeight: 400 }}>
                  {w.result}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>{w.brand}</span>
                  <div style={{ width: "3px", height: "3px", borderRadius: "50%", background: "var(--text-muted)" }} />
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontStyle: "italic" }}>{w.note}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .portfolio-card:hover {
          border-color: rgba(201, 168, 76, 0.25) !important;
        }
        .portfolio-card:hover .portfolio-img {
          transform: scale(1.03);
        }
        @media (max-width: 640px) {
          #portfolio > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
