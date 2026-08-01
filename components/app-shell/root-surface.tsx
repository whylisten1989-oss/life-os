"use client";

import { usePathname } from "next/navigation";
import { AppShell } from "./app-shell";

export function RootSurface({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/" || pathname.startsWith("/concepts")) return children;
  return <AppShell>{children}</AppShell>;
}
