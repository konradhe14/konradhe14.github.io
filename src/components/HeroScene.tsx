"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, Stars, Text } from "@react-three/drei";
import type { Group, Mesh, PlaneGeometry, Points } from "three";
import { prefersReducedMotion, sampleScroll, scrollState } from "@/lib/scrollDrive";

const LIGHTS = (
  <>
    <ambientLight intensity={0.6} />
    <directionalLight position={[3, 3, 3]} intensity={1.2} />
    <directionalLight position={[-3, -2, -3]} intensity={0.4} color="#818cf8" />
  </>
);

// Drives the shared scroll signal once per frame — must render before any
// scene/rig that reads `scrollState`.
function ScrollDriver() {
  useFrame((_, delta) => {
    sampleScroll(delta);
  });
  return null;
}

// Orbits the camera around the scene as you scroll down the page, so the
// "view" of the background genuinely changes per section.
function ScrollCameraRig() {
  useFrame((state) => {
    if (prefersReducedMotion()) return;
    const angle = scrollState.progress * Math.PI * 2;
    const radius = 5;
    state.camera.position.x = Math.sin(angle) * radius * 0.5;
    state.camera.position.z = Math.cos(angle) * radius * 0.5 + 3;
    state.camera.position.y = Math.sin(scrollState.progress * Math.PI) * 1.4;
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

// A small floating, camera-facing word — used across scenes to spell out the
// programming concept a shape is standing in for.
function FloatingLabel({
  text,
  position,
  color = "#e2e8f0",
  fontSize = 0.22,
  bobSpeed = 0.5,
  bobAmount = 0.15,
  phaseOffset = 0,
}: {
  text: string;
  position: [number, number, number];
  color?: string;
  fontSize?: number;
  bobSpeed?: number;
  bobAmount?: number;
  phaseOffset?: number;
}) {
  const groupRef = useRef<Group>(null);
  const phase = useRef(phaseOffset);
  const baseY = position[1];

  useFrame((_, delta) => {
    phase.current += delta * bobSpeed * scrollState.speed;
    if (!groupRef.current) return;
    groupRef.current.position.y = baseY + Math.sin(phase.current) * bobAmount;
  });

  return (
    <group ref={groupRef} position={position}>
      <Billboard>
        <Text fontSize={fontSize} color={color} anchorX="center" anchorY="middle">
          {text}
        </Text>
      </Billboard>
    </group>
  );
}

// "Infinite Loop" — a torus knot annotated with the loop construct it evokes.
function TorusKnotScene() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.15 * scrollState.speed;
    meshRef.current.rotation.y += delta * 0.2 * scrollState.speed;
  });

  return (
    <>
      {LIGHTS}
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.1, 0.32, 200, 32]} />
        <meshStandardMaterial color="#6366f1" roughness={0.25} metalness={0.6} />
      </mesh>
      <FloatingLabel text="for (;;)" position={[0, 1.7, 0]} color="#c7d2fe" fontSize={0.26} phaseOffset={0.3} />
    </>
  );
}

// "Network Node" — a wireframe polyhedron standing in for a graph vertex.
function WireframeIcosahedronScene() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.25 * scrollState.speed;
    meshRef.current.rotation.y -= delta * 0.18 * scrollState.speed;
  });

  return (
    <>
      {LIGHTS}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshStandardMaterial color="#22d3ee" wireframe roughness={0.4} />
      </mesh>
      <FloatingLabel text="NODE" position={[0, 2.1, 0]} color="#67e8f9" fontSize={0.28} phaseOffset={0.6} />
    </>
  );
}

