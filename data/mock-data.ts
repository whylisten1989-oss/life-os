import type { FeatureSection, LifeTask, SpaceRef, TrendPoint } from "@/types";

export const currentSpace: SpaceRef = {
  id: "space-personal-demo",
  name: "个人空间",
  kind: "personal",
};

export const initialTasks: LifeTask[] = [
  { id: "task-1", spaceId: currentSpace.id, title: "完成 Life OS V0.1 首页原型", status: "todo", priority: "high", time: "14:00" },
  { id: "task-2", spaceId: currentSpace.id, title: "整理并清晰描述知识库结构", status: "todo", priority: "medium", time: "16:30" },
  { id: "task-3", spaceId: currentSpace.id, title: "回复产品评审邮件", status: "done", priority: "medium", time: "09:30" },
  { id: "task-4", spaceId: currentSpace.id, title: "等待设计稿评审反馈", status: "waiting", priority: "low" },
  { id: "task-5", spaceId: currentSpace.id, title: "提交健身计划周报", status: "overdue", priority: "high" },
];

export const taskTrend: TrendPoint[] = [
  { label: "周一", primary: 48 }, { label: "周二", primary: 64 }, { label: "周三", primary: 76 },
  { label: "周四", primary: 58 }, { label: "周五", primary: 82 }, { label: "周六", primary: 72 }, { label: "今天", primary: 68 },
];

export const financeTrend: TrendPoint[] = [
  { label: "1日", primary: 2.4, secondary: 0.8 }, { label: "6日", primary: 5.1, secondary: 2.2 },
  { label: "11日", primary: 8.3, secondary: 3.5 }, { label: "16日", primary: 10.8, secondary: 5.2 },
  { label: "21日", primary: 13.2, secondary: 6.1 }, { label: "26日", primary: 15.8, secondary: 7.2 },
  { label: "31日", primary: 18.6, secondary: 7.86 },
];

export const aiExamples = [
  "创建一个明天完成的任务",
  "记录今天午饭支出 32 元",
  "刚刚喝了 500ml 水",
  "昨晚 1 点睡，今天 8 点起",
];

export const featurePages: Record<string, { title: string; description: string; sections: FeatureSection[] }> = {
  tasks: { title: "任务中心", description: "把承诺收进可靠的系统，保持今天足够清晰。", sections: [
    { title: "今日", description: "聚焦当前真正需要推进的事项", value: "5 项" }, { title: "收集箱", description: "尚未整理的快速记录", value: "3 项" },
    { title: "项目", description: "按目标组织长期行动", value: "4 个" }, { title: "看板", description: "观察工作在不同阶段流动", status: "框架" },
    { title: "日历", description: "将任务放回真实时间", status: "框架" }, { title: "等待中", description: "需要他人反馈或外部条件", value: "1 项" },
    { title: "已完成", description: "回顾持续发生的进展", value: "18 项" },
  ] },
  finance: { title: "财务中心", description: "用低压力的方式理解现金流和未来计划。", sections: [
    { title: "财务总览", description: "本月收支、预算与净流动", value: "¥10,740" }, { title: "账户", description: "现金、银行卡和其他账户", value: "4 个" },
    { title: "收支记录", description: "按时间查看每一笔变化", value: "32 笔" }, { title: "预算", description: "为重要类别保留边界", status: "64%" },
    { title: "固定支出", description: "房租与长期固定承诺", value: "3 项" }, { title: "订阅", description: "持续性数字服务支出", value: "6 项" },
    { title: "信用卡与还款", description: "账单日与还款提醒", status: "8月5日" }, { title: "储蓄目标", description: "把未来目标拆成可见进度", status: "42%" },
    { title: "大额消费计划", description: "在决定前看见长期影响", value: "2 项" },
  ] },
  health: { title: "健康中心", description: "记录身体信号，而不是追逐更多数字。", sections: [
    { title: "健康总览", description: "睡眠、饮水、运动与精力", status: "良好" }, { title: "睡眠", description: "昨晚睡眠 7 小时 12 分", value: "7h12m" },
    { title: "饮水", description: "今天已记录 1500ml", status: "75%" }, { title: "运动", description: "本周完成三次训练", value: "3 次" },
    { title: "每日状态", description: "精力、情绪与身体感受", status: "平稳" }, { title: "趋势", description: "观察变化，不制造压力", status: "7 天" },
  ] },
  knowledge: { title: "知识空间", description: "让值得留下的内容重新变得可找到。", sections: [
    { title: "搜索知识", description: "搜索标题、正文与标签", status: "演示" }, { title: "工作与项目", description: "项目记录、决策和复盘", value: "12 篇" },
    { title: "生活与兴趣", description: "阅读、旅行与个人观察", value: "8 篇" }, { title: "最近知识", description: "目前没有最近编辑的内容", status: "空状态" },
    { title: "标签", description: "设计、健康、财务、阅读", value: "4 个" }, { title: "Obsidian 连接", description: "暂未启用同步", status: "未启用" },
    { title: "Markdown 导入", description: "导入入口占位", status: "占位" }, { title: "AI 检索", description: "模型未连接，仅保留入口", status: "未连接" },
  ] },
  ai: { title: "AI 助手", description: "把自然语言转成待确认的行动，不越过你的决定。", sections: [
    { title: "对话区域", description: "输入任务、支出、健康记录或问题", status: "演示模式" }, { title: "快捷指令", description: "创建任务、记录支出、记录饮水", value: "4 条" },
    { title: "操作确认", description: "执行前显示识别类型和待确认字段", status: "需要确认" }, { title: "最近操作", description: "本地演示记录，不会发送到外部", value: "3 条" },
    { title: "DeepSeek", description: "尚未连接任何模型服务", status: "未连接" },
  ] },
  settings: { title: "设置", description: "管理界面偏好与未来空间能力。", sections: [
    { title: "个人空间", description: "当前使用的演示空间", status: "当前" }, { title: "家庭空间", description: "数据结构预留，当前未启用", status: "预留" },
    { title: "减少动态效果", description: "跟随系统 prefers-reduced-motion", status: "自动" }, { title: "数据连接", description: "V0.1 不连接真实数据", status: "演示模式" },
  ] },
};
