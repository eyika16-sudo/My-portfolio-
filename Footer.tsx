"use client";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "48px 24px", background: "var(--surface)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "24px" }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", color: "#f5f5f5", marginBottom: "6px" }}>
            Itieoboro Eyika<span style={{ color: "var(--gold)" }}>.</span>
          </div>
          <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>
            Social Media Manager · Content Strategist · Video Editor
          </div>
        </div>
        <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
          © {new Date().getFullYear()} Itieoboro Eyika. All rights reserved.
        </div>
        <div style={{ display: "flex", gap: "24px" }}>
          {[
            { label: "Email", href: "mailto:eyika16@gmail.com" },
            { label: "Download CV", href: "/EYIKA_ITIEOBORO_CV.pdf" },
          ].map(l => (
            <a key={l.label} href={l.href}
              style={{ fontSize: "0.75rem", color: "var(--text-muted)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
