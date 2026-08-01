"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Bell,
  Bot,
  Brain,
  ChevronLeft,
  HeartPulse,
  Home,
  Menu,
  Plus,
  Search,
  Settings,
  Sparkles,
  SquareCheckBig,
  WalletCards,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "今日中枢", mobileLabel: "今日", icon: Home },
  { href: "/tasks", label: "任务中心", mobileLabel: "任务", icon: SquareCheckBig },
  { href: "/finance", label: "财务中心", mobileLabel: "财务", icon: WalletCards },
  { href: "/health", label: "健康中心", mobileLabel: "健康", icon: HeartPulse },
  { href: "/knowledge", label: "知识空间", mobileLabel: "更多", icon: Brain },
  { href: "/ai", label: "AI 助手", icon: Bot },
  { href: "/settings", label: "设置", icon: Settings },
];

const pageTitles: Record<string, string> = {
  "/": "今日中枢",
  "/tasks": "任务中心",
  "/finance": "财务中心",
  "/health": "健康中心",
  "/knowledge": "知识空间",
  "/ai": "AI 助手",
  "/settings": "设置",
};

function QuickCreateContent() {
  const actions = [
    { icon: SquareCheckBig, title: "添加任务", detail: "先记下来，稍后再整理" },
    { icon: WalletCards, title: "记录支出", detail: "快速记录一笔演示支出" },
    { icon: HeartPulse, title: "健康记录", detail: "饮水、睡眠或每日状态" },
    { icon: Sparkles, title: "AI 快速输入", detail: "本地演示解析，不会调用模型" },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {actions.map((action) => (
        <button key={action.title} type="button" className="quick-create-option">
          <action.icon aria-hidden="true" />
          <span>
            <strong>{action.title}</strong>
            <small>{action.detail}</small>
          </span>
        </button>
      ))}
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const reduceMotion = useReducedMotion();
  const activePath = pathname === "/" ? "/" : `/${pathname.split("/")[1]}`;
  const title = pageTitles[activePath] ?? "Life OS";

  return (
    <div className="app-ambient min-h-screen">
      <motion.aside
        className={cn("desktop-sidebar", collapsed && "is-collapsed")}
        animate={{ width: collapsed ? 82 : 224 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="brand-row">
          <span className="brand-orbit" aria-hidden="true"><span /></span>
          <AnimatePresence initial={false}>
            {collapsed ? null : (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="brand-name">Life OS</motion.span>
            )}
          </AnimatePresence>
        </div>

        <nav className="sidebar-nav" aria-label="主要导航">
          {navItems.map((item) => {
            const selected = activePath === item.href;
            return (
              <Link key={item.href} href={item.href} className={cn("nav-item", selected && "is-active")} aria-current={selected ? "page" : undefined}>
                {selected ? <motion.span layoutId="desktop-nav-active" className="nav-active-layer" /> : null}
                <item.icon aria-hidden="true" />
                {collapsed ? null : <span>{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <button type="button" className="space-switcher" aria-label="切换空间">
            <Avatar className="size-8"><AvatarFallback>我</AvatarFallback></Avatar>
            {collapsed ? null : <span><strong>个人空间</strong><small>演示数据</small></span>}
          </button>
          <Button variant="ghost" size="icon" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? "展开侧边栏" : "折叠侧边栏"}>
            <ChevronLeft className={cn("transition-transform", collapsed && "rotate-180")} />
          </Button>
        </div>
      </motion.aside>

      <div className={cn("app-main", collapsed && "sidebar-collapsed") }>
        <header className="topbar">
          <div className="mobile-status">
            <span className="brand-orbit" aria-hidden="true"><span /></span>
            <div><strong>{title === "今日中枢" ? "今日" : title}</strong><small>8月2日 周日</small></div>
          </div>
          <div className="desktop-page-title"><strong>{title}</strong><span>2026年8月2日 星期日</span></div>
          <div className="topbar-actions">
            <button type="button" className="search-trigger" aria-label="打开全局搜索"><Search aria-hidden="true" /><span>搜索任务、知识或记录…</span><kbd>⌘ K</kbd></button>
            <Dialog>
              <DialogTrigger asChild><Button className="desktop-create"><Plus data-icon="inline-start" />快速创建</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>快速创建</DialogTitle><DialogDescription>选择一种记录方式。当前内容只保存在演示界面中。</DialogDescription></DialogHeader>
                <QuickCreateContent />
              </DialogContent>
            </Dialog>
            <Button variant="ghost" size="icon" aria-label="站内通知" className="notification-button"><Bell /><span className="notification-dot" /></Button>
            <Avatar className="size-9"><AvatarFallback>WL</AvatarFallback></Avatar>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>

      <nav className="mobile-bottom-nav" aria-label="手机端导航">
        {navItems.slice(0, 2).map((item) => <MobileNavItem key={item.href} item={item} activePath={activePath} />)}
        <Sheet>
          <SheetTrigger asChild><button type="button" className="mobile-create" aria-label="快速创建"><Plus /></button></SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-[28px]">
            <SheetHeader><SheetTitle>快速创建</SheetTitle><SheetDescription>选择一种演示记录方式。</SheetDescription></SheetHeader>
            <div className="px-4 pb-8"><QuickCreateContent /></div>
          </SheetContent>
        </Sheet>
        {navItems.slice(2, 4).map((item) => <MobileNavItem key={item.href} item={item} activePath={activePath} />)}
        <Sheet>
          <SheetTrigger asChild><button type="button" className={cn("mobile-nav-item", ["/knowledge", "/ai", "/settings"].includes(activePath) && "is-active")}><Menu /><span>更多</span></button></SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-[28px]">
            <SheetHeader><SheetTitle>更多空间</SheetTitle><SheetDescription>进入知识、AI 与设置。</SheetDescription></SheetHeader>
            <div className="grid gap-2 px-4 pb-8">
              {navItems.slice(4).map((item) => <Link key={item.href} href={item.href} className="more-nav-link"><item.icon /><span>{item.label}</span></Link>)}
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </div>
  );
}

function MobileNavItem({ item, activePath }: { item: (typeof navItems)[number]; activePath: string }) {
  const selected = activePath === item.href;
  return (
    <Link href={item.href} className={cn("mobile-nav-item", selected && "is-active")} aria-current={selected ? "page" : undefined}>
      <item.icon aria-hidden="true" /><span>{item.mobileLabel ?? item.label}</span>
    </Link>
  );
}
