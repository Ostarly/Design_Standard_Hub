---
kind: variant
id: membership-active-variant-b
module: membership-active
variant: B
name: "已订阅会员 B · 聊天内摘要弹窗"
summary: 聊天场景中的已订阅摘要抽屉：Coins/Premium 分段、4 个权益 tile、Active Subscription 摘要卡、Manage Subscription 与脚注。
version: 0.1.0
status: draft
example: false
tags: [membership, active, sheet, summary]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-active-variant-b/preview.png
---

# M2-B · 已订阅会员 · Variant B

来源为 Ardot 文件 `756907891796515` 节点 `548:4791` 的「已订阅会员底部弹窗」（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/membership-active-variant-b/preview.png" alt="已订阅会员底部弹窗参考图：聊天场景中的钱包分段、权益 tile、Active Subscription 摘要和 Manage Subscription" />

## Applicable Scenarios
适用于聊天/钱包场景中查看已订阅会员摘要：切换 Coins/Premium、查看免费权益、当前订阅状态、管理订阅。整页会员总览见 `M2-A`。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**。底层为聊天页面：Status Bar 390 × 44（y0）、Chat Header 390 × 76（y44）、3 条 Chat Bubble 200 × 44（x24/y150、x166/y198、x24/y262）。其上为遮罩与 `Sheet / Premium Summary`：x0、y380、390 × 464，顶部圆角 24，`padding 16/14/16/34`，`gap 18`；Home Indicator 390 × 34（y810）。

### 区块与尺寸
| 区块 | 源稿尺寸 / 结构 |
| --- | --- |
| Sheet / Handle | 342 × 4（Grabber 36 × 4） |
| 关闭图标 | 24 × 24，位于顶部右侧 |
| Segment / Wallet | 358 × 46，圆角 30；Thumb 178 × 40；Coins / Premium 文本区各 176 × 22 |
| Label | `YOUR PREMIUM · INCLUDED FREE` |
| Benefits / Tiles | 354 × 64，`gap 7`；4 个 84 × 64 tile（`padding 6/6/8/8`、`gap 4`、图标 20 × 20） |
| Card / Active Subscription | 358 宽、高度 hug；`padding 14/12/14/12`、`gap 2`；包含 `YOUR SUBSCRIPTION`、`Premium` + Active 胶囊 56 × 22、`6 Months pass · $139.99` |
| Center / Button / Secondary | 外层 358 × 48；内层按钮 342 × 48（BG 358 × 48）；`Manage Subscription` |
| Footnote | 358 宽；`100 coins are added daily when you open the app.` / `Your subscription is active.` 两行 |

### 对齐
抽屉整宽；正文内容 358 宽、左右 16 内边距，标题/标签/卡片左对齐。tile 内图标与标签居中；Active 胶囊与套餐行右侧对齐；Manage Subscription 居中；脚注居中。关闭图标位于右上，与抽屉标题分列。

### 间距
抽屉纵向 `gap 18`；上内边距 14、下 34、左右 16。tile 横向间距 7，tile 内图标与标签间距 4；Active Subscription 卡内 `gap 2`，左右 padding 14、上下 padding 12；按钮与脚注之间的间距由 Sheet gap 控制。

### 比例
抽屉内容宽 = `W − 32`（源稿 358）；tile 固定 84 × 64；`4 × 84 + 3 × 7 = 357`，与源稿 tiles 容器 354 存在 3 单位差，需确认。Active 胶囊 56 × 22；关闭图标 24 × 24；按钮为固定高度 48，宽度按内容容器。没有确认的百分比 token。

### 安全区域
抽屉贴底，源稿固定在 y380、总高 464；下内边距 34 为 Home Indicator 留出空间。Status Bar / Home Indicator 均为参考画布占位，目标设备需以实际 inset 重排。抽屉的固定高度是否保留需作者确认；源稿未展示键盘、横屏与分屏。

