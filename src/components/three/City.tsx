import { useMemo, useRef, useEffect } from "react";
import * as THREE from "three";

function seededRng(seed: number) {
  let s = seed;
  return () => {
    s = Math.imul(s, 1664525) + 1013904223;
    return (s >>> 0) / 0x100000000;
  };
}

const GLOW_COLORS = ["#0ea5e9", "#818cf8", "#a78bfa", "#38bdf8", "#c084fc", "#67e8f9"];

export function City() {
  const bodiesRef = useRef<THREE.InstancedMesh>(null);
  const glowRef = useRef<THREE.InstancedMesh>(null);

  const buildings = useMemo(() => {
    const rng = seededRng(42);
    const list: { x: number; z: number; w: number; d: number; h: number; ci: number }[] = [];
    for (let row = 0; row < 28; row++) {
      for (let side = -1; side <= 1; side += 2) {
        for (let col = 0; col < 4; col++) {
          list.push({
            x: side * (col * 11 + 16 + rng() * 3),
            z: -(row * 22 + rng() * 5),
            w: 4 + rng() * 7,
            d: 4 + rng() * 7,
            h: 8 + rng() * 52,
            ci: Math.floor(rng() * GLOW_COLORS.length),
          });
        }
      }
    }
    return list;
  }, []);

  useEffect(() => {
    const body = bodiesRef.current;
    const glow = glowRef.current;
    if (!body || !glow) return;

    const dummy = new THREE.Object3D();
    buildings.forEach((b, i) => {
      // Body
      dummy.position.set(b.x, b.h / 2, b.z);
      dummy.scale.set(b.w, b.h, b.d);
      dummy.updateMatrix();
      body.setMatrixAt(i, dummy.matrix);

      // Glow strip (thin right-edge)
      dummy.position.set(b.x + b.w / 2 + 0.05, b.h / 2, b.z);
      dummy.scale.set(0.1, b.h * 0.98, b.d * 0.99);
      dummy.updateMatrix();
      glow.setMatrixAt(i, dummy.matrix);

      // Per-instance glow colour
      const c = new THREE.Color(GLOW_COLORS[b.ci]);
      glow.setColorAt(i, c);
    });

    body.instanceMatrix.needsUpdate = true;
    glow.instanceMatrix.needsUpdate = true;
    if (glow.instanceColor) glow.instanceColor.needsUpdate = true;
  }, [buildings]);

  const count = buildings.length;

  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -300]} receiveShadow>
        <planeGeometry args={[400, 800]} />
        <meshStandardMaterial color="#06060f" roughness={1} />
      </mesh>


      {/* Building bodies */}
      <instancedMesh ref={bodiesRef} args={[undefined, undefined, count]} frustumCulled={false} castShadow>
        <boxGeometry />
        <meshStandardMaterial color="#080814" roughness={0.9} metalness={0.1} />
      </instancedMesh>

      {/* Glow edge strips with per-instance colour */}
      <instancedMesh ref={glowRef} args={[undefined, undefined, count]} frustumCulled={false}>
        <boxGeometry />
        <meshStandardMaterial emissiveIntensity={4} color="black" toneMapped={false} />
      </instancedMesh>
    </group>
  );
}
