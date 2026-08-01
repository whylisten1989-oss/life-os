"use client";

import dynamic from "next/dynamic";
import { OrbitCoreFallback } from "./orbit-core-fallback";

const OrbitCoreCanvas = dynamic(() => import("./orbit-life-core-canvas"), {
  ssr: false,
  loading: () => <OrbitCoreFallback />,
});

export function OrbitLifeCore() {
  return <OrbitCoreCanvas />;
}
