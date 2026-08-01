"use client";

import dynamic from "next/dynamic";
import { FormEvent, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  Check,
  CircleAlert,
  Clock3,
  Droplets,
  Dumbbell,
  Eye,
  EyeOff,
  MoonStar,
  Send,
  Sparkles,
  TrendingUp,
  WalletCards,
  Zap,
} from "lucide-react";

import { LifeCoreLoader } from "@/components/effects/life-core-loader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { aiExamples, initialTasks } from "@/data/mock-data";
import { parseDemoInput } from "@/lib/ai-demo-parser";
import { cn } from "@/lib/utils";
import type { AiDemoParse, LifeTask } from "@/types";

const TrendCharts = dynamic(() => import("@/components/dashboard/trend-charts"), {
  ssr: false,
  loading: () => <div className="trend-grid"><Skeleton className="h-[250px] rounded-[22px]" /><Skeleton className="h-[250px] rounded-[22px]" /></div>,
});

const statusRank: Record<LifeTask["status"], number> = { todo: 0, waiting: 1, overdue: 2, done: 3 };

export function DashboardPage() {
  const reduceMotion = useReducedMotion();
  const [tasks, setTasks] = useState(initialTasks);
  const [moneyVisible, setMoneyVisible] = useState(true);
  const [water, setWater] = useState(1500);
  const [waterPulse, setWaterPulse] = useState(0);
  const [aiInput, setAiInput] = useState("");
  const [parseResult, setParseResult] = useState<AiDemoParse | null>(null);
  const sortedTasks = useMemo(() => [...tasks].sort((a, b) => statusRank[a.status] - statusRank[b.status]), [tasks]);
  const completed = tasks.filter((task) => task.status === "done").length;

  const toggleTask = (id: string) => {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, status: task.status === "done" ? "todo" : "done" } : task));
  };

  const addWater = () => {
    setWater((value) => Math.min(value + 250, 3000));
    setWaterPulse((value) => value + 1);
  };

  const submitAiDemo = (event: FormEvent) => {
    event.preventDefault();
    const content = aiInput.trim();
    if (!content) return;
    setParseResult(parseDemoInput(content));
  };

  return (
    <motion.div className="dashboard" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.42 }}>
      <section className="greeting-section">
        <div>
          <p className="date-mobile">2026年8月2日 · 星期日</p>
          <h1>早上好，今天先把重要的事做好。</h1>
          <div className="priority-focus"><span><Check /></span><div><small>今天最重要的一件事</small><strong>完成 Life OS V0.1 首页原型</strong></div><ArrowRight /></div>
        </div>
        <div className="weekly-state"><TrendingUp /><span><small>本周整体状态</small><strong>稳步向前</strong></span></div>
      </section>

      <section className="bento-grid" aria-label="今日概览">
        <Card className="task-card dashboard-card">
          <CardHeader><CardTitle>今日任务</CardTitle><CardDescription>{tasks.length} 个任务 · {completed} 已完成</CardDescription><CardAction><Badge variant="outline">{Math.round(completed / tasks.length * 100)}%</Badge></CardAction></CardHeader>
          <CardContent>
            <motion.ul layout className="task-list" aria-live="polite">
              <AnimatePresence initial={false}>
                {sortedTasks.map((task) => (
                  <motion.li key={task.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.28 }} className={cn("task-row", `status-${task.status}`)}>
                    <Checkbox checked={task.status === "done"} onCheckedChange={() => toggleTask(task.id)} aria-label={`${task.status === "done" ? "撤销完成" : "标记完成"}：${task.title}`} />
                    <span className="task-copy"><strong>{task.title}</strong><small>{task.status === "waiting" ? "等待反馈" : task.status === "overdue" ? "已逾期 1 天" : task.time ?? "今天"}</small></span>
                    {task.status === "overdue" ? <CircleAlert className="task-warning" /> : task.status === "waiting" ? <Clock3 className="task-waiting" /> : null}
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          </CardContent>
          <CardFooter><Button variant="ghost" className="w-full">查看全部任务<ArrowRight data-icon="inline-end" /></Button></CardFooter>
        </Card>

        <Card className="core-card dashboard-card">
          <CardHeader><CardTitle><Sparkles />Life Core</CardTitle><CardDescription>点击核心，感受一次柔和回应</CardDescription></CardHeader>
          <CardContent><div className="core-visual"><LifeCoreLoader /></div><div className="core-metrics"><div><strong>68%</strong><span>今日完成度</span></div><div><Zap /><strong>专注而平稳</strong><span>今日整体状态</span></div><div><strong>12 天</strong><span>连续记录</span></div></div></CardContent>
        </Card>

        <Card className="finance-card dashboard-card">
          <CardHeader><CardTitle><WalletCards />财务摘要</CardTitle><CardDescription>本月现金流 · 演示数据</CardDescription><CardAction><Button variant="ghost" size="icon" onClick={() => setMoneyVisible((value) => !value)} aria-label={moneyVisible ? "隐藏金额" : "显示金额"}>{moneyVisible ? <Eye /> : <EyeOff />}</Button></CardAction></CardHeader>
          <CardContent>
            <div className="finance-metrics"><div><span>本月收入</span><strong>{moneyVisible ? "¥18,600" : "••••••"}</strong></div><div><span>本月支出</span><strong>{moneyVisible ? "¥7,860" : "••••••"}</strong></div><div><span>剩余预算</span><strong>{moneyVisible ? "¥10,740" : "••••••"}</strong></div></div>
            <div className="bill-row"><span><CalendarDays />即将到期账单</span><strong>房租 · 8月5日</strong><b>{moneyVisible ? "¥3,200" : "••••"}</b></div>
            <svg className="finance-sparkline" viewBox="0 0 260 48" role="img" aria-label="本月收入总体上升的迷你趋势图"><path d="M2 39 C25 35, 32 22, 50 26 S78 17, 96 20 S126 7, 150 13 S184 8, 205 18 S235 16, 258 9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
          </CardContent>
        </Card>

        <Card className="health-card dashboard-card">
          <CardHeader><CardTitle><HeartHeaderIcon />健康摘要</CardTitle><CardDescription>今天的身体信号</CardDescription></CardHeader>
          <CardContent>
            <div className="health-stats"><div><MoonStar /><span>昨晚睡眠</span><strong>7小时12分</strong></div><div className="water-stat"><Droplets /><span>今日饮水</span><strong>{water}ml</strong><Progress value={Math.min(water / 20, 100)} /></div><div><Dumbbell /><span>本周运动</span><strong>3 次</strong></div><div><Zap /><span>当前精力</span><strong>良好</strong></div></div>
            <div className="water-action"><Button onClick={addWater}><Droplets data-icon="inline-start" />+250ml</Button><AnimatePresence>{waterPulse > 0 ? <motion.span key={waterPulse} initial={{ opacity: 0.5, scale: 0.4 }} animate={{ opacity: 0, scale: 1.7 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0.1 : 0.7 }} /> : null}</AnimatePresence><small>目标 2000ml</small></div>
          </CardContent>
        </Card>

        <Card className="ai-card dashboard-card">
          <CardHeader><CardTitle><Bot />AI 快速输入</CardTitle><CardDescription>先演示理解方式，不连接任何模型。</CardDescription><CardAction><Badge variant="secondary">DeepSeek 未连接</Badge></CardAction></CardHeader>
          <CardContent>
            <div className="ai-examples">{aiExamples.map((example) => <button key={example} type="button" onClick={() => setAiInput(example)}>{example}</button>)}</div>
            <form className="ai-input-row" onSubmit={submitAiDemo}><input value={aiInput} onChange={(event) => setAiInput(event.target.value)} placeholder="快速记录任何事…" aria-label="AI 快速输入内容" /><Button type="submit" size="icon" aria-label="演示解析"><Send /></Button></form>
            <AnimatePresence mode="wait">
              {parseResult ? <motion.div key={parseResult.content} className="parse-card" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: reduceMotion ? 0 : 0.34 }}><div><small>识别类型</small><strong>{parseResult.type}</strong></div><div><small>提取内容</small><strong>{parseResult.content}</strong></div><div><small>待确认字段</small><span>{parseResult.pending.map((field) => <Badge key={field} variant="outline">{field}</Badge>)}</span></div><p>演示模式，尚未接入 DeepSeek</p></motion.div> : <div className="demo-notice"><Bot /><span><strong>演示模式</strong><small>输入不会发送到任何外部服务。</small></span></div>}
            </AnimatePresence>
          </CardContent>
        </Card>
      </section>

      <TrendCharts />
      <p className="demo-footer">Life OS V0.1 · 当前页面全部使用演示数据</p>
    </motion.div>
  );
}

function HeartHeaderIcon() { return <span className="health-header-icon"><Droplets /></span>; }
