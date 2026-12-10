"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import { AnimatePresence, motion } from "framer-motion";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

interface NeuralArtifactProps {
  liteView: boolean;
  onToggleLiteView: () => void;
}

type Point3 = [number, number, number];
type Target = "work" | "capabilities" | "about" | "contact";
type FocusTarget = "projects" | "stack" | "about" | "contact";

const focusDetails: Record<FocusTarget, {
  number: string;
  title: string;
  description: string;
  section: Target;
  camera: Point3;
  lookAt: Point3;
}> = {
  projects: {
    number: "01",
    title: "Workstation monitor",
    description: "Selected AI products, production platforms, and the architecture behind them.",
    section: "work",
    camera: [0.15, 2.85, 3.65],
    lookAt: [0, 1.85, -0.5],
  },
  stack: {
    number: "02",
    title: "Dual-GPU AI rig",
    description: "The model, data, cloud, and full-stack tools used to ship dependable AI systems.",
    section: "capabilities",
    camera: [4.55, 2.45, 3.8],
    lookAt: [2.45, 1.08, -0.15],
  },
  about: {
    number: "03",
    title: "Notebook / dossier",
    description: "A little about my engineering practice and how I approach product work.",
    section: "about",
    camera: [-1.6, 1.75, 3.25],
    lookAt: [-0.95, 0.53, 1.4],
  },
  contact: {
    number: "04",
    title: "Comms terminal",
    description: "Start a conversation, explore the CLI, or find me across the web.",
    section: "contact",
    camera: [4.5, 1.75, 4.35],
    lookAt: [3.08, 0.53, 1.18],
  },
};

const overviewCamera: Point3 = [8.4, 6.2, 10.2];
const overviewTarget: Point3 = [0, 0.75, 0];

function scrollTo(target: Target) {
  document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
}

function FocusableObject({
  id,
  active,
  onFocus,
  children,
  bounds,
  boundsPosition = [0, 0, 0],
}: {
  id: FocusTarget;
  active: boolean;
  onFocus: (target: FocusTarget) => void;
  children: ReactNode;
  bounds: Point3;
  boundsPosition?: Point3;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => () => {
    document.body.style.cursor = "";
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const scale = active || hovered ? 1.04 : 1;
    const lift = active || hovered ? 0.045 : 0;
    const easedScale = THREE.MathUtils.damp(groupRef.current.scale.x, scale, 10, delta);
    groupRef.current.scale.setScalar(easedScale);
    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, lift, 10, delta);
  });

  return (
    <group
      ref={groupRef}
      onClick={(event) => {
        event.stopPropagation();
        onFocus(id);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={(event) => {
        event.stopPropagation();
        setHovered(false);
        document.body.style.cursor = "";
      }}
    >
      {children}
      <mesh position={boundsPosition} raycast={() => null}>
        <boxGeometry args={bounds} />
        <meshBasicMaterial
          color="#ff5500"
          wireframe
          transparent
          opacity={hovered || active ? 0.2 : 0}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function Box({
  position,
  size,
  color,
  rotation = [0, 0, 0],
  roughness = 0.62,
  metalness = 0.12,
}: {
  position: Point3;
  size: Point3;
  color: string;
  rotation?: Point3;
  roughness?: number;
  metalness?: number;
}) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={roughness}
        metalness={metalness}
      />
    </mesh>
  );
}

function Hotspot({
  position,
  number,
  label,
  target,
  onFocus,
}: {
  position: Point3;
  number: string;
  label: string;
  target: FocusTarget;
  onFocus: (target: FocusTarget) => void;
}) {
  return (
    <Html position={position} center distanceFactor={9} zIndexRange={[30, 0]}>
      <button
        type="button"
        className="lab-pin focus-ring"
        onClick={() => onFocus(target)}
        aria-label={`Focus on ${label}`}
      >
        <span className="lab-pin-number">[{number}]</span>
        <span>{label}</span>
      </button>
    </Html>
  );
}

function Fan({ position, accent = "#ff5500" }: { position: Point3; accent?: string }) {
  const fanRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (fanRef.current) fanRef.current.rotation.z += delta * 72;
  });

  return (
    <group ref={fanRef} position={position}>
      {[0, 1, 2].map((blade) => (
        <mesh key={blade} rotation={[0, 0, (blade * Math.PI * 2) / 3]}>
          <boxGeometry args={[0.045, 0.34, 0.025]} />
          <meshStandardMaterial
            color={blade === 0 ? accent : "#56565a"}
            emissive={blade === 0 ? accent : "#000000"}
            emissiveIntensity={0.12}
            roughness={0.5}
          />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.025]}>
        <cylinderGeometry args={[0.055, 0.055, 0.04, 20]} />
        <meshStandardMaterial color="#c6c2b9" metalness={0.7} roughness={0.3} />
      </mesh>
    </group>
  );
}

