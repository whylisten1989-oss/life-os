# Life OS V0.1 架构

## 技术底座

- Next.js App Router + React + TypeScript
- Tailwind CSS v4 + shadcn/ui 源码组件
- Motion 统一界面动效
- Recharts 轻量趋势图
- Three.js + React Three Fiber + Drei 负责 Life Core

## 分层

- `app/` 只负责路由、元数据和页面组合。
- `components/app-shell/` 管理桌面/手机导航与快速创建面板。
- `components/dashboard/` 管理今日中枢业务组件和本地演示状态。
- `components/effects/` 隔离 3D、WebGL 检测与静态降级。
- `components/ui/` 保存 shadcn 可维护源码。
- `data/mock-data.ts` 是唯一演示数据源；`types/` 提供跨模块契约。

## 性能边界

Life Core 与图表使用动态导入，不进入首屏同步关键路径。3D Canvas 卸载时由 React Three Fiber 释放场景资源；不使用自定义 GLSL 或后期处理。移动端降低 DPR 和粒子数。

## 未来服务边界

AI 输入解析目前由本地纯函数返回演示结构。未来 API 接入应替换服务实现而不是改写展示组件。所有未来实体保留 `spaceId`，以支持个人空间和家庭空间。
