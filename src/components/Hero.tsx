import { useEffect, useState } from "react";
import { ArrowRight, Mail } from "lucide-react";

const ROLES = [
  "CS + Econ @ UIUC.",
  "SWE @ Banti.",
  "Club baseball · Fighting Illini.",
  "Chicago native.",
  "I build cool stuff.",
];

export function Hero() {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = ROLES[i % ROLES.length];
    const speed = del ? 50 : 110;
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
    <section id="hero" className="relative flex min-h-screen items-center justify-center px-6 pt-24">
      <div className="max-w-4xl text-center">
        <p className="mb-6 font-display text-[11px] font-semibold uppercase tracking-[0.45em] text-primary/90 md:text-xs">
          Portfolio · University of Illinois
        </p>
        <h1 className="font-display text-5xl font-bold leading-[0.95] tracking-[0.04em] sm:text-6xl md:text-8xl">
          Caleb <span className="text-gradient">Yoon</span>
        </h1>
        <div className="mt-6 flex h-11 items-center justify-center text-xl font-medium tracking-wide text-muted-foreground md:h-12 md:text-3xl">
          <span className="text-foreground">{text}</span>
          <span className="ml-1 inline-block h-7 w-0.5 animate-pulse bg-accent md:h-8" />
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="group glass-strong glow-hover flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] md:text-sm md:tracking-[0.12em]"
          >
            View Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="glass glow-hover flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] md:text-sm md:tracking-[0.12em]"
          >
            <Mail className="h-4 w-4 text-accent" />
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
