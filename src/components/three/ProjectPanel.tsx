import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
type Project = {
  name: string;
  desc: string;
  tags: string[];
  category: string;
  github: string;
  demo: string;
};

const COLOR_BY_CATEGORY: Record<string, string> = {
  AI: "#c084fc",
  Web: "#38bdf8",
  Mobile: "#86efac",
  Startup: "#fde68a",
};

export function ProjectPanel({ project, position }: { project: Project; position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const color = COLOR_BY_CATEGORY[project.category] ?? "#a78bfa";
  const baseY = position[1];

  useFrame((state) => {
    if (!groupRef.current) return;
    // Bob up and down
    groupRef.current.position.y = baseY + Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.4;
    // Tilt toward camera slightly when hovered
    const targetX = hovered ? -0.08 : 0;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Holographic glow frame */}
      <mesh
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onClick={() => setExpanded((e) => !e)}
      >
        <planeGeometry args={[7, 4.5]} />
        <meshStandardMaterial
          color="black"
          emissive={color}
          emissiveIntensity={hovered ? 0.25 : 0.12}
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Border lines (top/bottom) */}
      {[-2.25, 2.25].map((y) => (
        <mesh key={y} position={[0, y, 0.01]}>
          <planeGeometry args={[7, 0.06]} />
          <meshStandardMaterial color="black" emissive={color} emissiveIntensity={4} toneMapped={false} />
        </mesh>
      ))}
      {[-3.5, 3.5].map((x) => (
        <mesh key={x} position={[x, 0, 0.01]}>
          <planeGeometry args={[0.06, 4.5]} />
          <meshStandardMaterial color="black" emissive={color} emissiveIntensity={4} toneMapped={false} />
        </mesh>
      ))}

      {/* Corner accents */}
      {[[-3.5, 2.25], [3.5, 2.25], [-3.5, -2.25], [3.5, -2.25]].map(([cx, cy]) => (
        <mesh key={`${cx}-${cy}`} position={[cx, cy, 0.02]}>
          <sphereGeometry args={[0.12, 8, 8]} />
          <meshStandardMaterial emissive={color} emissiveIntensity={8} color="black" toneMapped={false} />
        </mesh>
      ))}

      <pointLight color={color} intensity={hovered ? 3 : 1.2} distance={10} decay={2} />

      {/* HTML overlay for text content */}
      <Html
        center
        distanceFactor={12}
        style={{ pointerEvents: expanded || hovered ? "auto" : "none" }}
        zIndexRange={[1, 100]}
      >
        <div
          style={{
            width: expanded ? "340px" : "280px",
            fontFamily: "'Orbitron', 'Inter', sans-serif",
            color: "#e2e8f0",
            cursor: "pointer",
            transition: "all 0.3s ease",
            userSelect: "none",
          }}
          onClick={() => setExpanded((e) => !e)}
        >
          <div style={{ fontSize: "9px", letterSpacing: "0.4em", textTransform: "uppercase", color, marginBottom: "6px", opacity: 0.85 }}>
            {project.category}
          </div>
          <div style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>
            {project.name}
          </div>

          {expanded && (
            <>
              <div style={{ fontSize: "12px", lineHeight: 1.6, color: "#94a3b8", marginBottom: "12px" }}>
                {project.desc}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginBottom: "12px" }}>
                {project.tags.map((t) => (
                  <span key={t} style={{
                    fontSize: "9px", padding: "2px 8px", borderRadius: "999px",
                    border: `1px solid ${color}55`, color, fontFamily: "monospace",
                    letterSpacing: "0.05em",
                  }}>
                    {t}
                  </span>
                ))}
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <a href={project.github} style={{ color, fontSize: "11px", letterSpacing: "0.15em", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}>
                  ↗ GitHub
                </a>
                <a href={project.demo} style={{ color: "#e2e8f0", fontSize: "11px", letterSpacing: "0.15em", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}>
                  ↗ Demo
                </a>
              </div>
            </>
          )}

          {!expanded && (
            <div style={{ fontSize: "9px", color: "#64748b", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              Click to expand
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}
