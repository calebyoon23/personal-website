import { Github, Linkedin, Mail } from "lucide-react";
import { Reveal } from "./Reveal";

const SOCIALS = [
  { icon: Github, label: "GitHub", href: "https://github.com/calebyoon23", handle: "@calebyoon23" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/caleb-yoon23/", handle: "in/caleb-yoon23" },
  { icon: Mail, label: "Email", href: "mailto:calebyoon23@gmail.com", handle: "calebyoon23@gmail.com" },
];

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="mx-auto max-w-2xl">
        <Reveal>
          <div className="glass-strong glow-hover rounded-3xl border border-primary/25 p-10 text-center md:p-14">
            <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.4em] text-accent">Get in touch</p>
            <h2 className="mb-4 font-display text-3xl font-bold tracking-[0.08em] md:text-5xl">Let&apos;s connect.</h2>
            <p className="mx-auto mb-10 max-w-md text-muted-foreground">
              Always open to conversations and collaborations.
            </p>
            <div className="grid gap-3 sm:grid-cols-3">
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  className="glass glow-hover flex flex-col items-center gap-2 rounded-2xl border border-transparent p-5 transition-colors hover:border-primary/30"
                >
                  <s.icon className="h-5 w-5 text-primary" />
                  <div className="font-display text-xs font-semibold uppercase tracking-[0.22em]">{s.label}</div>
                  <div className="text-xs text-muted-foreground">{s.handle}</div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
        <p className="mt-10 text-center font-display text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          © 2026 Caleb Yoon · crafted with care
        </p>
      </div>
    </section>
  );
}
