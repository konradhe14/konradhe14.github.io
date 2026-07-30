"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import type { Group, Mesh, Points } from "three";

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

const SCENES = [TorusKnotScene, WireframeIcosahedronScene, OrbitingSpheresScene, StarFieldScene];

export default function HeroScene() {
  const [Scene] = useState(() => SCENES[Math.floor(Math.random() * SCENES.length)]);

  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]} className="!absolute inset-0">
      <Scene />
    </Canvas>
  );
}
