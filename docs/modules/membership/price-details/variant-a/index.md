---
kind: variant
id: membership-price-details-variant-a
module: membership-price-details
variant: A
name: "价格明细 A · Weekly 金币价值"
summary: Weekly 订阅的金币价值明细模态框：付款后到账、7 天每日奖励、Total coins、Nominal coin value、折扣徽标、Legal 与 Got it。
version: 0.1.0
status: draft
example: false
tags: [membership, price-details, modal, weekly]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-price-details-variant-a/preview.png
---

# M5-A · 价格明细 · Variant A

来源为 Ardot 文件 `756907891796515` 节点 `548:4897` 的「金币价值详情」（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/membership-price-details-variant-a/preview.png" alt="Weekly 价格与金币价值明细模态框参考图" />

## Applicable Scenarios
适用于 Weekly 订阅的“Price & coin value details”明细展示：解释付款后立刻到账的金币、7 天每日奖励、总金币与名义价值，并展示折扣徽标与法务说明。6 Months 版本见 `M5-B`。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**。底层为聊天场景：Status Bar 390 × 44、Chat Header 390 × 76（y44）、Chat Bubble 200 × 44（x24/y150、x166/y198、x24/y262）、Home Indicator 390 × 34（y810）；其上为遮罩和 `Modal / Price & Coin Value`：x24 y162、宽 342、高度 hug，`padding 24`，`gap 16`，圆角 24，内容区宽 294。

### 区块与尺寸
| 区块 | 源稿尺寸 / 内容 |
| --- | --- |
| Modal / Header | 294 × 35；标题 `Price & coin value`；关闭图标 24 × 24 |
| Subtitle | `Weekly · $18.99` |
| Row / Added after payment | 294 × 28；左 `Added after payment`，右 `450` |
| Row / 7 daily rewards × 100 | 294 × 28；右 `700` |
| Divider | 294 × 1 |
| Row / Total coins | 294 × 28；右 `1,150` |
| Row / Nominal coin value | 294 × 28；右 `$23.00` |
| Row / Nominal coin value discount | 294 × 28；badge 64 × 20，`17% OFF` |
| Legal | 294 宽；金币价值与法务说明，源稿为多行文本 |
| Primary Button | 294 × 51，`Got it` |

明细行统一结构：标签 190 宽左对齐、值 90 宽右对齐；折扣 badge 圆角 10；分隔线 294 × 1。

### 对齐
模态左右 24，内容区 294（padding 24）；标题与关闭图标分列左右；副标题和 Legal 左对齐；明细行标签左对齐、值右对齐；Got it 通栏居中；徽标在行内右对齐。底层聊天页面不作为模态内容的一部分。

### 间距
模态内 `gap 16`，内边距 24；明细行高 28；分隔线 1；Legal 为多行文本，随行数增高；徽标 20 高。关闭图标与 Header 位于同一顶部区域，源稿 y22 为独立定位。

### 比例
模态宽 = `W − 48`（342），内容宽 = `W − 96`（294）；明细行 294 × 28；badge 64 × 20；按钮高 51。没有确认的百分比 token；模态高度随内容 hug。源稿中金币/法务数值属于业务内容。

### 安全区域
模态左右 24，位于 390 × 844 参考画布内；Status Bar 44 与 Home Indicator 34 是占位值。真实设备需按安全区与可用高度约束模态位置；源稿未展示键盘、横屏、分屏与动态字号。

### 信息层级
标题与关闭 → Weekly 副标题 → 付款后到账 → 7 天每日奖励 → 分隔线 → Total coins → Nominal coin value → 折扣徽标 → Legal → Got it。先展示收入项，再展示总额与名义价值，折扣徽标强调价值差，Legal 和主按钮位于底部。

## 固定规则
- 保持模态 342 宽、24 内边距、16 元素间距、内容 294 宽与底部 Got it。
- 保持明细行标签左/值右的两列结构，以及 Added after payment、每日奖励、Total coins、Nominal coin value、折扣徽标、Legal 的顺序。
- 保留关闭入口、`Weekly · $18.99` 副标题与 Got it。
- 视觉颜色、字体、圆角与徽标样式引用 Flicker 设计规范；当前条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。Weekly 价格、金币数、名义价值、折扣 17% 与 Legal 文案属于目标 App 业务内容。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由源节点 `548:4897` 导出。

## 随屏幕调整
- **坐标与安全区域**：模态左右 24、内容宽度 `W − 96`；Status Bar / Home Indicator 取实际 inset，内容在可用高度内重排；不把源稿 y162 当作固定坐标。
- **尺寸与间距类型**：模态高度 hug、内容 294 宽；明细行高 28、badge 64 × 20、按钮高 51 为源稿固定值；长 Legal 文本换行后增高；无百分比 token。
- **纵向定位**：源稿模态顶部 y162 仅为参考；是否居中或按内容锚定待确认。内容变高时不得越过可用高度。
- **固定组与弹性区**：标题、副标题、明细行、分隔线、徽标、Legal、按钮按顺序组成固定块；模态内部 `gap 16` 保持；背景聊天内容固定于遮罩后。
- **压缩与溢出顺序**：Legal 或翻译变长时先允许换行，再滚动模态内容；不缩小必要文字和触控目标；关闭与 Got it 保持可达（候选）。
- **边界状态**：需验证长文案、动态字号、窄屏、横屏与键盘；加载、错误、选中其它套餐等状态未在源稿中体现。

## Business Preservation
- 保留 `Price & coin value`、`Weekly · $18.99`、`Added after payment`、`7 daily rewards × 100`、`Total coins`、`Nominal coin value`。
- 保留金额 450 / 700 / 1,150 / $23.00 与 `17% OFF` 徽标作为源稿示例；这些是业务值。
- 保留完整 Legal 说明、优惠计算条件与 `Got it` 主操作；法务文案不可随意省略。
- 关闭入口必须保留；从其它套餐进入时的副标题与数值需按业务替换。

## Exceptions
- 本模态内容宽度 294（24 内边距），与底部抽屉 358/342 内容宽度不同。
- 源稿 Legal 文案较长，可能使模态高度超过同屏的 M4-A；展示时需按可用高度处理。
- Header 高度 35，与部分模态的 Header 高度（如 M4-A 的 20）不同；以各自源稿为准。
- 折扣 17% 与金额属于源稿示例，不应固化为通用值。

## References
![Weekly 价格与金币价值明细参考图](/references/membership-price-details-variant-a/preview.png)

## Open Questions
1. 模态纵向锚点（居中/内容锚定）与 Legal 较长时的滚动区域；源稿 y162 不能作为通用规则。
2. Weekly 副标题、450/700/1,150/$23.00/17% OFF 是否为最终业务值；多周组合是否复用同一弹层。
3. Legal 文案完整内容与多语言长度未提供，需要作者确认。
4. 目标设备安全区、键盘、横屏、动态字号与加载/错误状态未提供。
5. 作者/设计师的审核人、日期、证据与 `published` 升格；当前保持 `draft`。
