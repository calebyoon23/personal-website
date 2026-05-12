import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 35;
const COLORS = ["#38bdf8", "#c084fc", "#fde68a", "#86efac", "#f87171", "#67e8f9"];
const WHITE = new THREE.Color("white");
const BASE = new THREE.Color("#38bdf8");

export function Speeders({ hyperspaceActive }: { hyperspaceActive: boolean }) {
  const meshRef  = useRef<THREE.InstancedMesh>(null);
  const trailRef = useRef<THREE.InstancedMesh>(null);
  const meshMatRef  = useRef<THREE.MeshStandardMaterial>(null);
  const trailMatRef = useRef<THREE.MeshStandardMaterial>(null);

  const data = useMemo(() => Array.from({ length: COUNT }, (_, i) => {
    const side = i % 2 === 0 ? 1 : -1;
    const x = side * (5.5 + Math.random() * 6.5);
    return {
      z: -(Math.random() * 580 + 10),
      x,
      y: 3 + Math.random() * 12,
      speed: 28 + Math.random() * 55,
      color: new THREE.Color(COLORS[i % COLORS.length]),
    };
  }), []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const hp = useRef(0);

  useFrame((_, delta) => {
    const mesh  = meshRef.current;
    const trail = trailRef.current;
    if (!mesh || !trail) return;

    if (hyperspaceActive) hp.current = Math.min(1, hp.current + delta / 0.7);
    const h = hp.current;

    const speedMult   = 1 + h * 24;
    const trailLength = 5 + h * 80;

    data.forEach((s, i) => {
      s.z += s.speed * speedMult * delta;
      if (s.z > 25) s.z = -590;

      dummy.position.set(s.x, s.y, s.z);
      dummy.scale.set(0.35, 0.12 * (1 - h * 0.6), 1.1 + h * 4);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      dummy.position.set(s.x, s.y, s.z - trailLength * 0.5);
      dummy.scale.set(0.08, 0.06 * (1 - h * 0.5), trailLength);
      dummy.updateMatrix();
      trail.setMatrixAt(i, dummy.matrix);
    });

    mesh.instanceMatrix.needsUpdate  = true;
    trail.instanceMatrix.needsUpdate = true;

    if (meshMatRef.current) {
      meshMatRef.current.emissiveIntensity = 2 + h * 10;
      meshMatRef.current.emissive.lerpColors(BASE, WHITE, h * 0.95);
    }
    if (trailMatRef.current) {
      trailMatRef.current.emissiveIntensity = 4 + h * 14;
      trailMatRef.current.opacity = 0.5 + h * 0.5;
      trailMatRef.current.emissive.lerpColors(BASE, WHITE, h * 0.95);
    }
  });

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial ref={meshMatRef} emissive="#38bdf8" emissiveIntensity={2} color="black" toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={trailRef} args={[undefined, undefined, COUNT]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial ref={trailMatRef} emissive="#38bdf8" emissiveIntensity={4} color="black" transparent opacity={0.5} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
