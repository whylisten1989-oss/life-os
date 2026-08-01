"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, CircleUserRound } from "lucide-react";
import { LifeDemoProvider } from "./life-demo-context";

export function ConceptFrame({ variant, children }: { variant: "orbit" | "editorial" | "kinetic"; children: React.ReactNode }) {
  return (
    <LifeDemoProvider>
      <motion.main className={`concept-surface concept-${variant}`} initial={false} animate={{ opacity: 1 }}>
        <Link href="/" className="concept-back" aria-label="返回融合原型"><ArrowLeft aria-hidden="true" /><span>融合原型</span></Link>
        <button type="button" className="concept-space" aria-label="切换个人空间"><CircleUserRound aria-hidden="true" /><span>个人空间</span></button>
        {children}
      </motion.main>
    </LifeDemoProvider>
  );
}
