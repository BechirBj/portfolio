"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Float,
  Stars,
  PerspectiveCamera,
} from "@react-three/drei";
import * as THREE from "three";

/* ──────────────── Types ──────────────── */
interface NeuralNode {
  pos: [number, number, number];
  color: string;
  phase: number;
}

/* ──────────────── Constants ──────────────── */
const NODE_COUNT = 192;
const SEGMENTS_A = 64;
const SEGMENTS_B = 48;
const RING_A = 4.2;
const RING_B = -4.2;
const INNER_RADIUS = 0.55;

/* ──────────────── Helpers ──────────────── */
const createNode = (index: number): NeuralNode => ({
  pos: [
    Math.sin(index * 12.9898) * 3,
    Math.cos(index * 7.233) * 3 + 0.5,
    Math.sin(index * 3.117) * 3 + 0.5,
  ],
  color: index % 2 === 0 ? "#00F0FF" : "#FFB800",
  phase: index * 0.618,
});

/* ──────────────── 1. Inner Refractive Core ──────────────── */
function QuantumCore() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.02;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.015;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.8} floatIntensity={0.6}>
      <mesh ref={meshRef} scale={INNER_RADIUS}>
        <icosahedronGeometry args={[1, 1]} />
        <meshPhysicalMaterial
          color="#001122"
          transparent
          opacity={0.85}
          roughness={0.05}
          metalness={0.9}
          transmission={0.92}
          thickness={1.5}
          ior={1.45}
          iridescence={1}
          iridescenceIOR={1.3}
          iridescenceThicknessRange={[2, 12]}
          envMapIntensity={1}
          attenuationColor={new THREE.Color(0x00F0FF)}
          attenuationDistance={1.5}
          emissive={new THREE.Color(0x002244)}
          emissiveIntensity={0.1}
          clearcoat={1}
          clearcoatRoughness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

/* ──────────────── 2. Orbital Telemetry Rings ──────────────── */
function TelemetryRing({
  count,
  radius,
  color,
  rotateX,
  rotateY,
}: {
  count: number;
  radius: number;
  color: string;
  rotateX: number;
  rotateY: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = rotateX;
      groupRef.current.rotation.y =
        rotateY + state.clock.elapsedTime * 0.02 + window.scrollY * 0.0001;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <torusGeometry args={[Math.abs(radius), 0.008, 6, count]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* ──────────────── 3. Neural Constellation ──────────────── */
function Constellation() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.pointer.x * 0.015;
      groupRef.current.rotation.x = state.pointer.y * 0.012;
      groupRef.current.position.y = window.scrollY * -0.0002;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: NODE_COUNT }, (_, i) => {
        const node = createNode(i);
        const scale = 0.035 + (i / NODE_COUNT) * 0.02;

        return (
          <mesh key={i} position={node.pos} scale={scale}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshBasicMaterial
              color={node.color}
              transparent
              opacity={0.75 + Math.sin(node.phase) * 0.1}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/* ──────────────── 4. Tick-mark Segments on Rings ──────────────── */
function TickMarks({
  count,
  radius,
  offset,
}: {
  count: number;
  radius: number;
  offset: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: count }).map((_, i) => {
        const angle = offset + i * (Math.PI * 2 / count);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        return (
          <mesh key={i} position={[x, y, 0.01]}>
            <boxGeometry args={[0.02, 0.3, 0.01]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.35 + (i % 5) * 0.03}
            />
          </mesh>
        );
      })}
    </group>
  );
}

/* ──────────────── Neural Artifact Scene ──────────────── */
function NeuralArtifactScene() {
  return (
    <>
      {/* Environment — night city for ambient color cast */}
      <Environment preset="night" />
      <Stars radius={100} depth={50} count={3000} factor={3} saturation={0.3} fade speed={1} />

      {/* Lighting — studio rim setup */}
      <ambientLight intensity={0.12} />
      <directionalLight
        position={[-3, 4, 2]}
        intensity={0.35}
        color="#00F0FF"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight
        position={[3, -2, 2]}
        intensity={0.3}
        color="#FFB800"
      />
      <pointLight
        position={[0, 2, 0]}
        intensity={0.08}
        color="#ffffff"
      />

      {/* Inner core */}
      <QuantumCore />

      {/* Two counter-rotating rings */}
      <TelemetryRing
        count={SEGMENTS_A}
        radius={RING_A}
        color="#00F0FF"
        rotateX={Math.PI / 2}
        rotateY={0}
      />
      <TelemetryRing
        count={SEGMENTS_B}
        radius={RING_B}
        color="#FFB800"
        rotateX={-Math.PI / 2}
        rotateY={0}
      />

      {/* Tick marks on rings */}
      <TickMarks count={SEGMENTS_A} radius={RING_A} offset={0} />
      <TickMarks count={SEGMENTS_B} radius={RING_B} offset={0} />

      {/* Constellation */}
      <Constellation />
    </>
  );
}

/* ──────────────── NeuralArtifact Component ──────────────── */
export default function NeuralArtifact() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 48 }}
        gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
        dpr={[1, 2]}
        style={{
          width: "100%",
          height: "100%",
          background: "transparent",
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={48} />
        <OrbitControls
          enableDamping
          dampingFactor={0.06}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 3}
          autoRotate
          autoRotateSpeed={0.4}
          enableZoom={false}
        />
        <NeuralArtifactScene />
      </Canvas>
    </div>
  );
}