function SignalBar({ index, color }: { index: number; color: string }) {
  const barRef = useRef<THREE.Mesh>(null);
  const phase = index * 0.58;

  useFrame((state) => {
    if (!barRef.current) return;
    const height = 0.035 + (0.15 + Math.abs(Math.sin(state.clock.elapsedTime * 2.8 + phase)) * 0.26);
    barRef.current.scale.y = height / 0.2;
    barRef.current.position.y = -0.49 + height / 2;
  });

  return (
    <mesh ref={barRef} position={[-0.48 + index * 0.075, -0.4, 0.105]}>
      <boxGeometry args={[0.035, 0.2, 0.009]} />
      <meshBasicMaterial color={color} transparent opacity={0.88} />
    </mesh>
  );
}

function LiveMonitorSignal() {
  return (
    <group>
      {Array.from({ length: 14 }, (_, index) => (
        <SignalBar
          key={index}
          index={index}
          color={index % 4 === 0 ? "#ff5500" : "#b9b6ae"}
        />
      ))}
    </group>
  );
}

function SteamMote({ index }: { index: number }) {
  const moteRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial>(null);
  const phase = index * 0.41;
  const startX = (index % 3 - 1) * 0.045;

  useFrame((state) => {
    if (!moteRef.current || !materialRef.current) return;
    const progress = (state.clock.elapsedTime * 0.16 + phase) % 1;
    moteRef.current.position.y = progress * 0.46;
    moteRef.current.position.x = startX + Math.sin(state.clock.elapsedTime * 1.6 + phase) * 0.035;
    materialRef.current.opacity = (1 - progress) * 0.2;
    moteRef.current.scale.setScalar(0.65 + progress * 0.5);
  });

  return (
    <mesh ref={moteRef} position={[startX, 0, 0]}>
      <sphereGeometry args={[0.022, 8, 8]} />
      <meshBasicMaterial ref={materialRef} color="#eee6d8" transparent opacity={0.16} depthWrite={false} />
    </mesh>
  );
}

function MugSteam() {
  return (
    <group position={[-2.62, 0.71, 1.15]}>
      {Array.from({ length: 5 }, (_, index) => <SteamMote key={index} index={index} />)}
    </group>
  );
}

function DustMote({ index }: { index: number }) {
  const moteRef = useRef<THREE.Mesh>(null);
  const seed = index + 1;
  const origin: Point3 = [
    -2.55 + ((seed * 37) % 100) / 100 * 1.9,
    0.72 + ((seed * 19) % 100) / 100 * 1.45,
    -0.25 + ((seed * 53) % 100) / 100 * 0.85,
  ];

  useFrame((state) => {
    if (!moteRef.current) return;
    const time = state.clock.elapsedTime;
    moteRef.current.position.set(
      origin[0] + Math.sin(time * 0.42 + seed) * 0.07,
      origin[1] + Math.sin(time * 0.55 + seed * 0.7) * 0.08,
      origin[2] + Math.cos(time * 0.37 + seed) * 0.06,
    );
  });

  return (
    <mesh ref={moteRef} position={origin}>
      <sphereGeometry args={[0.012, 6, 6]} />
      <meshBasicMaterial color="#f4d8ac" transparent opacity={0.48} />
    </mesh>
  );
}

function DustMotes() {
  return <>{Array.from({ length: 14 }, (_, index) => <DustMote key={index} index={index} />)}</>;
}

function TelemetryLed({ position, phase }: { position: Point3; phase: number }) {
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    if (!materialRef.current) return;
    const pulse = 0.25 + (Math.sin(state.clock.elapsedTime * 3.4 + phase) + 1) * 0.38;
    materialRef.current.emissiveIntensity = pulse;
  });

  return (
    <mesh position={position}>
      <sphereGeometry args={[0.025, 8, 8]} />
      <meshStandardMaterial
        ref={materialRef}
        color="#ff5500"
        emissive="#ff5500"
        emissiveIntensity={0.25}
        toneMapped={false}
      />
    </mesh>
  );
}

