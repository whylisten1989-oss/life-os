# Life OS

Life OS 是一个独立的个人生活管理系统。本仓库当前交付 V0.1 视觉与交互原型，与任何客服 BI 或既有业务系统完全隔离。

## 已包含

- Next.js App Router、React、TypeScript、Tailwind CSS 与 shadcn/ui 技术底座
- 桌面端可折叠侧边栏、顶部栏和手机端独立底部导航
- 不对称 Bento 今日中枢：任务、财务、健康、AI 与趋势
- 动态加载的 3D Life Core、减少动态模式和 WebGL 静态降级
- 任务完成/撤销、金额隐藏、饮水记录和本地 AI 演示解析
- 任务、财务、健康、知识、AI 和设置的视觉框架页面

所有页面数据均为演示数据，不连接数据库、DeepSeek 或任何真实后端。

## 本地运行

```bash
pnpm install
pnpm dev
```

打开 `http://localhost:3000`。

## 质量检查

```bash
pnpm lint
pnpm typecheck
pnpm build
```

产品边界、设计系统、动效规范、架构和后续路线图见 `docs/`。
