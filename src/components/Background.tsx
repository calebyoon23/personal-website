import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  o: number;
  s: number;
  vr: number;
  vg: number;
  vb: number;
};

type Warp = {
  angle: number;
  dist: number;
  speed: number;
  opacity: number;
};

export function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    const stars: Star[] = [];
    const warps: Warp[] = [];

    const starTint = (): [number, number, number] => {
      const r = Math.random();
      if (r < 0.55) return [220, 245, 255];
      if (r < 0.85) return [255, 235, 200];
      return [210, 200, 255];
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars.length = 0;
      warps.length = 0;
      const area = canvas.width * canvas.height;
      const count = Math.floor(area / 8500);
      for (let i = 0; i < count; i++) {
        const [vr, vg, vb] = starTint();
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.1 + 0.15,
          o: Math.random(),
          s: Math.random() * 0.016 + 0.004,
          vr,
          vg,
          vb,
        });
      }
      const warpCount = Math.min(112, Math.max(48, Math.floor(area / 14000)));
      for (let w = 0; w < warpCount; w++) {
        warps.push({
          angle: (Math.PI * 2 * w) / warpCount + (Math.random() - 0.5) * 0.08,
          dist: Math.random() * 120 + 28,
          speed: 2.8 + Math.random() * 3.2,
          opacity: Math.random() * 0.2 + 0.06,
        });
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(220,245,255,0.16)";
      ctx.lineWidth = 1;
      const cx = canvas.width * 0.5;
      const cy = canvas.height * 0.44;
      const maxLen = Math.hypot(canvas.width, canvas.height) * 0.72;

      for (const w of warps) {
        w.dist += w.speed * 9;
        if (w.dist > maxLen + 80) {
          w.angle += (Math.random() - 0.5) * 0.015;
          w.dist = Math.random() * 40 + 12;
          w.opacity = Math.random() * 0.22 + 0.06;
          w.speed = 2.4 + Math.random() * 4;
        }
        const shrink = Math.max(0, 1 - w.dist / maxLen);
        ctx.globalAlpha = w.opacity * (0.2 + shrink * 0.8);
        const x2 = cx + Math.cos(w.angle) * w.dist;
        const y2 = cy + Math.sin(w.angle) * w.dist;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      for (const s of stars) {
        s.o += s.s;
        if (s.o > 1 || s.o < 0) s.s *= -1;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.vr},${s.vg},${s.vb},${Math.abs(s.o) * 0.85})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 opacity-85" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,oklch(0.22_0.08_218_/_0.35)_0%,transparent_55%)]" />
      <div className="absolute top-[-10%] left-[-10%] h-[55vw] w-[55vw] rounded-full bg-blob-purple opacity-35 blur-[120px] animate-blob-drift-1" />
      <div className="absolute top-[30%] right-[-15%] h-[60vw] w-[60vw] rounded-full bg-blob-blue opacity-45 blur-[140px] animate-blob-drift-2" />
      <div className="absolute bottom-[-20%] left-[20%] h-[50vw] w-[50vw] rounded-full bg-blob-teal opacity-25 blur-[130px] animate-blob-drift-3" />
    </div>
  );
}
