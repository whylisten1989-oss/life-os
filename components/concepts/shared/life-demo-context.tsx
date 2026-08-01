"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { aiExamples, conceptTasks, healthSummary } from "@/data/concept-data";

type DemoParse = { type: string; content: string; pending: string[] } | null;
type LifeDemoState = {
  tasks: typeof conceptTasks;
  showAmounts: boolean;
  water: number;
  aiInput: string;
  parse: DemoParse;
  toggleTask: (id: string) => void;
  toggleAmounts: () => void;
  addWater: () => void;
  setAiInput: (value: string) => void;
  submitAi: () => void;
  useExample: (value: string) => void;
};

const LifeDemoContext = createContext<LifeDemoState | null>(null);

function parseDemoInput(value: string): DemoParse {
  const text = value.trim();
  if (!text) return null;
  if (/水|ml/i.test(text)) return { type: "健康 · 饮水", content: text, pending: ["记录时间"] };
  if (/元|支出|午饭/.test(text)) return { type: "财务 · 支出", content: text, pending: ["账户"] };
  if (/睡|起床/.test(text)) return { type: "健康 · 睡眠", content: text, pending: ["睡眠质量"] };
  return { type: "任务", content: text, pending: ["优先级", "所属项目"] };
}

export function LifeDemoProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState(conceptTasks);
  const [showAmounts, setShowAmounts] = useState(true);
  const [water, setWater] = useState(1350);
  const [aiInput, setAiInput] = useState(aiExamples[0]);
  const [parse, setParse] = useState<DemoParse>(null);

  const toggleTask = useCallback((id: string) => {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  }, []);
  const toggleAmounts = useCallback(() => setShowAmounts((value) => !value), []);
  const addWater = useCallback(() => setWater((value) => Math.min(value + 250, healthSummary.waterGoal)), []);
  const submitAi = useCallback(() => setParse(parseDemoInput(aiInput)), [aiInput]);
  const useExample = useCallback((value: string) => { setAiInput(value); setParse(null); }, []);

  const state = useMemo(() => ({
    tasks, showAmounts, water, aiInput, parse,
    toggleTask, toggleAmounts, addWater, setAiInput, submitAi, useExample,
  }), [tasks, showAmounts, water, aiInput, parse, toggleTask, toggleAmounts, addWater, submitAi, useExample]);

  return <LifeDemoContext.Provider value={state}>{children}</LifeDemoContext.Provider>;
}

export function useLifeDemo() {
  const state = useContext(LifeDemoContext);
  if (!state) throw new Error("useLifeDemo must be used inside LifeDemoProvider");
  return state;
}

export function formatMoney(value: number, visible: boolean) {
  return visible ? `¥${value.toLocaleString("zh-CN")}` : "¥ •••••";
}
