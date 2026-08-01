"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity, ArrowUpRight, Bot, Check, CircleDollarSign, Eye, EyeOff,
  Footprints, HeartPulse, Home, ListChecks, Moon, Send, Sparkles, WalletCards,
} from "lucide-react";
import { OrbitLifeCore } from "@/components/effects/orbit-life-core";
import { aiExamples, financeSummary, healthSummary } from "@/data/concept-data";
import { ConceptFrame } from "../shared/concept-frame";
import { FinanceLines, TaskBars } from "../shared/mini-charts";
import { formatMoney, useLifeDemo } from "../shared/life-demo-context";

const nav = [
  { label: "轨道", icon: Home },
  { label: "任务", icon: ListChecks },
  { label: "财务", icon: WalletCards },
  { label: "健康", icon: HeartPulse },
  { label: "AI", icon: Sparkles },
];

export function OrbitPage() {
  return (
    <ConceptFrame variant="orbit">
      <OrbitContent />
    </ConceptFrame>
  );
}

function OrbitContent() {
  const state = useLifeDemo();
  const reduced = Boolean(useReducedMotion());
  const completed = state.tasks.filter((task) => task.completed).length;

  return (
    <>
      <aside className="orbit-rail" aria-label="Orbit 导航">
        <div className="orbit-mark"><span /><b>Life OS</b><small>生命轨道</small></div>
        <nav>
          {nav.map((item, index) => (
            <button key={item.label} type="button" className={index === 0 ? "active" : ""}>
              <item.icon aria-hidden="true" /><span>{item.label}</span>
            </button>
          ))}
        </nav>
        <span className="orbit-rail-progress">72</span>
      </aside>

      <header className="orbit-header">
        <div>
          <p>周日 · 8月2日</p>
          <h1>早上好，戴玄</h1>
        </div>
        <button type="button" className="orbit-priority">
          <span>今天最重要的一件事</span>
          <strong>完成 Life OS 视觉方向决策</strong>
          <ArrowUpRight aria-hidden="true" />
        </button>
      </header>

      <section className="orbit-stage">
        <div className="orbit-system-map">
          <div className="orbit-path orbit-path-one" />
          <div className="orbit-path orbit-path-two" />
          <div className="orbit-path orbit-path-three" />

          <motion.div className="orbit-core-wrap" initial={false} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : 0.85 }}>
            <OrbitLifeCore />
            <div className="orbit-core-caption"><strong>Life Core</strong><span>整体状态 · 稳定向前</span></div>
          </motion.div>

          <SystemNode className="orbit-node-task" icon={Check} title="任务" detail={`${completed} / ${state.tasks.length} 完成`} />
          <SystemNode className="orbit-node-finance" icon={CircleDollarSign} title="财务" detail={formatMoney(financeSummary.balance, state.showAmounts)} />
          <SystemNode className="orbit-node-health" icon={HeartPulse} title="健康" detail={`精力 ${healthSummary.energy}`} />

          <div className="orbit-reading orbit-reading-task"><small>今日完成</small><strong>{Math.round((completed / state.tasks.length) * 100)}%</strong><span>专注时长 3.2h</span></div>
          <div className="orbit-reading orbit-reading-finance"><small>预算剩余</small><strong>{formatMoney(financeSummary.budgetLeft, state.showAmounts)}</strong><span>执行率 68%</span></div>
          <div className="orbit-reading orbit-reading-health"><small>饮水</small><strong>{state.water}<em> ml</em></strong><span>连续记录 12 天</span></div>
        </div>

        <div className="orbit-task-plane">
          <div className="orbit-plane-title"><span>任务轨道</span><b>{completed}/{state.tasks.length}</b></div>
          <motion.div layout className="orbit-task-list">
            {state.tasks.map((task) => (
              <motion.button
                layout
                key={task.id}
                type="button"
                className={task.completed ? "is-done" : ""}
                onClick={() => state.toggleTask(task.id)}
              >
                <i>{task.completed ? <Check /> : null}</i>
                <span><strong>{task.title}</strong><small>{task.time} · {task.duration}</small></span>
              </motion.button>
            ))}
          </motion.div>
        </div>

        <article className="orbit-trend-plane">
          <header><span>任务趋势 / 近 7 天</span><strong>72%</strong></header>
          <TaskBars variant="orbit" />
        </article>
      </section>

      <section className="orbit-instruments">
        <article className="orbit-finance-instrument">
          <header>
            <span>资金流 / 本月</span>
            <button type="button" onClick={state.toggleAmounts} aria-label={state.showAmounts ? "隐藏金额" : "显示金额"}>
              {state.showAmounts ? <Eye /> : <EyeOff />}
            </button>
          </header>
          <div className="fund-flow-layout">
            <div className="fund-flow-summary">
              <small>结余</small>
              <strong>{formatMoney(financeSummary.balance, state.showAmounts)}</strong>
              <span className="flow-positive">收入 {formatMoney(financeSummary.income, state.showAmounts)}</span>
              <span className="flow-negative">支出 {formatMoney(financeSummary.expense, state.showAmounts)}</span>
            </div>
            <div className="fund-flow-rail" aria-label="资金流动刻度">
              <i className="fund-track" />
              {[
                ["项目回款", "+8,800", "positive"],
                ["餐饮", "-48", "negative"],
                ["地铁", "-120", "negative"],
                ["超市", "-268", "negative"],
                ["副业收入", "+6,000", "positive"],
                ["订阅", "-198", "negative"],
                ["外卖", "-68", "negative"],
              ].map(([label, amount, tone], index) => (
                <motion.span key={label} className={`fund-node ${tone}`} style={{ left: `${8 + index * 14}%` }} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: reduced ? 0 : index * 0.07 }}>
                  <b>{label}</b><i /><em>{amount}</em>
                </motion.span>
              ))}
              <motion.span className="fund-pulse" animate={{ left: ["5%", "92%"], opacity: [0, 1, 1, 0] }} transition={{ duration: reduced ? 0 : 3.8, repeat: Infinity, ease: "linear" }} />
            </div>
          </div>
          <div className="fund-flow-footer"><span>预算执行率 <b>68%</b></span><i><motion.span initial={{ width: 0 }} animate={{ width: "68%" }} /></i></div>
        </article>

        <article className="orbit-health-instrument">
          <header><span>身体信号 / 07:30</span><Activity /></header>
          <div className="body-signal-grid">
            <div className="sleep-signal">
              <div><Moon /><span><small>睡眠评分</small><strong>82</strong></span></div>
              <svg viewBox="0 0 180 54" role="img" aria-label="昨夜睡眠曲线">
                <motion.path d="M2 10 C18 10 14 42 30 42 S42 12 58 12 S68 44 84 44 S97 30 108 30 S119 46 134 46 S143 8 178 8" pathLength="1" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />
              </svg>
              <small>23:40　　　　　　07:10</small>
            </div>
            <div className="water-signal">
              <span><small>饮水</small><strong>{state.water}<em> / 2000 ml</em></strong></span>
              <button type="button" onClick={state.addWater} aria-label="增加 250 毫升饮水">
                <i className="water-vessel"><motion.b animate={{ height: `${(state.water / healthSummary.waterGoal) * 100}%` }} /></i>
                <small>+250ml</small>
              </button>
            </div>
            <div className="activity-signal">
              <div className="activity-ring" style={{ "--activity": "78%" } as React.CSSProperties}><span><strong>632</strong><small>kcal</small></span></div>
              <p><Footprints /><span><strong>{healthSummary.steps.toLocaleString()}</strong><small>步数</small></span></p>
              <p><Activity /><span><strong>{healthSummary.activityMinutes} min</strong><small>中高强度</small></span></p>
            </div>
          </div>
        </article>

      </section>

      <section className="orbit-bottom-trends">
        <article><span>收入趋势 / 本月</span><strong>{formatMoney(financeSummary.income, state.showAmounts)}</strong><FinanceLines variant="orbit" /></article>
        <article><span>支出趋势 / 本月</span><strong>{formatMoney(financeSummary.expense, state.showAmounts)}</strong><FinanceLines variant="kinetic" /></article>
      </section>

      <section className="orbit-command">
        <div className="orbit-command-label"><Bot /><span><small>AI 快速记录</small><strong>把生活语言转成待确认动作</strong></span></div>
        <form onSubmit={(event) => { event.preventDefault(); state.submitAi(); }}>
          <input value={state.aiInput} onChange={(event) => state.setAiInput(event.target.value)} aria-label="AI 演示输入" />
          <button type="submit" aria-label="解析演示输入"><Send /></button>
        </form>
        <div className="orbit-examples">
          {aiExamples.slice(0, 3).map((example) => <button key={example} type="button" onClick={() => state.useExample(example)}>{example}</button>)}
        </div>
        <AnimatePresence mode="wait">
          {state.parse ? (
            <motion.div className="orbit-parse" key={state.parse.content} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <span>{state.parse.type}</span><strong>{state.parse.content}</strong><small>待确认：{state.parse.pending.join("、")} · 演示模式，未连接模型</small>
            </motion.div>
          ) : <p className="orbit-demo-note">演示模式 · 不会发送到外部服务</p>}
        </AnimatePresence>
      </section>

      <nav className="orbit-mobile-nav" aria-label="Orbit 手机导航">
        {nav.slice(0, 4).map((item, index) => <button key={item.label} type="button" className={index === 0 ? "active" : ""}><item.icon /><span>{item.label}</span></button>)}
      </nav>
    </>
  );
}

function SystemNode({ className, icon: Icon, title, detail }: { className: string; icon: typeof Check; title: string; detail: string }) {
  return (
    <motion.div className={`orbit-system-node ${className}`} animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
      <i><Icon /></i><span><strong>{title}</strong><small>{detail}</small></span>
    </motion.div>
  );
}
