import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";

const ROLES = [
  "CS + Econ @ UIUC.",
  "SWE @ Banti.",
  "Club baseball · Fighting Illini.",
  "Chicago native.",
  "I build cool stuff.",
];

const SOCIALS = [
  {
    label: "GitHub",
    handle: "@calebyoon23",
    href: "https://github.com/calebyoon23",
    color: "#e2e8f0",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    handle: "in/caleb-yoon23",
    href: "https://www.linkedin.com/in/caleb-yoon23/",
    color: "#38bdf8",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Email",
    handle: "calebyoon23@gmail.com",
    href: "mailto:calebyoon23@gmail.com",
    color: "#f59e0b",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7" />
      </svg>
    ),
  },
];

function Typewriter() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = ROLES[i % ROLES.length];
    const speed = del ? 45 : 100;
    const t = setTimeout(() => {
      if (!del) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDel(true), 1400);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === "") { setDel(false); setI(i + 1); }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <div style={{ height: "2.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "clamp(1rem, 2.5vw, 1.4rem)", color: "#7dd3fc", letterSpacing: "0.03em" }}>
        {text}
      </span>
      <span style={{ marginLeft: "2px", display: "inline-block", width: "2px", height: "1.2em", background: "#38bdf8", verticalAlign: "middle", animation: "blink 1s step-end infinite" }} />
    </div>
  );
}

function ContactModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 50,
          background: "rgba(3,3,10,0.6)",
          backdropFilter: "blur(6px)",
          animation: "fadeIn 0.2s ease",
        }}
      />

      {/* Panel */}
      <div style={{
        position: "fixed", zIndex: 51,
        left: "50%", top: "50%",
        transform: "translate(-50%, -50%)",
        width: "min(480px, calc(100vw - 48px))",
        background: "rgba(5,5,18,0.95)",
        border: "1px solid #38bdf844",
        borderRadius: "20px",
        padding: "40px 36px 32px",
        boxShadow: "0 0 80px #38bdf81a, inset 0 0 0 1px #38bdf822",
        animation: "modalIn 0.25s ease",
      }}>
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          style={{
            position: "absolute", top: "16px", right: "20px",
            background: "none", border: "none",
            color: "#475569", cursor: "pointer",
            fontSize: "18px", lineHeight: 1, padding: "4px",
          }}
          aria-label="Close"
        >
          ✕
        </button>

        {/* Header */}
        <p style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "9px", letterSpacing: "0.42em", textTransform: "uppercase", color: "#38bdf8", opacity: 0.8, margin: "0 0 12px" }}>
          Get in touch
        </p>
        <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "clamp(1.4rem, 4vw, 2rem)", fontWeight: 700, letterSpacing: "0.06em", color: "#e2e8f0", margin: "0 0 12px" }}>
          Let's connect.
        </h2>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", lineHeight: 1.65, color: "#64748b", margin: "0 0 32px" }}>
          Always open to interesting conversations, collaborations, or just a good chat. Send a note anytime.
        </p>

        {/* Social cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              style={{
                display: "flex", alignItems: "center", gap: "16px",
                padding: "14px 18px", borderRadius: "12px",
                border: `1px solid ${s.color}28`,
                background: `${s.color}08`,
                color: "#e2e8f0",
                textDecoration: "none",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${s.color}55`;
                (e.currentTarget as HTMLElement).style.background = `${s.color}14`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = `${s.color}28`;
                (e.currentTarget as HTMLElement).style.background = `${s.color}08`;
              }}
            >
              <span style={{ color: s.color, display: "flex", flexShrink: 0 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "9px", letterSpacing: "0.22em", textTransform: "uppercase", color: s.color, marginBottom: "3px" }}>
                  {s.label}
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "#94a3b8" }}>
                  {s.handle}
                </div>
              </div>
            </a>
          ))}
        </div>

        <p style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "9px", letterSpacing: "0.25em", textTransform: "uppercase", color: "#334155", textAlign: "center", margin: "28px 0 0" }}>
          © 2026 Caleb Yoon
        </p>
      </div>
    </>
  );
}

export function HUD({ onHyperspace }: { onHyperspace: () => void }) {
  const navigate = useNavigate();
  const [contactOpen, setContactOpen] = useState(false);
  const [projectsHovered, setProjectsHovered] = useState(false);
  const [contactHovered, setContactHovered] = useState(false);
  const [flashing, setFlashing] = useState(false);

  function handleViewProjects() {
    setFlashing(true);
    onHyperspace();
    setTimeout(() => navigate({ to: "/projects" }), 1400);
  }

  return (
    <>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes modalIn { from{opacity:0;transform:translate(-50%,-48%)} to{opacity:1;transform:translate(-50%,-50%)} }
        @keyframes hyperFlash { 0%{opacity:0} 55%{opacity:0} 80%{opacity:1} 100%{opacity:1} }
      `}</style>

      <div style={{
        position: "fixed", inset: 0, zIndex: 10,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        pointerEvents: "none",
      }}>
        {/* Label */}
        <p style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "10px", letterSpacing: "0.45em",
          textTransform: "uppercase", color: "#38bdf8",
          marginBottom: "18px", opacity: 0.85,
        }}>
          Portfolio · University of Illinois
        </p>

        {/* Name */}
        <h1 style={{
          fontFamily: "'Orbitron', sans-serif",
          fontSize: "clamp(2.8rem, 9vw, 6.5rem)",
          fontWeight: 700, letterSpacing: "0.06em",
          textAlign: "center", lineHeight: 1,
          margin: "0 0 22px",
        }}>
          <span style={{ color: "#e2e8f0" }}>Caleb </span>
          <span style={{
            background: "linear-gradient(118deg, #38bdf8 5%, #e2e8f0 50%, #f59e0b 95%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          }}>Yoon</span>
        </h1>

        {/* Typewriter */}
        <Typewriter />

        {/* Buttons */}
        <div style={{ marginTop: "36px", display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center", pointerEvents: "auto" }}>
          <button
            type="button"
            onClick={handleViewProjects}
            onMouseEnter={() => setProjectsHovered(true)}
            onMouseLeave={() => setProjectsHovered(false)}
            style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "12px 26px", borderRadius: "999px",
              border: projectsHovered ? "1px solid #38bdf8cc" : "1px solid #38bdf855",
              background: projectsHovered ? "rgba(56,189,248,0.18)" : "rgba(56,189,248,0.08)",
              backdropFilter: "blur(16px)",
              color: projectsHovered ? "#ffffff" : "#e2e8f0",
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "11px", letterSpacing: "0.2em",
              textTransform: "uppercase", cursor: "pointer",
              boxShadow: projectsHovered ? "0 0 22px #38bdf840" : "none",
              transition: "border-color 0.2s, background 0.2s, box-shadow 0.2s, color 0.2s",
            }}
          >
            View Projects
          </button>
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            onMouseEnter={() => setContactHovered(true)}
            onMouseLeave={() => setContactHovered(false)}
            style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "12px 26px", borderRadius: "999px",
              border: contactHovered ? "1px solid #38bdf8cc" : "1px solid #38bdf855",
              background: contactHovered ? "rgba(56,189,248,0.18)" : "rgba(56,189,248,0.08)",
              backdropFilter: "blur(16px)",
              color: contactHovered ? "#ffffff" : "#e2e8f0",
              fontFamily: "'Orbitron', sans-serif",
              fontSize: "11px", letterSpacing: "0.2em",
              textTransform: "uppercase", cursor: "pointer",
              boxShadow: contactHovered ? "0 0 22px #38bdf840" : "none",
              transition: "border-color 0.2s, background 0.2s, box-shadow 0.2s, color 0.2s",
            }}
          >
            Contact Me
          </button>
        </div>
      </div>

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}

      {flashing && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 200,
          background: "white", pointerEvents: "none",
          animation: "hyperFlash 1.4s ease-in forwards",
        }} />
      )}
    </>
  );
}
