"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "You don't know how frustrating it has been to find someone that understands what I'm looking for. Now we just need to organize this list into a calendar suggestion. Wow I love it!! This makes me happy.",
    name: "Earl Albert B.",
    brand: "Earl Brown Educational Consulting Agency",
    context: "Via WhatsApp message",
  },
  {
    quote: "I write in respect of Eyika Itieoboro who worked with me as an assistant social media manager. I worked with her between June, 2021 to August, 2021 as her employer during her time of work at the Dionce Brand. Working with Eyika was so smooth and easy. She's teachable hardworking, patient, and determined. Her honesty was what stood out to me the most. I will honestly say she is the best person I have ever worked with. She took up my brand like it was hers and handled it with care. When she's not able to perform all the tasks assigned to her, she did her best to inform me and also requested that I take it out of her pay. She's indeed the best out there and whichever company she works at will definitely excel because of her dedication to work.",
    name: "CEO, Dionce Brand",
    brand: "Dionce Brand",
    context: "Written testimonial",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ marginBottom: "80px" }}>
          <p className="section-label" style={{ marginBottom: "16px" }}>Client Testimonials</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 400, color: "#f5f5f5" }}>
            What clients<br /><em style={{ color: "var(--gold)" }}>actually say.</em>
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2px", background: "var(--border)" }}>
          {testimonials.map((t, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              style={{ background: "var(--surface)", padding: "48px 40px" }}>
              {/* Quote mark */}
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "4rem", color: "var(--gold)", lineHeight: 0.8, marginBottom: "24px", opacity: 0.4 }}>&ldquo;</div>
              <p style={{ fontSize: "0.95rem", color: "#e0e0e0", lineHeight: 1.8, fontStyle: "italic", marginBottom: "32px" }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "24px" }}>
                <div style={{ fontSize: "0.85rem", fontWeight: 500, color: "#f5f5f5" }}>{t.name}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--gold)", marginTop: "4px" }}>{t.brand}</div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "4px", fontStyle: "italic" }}>{t.context}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          #testimonials > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