### 信息层级
顶部 handle 与关闭 → Coins/Premium 分段 → `YOUR PREMIUM · INCLUDED FREE` → 4 个权益 tile → Active Subscription 摘要卡 → Manage Subscription → 脚注。当前订阅状态（Active、套餐与周期）是信息重点；Manage Subscription 是底部次级操作。

## 固定规则
- 保持底部抽屉整宽、顶部圆角 24、贴底、底部 padding 34；源稿高度为 464，是否固定待确认。
- 保持分段、权益 tile、Active Subscription 摘要卡、Manage Subscription 与脚注的顺序。
- 保留 Active 胶囊、`YOUR SUBSCRIPTION`、`Premium`、`6 Months pass · $139.99` 与关闭入口。
- 视觉颜色、字体、圆角与组件内部样式引用 Flicker 设计规范；当前条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。订阅周期、价格、当前状态与脚注属于目标 App 业务内容。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由源节点 `548:4791` 导出。

## 随屏幕调整
- **坐标与安全区域**：底部抽屉以底部安全区为锚；Status Bar 与 Home Indicator 取实际 inset；遮罩覆盖底层聊天；内容不进入底部安全区。
- **尺寸与间距类型**：内容宽 `W − 32`；tile 固定 84 × 64、分段 358 × 46、按钮固定高 48；抽屉源稿高度固定 464，改为随内容高度时需重新确认底部锚点。
- **纵向定位**：源稿抽屉顶边 y380、底边贴底；若内容增高，候选为向上增长或内容区滚动，需作者确认；底层聊天保持在遮罩后。
- **固定组与弹性区**：分段、tile 与订阅摘要组内保持固定；抽屉内部垂直间距可压缩（候选）；Manage Subscription 和脚注不被压缩掉。
- **压缩与溢出顺序**：短屏/长文案时先压缩抽屉间距，再滚动内容；不缩小必要文字、图标和按钮；关闭入口与 Manage Subscription 保持可达（候选）。
- **边界状态**：已验证状态仅 Active 与 Added/已订阅示例；过期、取消、加载、失败、无网络、键盘与横屏状态未提供。

## Business Preservation
- 保留 Coins/Premium 分段、`YOUR PREMIUM · INCLUDED FREE` 与 4 个权益 tile（含 `7 Weekly Feed Greetings`、`See who Likes You`、`1 min/day Video Free`、`See who likes you`）。
- 保留 Active Subscription 卡：`YOUR SUBSCRIPTION`、Premium、Active、`6 Months pass · $139.99`。
- 保留 Manage Subscription、脚注 `100 coins are added daily when you open the app. Your subscription is active.` 与关闭图标。
- 权益标签的重复与大小写差异需业务确认，不擅自合并。

## Exceptions
- 权益 tile 容器源稿为 354 宽，与 Sheet 内容 358 及 4×84+3×7=357 的宽度不一致。
- 二次按钮外层 358 × 48、内层 342 × 48、BG 358 × 48，三者宽度不一致，源稿按原样记录。
- 抽屉高度在源稿中固定为 464；M1-B、CP1-B 使用高度 hug，需按作者确认决定是否统一。
- 两个 tile 标签 `See who Likes You` / `See who likes you` 重复；保留源稿，待确认。

## References
![已订阅会员底部弹窗参考图](/references/membership-active-variant-b/preview.png)

## Open Questions
1. 抽屉固定高 464 是否保留；内容增长时的滚动区域与关闭/Manage 可达性。
2. tile 容器 354 与内容 358、4×84+3×7=357 的宽度差，以及按钮 358/342 的宽度差。
3. 两个 `See who likes You` / `See who likes you` tile 是否重复；权益顺序与标签是否为最终业务内容。
4. Coins/Premium 分段点击行为、Tab 当前选中态与 Manage Subscription 的去向；源稿是静态画板。
5. 目标设备安全区、键盘、横屏、动态字号及过期/取消/加载/失败状态未提供。
6. 作者/设计师的审核人、日期、证据与 `published` 升格；当前保持 `draft`。
