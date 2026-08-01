"use client";

import dynamic from "next/dynamic";
import { StaticLifeCore } from "@/components/effects/static-life-core";

const LifeCore = dynamic(() => import("@/components/effects/life-core"), {
  ssr: false,
  loading: () => <StaticLifeCore />,
});

export function LifeCoreLoader() { return <LifeCore />; }
