"use client";

import { Component, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Group, Points } from "three";
import { StaticLifeCore } from "@/components/effects/static-life-core";

class WebGLErrorBoundary extends Component<{ children: React.ReactNode; fallback: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    return Boolean(context);
  } catch {
    return false;
  }
}

const subscribeHydration = () => () => undefined;
const getHydratedSnapshot = () => true;
const getServerSnapshot = () => false;

function subscribeMobile(callback: () => void) {
  const media = window.matchMedia("(max-width: 767px)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function CoreScene({ reduced, mobile }: { reduced: boolean; mobile: boolean }) {
  const groupRef = useRef<Group>(null);
  const pointsRef = useRef<Points>(null);
  const particleCount = mobile ? 26 : 58;
  const positions = useMemo(() => {
    const values = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 1.65 + ((i * 17) % 9) * 0.035;
      values[i * 3] = Math.cos(angle) * radius;
      values[i * 3 + 1] = (((i * 29) % 17) / 17 - 0.5) * 1.15;
      values[i * 3 + 2] = Math.sin(angle) * radius * 0.62;
    }
    return values;
  }, [particleCount]);

  useFrame((state, delta) => {
    if (reduced) return;
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x = state.pointer.y * 0.07;
      groupRef.current.rotation.z = -state.pointer.x * 0.04;
    }
    if (pointsRef.current) pointsRef.current.rotation.y -= delta * 0.045;
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 2.5, 3]} color="#78eaff" intensity={22} distance={7} />
      <pointLight position={[-3, -2, 2]} color="#7c62ff" intensity={18} distance={6} />
      <Float speed={reduced ? 0 : 1.1} rotationIntensity={reduced ? 0 : 0.12} floatIntensity={reduced ? 0 : 0.22}>
        <group ref={groupRef}>
          <mesh>
            <icosahedronGeometry args={[1.2, 8]} />
            <MeshDistortMaterial color="#6b73ff" roughness={0.18} metalness={0.25} distort={reduced ? 0.05 : 0.22} speed={reduced ? 0 : 1.15} transparent opacity={0.82} />
          </mesh>
          <mesh scale={1.06}>
            <sphereGeometry args={[1.2, 48, 48]} />
            <meshBasicMaterial color="#54dcff" wireframe transparent opacity={0.065} />
          </mesh>
        </group>
      </Float>
      <points ref={pointsRef}>
        <bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /></bufferGeometry>
        <pointsMaterial color="#7ee9ff" size={mobile ? 0.025 : 0.032} transparent opacity={0.68} sizeAttenuation />
      </points>
      <mesh rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[1.72, 0.006, 8, 100]} />
        <meshBasicMaterial color="#5e78ff" transparent opacity={0.42} />
      </mesh>
    </>
  );
}

export default function LifeCore() {
  const reduceMotion = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribeHydration, getHydratedSnapshot, getServerSnapshot);
  const mobile = useSyncExternalStore(subscribeMobile, getMobileSnapshot, getServerSnapshot);
  const webgl = useMemo(() => hydrated ? canUseWebGL() : null, [hydrated]);
  const [ripple, setRipple] = useState(0);

  if (webgl !== true) return <StaticLifeCore compact={mobile} />;

  return (
    <button type="button" className="life-core-canvas" onClick={() => setRipple((value) => value + 1)} aria-label="激活 Life Core 柔和波纹">
      <WebGLErrorBoundary fallback={<StaticLifeCore compact={mobile} />}>
        <Canvas dpr={mobile ? [1, 1.25] : [1, 1.6]} camera={{ position: [0, 0, 4.8], fov: 42 }} gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}>
          <CoreScene reduced={Boolean(reduceMotion)} mobile={mobile} />
        </Canvas>
      </WebGLErrorBoundary>
      <AnimatePresence>{ripple > 0 ? <motion.span key={ripple} className="core-ripple" initial={{ opacity: 0.55, scale: 0.42 }} animate={{ opacity: 0, scale: 1.45 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.1 : 0.9 }} /> : null}</AnimatePresence>
    </button>
  );
}
