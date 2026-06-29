"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.location.href = `mailto:eyika16@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" style={{ padding: "120px 24px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>

        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "48px" }}>
          <p className="section-label" style={{ marginBottom: "16px" }}>Get In Touch</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 400, color: "#f5f5f5", marginBottom: "20px" }}>
            Ready to grow<br /><em style={{ color: "var(--gold)" }}>your brand?</em>
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.7 }}>
            Whether you need a social media manager, content strategist, or video editor — I&apos;d love to hear about your project.
          </p>
        </motion.div>

        {/* CV Download Banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "20px", background: "rgba(201,168,76,0.07)", border: "1px solid rgba(201,168,76,0.2)", borderRadius: "4px", padding: "24px 32px", marginBottom: "24px" }}>
          <div>
            <div style={{ fontSize: "0.95rem", fontWeight: 500, color: "#f5f5f5", marginBottom: "4px" }}>Download my CV</div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>Full work history, skills &amp; certifications</div>
          </div>
          <a href="/Itieoboro_Eyika_CV.docx" download="Itieoboro_Eyika_CV.docx"
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "var(--gold)", color: "#080808", padding: "12px 24px", borderRadius: "4px", fontSize: "0.82rem", fontWeight: 600, textDecoration: "none", letterSpacing: "0.05em", whiteSpace: "nowrap", transition: "opacity 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
            ↓ &nbsp;Download CV
          </a>
        </motion.div>

        {/* Contact Form */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass"
          style={{ padding: "48px", borderRadius: "4px" }}>
          {sent ? (
            <div style={{ textAlign: "center", padding: "40px 0" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "var(--gold)", marginBottom: "12px" }}>Message sent.</div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Your email client should have opened. I&apos;ll get back to you within 24–48 hours.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }} className="form-grid">
                {[
                  { label: "Your Name", key: "name", type: "text", placeholder: "Jane Smith" },
                  { label: "Email Address", key: "email", type: "email", placeholder: "jane@company.com" },
                ].map(f => (
                  <div key={f.key}>
                    <label style={{ display: "block", fontSize: "0.72rem", color: "var(--gold)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "10px" }}>{f.label}</label>
                    <input type={f.type} placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                      style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "4px", padding: "14px 16px", color: "#f5f5f5", fontSize: "0.88rem", outline: "none", transition: "border-color 0.2s" }}
                      onFocus={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)")}
                      onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")} />
                  </div>
                ))}
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.72rem", color: "var(--gold)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "10px" }}>Message</label>
                <textarea rows={5} placeholder="Tell me about your project, goals, and what kind of support you're looking for..."
                  value={form.message}
                  onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                  style={{ width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "4px", padding: "14px 16px", color: "#f5f5f5", fontSize: "0.88rem", outline: "none", resize: "vertical", fontFamily: "inherit", transition: "border-color 0.2s" }}
                  onFocus={e => (e.currentTarget.style.borderColor = "rgba(201,168,76,0.4)")}
                  onBlur={e => (e.currentTarget.style.borderColor = "var(--border)")} />
              </div>

              <button onClick={handleSubmit}
                style={{ background: "var(--gold)", color: "#080808", border: "none", padding: "16px 32px", borderRadius: "4px", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.05em", cursor: "pointer", transition: "opacity 0.2s", alignSelf: "flex-start" }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
                Send Message
              </button>
            </div>
          )}
        </motion.div>

        {/* Direct contact */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          style={{ marginTop: "40px", display: "flex", justifyContent: "center", gap: "40px", flexWrap: "wrap", alignItems: "center" }}>
          <a href="mailto:eyika16@gmail.com"
            style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.82rem", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-secondary)")}>
            eyika16@gmail.com
          </a>
          <div style={{ width: "1px", height: "16px", background: "var(--border)" }} />
          <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>Open to remote opportunities worldwide</span>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
