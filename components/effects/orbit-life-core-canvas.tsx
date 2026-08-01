"use client";

import { Component, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial, MeshTransmissionMaterial } from "@react-three/drei";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Group } from "three";
import { OrbitCoreFallback } from "./orbit-core-fallback";

class CoreBoundary extends Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <OrbitCoreFallback /> : this.props.children; }
}

function canUseWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const hydrationSubscribe = () => () => undefined;
const hydratedClient = () => true;
const serverSnapshot = () => false;

function subscribeMobile(callback: () => void) {
  const query = window.matchMedia("(max-width: 720px)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
const getMobile = () => window.matchMedia("(max-width: 720px)").matches;

function CoreScene({ reduced }: { reduced: boolean }) {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y += delta * 0.09;
    group.current.rotation.x = state.pointer.y * 0.055;
    group.current.rotation.z = -state.pointer.x * 0.045;
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[2.6, 2.1, 3]} color="#f6d08b" intensity={22} distance={8} />
      <pointLight position={[-2.8, -1.3, 2]} color="#70e7ff" intensity={18} distance={7} />
      <Environment resolution={64}>
        <Lightformer form="ring" intensity={4} color="#d9f4ff" scale={3} position={[0, 1.5, -4]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={3} color="#ffbf69" scale={[2, 4, 1]} position={[-3, 0, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={2} color="#6be6f2" scale={[2, 3, 1]} position={[3, -1, 1]} rotation-y={-Math.PI / 2} />
      </Environment>
      <group ref={group}>
        <Float speed={reduced ? 0 : 0.75} floatIntensity={reduced ? 0 : 0.13} rotationIntensity={0}>
          <pointLight position={[0, 0, 0.2]} color="#ffb348" intensity={10} distance={4.5} />
          <mesh scale={1.08}>
            <sphereGeometry args={[1.36, 64, 64]} />
            <MeshTransmissionMaterial
              thickness={0.12}
              roughness={0.04}
              transmission={0.98}
              chromaticAberration={0.035}
              anisotropy={0.12}
              distortion={reduced ? 0 : 0.055}
              distortionScale={0.16}
              temporalDistortion={reduced ? 0 : 0.045}
              color="#e2f6fb"
              attenuationColor="#b9ecf7"
              attenuationDistance={5}
              samples={4}
              resolution={mobileResolution()}
              transparent
              opacity={0.42}
              depthWrite={false}
            />
          </mesh>
          <mesh scale={0.56}>
            <icosahedronGeometry args={[1.2, 6]} />
            <MeshDistortMaterial
              color="#a64e17"
              emissive="#e97518"
              emissiveIntensity={0.8}
              roughness={0.42}
              metalness={0.12}
              distort={reduced ? 0.06 : 0.24}
              speed={reduced ? 0 : 1.05}
            />
          </mesh>
          <mesh scale={0.2}>
            <sphereGeometry args={[1.1, 32, 32]} />
            <meshBasicMaterial color="#ffe4a8" toneMapped={false} />
          </mesh>
          <mesh scale={0.56} rotation={[1.08, 0.22, -0.18]}>
            <torusGeometry args={[1.02, 0.014, 8, 120]} />
            <meshBasicMaterial color="#ffd08a" transparent opacity={0.72} toneMapped={false} />
          </mesh>
          <mesh scale={0.5} rotation={[0.45, 1.12, 0.38]}>
            <torusGeometry args={[1.02, 0.01, 8, 120]} />
            <meshBasicMaterial color="#71dbed" transparent opacity={0.42} toneMapped={false} />
          </mesh>
        </Float>
        <mesh rotation={[1.18, 0.1, -0.15]}>
          <torusGeometry args={[1.72, 0.009, 8, 140]} />
          <meshBasicMaterial color="#78dff5" transparent opacity={0.46} />
        </mesh>
        <mesh rotation={[1.48, 0.25, 0.5]}>
          <torusGeometry args={[1.92, 0.006, 8, 140]} />
          <meshBasicMaterial color="#9a7cf4" transparent opacity={0.28} />
        </mesh>
      </group>
    </>
  );
}

function mobileResolution() {
  return typeof window !== "undefined" && window.matchMedia("(max-width: 720px)").matches ? 96 : 160;
}

export default function OrbitCoreCanvas() {
  const reduced = Boolean(useReducedMotion());
  const hydrated = useSyncExternalStore(hydrationSubscribe, hydratedClient, serverSnapshot);
  const mobile = useSyncExternalStore(subscribeMobile, getMobile, serverSnapshot);
  const webgl = useMemo(() => hydrated ? canUseWebGL() : null, [hydrated]);
  const [pulse, setPulse] = useState(0);

  if (webgl !== true) return <OrbitCoreFallback />;

  return (
    <button className="orbit-core-button" type="button" onClick={() => setPulse((value) => value + 1)} aria-label="激活 Life Core 状态波纹">
      <CoreBoundary>
        <Canvas frameloop={reduced ? "demand" : "always"} dpr={mobile ? [1, 1.15] : [1, 1.45]} camera={{ position: [0, 0, 5.2], fov: 39 }} gl={{ alpha: true, antialias: !mobile, powerPreference: "high-performance" }}>
          <CoreScene reduced={reduced} />
        </Canvas>
      </CoreBoundary>
      <AnimatePresence>
        {pulse ? <motion.span key={pulse} className="orbit-core-pulse" initial={{ opacity: 0.65, scale: 0.5 }} animate={{ opacity: 0, scale: 1.4 }} transition={{ duration: reduced ? 0 : 0.9 }} /> : null}
      </AnimatePresence>
    </button>
  );
}
