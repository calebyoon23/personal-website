import { createFileRoute } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { Cursor } from "@/components/Cursor";

const StarMapScene = lazy(() =>
  import("@/components/three/StarMapScene").then((m) => ({ default: m.StarMapScene }))
);

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Caleb Yoon" },
      { name: "description", content: "Projects by Caleb Yoon — interactive holographic star map." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Orbitron:wght@500;600;700&display=swap" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div style={{ height: "100dvh", overflow: "hidden", background: "#03030a" }}>
      <Suspense fallback={<div style={{ position: "fixed", inset: 0, background: "#03030a" }} />}>
        <StarMapScene />
      </Suspense>
      <Cursor />
    </div>
  );
}