// "Microservices" — named satellite services orbiting a central core API.
function OrbitingSpheresScene() {
  const groupRef = useRef<Group>(null);
  const phase = useRef(0);
  const orbits = useMemo(
    () => [
      { radius: 1.6, speed: 0.5, size: 0.28, color: "#f472b6", label: "auth" },
      { radius: 2.2, speed: -0.35, size: 0.2, color: "#fb923c", label: "cache" },
      { radius: 2.8, speed: 0.25, size: 0.34, color: "#a78bfa", label: "queue" },
    ],
    [],
  );

  useFrame((_, delta) => {
    phase.current += delta * scrollState.speed;
    if (groupRef.current) groupRef.current.rotation.y = phase.current * 0.1;
  });

  return (
    <>
      {LIGHTS}
      <mesh>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshStandardMaterial color="#818cf8" roughness={0.3} metalness={0.4} />
      </mesh>
      <FloatingLabel text="core" position={[0, 1.1, 0]} color="#c7d2fe" fontSize={0.2} phaseOffset={0} />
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
  label,
}: {
  radius: number;
  speed: number;
  size: number;
  color: string;
  label: string;
}) {
  const groupRef = useRef<Group>(null);
  const phase = useRef(0);

  useFrame((_, delta) => {
    phase.current += delta * speed * scrollState.speed;
    if (!groupRef.current) return;
    const t = phase.current;
    groupRef.current.position.set(Math.cos(t) * radius, Math.sin(t * 0.6) * 0.6, Math.sin(t) * radius);
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <sphereGeometry args={[size, 24, 24]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.3} />
      </mesh>
      <Billboard position={[0, size + 0.2, 0]}>
        <Text fontSize={0.16} color={color} anchorX="center" anchorY="middle">
          {label}
        </Text>
      </Billboard>
    </group>
  );
}

const CODE_GLYPHS = ["{ }", "</>", "=>", "01", "&&", "//", "git", "npm"];

// "Data Field" — an ambient star field scattered with code glyphs/tokens.
function StarFieldScene() {
  const pointsRef = useRef<Points>(null);
  const [glyphs] = useState(() =>
    Array.from({ length: 8 }, (_, i) => ({
      text: CODE_GLYPHS[i % CODE_GLYPHS.length],
      position: [
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 3.5,
        (Math.random() - 0.5) * 2 - 0.5,
      ] as [number, number, number],
      phaseOffset: i * 0.9,
    })),
  );

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.03 * scrollState.speed;
  });

  return (
    <>
      {LIGHTS}
      <Stars ref={pointsRef} radius={4} depth={30} count={1200} factor={2} fade speed={1} />
      {glyphs.map((g, i) => (
        <FloatingLabel
          key={i}
          text={g.text}
          position={g.position}
          phaseOffset={g.phaseOffset}
          color="#e2e8f0"
          fontSize={0.26}
          bobSpeed={0.5}
          bobAmount={0.2}
        />
      ))}
    </>
  );
}

