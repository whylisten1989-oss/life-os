import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell/app-shell";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

export const metadata: Metadata = {
  title: "Life OS · 今日中枢",
  description: "Life OS V0.1 个人生活管理视觉与交互原型",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className="dark">
      <body><TooltipProvider><AppShell>{children}</AppShell></TooltipProvider></body>
    </html>
  );
}
