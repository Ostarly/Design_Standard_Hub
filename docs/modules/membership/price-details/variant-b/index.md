---
kind: variant
id: membership-price-details-variant-b
module: membership-price-details
variant: B
name: "价格明细 B · 6 Months 金币价值"
summary: 6 Months 订阅的金币价值明细模态框：付款后到账、180 天每日奖励、Total coins、名义价值、金币价值折扣与订阅价格折扣、Legal 与 Got it。
version: 0.1.0
status: draft
example: false
tags: [membership, price-details, modal, six-months]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-price-details-variant-b/preview.png
---

# M5-B · 价格明细 · Variant B

来源为 Ardot 文件 `756907891796515` 节点 `548:4980` 的「金币价值详情-2」（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/membership-price-details-variant-b/preview.png" alt="6 Months 价格与金币价值明细模态框参考图" />

## Applicable Scenarios
适用于 6 Months 订阅的“Price & coin value details”明细展示：解释付款后到账、180 天每日奖励、总金币、名义价值、金币价值折扣与订阅价格折扣，并展示法务说明。Weekly 版本见 `M5-A`。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**。底层为会员订阅页面：Status Bar 390 × 44、Header / Modal 390 × 52（y44，Type=Close）、`BG / Subscribe` x16 y112 宽 358（含 PREMIUM PASS、标题、正文、Pass Value 卡与 354 × 126 套餐行）、Footer / Restore 在 y794、Home Indicator 390 × 34（y810）；其上为遮罩和 `Modal / Price Details`：x24 y111、宽 342、高度 hug，`padding 24`，`gap 16`，圆角 24，内容区宽 294。

### 区块与尺寸
| 区块 | 源稿尺寸 / 内容 |
| --- | --- |
| Modal / Header | 294 × 35；标题 `Price & coin value`；关闭图标 24 × 24 |
| Subtitle | `6 Months · $139.99` |
| Row / Added after payment | 294 × 28；右 `1,000` |
| Row / 180 daily rewards × 100 | 294 × 28；右 `18,000` |
| Divider | 294 × 1 |
| Row / Total coins | 294 × 28；右 `19,000` |
| Row / Nominal coin value | 294 × 28；右 `$380.00` |
| Row / Nominal coin value discount | 294 × 28；badge 64 × 20，`63% OFF` |
| Row / 180 days at weekly daily rate | 294 × 28；右 `$488.31` |
| Row / Subscription price discount | 294 × 28；badge 64 × 20，`71% OFF` |
| Legal | 294 宽；源稿为多行法务文案 |
| Primary Button | 294 × 51，`Got it` |

明细行统一结构：标签 190 宽左对齐、值 90 宽右对齐；分隔线 294 × 1；折扣 badge 圆角 10。

### 对齐
模态左右 24，内容区 294；标题与关闭分列左右；副标题与 Legal 左对齐；明细行标签左/值右；Got it 通栏居中；折扣徽标在行内右对齐。底层会员页面的标题、Pass Value 卡和套餐行只作为遮罩后的上下文。

### 间距
模态内 `gap 16`，内边距 24；明细行高 28；分隔线 1；折扣 badge 高 20；Legal 随行数增高。Modal Header 的关闭图标与标题位于同一顶部区域，源稿关闭图标在 (294,22)。

### 比例
模态宽 = `W − 48`（342），内容宽 = `W − 96`（294）；明细行 294 × 28；badge 64 × 20；按钮高 51。没有确认的百分比 token；模态高度随内容 hug。底部源稿 Footer 属于底层页面，不参与模态比例。

### 安全区域
模态左右 24，参考画布内；Status Bar 44、Home Indicator 34 为占位值。6 Months 的明细行更多、Legal 更长，需按目标设备实际安全区与可用高度重排或滚动。源稿未展示键盘、横屏、分屏与动态字号。

### 信息层级
标题与关闭 → 6 Months 副标题 → Added after payment → 180 daily rewards → 分隔线 → Total coins → Nominal coin value → 63% OFF → 180 days at weekly daily rate → Subscription price discount 71% OFF → Legal → Got it。金币价值折扣与订阅价格折扣是两条独立解释，不能合并成单一折扣；主操作居底。

## 固定规则
- 保持模态 342 宽、24 内边距、16 元素间距、内容 294 宽与底部 Got it。
- 保持新增的 180 天行与两个折扣行：`63% OFF`（金币价值）与 `71% OFF`（订阅价格），与 Total coins / Nominal coin value 对应。
- 保持明细行两列结构、分隔线、Legal、关闭入口与 `6 Months · $139.99` 副标题。
- 视觉颜色、字体、圆角与徽标样式引用 Flicker 设计规范；当前条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。6 Months 价格、金币数、名义价值、折扣 63%/71% 与 Legal 文案属于目标 App 业务内容。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由源节点 `548:4980` 导出。

## 随屏幕调整
- **坐标与安全区域**：模态左右 24、内容宽度 `W − 96`；Status Bar / Home Indicator 取实际 inset，模态在可用高度内重排；源稿 y111 不作为通用锚点。
- **尺寸与间距类型**：明细行高 28、badge 64 × 20、按钮高 51 为源稿固定值；模态高度 hug；Legal 多行换行后增高；无百分比 token。
- **纵向定位**：模态顶部 y111 为源稿位置；内容增多时需要滚动或放宽锚点；居中/内容锚定方式待确认。
- **固定组与弹性区**：标题、副标题、明细行、分隔线、徽标、Legal、按钮组成固定块；模态内部 gap 16 保持；底层会员页面不参与压缩。
- **压缩与溢出顺序**：长 Legal、多语言或动态字号时先让文本换行增高，再滚动模态内容；不缩小必要文字、徽标和触控目标；关闭与 Got it 可达（候选）。
- **边界状态**：需验证长文案、动态字号、窄屏、横屏与键盘；加载、错误、不同套餐周期等状态未提供。

## Business Preservation
- 保留 `Price & coin value`、`6 Months · $139.99`、`Added after payment`、`180 daily rewards × 100`、`Total coins`、`Nominal coin value`。
- 保留金额 1,000 / 18,000 / 19,000 / $380.00 与 63% OFF、$488.31、71% OFF 作为源稿示例；金额与折扣属于业务内容。
- 保留 `180 days at weekly daily rate` 与 `Subscription price discount` 两行解释及完整 Legal。
- 保留 Got it 主操作、关闭入口与底层会员页的 Restore purchase · Terms · Privacy（由底层页承担，不在模态内）。

## Exceptions
- 本模态比 M5-A 多 180 天行与两个折扣行，高度显著更长；不能复用 Weekly 的展示高度。
- 源稿 Footer / Restore 位于底层会员页 y794，被遮罩覆盖但仍保留；模态本身不含该 Footer。
- Header 高度 35、内容宽 294 与其他模态相同；折扣徽标为业务状态，不统一成固定值。
- 源稿中模态顶部 y111 是参考画布位置，不可直接作其它设备锚点。

## References
![6 Months 价格与金币价值明细参考图](/references/membership-price-details-variant-b/preview.png)

## Open Questions
1. 模态纵向锚点与内容超高时的滚动规则；源稿 y111 不能直接作为通用规则。
2. 6 Months 的价格、1,000/18,000/19,000/$380.00、63%/71% 与 $488.31 是否为最终业务数据。
3. Legal 完整文案、比较基准和多语言长度未提供，需要作者确认。
4. 目标设备安全区、键盘、横屏、动态字号及加载/错误状态未提供。
5. 作者/设计师的审核人、日期、证据与 `published` 升格；当前保持 `draft`。
