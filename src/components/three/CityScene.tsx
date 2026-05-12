import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { City } from "./City";
import { Speeders } from "./Speeders";

function DriftCamera({ hyperspaceActive }: { hyperspaceActive: boolean }) {
  const t = useRef(0);
  const hp = useRef(0);

  useFrame((state, delta) => {
    if (hyperspaceActive) hp.current = Math.min(1, hp.current + delta / 0.65);

    t.current += delta * 0.18 * (1 + hp.current * 20);
    const cam = state.camera;
    const z = 18 - ((t.current * 22) % 600);
    const dampen = Math.max(0, 1 - hp.current * 2);
    const sway = Math.sin(t.current * 0.4) * 2.2 * dampen;
    const bob  = Math.sin(t.current * 0.7) * 0.4  * dampen;
    cam.position.set(sway, 8 + bob, z);
    cam.lookAt(sway * 0.2, 6 + bob, z - 38 - hp.current * 30);
  });

  return null;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.06} />
      <directionalLight position={[0, 60, 10]} intensity={0.1} color="#1e3a8a" />
      <pointLight color="#4f46e5" intensity={30} distance={250} decay={1.2} position={[0, 6, -500]} />
      <pointLight color="#0ea5e9" intensity={12} distance={100} decay={1.5} position={[-25, 18, -120]} />
      <pointLight color="#c084fc" intensity={12} distance={100} decay={1.5} position={[25, 18, -250]} />
    </>
  );
}

export function CityScene({ hyperspaceActive }: { hyperspaceActive: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 8, 18], fov: 65, near: 0.5, far: 900 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
      style={{ position: "fixed", inset: 0, zIndex: 0 }}
    >
      <fog attach="fog" args={["#03030a", 55, 280]} />
      <Stars radius={350} depth={60} count={3500} factor={3} saturation={0} fade speed={0.3} />

      <Lights />
      <City />
      <Speeders hyperspaceActive={hyperspaceActive} />
      <DriftCamera hyperspaceActive={hyperspaceActive} />

      <EffectComposer>
        <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.85} intensity={1.6} mipmapBlur />
        <Vignette offset={0.28} darkness={0.75} />
      </EffectComposer>
    </Canvas>
  );
}