function makeHelixStrand(count: number, phaseOffset: number) {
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

function makeHelixRungs(count: number, everyN: number) {
  const rungPoints: number[] = [];
  for (let i = 0; i < count; i += everyN) {
    const t = (i / count) * Math.PI * 6;
    const y = (i / count) * 4 - 2;
    rungPoints.push(Math.cos(t) * 1.2, y, Math.sin(t) * 1.2);
    rungPoints.push(Math.cos(t + Math.PI) * 1.2, y, Math.sin(t + Math.PI) * 1.2);
  }
  return new Float32Array(rungPoints);
}

// "Data Helix" — a DNA-style ladder standing in for encoded/structured data.
function DoubleHelixScene() {
  const groupRef = useRef<Group>(null);
  const strandA = useMemo(() => makeHelixStrand(200, 0), []);
  const strandB = useMemo(() => makeHelixStrand(200, Math.PI), []);
  const rungs = useMemo(() => makeHelixRungs(200, 6), []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.25 * scrollState.speed;
  });

  return (
    <>
      {LIGHTS}
      <FloatingLabel text="DATA" position={[0, 2.3, 0]} color="#cbd5e1" fontSize={0.26} phaseOffset={0.2} />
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
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[rungs, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#94a3b8" transparent opacity={0.5} />
        </lineSegments>
      </group>
    </>
  );
}

const TECH_TAGS = [
  { label: "JS", color: "#facc15" },
  { label: "TS", color: "#38bdf8" },
  { label: "Rust", color: "#f97316" },
  { label: "Go", color: "#22d3ee" },
  { label: "Docker", color: "#0db7ed" },
  { label: "Git", color: "#f87171" },
  { label: "SQL", color: "#a78bfa" },
  { label: "Py", color: "#34d399" },
];

// "Containers" — tumbling boxes tagged with languages/tools, like a tech-stack cloud.
function FloatingCubesScene() {
  const groupRef = useRef<Group>(null);
  const [cubes] = useState(() =>
    Array.from({ length: 10 }, () => {
      const tag = TECH_TAGS[Math.floor(Math.random() * TECH_TAGS.length)];
      return {
        position: [
          (Math.random() - 0.5) * 4,
          (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 3,
        ] as [number, number, number],
        speed: 0.4 + Math.random() * 0.6,
        size: 0.24 + Math.random() * 0.2,
        color: tag.color,
        label: tag.label,
      };
    }),
  );

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.08 * scrollState.speed;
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
  label,
}: {
  position: [number, number, number];
  speed: number;
  size: number;
  color: string;
  label: string;
}) {
  const groupRef = useRef<Group>(null);
  const meshRef = useRef<Mesh>(null);
  const phase = useRef(0);
  const baseY = position[1];

  useFrame((_, delta) => {
    phase.current += delta * speed * scrollState.speed;
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * scrollState.speed;
      meshRef.current.rotation.y += 0.008 * scrollState.speed;
    }
    if (groupRef.current) {
      groupRef.current.position.y = baseY + Math.sin(phase.current) * 0.4;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh ref={meshRef}>
        <boxGeometry args={[size, size, size]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.5} />
      </mesh>
      <Billboard position={[0, size / 2 + 0.18, 0]}>
        <Text fontSize={0.15} color={color} anchorX="center" anchorY="middle">
          {label}
        </Text>
      </Billboard>
    </group>
  );
}

// "Circuit Grid" — a rippling wireframe plane standing in for a request/response signal.
function WaveGridScene() {
  const meshRef = useRef<Mesh>(null);
  const geometryRef = useRef<PlaneGeometry>(null);
  const timeRef = useRef(0);

  useFrame((_, delta) => {
    timeRef.current += delta * scrollState.speed;
    const geometry = geometryRef.current;
    if (!geometry) return;
    const position = geometry.attributes.position;
    const time = timeRef.current;
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      const z = Math.sin(x * 1.5 + time) * 0.25 + Math.cos(y * 1.5 + time * 0.8) * 0.25;
      position.setZ(i, z);
    }
    position.needsUpdate = true;
    if (meshRef.current) meshRef.current.rotation.z += 0.0015 * scrollState.speed;
  });

  return (
    <>
      {LIGHTS}
      <mesh ref={meshRef} rotation={[-Math.PI / 3, 0, 0]} position={[0, -0.5, -1]}>
        <planeGeometry ref={geometryRef} args={[6, 6, 40, 40]} />
        <meshStandardMaterial color="#f97316" wireframe roughness={0.5} />
      </mesh>
      <FloatingLabel text="GET /api" position={[-1.3, 1.1, 0.4]} color="#fdba74" fontSize={0.22} phaseOffset={0} />
      <FloatingLabel text="200 OK" position={[1.3, 0.6, 0.6]} color="#fdba74" fontSize={0.2} phaseOffset={1.4} />
    </>
  );
}

// "Ping Monitor" — pulsing rings alongside status words, like an uptime dashboard.
function PulsingRingsScene() {
  const groupRef = useRef<Group>(null);
  const phase = useRef(0);
  const rings = useMemo(
    () => [
      { radius: 1, tube: 0.05, rotation: [1, 0.3, 0] as [number, number, number], color: "#60a5fa" },
      { radius: 1.5, tube: 0.04, rotation: [0.2, 1, 0.4] as [number, number, number], color: "#f472b6" },
      { radius: 2, tube: 0.03, rotation: [0.5, 0.2, 1] as [number, number, number], color: "#facc15" },
    ],
    [],
  );
  const labels = ["ping", "200 OK", "latency"];

  useFrame((_, delta) => {
    phase.current += delta * scrollState.speed;
    if (groupRef.current) groupRef.current.rotation.y = phase.current * 0.12;
  });

  return (
    <>
      {LIGHTS}
      <group ref={groupRef}>
        {rings.map((ring, i) => (
          <PulsingRing key={i} {...ring} />
        ))}
      </group>
      {labels.map((text, i) => (
        <FloatingLabel
          key={text}
          text={text}
          position={[0, 1.5 + i * 0.4, 0]}
          phaseOffset={i * 1.1}
          color="#93c5fd"
          fontSize={0.2}
          bobAmount={0.1}
        />
      ))}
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
  const phase = useRef(0);

  useFrame((_, delta) => {
    phase.current += delta * scrollState.speed;
    if (!meshRef.current) return;
    const scale = 1 + Math.sin(phase.current * 0.8 + radius) * 0.08;
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <mesh ref={meshRef} rotation={rotation}>
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.5} />
    </mesh>
  );
}

// "Binary Rain" — falling 0/1 columns, a direct nod to code/terminal culture.
function BinaryRainScene() {
  const [columns] = useState(() =>
    Array.from({ length: 10 }, () => ({
      x: (Math.random() - 0.5) * 6,
      z: (Math.random() - 0.5) * 3 - 1,
      speed: 0.6 + Math.random() * 0.8,
      startY: Math.random() * 6 - 3,
      text: Array.from({ length: 8 }, () => (Math.random() > 0.5 ? "1" : "0")).join("\n"),
    })),
  );

  return (
    <>
      {LIGHTS}
      {columns.map((col, i) => (
        <BinaryColumn key={i} {...col} />
      ))}
    </>
  );
}

function BinaryColumn({
  x,
  z,
  speed,
  startY,
  text,
}: {
  x: number;
  z: number;
  speed: number;
  startY: number;
  text: string;
}) {
  const groupRef = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.position.y -= delta * speed * scrollState.speed;
    if (groupRef.current.position.y < -3.5) {
      groupRef.current.position.y = 3.5;
    }
  });

  return (
    <group ref={groupRef} position={[x, startY, z]}>
      <Text fontSize={0.28} color="#22c55e" anchorX="center" anchorY="top" lineHeight={1.4}>
        {text}
      </Text>
    </group>
  );
}

