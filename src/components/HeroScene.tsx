"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import type { Group, Mesh, PlaneGeometry, Points } from "three";

const LIGHTS = (
  <>
    <ambientLight intensity={0.6} />
    <directionalLight position={[3, 3, 3]} intensity={1.2} />
    <directionalLight position={[-3, -2, -3]} intensity={0.4} color="#818cf8" />
  </>
);

function TorusKnotScene() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.15;
    meshRef.current.rotation.y += delta * 0.2;
  });

  return (
    <>
      {LIGHTS}
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.1, 0.32, 200, 32]} />
        <meshStandardMaterial color="#6366f1" roughness={0.25} metalness={0.6} />
      </mesh>
    </>
  );
}

function WireframeIcosahedronScene() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.25;
    meshRef.current.rotation.y -= delta * 0.18;
  });

  return (
    <>
      {LIGHTS}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshStandardMaterial color="#22d3ee" wireframe roughness={0.4} />
      </mesh>
    </>
  );
}

function OrbitingSpheresScene() {
  const groupRef = useRef<Group>(null);
  const orbits = useMemo(
    () => [
      { radius: 1.6, speed: 0.5, size: 0.28, color: "#f472b6" },
      { radius: 2.2, speed: -0.35, size: 0.2, color: "#fb923c" },
      { radius: 2.8, speed: 0.25, size: 0.34, color: "#a78bfa" },
    ],
    [],
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
  });

  return (
    <>
      {LIGHTS}
      <mesh>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial color="#818cf8" roughness={0.3} metalness={0.4} />
      </mesh>
      <group ref={groupRef}>
        {orbits.map((orbit, i) => (
          <OrbitingSphere key={i} {...orbit} />
        ))}
      </group>
    </>
  );
}

function OrbitingSphere({
  radius,
  speed,
  size,
  color,
}: {
  radius: number;
  speed: number;
  size: number;
  color: string;
}) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * speed;
    meshRef.current.position.set(Math.cos(t) * radius, Math.sin(t * 0.6) * 0.6, Math.sin(t) * radius);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.3} />
    </mesh>
  );
}

function StarFieldScene() {
  const pointsRef = useRef<Points>(null);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.03;
  });

  return (
    <>
      {LIGHTS}
      <Stars ref={pointsRef} radius={4} depth={30} count={1500} factor={2} fade speed={1} />
    </>
  );
}

function makeHelixPositions(count: number, phaseOffset: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 6;
    const y = (i / count) * 4 - 2;
    positions[i * 3] = Math.cos(t + phaseOffset) * 1.2;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(t + phaseOffset) * 1.2;
  }
  return positions;
}

function DoubleHelixScene() {
  const groupRef = useRef<Group>(null);
  const strandA = useMemo(() => makeHelixPositions(200, 0), []);
  const strandB = useMemo(() => makeHelixPositions(200, Math.PI), []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.25;
  });

  return (
    <>
      {LIGHTS}
      <group ref={groupRef}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[strandA, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#34d399" size={0.06} sizeAttenuation />
        </points>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[strandB, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#f472b6" size={0.06} sizeAttenuation />
        </points>
      </group>
    </>
  );
}

const CUBE_COLORS = ["#f472b6", "#22d3ee", "#a78bfa", "#facc15", "#34d399"];

function FloatingCubesScene() {
  const groupRef = useRef<Group>(null);
  const [cubes] = useState(() =>
    Array.from({ length: 12 }, () => ({
      position: [
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 3,
      ] as [number, number, number],
      speed: 0.4 + Math.random() * 0.6,
      size: 0.2 + Math.random() * 0.25,
      color: CUBE_COLORS[Math.floor(Math.random() * CUBE_COLORS.length)],
    })),
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.08;
  });

  return (
    <>
      {LIGHTS}
      <group ref={groupRef}>
        {cubes.map((cube, i) => (
          <FloatingCube key={i} {...cube} />
        ))}
      </group>
    </>
  );
}

