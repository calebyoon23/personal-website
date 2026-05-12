import { useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import { Reveal } from "./Reveal";

const PROJECTS = [
  { name: "Nimbus AI", desc: "AI-powered note assistant that summarizes lectures in real time.", tags: ["Next.js", "OpenAI", "tRPC"], category: "AI", github: "#", demo: "#" },
  { name: "Pulse", desc: "Habit tracker with social accountability streaks and analytics.", tags: ["React Native", "Supabase"], category: "Mobile", github: "#", demo: "#" },
  { name: "Quill", desc: "Markdown-first blog platform with collaborative editing.", tags: ["TypeScript", "Postgres", "WebSockets"], category: "Web", github: "#", demo: "#" },
  { name: "Forge", desc: "Indie hacker dashboard for tracking MRR across multiple SaaS products.", tags: ["Stripe", "Next.js", "Vercel"], category: "Startup", github: "#", demo: "#" },
  { name: "Echo", desc: "Voice-controlled smart home automation hub.", tags: ["Rust", "MQTT", "WebRTC"], category: "AI", github: "#", demo: "#" },
  { name: "Drift", desc: "Pixel-art roguelike built for a game jam — placed 2nd.", tags: ["Godot", "GDScript"], category: "Web", github: "#", demo: "#" },
];

const FILTERS = ["All", "AI", "Web", "Mobile", "Startup"];

export function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-12 text-center">
            <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.4em] text-accent">Selected work</p>
            <h2 className="font-display text-3xl font-bold tracking-[0.08em] uppercase sm:text-4xl md:text-5xl">Projects</h2>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                type="button"
                className={`rounded-full px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.15em] transition-all ${
                  filter === f ? "glass-strong text-foreground" : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <div className="glass glow-hover group h-full rounded-2xl border border-primary/15 p-6">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold leading-snug tracking-wide">{p.name}</h3>
                  <div className="flex shrink-0 gap-2 opacity-60 transition-opacity group-hover:opacity-100">
                    <a href={p.github} className="hover:text-primary" aria-label="GitHub"><Github className="h-4 w-4" /></a>
                    <a href={p.demo} className="hover:text-primary" aria-label="Live demo"><ExternalLink className="h-4 w-4" /></a>
                  </div>
                </div>
                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map(t => (
                    <span key={t} className="rounded-full border border-border/60 bg-background/40 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
