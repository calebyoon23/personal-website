import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

export type Project = {
  id: string;
  name: string;
  desc: string;
  tags: string[];
  category: string;
  github: string;
  demo: string;
  color: string;
  size: number;
  hasRing: boolean;
  orbitRadius: number;
  orbitAngle: number;
  orbitSpeed: number;
  orbitHeight: number;
};

export function StarPlanet({
  project,
  isSelected,
  onSelect,
  positionRef,
}: {
  project: Project;
  isSelected: boolean;
  onSelect: () => void;
  positionRef: THREE.Vector3;
}) {
  const groupRef   = useRef<THREE.Group>(null);
  const bodyRef    = useRef<THREE.Mesh>(null);
  const scaleGroup = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const angle        = useRef(project.orbitAngle);
  const currentScale = useRef(project.size);
  const _pos         = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    angle.current += delta * project.orbitSpeed;

    const x = Math.cos(angle.current) * project.orbitRadius;
    const z = Math.sin(angle.current) * project.orbitRadius;

    if (groupRef.current) {
      groupRef.current.position.set(x, project.orbitHeight, z);
    }

    // Write live world position so CameraController / ProjectorBeam can read it
    positionRef.set(x, project.orbitHeight, z);

    if (bodyRef.current) {
      bodyRef.current.rotation.y += delta * 0.22;
    }

    if (scaleGroup.current) {
      const target = isSelected
        ? project.size * 1.32
        : hovered
        ? project.size * 1.12
        : project.size;
      currentScale.current = THREE.MathUtils.lerp(currentScale.current, target, 0.07);
      scaleGroup.current.scale.setScalar(currentScale.current);
    }

    _pos.set(x, project.orbitHeight, z);
  });

  const color = useMemo(() => new THREE.Color(project.color), [project.color]);

  return (
    <group
      ref={groupRef}
      position={[
        Math.cos(project.orbitAngle) * project.orbitRadius,
        project.orbitHeight,
        Math.sin(project.orbitAngle) * project.orbitRadius,
      ]}
    >
      <group ref={scaleGroup} scale={project.size}>
        {/* Planet body */}
        <mesh
          ref={bodyRef}
          onPointerEnter={() => {
            setHovered(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerLeave={() => {
            setHovered(false);
            document.body.style.cursor = "auto";
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
        >
          <sphereGeometry args={[1, 48, 48]} />
          <meshStandardMaterial
            color="#010108"
            emissive={color}
            emissiveIntensity={isSelected ? 1.1 : hovered ? 0.7 : 0.38}
          />
        </mesh>

        {/* Atmosphere */}
        <mesh>
          <sphereGeometry args={[1.28, 20, 20]} />
          <meshStandardMaterial
            color="black"
            emissive={color}
            emissiveIntensity={0.4}
            transparent
            opacity={isSelected ? 0.28 : 0.13}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Ring */}
        {project.hasRing && (
          <mesh rotation={[Math.PI / 4.5, 0, 0]}>
            <torusGeometry args={[2.0, 0.07, 8, 80]} />
            <meshStandardMaterial
              color="black"
              emissive={color}
              emissiveIntensity={5}
              toneMapped={false}
              transparent
              opacity={0.65}
            />
          </mesh>
        )}

        <pointLight
          color={project.color}
          intensity={isSelected ? 7 : hovered ? 3.5 : 1.2}
          distance={12}
          decay={2}
        />
      </group>

      {/* Floating name label */}
      <Html
        center
        distanceFactor={17}
        position={[0, project.size * 1.6 + 0.6, 0]}
        zIndexRange={[10, 20]}
        style={{ pointerEvents: "none" }}
      >
        <div
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "8px",
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            color: project.color,
            textAlign: "center",
            whiteSpace: "nowrap",
            opacity: isSelected ? 1 : 0.72,
            textShadow: `0 0 10px ${project.color}90`,
            transition: "opacity 0.3s",
          }}
        >
          {project.name}
        </div>
      </Html>
    </group>
  );
}