function MonitorPanel({
  position,
  width,
  rotationY,
  center,
}: {
  position: Point3;
  width: number;
  rotationY: number;
  center: boolean;
}) {
  const rows = center ? 7 : 5;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <Box position={[0, 0, 0]} size={[width, 1.48, 0.14]} color="#29292c" roughness={0.35} metalness={0.45} />
      <Box position={[0, 0, 0.078]} size={[width - 0.1, 1.36, 0.025]} color="#101214" roughness={0.22} />
      {Array.from({ length: rows }, (_, row) => {
        const lineWidth = width * (0.32 + ((row * 17) % 46) / 100);
        const left = -width * 0.38 + ((row * 11) % 18) / 100;
        const y = 0.48 - row * 0.14;

        return (
          <mesh key={row} position={[left + lineWidth / 2, y, 0.097]}>
            <boxGeometry args={[lineWidth, 0.018, 0.008]} />
            <meshBasicMaterial
              color={row % 3 === 0 ? "#ff5500" : row % 2 === 0 ? "#d9d4c9" : "#7d8587"}
              transparent
              opacity={row % 3 === 0 ? 0.92 : 0.55}
            />
          </mesh>
        );
      })}
      <mesh position={[-width * 0.36, -0.57, 0.1]}>
        <boxGeometry args={[width * 0.19, 0.026, 0.008]} />
        <meshBasicMaterial color="#ff5500" transparent opacity={0.75} />
      </mesh>
      {center && <LiveMonitorSignal />}
    </group>
  );
}

function Keyboard() {
  const keys = Array.from({ length: 5 * 14 }, (_, index) => {
    const row = Math.floor(index / 14);
    const column = index % 14;
    return {
      x: (column - 6.5) * 0.145,
      z: (row - 2) * 0.16,
      accent: (row * 3 + column) % 13 === 0,
    };
  });

  return (
    <group position={[0, 0.49, 0.92]}>
      <Box position={[0, -0.035, 0]} size={[2.18, 0.08, 0.92]} color="#252528" roughness={0.4} />
      {keys.map((key, index) => (
        <mesh key={index} position={[key.x, 0.022, key.z]} castShadow>
          <boxGeometry args={[0.115, 0.045, 0.105]} />
          <meshStandardMaterial
            color={key.accent ? "#ff5500" : "#b4b1a9"}
            roughness={0.55}
          />
        </mesh>
      ))}
      <Box position={[0, 0.022, 0.42]} size={[0.68, 0.045, 0.1]} color="#b4b1a9" roughness={0.55} />
    </group>
  );
}

function ServerRack() {
  return (
    <group position={[-4.05, 0.85, -1.78]}>
      <Box position={[0, 0.8, 0]} size={[1.1, 2.5, 0.25]} color="#28282a" roughness={0.4} metalness={0.5} />
      {[0, 1, 2, 3].map((row) => (
        <group key={row} position={[0, 1.62 - row * 0.55, 0.15]}>
          <Box position={[0, 0, 0]} size={[0.92, 0.46, 0.12]} color="#111214" roughness={0.4} />
          {Array.from({ length: 5 }, (_, led) => (
            <TelemetryLed
              key={led}
              position={[-0.34 + led * 0.14, 0, 0.08]}
              phase={row * 0.8 + led * 0.35}
            />
          ))}
          <Box position={[0.34, 0, 0.08]} size={[0.08, 0.24, 0.025]} color="#454548" roughness={0.3} metalness={0.55} />
        </group>
      ))}
      <Box position={[0, 2.13, 0.02]} size={[1.3, 0.12, 0.6]} color="#55514c" roughness={0.6} />
    </group>
  );
}

function DeskLamp() {
  return (
    <group position={[-2.65, 0.42, -0.45]}>
      <mesh position={[0, 0.055, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.34, 0.11, 32]} />
        <meshStandardMaterial color="#343436" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[0.13, 0.62, 0]} rotation={[0, 0, -0.24]} castShadow>
        <cylinderGeometry args={[0.045, 0.055, 1.05, 16]} />
        <meshStandardMaterial color="#77736d" roughness={0.35} metalness={0.72} />
      </mesh>
      <mesh position={[0.4, 1.12, 0]} rotation={[0, 0, Math.PI]}>
        <cylinderGeometry args={[0.16, 0.42, 0.36, 32, 1, true]} />
        <meshStandardMaterial color="#d5d0c4" side={THREE.DoubleSide} roughness={0.5} />
      </mesh>
      <mesh position={[0.4, 0.94, 0]}>
        <circleGeometry args={[0.35, 32]} />
        <meshBasicMaterial color="#ffca78" />
      </mesh>
      <pointLight
        position={[0.4, 0.87, 0.1]}
        color="#ffbd72"
        intensity={22}
        distance={4.5}
        decay={2}
        castShadow
        shadow-mapSize={[512, 512]}
        shadow-bias={-0.00015}
      />
    </group>
  );
}