function FloatingCube({
  position,
  speed,
  size,
  color,
}: {
  position: [number, number, number];
  speed: number;
  size: number;
  color: string;
}) {
  const meshRef = useRef<Mesh>(null);
  const baseY = position[1];

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.y += 0.008;
    meshRef.current.position.y = baseY + Math.sin(state.clock.elapsedTime * speed) * 0.4;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[size, size, size]} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.5} />
    </mesh>
  );
}

function WaveGridScene() {
  const meshRef = useRef<Mesh>(null);
  const geometryRef = useRef<PlaneGeometry>(null);

  useFrame((state) => {
    const geometry = geometryRef.current;
    if (!geometry) return;
    const position = geometry.attributes.position;
    const time = state.clock.elapsedTime;
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      const z = Math.sin(x * 1.5 + time) * 0.25 + Math.cos(y * 1.5 + time * 0.8) * 0.25;
      position.setZ(i, z);
    }
    position.needsUpdate = true;
    if (meshRef.current) meshRef.current.rotation.z += 0.0015;
  });

  return (
    <>
      {LIGHTS}
      <mesh ref={meshRef} rotation={[-Math.PI / 3, 0, 0]} position={[0, -0.5, -1]}>
        <planeGeometry ref={geometryRef} args={[6, 6, 40, 40]} />
        <meshStandardMaterial color="#f97316" wireframe roughness={0.5} />
      </mesh>
    </>
  );
}

function PulsingRingsScene() {
  const groupRef = useRef<Group>(null);
  const rings = useMemo(
    () => [
      { radius: 1, tube: 0.05, rotation: [1, 0.3, 0] as [number, number, number], color: "#60a5fa" },
      { radius: 1.5, tube: 0.04, rotation: [0.2, 1, 0.4] as [number, number, number], color: "#f472b6" },
      { radius: 2, tube: 0.03, rotation: [0.5, 0.2, 1] as [number, number, number], color: "#facc15" },
    ],
    [],
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.12;
  });

  return (
    <>
      {LIGHTS}
      <group ref={groupRef}>
        {rings.map((ring, i) => (
          <PulsingRing key={i} {...ring} />
        ))}
      </group>
    </>
  );
}

function PulsingRing({
  radius,
  tube,
  rotation,
  color,
}: {
  radius: number;
  tube: number;
  rotation: [number, number, number];
  color: string;
}) {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const scale = 1 + Math.sin(state.clock.elapsedTime * 0.8 + radius) * 0.08;
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <mesh ref={meshRef} rotation={rotation}>
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.5} />
    </mesh>
  );
}

const SCENES = [
  TorusKnotScene,
  WireframeIcosahedronScene,
  OrbitingSpheresScene,
  StarFieldScene,
  DoubleHelixScene,
  FloatingCubesScene,
  WaveGridScene,
  PulsingRingsScene,
];

const LAST_SCENE_STORAGE_KEY = "hero-scene-last-index";

export default function HeroScene() {
  const [Scene] = useState(() => {
    let lastIndex = -1;
    try {
      const stored = window.localStorage.getItem(LAST_SCENE_STORAGE_KEY);
      if (stored !== null) lastIndex = Number.parseInt(stored, 10);
    } catch {
      // localStorage unavailable (private browsing, etc.) — fall back to plain random
    }

    const candidateIndices = SCENES.map((_, i) => i).filter((i) => i !== lastIndex);
    const pool = candidateIndices.length > 0 ? candidateIndices : SCENES.map((_, i) => i);
    const nextIndex = pool[Math.floor(Math.random() * pool.length)];

    try {
      window.localStorage.setItem(LAST_SCENE_STORAGE_KEY, String(nextIndex));
    } catch {
      // ignore — worst case the "never repeat" guarantee is skipped this load
    }

    return SCENES[nextIndex];
  });

  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]} className="!absolute inset-0">
      <Scene />
    </Canvas>
  );
}
