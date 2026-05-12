import { useRef, useState, useMemo, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { useNavigate } from "@tanstack/react-router";
import { StarPlanet } from "./StarPlanet";
import type { Project } from "./StarPlanet";

// ─── Project data ────────────────────────────────────────────────────────────

const PROJECTS: Project[] = [
  {
    id: "nimbus",
    name: "Nimbus AI",
    desc: "AI-powered note assistant that summarizes lectures in real time using OpenAI GPT-4.",
    tags: ["Next.js", "OpenAI", "tRPC", "TypeScript"],
    category: "AI",
    github: "#",
    demo: "#",
    color: "#c084fc",
    size: 1.1,
    hasRing: true,
    orbitRadius: 6.5,
    orbitAngle: 0,
    orbitSpeed: 0.15,
    orbitHeight: 1.5,
  },
  {
    id: "pulse",
    name: "Pulse",
    desc: "Habit tracker with social accountability streaks, leaderboards, and analytics.",
    tags: ["React Native", "Supabase", "Expo"],
    category: "Mobile",
    github: "#",
    demo: "#",
    color: "#86efac",
    size: 0.85,
    hasRing: false,
    orbitRadius: 6.5,
    orbitAngle: 2.1,
    orbitSpeed: 0.12,
    orbitHeight: 0.8,
  },
  {
    id: "quill",
    name: "Quill",
    desc: "Markdown-first blog platform with collaborative editing and real-time cursors.",
    tags: ["TypeScript", "Postgres", "WebSockets"],
    category: "Web",
    github: "#",
    demo: "#",
    color: "#38bdf8",
    size: 0.95,
    hasRing: false,
    orbitRadius: 6.5,
    orbitAngle: 4.2,
    orbitSpeed: 0.14,
    orbitHeight: 1.2,
  },
  {
    id: "forge",
    name: "Forge",
    desc: "Indie hacker dashboard for tracking MRR across multiple SaaS products in one view.",
    tags: ["Stripe", "Next.js", "Vercel", "Prisma"],
    category: "Startup",
    github: "#",
    demo: "#",
    color: "#fde68a",
    size: 1.2,
    hasRing: false,
    orbitRadius: 12,
    orbitAngle: 1.0,
    orbitSpeed: 0.07,
    orbitHeight: 0.5,
  },
  {
    id: "echo",
    name: "Echo",
    desc: "Voice-controlled smart home automation hub with MQTT messaging and WebRTC streaming.",
    tags: ["Rust", "MQTT", "WebRTC"],
    category: "AI",
    github: "#",
    demo: "#",
    color: "#f87171",
    size: 1.0,
    hasRing: true,
    orbitRadius: 12,
    orbitAngle: 3.2,
    orbitSpeed: 0.08,
    orbitHeight: 1.8,
  },
  {
    id: "drift",
    name: "Drift",
    desc: "Pixel-art roguelike built solo for a 72-hour game jam — placed 2nd out of 340 entries.",
    tags: ["Godot", "GDScript"],
    category: "Game",
    github: "#",
    demo: "#",
    color: "#67e8f9",
    size: 0.8,
    hasRing: false,
    orbitRadius: 12,
    orbitAngle: 5.4,
    orbitSpeed: 0.06,
    orbitHeight: 0.3,
  },
];

const CATEGORY_COLOR: Record<string, string> = {
  AI: "#c084fc",
  Web: "#38bdf8",
  Mobile: "#86efac",
  Startup: "#fde68a",
  Game: "#67e8f9",
};

// ─── Seeded RNG (deterministic asteroid placement) ───────────────────────────

function seededRng(seed: number) {
  let s = seed;
  return () => {
    s = Math.imul(s, 1664525) + 1013904223;
    return (s >>> 0) / 0x100000000;
  };
}

// ─── Asteroid belt ───────────────────────────────────────────────────────────

function AsteroidBelt() {
  const ref  = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const rotation = useRef(0);

  const asteroids = useMemo(() => {
    const rng = seededRng(77);
    return Array.from({ length: 300 }, () => ({
      r:     8.2 + rng() * 2.6,
      angle: rng() * Math.PI * 2,
      y:     (rng() - 0.5) * 0.5,
      size:  0.04 + rng() * 0.09,
    }));
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    asteroids.forEach((a, i) => {
      dummy.position.set(Math.cos(a.angle) * a.r, a.y, Math.sin(a.angle) * a.r);
      dummy.scale.setScalar(a.size);
      dummy.updateMatrix();
      ref.current!.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [asteroids, dummy]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    rotation.current += delta * 0.018;
    asteroids.forEach((a, i) => {
      const ang = a.angle + rotation.current;
      dummy.position.set(Math.cos(ang) * a.r, a.y, Math.sin(ang) * a.r);
      dummy.scale.setScalar(a.size);
      dummy.updateMatrix();
      ref.current!.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, 300]} frustumCulled={false}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshStandardMaterial color="#0f172a" emissive="#0ea5e9" emissiveIntensity={0.35} />
    </instancedMesh>
  );
}

// ─── Holographic projector beam ───────────────────────────────────────────────

const _beamDir  = new THREE.Vector3();
const _beamMid  = new THREE.Vector3();
const _yAxis    = new THREE.Vector3(0, 1, 0);
const _beamQuat = new THREE.Quaternion();

function ProjectorBeam({ planetPositions, selectedIdx }: {
  planetPositions: THREE.Vector3[];
  selectedIdx: number | null;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef  = useRef<THREE.MeshStandardMaterial>(null);
  const opacity = useRef(0);

  useFrame((state, delta) => {
    if (!meshRef.current || !matRef.current) return;

    const active = selectedIdx !== null;
    opacity.current = THREE.MathUtils.lerp(opacity.current, active ? 0.65 : 0, delta * 5);
    matRef.current.opacity = opacity.current;
    meshRef.current.visible = opacity.current > 0.01;

    if (active && opacity.current > 0.01) {
      const target = planetPositions[selectedIdx!];
      _beamDir.copy(target);
      const length = _beamDir.length();
      _beamMid.copy(target).multiplyScalar(0.5);

      meshRef.current.position.copy(_beamMid);
      meshRef.current.scale.set(1, length, 1);
      _beamQuat.setFromUnitVectors(_yAxis, _beamDir.normalize());
      meshRef.current.quaternion.copy(_beamQuat);

      // Pulse
      const pulse = Math.sin(state.clock.elapsedTime * 4) * 0.5 + 0.5;
      matRef.current.emissiveIntensity = 2.5 + pulse * 2;
    }
  });

  return (
    <mesh ref={meshRef} visible={false}>
      <cylinderGeometry args={[0.04, 0.04, 1, 8]} />
      <meshStandardMaterial
        ref={matRef}
        emissive="#38bdf8"
        emissiveIntensity={3}
        color="black"
        toneMapped={false}
        transparent
        opacity={0}
      />
    </mesh>
  );
}

// ─── Camera controller ────────────────────────────────────────────────────────

const _camTarget  = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _dir        = new THREE.Vector3();

function CameraController({ planetPositions, selectedIdx }: {
  planetPositions: THREE.Vector3[];
  selectedIdx: number | null;
}) {
  const angle   = useRef(0);
  const camPos  = useRef(new THREE.Vector3(0, 17, 22));
  const lookPos = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    angle.current += delta * 0.065;

    if (selectedIdx !== null) {
      const p = planetPositions[selectedIdx];
      _dir.set(p.x, 0, p.z).normalize();
      _camTarget.set(
        p.x + _dir.x * 9,
        p.y + 9,
        p.z + _dir.z * 9,
      );
      _lookTarget.copy(p);
    } else {
      _camTarget.set(Math.sin(angle.current) * 22, 17, Math.cos(angle.current) * 22);
      _lookTarget.set(0, 0, 0);
    }

    camPos.current.lerp(_camTarget, delta * 1.4);
    lookPos.current.lerp(_lookTarget, delta * 2.0);
    state.camera.position.copy(camPos.current);
    state.camera.lookAt(lookPos.current);
  });

  return null;
}

// ─── Holographic base ─────────────────────────────────────────────────────────

function HoloBase() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.55, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#03030a" />
      </mesh>

      {[6.5, 12].map((r) => (
        <mesh key={r} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r, 0.022, 8, 140]} />
          <meshStandardMaterial
            emissive="#0ea5e9"
            emissiveIntensity={4}
            color="black"
            toneMapped={false}
            transparent
            opacity={0.4}
          />
        </mesh>
      ))}

      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial emissive="#38bdf8" emissiveIntensity={12} color="black" toneMapped={false} />
      </mesh>
      <pointLight color="#38bdf8" intensity={10} distance={28} decay={2} position={[0, 0.5, 0]} />
    </>
  );
}

