import { useEffect, useState } from "react";

const CODE = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];

export function Konami() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    let buf: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      buf.push(e.key.length === 1 ? e.key.toLowerCase() : e.key);
      if (buf.length > CODE.length) buf = buf.slice(-CODE.length);
      if (buf.join(",") === CODE.join(",")) {
        setActive(true);
        setTimeout(() => setActive(false), 4000);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!active) return null;
  const emojis = ["🚀","✨","💜","🎮","🔥","⚡","🌟","💫"];
  return (
    <div className="pointer-events-none fixed inset-0 z-[200] overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="glass-strong animate-konami rounded-3xl border border-accent/30 px-10 py-8 text-center md:px-12 md:py-10">
          <div className="font-display text-2xl font-bold uppercase tracking-[0.18em] text-gradient md:text-4xl md:tracking-[0.24em]">You found it!</div>
          <div className="font-display mt-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-muted-foreground">+1 secret unlocked</div>
        </div>
      </div>
      {Array.from({ length: 40 }).map((_, i) => (
        <span
          key={i}
          className="absolute text-3xl md:text-4xl"
          style={{
            left: `${Math.random() * 100}%`,
            top: "-50px",
            animation: `fall ${2 + Math.random() * 2}s linear ${Math.random()}s forwards`,
          }}
        >
          {emojis[i % emojis.length]}
        </span>
      ))}
      <style>{`@keyframes fall { to { transform: translateY(110vh) rotate(720deg); opacity: 0; } }`}</style>
    </div>
  );
}