function WorkspaceScene({
  focused,
  onFocus,
  touchMode,
}: {
  focused: FocusTarget | null;
  onFocus: (target: FocusTarget) => void;
  touchMode: boolean;
}) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const deskRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  const desiredPosition = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    if (deskRef.current) {
      deskRef.current.rotation.x = THREE.MathUtils.damp(
        deskRef.current.rotation.x,
        -state.pointer.y * 0.025,
        3.5,
        delta,
      );
      deskRef.current.rotation.y = THREE.MathUtils.damp(
        deskRef.current.rotation.y,
        state.pointer.x * 0.055,
        3.5,
        delta,
      );
    }

    const stop = focused ? focusDetails[focused] : null;
    desiredPosition.set(...(stop?.camera ?? overviewCamera));
    desiredTarget.set(...(stop?.lookAt ?? overviewTarget));
    const ease = 1 - Math.exp(-delta * 2.8);
    camera.position.lerp(desiredPosition, ease);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget, ease);
      controlsRef.current.update();
    } else {
      camera.lookAt(desiredTarget);
    }
  });

  return (
    <>
      <color attach="background" args={["#0b0b0d"]} />
      <fog attach="fog" args={["#0b0b0d", 12, 24]} />
      <ambientLight color="#f4e8d8" intensity={1.15} />
      <directionalLight
        position={[4, 8, 6]}
        color="#fff4e8"
        intensity={2.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      <Box position={[0, -1.35, 0]} size={[20, 0.2, 20]} color="#262527" roughness={0.9} />
      <Box position={[0, 1.4, -2.35]} size={[11, 6, 0.18]} color="#1c1c1e" roughness={0.92} />

      <group ref={deskRef}>
      {/* Desk surface, frame, and legs */}
      <Box position={[0, 0.3, 0]} size={[7.2, 0.2, 3.5]} color="#55463a" roughness={0.45} />
      <Box position={[0, 0.17, 0]} size={[7.05, 0.06, 3.35]} color="#342d28" roughness={0.48} />
      {[-3.15, 3.15].flatMap((x) =>
        [-1.35, 1.35].map((z) => (
          <Box key={`${x}-${z}`} position={[x, -0.5, z]} size={[0.15, 1.55, 0.15]} color="#39393b" roughness={0.38} metalness={0.45} />
        )),
      )}
      <Box position={[0, -0.27, -1.32]} size={[6.3, 0.12, 0.12]} color="#39393b" roughness={0.38} metalness={0.45} />

      {/* Curved ultrawide monitor and floating screen details */}
      <FocusableObject
        id="projects"
        active={focused === "projects"}
        onFocus={onFocus}
        bounds={[3.8, 1.8, 0.4]}
        boundsPosition={[0, 1.9, -0.7]}
      >
        <Box position={[0, 0.55, -0.76]} size={[0.22, 0.3, 0.22]} color="#68635c" roughness={0.35} metalness={0.65} />
        <Box position={[0, 0.42, -0.43]} size={[1.12, 0.08, 0.66]} color="#4d4944" roughness={0.35} metalness={0.55} />
        <MonitorPanel position={[-1.16, 1.9, -0.76]} width={1.18} rotationY={0.1} center={false} />
        <MonitorPanel position={[0, 1.9, -0.68]} width={1.2} rotationY={0} center />
        <MonitorPanel position={[1.16, 1.9, -0.76]} width={1.18} rotationY={-0.1} center={false} />
      </FocusableObject>

      {/* Dual-GPU workstation tower with rotating intake fans */}
      <FocusableObject
        id="stack"
        active={focused === "stack"}
        onFocus={onFocus}
        bounds={[1.3, 1.65, 1.35]}
        boundsPosition={[2.52, 1.05, -0.25]}
      >
        <group position={[2.52, 1.05, -0.25]}>
          <Box position={[0, 0, 0]} size={[1.12, 1.48, 1.18]} color="#26272a" roughness={0.34} metalness={0.58} />
          <Box position={[0, 0, 0.605]} size={[0.94, 1.28, 0.035]} color="#17181a" roughness={0.25} />
          <Fan position={[-0.25, 0.3, 0.64]} />
          <Fan position={[0.25, 0.3, 0.64]} accent="#aaa59c" />
          <Fan position={[0, -0.28, 0.64]} />
          <Box position={[0, -0.57, 0.65]} size={[0.5, 0.035, 0.025]} color="#ff5500" roughness={0.3} />
          <TelemetryLed position={[0.43, 0.58, 0.62]} phase={0.6} />
        </group>
      </FocusableObject>

      {/* Mechanical keyboard */}
      <Keyboard />

      {/* Mug and saucer */}
      <mesh position={[-2.62, 0.49, 1.15]} castShadow>
        <cylinderGeometry args={[0.19, 0.16, 0.34, 24]} />
        <meshStandardMaterial color="#d2cec5" roughness={0.3} />
      </mesh>
      <mesh position={[-2.62, 0.51, 1.15]}>
        <torusGeometry args={[0.17, 0.035, 8, 24]} />
        <meshStandardMaterial color="#d2cec5" roughness={0.3} />
      </mesh>
      <mesh position={[-2.42, 0.51, 1.15]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.12, 0.035, 8, 24]} />
        <meshStandardMaterial color="#d2cec5" roughness={0.3} />
      </mesh>
      <mesh position={[-2.62, 0.68, 1.15]}>
        <circleGeometry args={[0.17, 24]} />
        <meshStandardMaterial color="#29201b" roughness={0.15} />
      </mesh>
      <mesh position={[-2.62, 0.425, 1.15]}>
        <cylinderGeometry args={[0.29, 0.29, 0.045, 32]} />
        <meshStandardMaterial color="#8b8175" roughness={0.35} />
      </mesh>
      <MugSteam />
      <DustMotes />

      {/* Lamp, wall rack, dossier, and comms phone */}
      <DeskLamp />
      <ServerRack />
      <FocusableObject
        id="about"
        active={focused === "about"}
        onFocus={onFocus}
        bounds={[1.05, 0.15, 1.28]}
        boundsPosition={[-0.95, 0.48, 1.4]}
      >
        <group position={[-0.95, 0.44, 1.4]} rotation={[0, 0.12, 0]}>
          <Box position={[0, 0, 0]} size={[0.92, 0.07, 1.18]} color="#e7e0d4" roughness={0.82} />
          <Box position={[0, 0.042, 0]} size={[0.035, 0.012, 1.05]} color="#ff5500" roughness={0.9} />
          <Box position={[-0.12, 0.045, -0.2]} size={[0.52, 0.008, 0.025]} color="#77736d" roughness={0.9} />
          <Box position={[-0.12, 0.045, -0.08]} size={[0.62, 0.008, 0.025]} color="#aaa49b" roughness={0.9} />
          <Box position={[-0.12, 0.045, 0.04]} size={[0.48, 0.008, 0.025]} color="#aaa49b" roughness={0.9} />
        </group>
      </FocusableObject>
      <FocusableObject
        id="contact"
        active={focused === "contact"}
        onFocus={onFocus}
        bounds={[0.58, 0.2, 0.9]}
        boundsPosition={[3.08, 0.5, 1.18]}
      >
        <group position={[3.08, 0.5, 1.18]} rotation={[0, -0.18, 0]}>
          <Box position={[0, 0, 0]} size={[0.46, 0.1, 0.78]} color="#252629" roughness={0.3} metalness={0.45} />
          <Box position={[0, 0.055, 0]} size={[0.38, 0.012, 0.62]} color="#777f80" roughness={0.24} metalness={0.2} />
          <Box position={[0, 0.065, -0.17]} size={[0.22, 0.005, 0.12]} color="#ff5500" roughness={0.3} />
        </group>
      </FocusableObject>

      <Hotspot position={[0, 2.86, -0.7]} number="01" label="Projects" target="projects" onFocus={onFocus} />
      <Hotspot position={[2.52, 1.95, 0.42]} number="02" label="Stack" target="stack" onFocus={onFocus} />
      <Hotspot position={[-0.95, 0.95, 1.4]} number="03" label="About" target="about" onFocus={onFocus} />
      <Hotspot position={[3.08, 1.02, 1.18]} number="04" label="Contact" target="contact" onFocus={onFocus} />
      </group>

      {!touchMode && (
        <OrbitControls
          ref={controlsRef}
          makeDefault
          target={overviewTarget}
          enableDamping
          dampingFactor={0.08}
          minDistance={focused ? 0 : 7}
          maxDistance={focused ? 8 : 13}
          enableRotate={!focused}
          enableZoom={false}
          minPolarAngle={Math.PI * 0.22}
          maxPolarAngle={Math.PI * 0.47}
          maxAzimuthAngle={Math.PI * 0.36}
          minAzimuthAngle={-Math.PI * 0.36}
        />
      )}
    </>
  );
}