function distance(a: [number, number, number], b: [number, number, number]) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

const MODULE_NAMES = ["ui", "api", "auth", "db", "cache", "queue", "worker", "cdn", "gateway"];

// "Dependency Graph" — named modules connected like a software architecture diagram.
function DependencyGraphScene() {
  const groupRef = useRef<Group>(null);
  const phase = useRef(0);
  const [nodes] = useState(() =>
    Array.from({ length: 9 }, () => ({
      position: [
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 2,
      ] as [number, number, number],
    })),
  );

  const edgePositions = useMemo(() => {
    const positions: number[] = [];
    nodes.forEach((node, i) => {
      const nearest = nodes
        .map((other, j) => ({ j, d: distance(node.position, other.position) }))
        .filter((entry) => entry.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      nearest.forEach(({ j }) => {
        positions.push(...node.position, ...nodes[j].position);
      });
    });
    return new Float32Array(positions);
  }, [nodes]);

  useFrame((_, delta) => {
    phase.current += delta * scrollState.speed;
    if (groupRef.current) groupRef.current.rotation.y = phase.current * 0.1;
  });

  return (
    <>
      {LIGHTS}
      <group ref={groupRef}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[edgePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#38bdf8" transparent opacity={0.5} />
        </lineSegments>
        {nodes.map((node, i) => (
          <group key={i} position={node.position}>
            <mesh>
              <sphereGeometry args={[0.14, 16, 16]} />
              <meshStandardMaterial color="#38bdf8" roughness={0.3} metalness={0.4} />
            </mesh>
            <Billboard position={[0, 0.22, 0]}>
              <Text fontSize={0.14} color="#38bdf8" anchorX="center" anchorY="middle">
                {MODULE_NAMES[i % MODULE_NAMES.length]}
              </Text>
            </Billboard>
          </group>
        ))}
      </group>
    </>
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
  BinaryRainScene,
  DependencyGraphScene,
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
      <ScrollDriver />
      <ScrollCameraRig />
      <Scene />
    </Canvas>
  );
}
