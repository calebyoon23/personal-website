import { Reveal } from "./Reveal";

const TIMELINE = [
  {
    year: "2026",
    title: "UIUC · CS & Econ",
    desc: "Undergraduate coursework, side projects, and shipping real software with startups and teams.",
  },
  {
    year: "2025+",
    title: "Software engineer @ Banti",
    desc: "Full-stack work in production: features, infra, and tight iteration loops with teammates.",
  },
  {
    year: "Ongoing",
    title: "Club baseball",
    desc: "Outfield drills, games, and travel with Fighting Illini club baseball.",
  },
  {
    year: "Background",
    title: "Chicago",
    desc: "Grew up around the city; Midwest pace and practicality still shape how I build.",
  },
];

function OpeningCrawlContent() {
  return (
    <article className="max-w-xl px-8 pb-16 pt-6 text-center sm:max-w-2xl md:px-10 md:pb-20 md:pt-8">
      <p className="crawl-text font-display text-xl font-semibold leading-snug uppercase tracking-[0.18em] sm:text-2xl">
        Computer science & economics
        <br />
        University of Illinois Urbana‑Champaign
      </p>
      <h3 className="crawl-text mt-14 font-display text-5xl font-bold uppercase leading-none tracking-[0.12em] sm:text-7xl md:text-[4.85rem]">
        Caleb&nbsp;Yoon
      </h3>
      <p className="crawl-text mt-10 text-lg italic leading-relaxed opacity-98 sm:text-xl">
        I like products that respect user attention — clear flows, dependable systems,
        and codebases teammates can onboard to without bruises.
        Professionally you&apos;ll find me writing full-stack software at&nbsp;Banti.
      </p>
      <p className="crawl-text mt-8 text-lg italic leading-relaxed opacity-98 sm:text-xl">
        Off the clock it&apos;s club baseball,&nbsp;cafés, and playlists cranked loud enough
        to focus through noisy weeks.
      </p>
      <p className="crawl-text mt-14 font-display text-sm font-semibold uppercase tracking-[0.35em] sm:text-base">
        Highlights continue below ↓
      </p>
    </article>
  );
}

export function About() {
  return (
    <section id="about" className="relative px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center font-display text-xs font-semibold uppercase tracking-[0.4em] text-primary">
          About
        </p>
        <h2 className="mb-6 text-center font-display text-2xl font-bold tracking-[0.12em] text-foreground uppercase sm:text-3xl md:text-4xl">
          A bit about me
        </h2>

        <div className="about-crawl-outer relative mx-auto min-h-[min(440px,_50vh)] overflow-hidden rounded-3xl border border-accent/35 bg-neutral-950/95 pb-28 pt-5 shadow-[0_32px_80px_-20px_oklch(0_0_0_/_0.75)] backdrop-blur-sm md:min-h-[min(520px,_56vh)] md:pb-36 md:pt-7">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-12 bg-gradient-to-b from-neutral-950 via-neutral-950/65 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-neutral-950 via-neutral-950/65 to-transparent md:h-28" />

          <div
            className="about-crawl-stage relative mx-auto min-h-[min(320px,_44vh)] w-full max-w-4xl md:min-h-[min(380px,_48vh)]"
            style={{
              WebkitTransformStyle: "preserve-3d",
              transformStyle: "preserve-3d",
              transformOrigin: "center bottom",
              transform: "rotateX(52deg) translateZ(0)",
            }}
          >
            <div className="about-crawl-inner">
              <OpeningCrawlContent />
              <div aria-hidden="true">
                <OpeningCrawlContent />
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-6xl">
          <Reveal>
            <h3 className="mb-8 text-center font-display text-xl font-semibold uppercase tracking-[0.3em] text-muted-foreground md:text-2xl">
              Timeline
            </h3>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {TIMELINE.map((m, idx) => (
              <Reveal key={m.year + m.title} delay={idx * 90}>
                <div className="glass glow-hover h-full rounded-2xl border border-accent/15 p-5">
                  <div className="mb-1 font-display text-xs font-semibold uppercase tracking-[0.28em] text-accent">{m.year}</div>
                  <h4 className="mb-1 font-display text-lg font-semibold tracking-wide">{m.title}</h4>
                  <p className="text-sm text-muted-foreground">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
