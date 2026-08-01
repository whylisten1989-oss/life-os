import type { AiDemoParse } from "@/types";

export function parseDemoInput(input: string): AiDemoParse {
  if (/水|ml/i.test(input)) return { type: "健康记录 · 饮水", content: input, pending: ["记录时间", "饮水量确认"] };
  if (/元|支出|午饭|消费/.test(input)) return { type: "财务记录 · 支出", content: input, pending: ["支出账户", "消费分类"] };
  if (/睡|起/.test(input)) return { type: "健康记录 · 睡眠", content: input, pending: ["入睡日期", "清醒次数"] };
  return { type: "任务 · 创建", content: input, pending: ["截止时间", "优先级"] };
}