// ─── Button style ─────────────────────────────────────────────────────────────

const BTN_BASE: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "10px 22px",
  borderRadius: "999px",
  backdropFilter: "blur(16px)",
  fontFamily: "'Orbitron', sans-serif",
  fontSize: "10px",
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  cursor: "pointer",
};

// ─── Main scene ───────────────────────────────────────────────────────────────

export function StarMapScene() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [backHovered, setBackHovered] = useState(false);
  const [reversing, setReversing] = useState(false);
  const navigate = useNavigate();
  const selected = selectedIdx !== null ? PROJECTS[selectedIdx] : null;

  // Shared mutable Vector3 array — planets write their live position here each frame
  const planetPositions = useRef<THREE.Vector3[]>(
    PROJECTS.map((p) => new THREE.Vector3(
      Math.cos(p.orbitAngle) * p.orbitRadius,
      p.orbitHeight,
      Math.sin(p.orbitAngle) * p.orbitRadius,
    ))
  );

  function handleBack() {
    setReversing(true);
    setTimeout(() => navigate({ to: "/" }), 700);
  }

  return (
    <>
      <style>{`
        @keyframes reverseFlash { 0%{opacity:0} 35%{opacity:1} 100%{opacity:1} }
        @keyframes panelIn { from{opacity:0;transform:translateX(16px) translateY(-50%)} to{opacity:1;transform:translateX(0) translateY(-50%)} }
      `}</style>

      <Canvas
        camera={{ position: [0, 17, 22], fov: 55, near: 0.5, far: 400 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.85,
        }}
        style={{ position: "fixed", inset: 0, zIndex: 0 }}
        onPointerMissed={() => setSelectedIdx(null)}
      >
        <fog attach="fog" args={["#03030a", 55, 250]} />
        <Stars radius={200} depth={50} count={3000} factor={3} saturation={0} fade speed={0.3} />
        <ambientLight intensity={0.03} />

        <HoloBase />
        <AsteroidBelt />

        {PROJECTS.map((p, i) => (
          <StarPlanet
            key={p.id}
            project={p}
            isSelected={selectedIdx === i}
            onSelect={() => setSelectedIdx(selectedIdx === i ? null : i)}
            positionRef={planetPositions.current[i]}
          />
        ))}

        <ProjectorBeam planetPositions={planetPositions.current} selectedIdx={selectedIdx} />
        <CameraController planetPositions={planetPositions.current} selectedIdx={selectedIdx} />

        <EffectComposer>
          <Bloom luminanceThreshold={0.06} luminanceSmoothing={0.9} intensity={1.9} mipmapBlur />
          <Vignette offset={0.3} darkness={0.88} />
        </EffectComposer>
      </Canvas>

      {/* Back button */}
      <button
        type="button"
        onClick={handleBack}
        onMouseEnter={() => setBackHovered(true)}
        onMouseLeave={() => setBackHovered(false)}
        style={{
          ...BTN_BASE,
          position: "fixed", top: "24px", left: "24px", zIndex: 100,
          border: backHovered ? "1px solid #38bdf8cc" : "1px solid #38bdf855",
          background: backHovered ? "rgba(56,189,248,0.18)" : "rgba(56,189,248,0.08)",
          color: backHovered ? "#ffffff" : "#e2e8f0",
          boxShadow: backHovered ? "0 0 22px #38bdf840" : "none",
          transition: "border-color 0.2s, background 0.2s, box-shadow 0.2s, color 0.2s",
        }}
      >
        ← Back
      </button>

      {/* Header */}
      <div style={{ position: "fixed", top: "28px", left: "50%", transform: "translateX(-50%)", zIndex: 10, pointerEvents: "none" }}>
        <p style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "9px", letterSpacing: "0.45em", textTransform: "uppercase", color: "#38bdf8", opacity: 0.7, margin: 0 }}>
          Galactic Archive · Select a Planet
        </p>
      </div>

      {/* Selected project panel */}
      {selected && (
        <div
          style={{
            position: "fixed",
            right: "32px",
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 100,
            width: "300px",
            background: "rgba(3,3,10,0.90)",
            border: `1px solid ${selected.color}44`,
            borderRadius: "18px",
            padding: "28px",
            backdropFilter: "blur(28px)",
            boxShadow: `0 0 50px ${selected.color}1a, inset 0 0 0 1px ${selected.color}22`,
            animation: "panelIn 0.25s ease forwards",
          }}
        >
          <div style={{ fontSize: "8px", letterSpacing: "0.42em", textTransform: "uppercase", color: CATEGORY_COLOR[selected.category] ?? "#a78bfa", marginBottom: "10px", fontFamily: "'Orbitron', sans-serif" }}>
            {selected.category}
          </div>

          <h2 style={{ fontFamily: "'Orbitron', sans-serif", fontSize: "19px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#e2e8f0", margin: "0 0 14px" }}>
            {selected.name}
          </h2>

          <p style={{ fontSize: "13px", lineHeight: 1.65, color: "#94a3b8", margin: "0 0 18px", fontFamily: "'Inter', sans-serif" }}>
            {selected.desc}
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "22px" }}>
            {selected.tags.map((t) => (
              <span key={t} style={{ fontSize: "9px", padding: "3px 10px", borderRadius: "999px", border: `1px solid ${selected.color}44`, color: selected.color, fontFamily: "monospace", letterSpacing: "0.05em" }}>
                {t}
              </span>
            ))}
          </div>

          <div style={{ display: "flex", gap: "16px", marginBottom: "22px" }}>
            {selected.github !== "#" && (
              <a href={selected.github} target="_blank" rel="noreferrer" style={{ color: selected.color, fontSize: "10px", letterSpacing: "0.15em", textDecoration: "none", fontFamily: "'Orbitron', sans-serif", textTransform: "uppercase" }}>
                ↗ GitHub
              </a>
            )}
            {selected.demo !== "#" && (
              <a href={selected.demo} target="_blank" rel="noreferrer" style={{ color: "#e2e8f0", fontSize: "10px", letterSpacing: "0.15em", textDecoration: "none", fontFamily: "'Orbitron', sans-serif", textTransform: "uppercase" }}>
                ↗ Demo
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSelectedIdx(null)}
            style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", fontFamily: "'Orbitron', sans-serif", padding: 0 }}
          >
            Dismiss ✕
          </button>
        </div>
      )}

      {/* Reverse hyperspace flash */}
      {reversing && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 200,
          background: "white", pointerEvents: "none",
          animation: "reverseFlash 0.7s ease-out forwards",
        }} />
      )}
    </>
  );
}
