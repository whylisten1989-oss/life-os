# Life OS 设计系统

## 视觉原则

设计语言结合 Apple 的材质细腻度、Linear 的信息效率和克制的未来空间感。深蓝黑代替纯黑，环境光只用于建立层级，不形成满屏霓虹。布局采用大小不一的不对称 Bento 结构。

## 令牌

全局令牌定义于 `app/globals.css`：

- 页面：`--page-background`、`--page-max-width`
- 表面：`--card-background`、`--overlay-background`
- 文字：`--text-primary`、`--text-secondary`、`--text-muted`
- 语义色：`--accent-primary`、`--accent-finance`、`--accent-health`、`--accent-warning`
- 结构：`--border-subtle`、`--shadow-card`、`--radius-card`

## 组件规范

- 卡片使用 1px 低对比边框、轻透明背景和柔和长阴影；内容对比度优先于玻璃效果。
- 主卡片圆角 22px，小控件 10–14px；桌面间距以 8px 基线递增。
- 导航和操作图标统一使用 Lucide，默认 1.75px 视觉笔画。
- 数字使用等宽数字特性；金额、百分比和健康读数优先于辅助标签。
- 触控目标不小于 44px，焦点环清晰可见。

## 响应式原则

桌面使用固定可折叠侧边栏和顶部栏；手机使用简化顶部状态栏、纵向节奏和底部导航。手机不保留桌面悬停位移，也不强行维持桌面网格。