function ClassicView() {
  return (
    <div className="lite-illustration absolute inset-0 flex items-center justify-center p-8">
      <div className="w-full max-w-lg border border-line bg-background/85 p-7 backdrop-blur-md sm:p-10">
        <p className="eyebrow text-accent">Workspace / Instance 01</p>
        <h2 className="mt-5 max-w-md font-display text-3xl font-medium leading-tight text-ink sm:text-5xl">
          Intelligence, built to work in the real world.
        </h2>
        <div className="mt-8 grid grid-cols-3 gap-3 border-t border-line pt-5">
          {[
            ["01", "Models"],
            ["02", "Systems"],
            ["03", "Interfaces"],
          ].map(([number, label]) => (
            <div key={number}>
              <span className="font-mono text-xs text-accent">{number}</span>
              <p className="mt-1 text-xs text-muted">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function NeuralArtifact({
  liteView,
  onToggleLiteView,
}: NeuralArtifactProps) {
  const [focused, setFocused] = useState<FocusTarget | null>(null);
  const [touchMode, setTouchMode] = useState(false);
  const selected = focused ? focusDetails[focused] : null;

  useEffect(() => {
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    const updateTouchMode = () => setTouchMode(coarsePointer.matches);
    updateTouchMode();
    coarsePointer.addEventListener("change", updateTouchMode);
    return () => coarsePointer.removeEventListener("change", updateTouchMode);
  }, []);

  return (
    <div className="lab-viewport h-[55vh] min-h-[360px] w-full sm:h-[65vh] sm:min-h-[420px] lg:h-[80vh] lg:min-h-[560px] lg:max-h-[760px]">
      {!liteView && (
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [8.4, 6.2, 10.2], fov: 37 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
        >
          <WorkspaceScene focused={focused} onFocus={setFocused} touchMode={touchMode} />
        </Canvas>
      )}
      {liteView && <ClassicView />}

      <AnimatePresence>
        {selected && (
          <motion.aside
            key={focused}
            className="lab-info-card absolute right-4 top-4 z-20 w-[min(21rem,calc(100%-2rem))] p-5 sm:right-5 sm:top-5 sm:p-6"
            initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 8, filter: "blur(6px)" }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
            aria-live="polite"
          >
            <p className="eyebrow text-accent">Desk focus / {selected.number}</p>
            <h2 className="mt-3 font-display text-xl font-medium tracking-[-0.04em] text-ink">
              {selected.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted">{selected.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                className="focus-ring min-h-11 bg-ink px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.06em] text-background transition-colors hover:bg-accent hover:text-background"
                onClick={() => {
                  scrollTo(selected.section);
                  setFocused(null);
                }}
              >
                Explore section
              </button>
              <button
                type="button"
                className="focus-ring min-h-11 border border-line px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.06em] text-muted transition-colors hover:border-line-strong hover:text-ink"
                onClick={() => setFocused(null)}
              >
                ← Back to Desk Overview
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-3 p-4 sm:flex-row sm:justify-between sm:px-5">
        <p className="text-center font-mono text-[0.65rem] tracking-[0.04em] text-muted sm:text-left">
          {touchMode ? "TAP A NUMBERED PIN TO EXPLORE" : "DRAG TO ORBIT · CLICK OBJECTS TO EXPLORE"}
        </p>
        <div className="lab-hud flex items-center gap-1 p-1">
          <button
            type="button"
            aria-pressed={!liteView}
            onClick={() => liteView && onToggleLiteView()}
            className={`focus-ring min-h-11 px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.05em] transition-colors ${
              !liteView ? "bg-ink text-background" : "text-muted hover:text-ink"
            }`}
          >
            3D Lab View
          </button>
          <button
            type="button"
            aria-pressed={liteView}
            onClick={() => !liteView && onToggleLiteView()}
            className={`focus-ring min-h-11 px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.05em] transition-colors ${
              liteView ? "bg-ink text-background" : "text-muted hover:text-ink"
            }`}
          >
            Classic Editorial View
          </button>
        </div>
      </div>
    </div>
  );
}
