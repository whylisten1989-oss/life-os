import type { Metadata } from "next";
import { RootSurface } from "@/components/app-shell/root-surface";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

export const metadata: Metadata = {
  title: "Life OS · Live Index",
  description: "Life OS 生命轨道与动态生活仪器融合概念",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body><TooltipProvider><RootSurface>{children}</RootSurface></TooltipProvider></body>
    </html>
  );
}
