"use client";

import { motion, useReducedMotion } from "motion/react";
import { financeTrend, taskTrend } from "@/data/concept-data";

function polylinePoints(values: number[], width: number, height: number, min = 0, max = Math.max(...values)) {
  return values.map((value, index) => {
    const x = (index / Math.max(values.length - 1, 1)) * width;
    const y = height - ((value - min) / Math.max(max - min, 1)) * height;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}

export function TaskBars({ variant }: { variant: "orbit" | "editorial" | "kinetic" }) {
  const reduced = useReducedMotion();
  return (
    <div className={`task-bars task-bars--${variant}`} aria-label="近七天任务完成趋势">
      {taskTrend.map((item, index) => (
        <div key={item.day} className="task-bar-col">
          <span className="task-bar-track"><motion.i initial={{ height: 0 }} animate={{ height: `${Math.round((item.done / item.total) * 100)}%` }} transition={{ delay: reduced ? 0 : index * 0.04, duration: reduced ? 0 : 0.55 }} /></span>
          <b>{item.day}</b>
        </div>
      ))}
    </div>
  );
}

export function FinanceLines({ variant }: { variant: "orbit" | "editorial" | "kinetic" }) {
  const reduced = useReducedMotion();
  const income = polylinePoints(financeTrend.map((item) => item.income), 300, 74, 10, 50);
  const expense = polylinePoints(financeTrend.map((item) => item.expense), 300, 74, 10, 50);
  return (
    <svg className={`finance-lines finance-lines--${variant}`} viewBox="0 0 300 80" role="img" aria-label="本月收支趋势">
      <path d="M0 74H300" className="chart-baseline" />
      <motion.polyline points={income} className="income-line" pathLength="1" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduced ? 0 : 0.9 }} />
      <motion.polyline points={expense} className="expense-line" pathLength="1" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduced ? 0 : 0.9, delay: reduced ? 0 : 0.12 }} />
    </svg>
  );
}
