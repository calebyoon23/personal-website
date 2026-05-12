import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy, useState } from "react";
import { Cursor } from "@/components/Cursor";
import { Konami } from "@/components/Konami";
import { HUD } from "@/components/three/HUD";

const CityScene = lazy(() => import("@/components/three/CityScene").then((m) => ({ default: m.CityScene })));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Caleb Yoon — CS + Econ @ UIUC & Full-Stack Developer" },
      { name: "description", content: "Personal website of Caleb Yoon — CS & Econ @ UIUC, full-stack developer." },
      { property: "og:title", content: "Caleb Yoon — Portfolio" },
      { property: "og:description", content: "Projects, background, and contact." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Orbitron:wght@500;600;700&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  const [hyperspaceActive, setHyperspaceActive] = useState(false);

  return (
    <div style={{ height: "100dvh", overflow: "hidden", background: "#03030a" }}>
      <Suspense fallback={<div style={{ position: "fixed", inset: 0, background: "#03030a" }} />}>
        <CityScene hyperspaceActive={hyperspaceActive} />
      </Suspense>
      <HUD onHyperspace={() => setHyperspaceActive(true)} />
      <Konami />
      <Cursor />
    </div>
  );
}
