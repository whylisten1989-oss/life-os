export type ConceptTask = {
  id: string;
  spaceId: string;
  title: string;
  time: string;
  duration: string;
  category: "work" | "life" | "health";
  completed: boolean;
  waiting?: boolean;
};

export const conceptSpaceId = "personal-primary";

export const conceptTasks: ConceptTask[] = [
  { id: "direction", spaceId: conceptSpaceId, title: "完成 Life OS 视觉方向决策", time: "09:00", duration: "90 min", category: "work", completed: false },
  { id: "structure", spaceId: conceptSpaceId, title: "梳理融合方案的信息架构", time: "11:30", duration: "45 min", category: "work", completed: true },
  { id: "walk", spaceId: conceptSpaceId, title: "午后步行与拉伸", time: "14:00", duration: "30 min", category: "health", completed: false },
  { id: "review", spaceId: conceptSpaceId, title: "整理本周支出与订阅", time: "16:30", duration: "25 min", category: "life", completed: false },
  { id: "reading", spaceId: conceptSpaceId, title: "阅读《设计中的设计》", time: "21:00", duration: "40 min", category: "life", completed: true },
];

export const taskTrend = [
  { day: "一", done: 5, total: 8 },
  { day: "二", done: 7, total: 9 },
  { day: "三", done: 6, total: 8 },
  { day: "四", done: 8, total: 10 },
  { day: "五", done: 7, total: 9 },
  { day: "六", done: 4, total: 6 },
  { day: "日", done: 5, total: 7 },
];

export const financeTrend = [
  { label: "01", income: 28, expense: 18 },
  { label: "05", income: 31, expense: 22 },
  { label: "09", income: 30, expense: 19 },
  { label: "13", income: 36, expense: 25 },
  { label: "17", income: 34, expense: 23 },
  { label: "21", income: 42, expense: 29 },
  { label: "25", income: 39, expense: 26 },
  { label: "29", income: 46, expense: 31 },
];

export const financeSummary = { spaceId: conceptSpaceId, income: 26800, expense: 14350, balance: 12450, budgetLeft: 7650 };
export const healthSummary = { spaceId: conceptSpaceId, sleepHours: 7, sleepMinutes: 26, energy: 82, activityMinutes: 46, steps: 7842, waterGoal: 2000 };

export const aiExamples = [
  "明天下午三点提醒我确认视觉方向",
  "记录午饭支出 32 元",
  "刚刚喝了 250ml 水",
  "昨晚 23:40 入睡，今天 07:10 起床",
];
