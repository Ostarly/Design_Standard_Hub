---
kind: variant
id: coin-purchase-retention-variant-a
module: coin-purchase-retention
variant: A
name: "挽留弹窗 A · 金币购买挽留"
summary: 金币充值页上的挽留模态框：Please wait、促销金币包 1,250 coins、25% OFF 徽标、Weekly $18.99 主按钮与 Exit anyway。
version: 0.1.0
status: draft
example: false
tags: [coins, retention, modal]
modes: [Enforce, Inherit, Adaptive]
preview: /references/coin-purchase-retention-variant-a/preview.png
---

# CP2-A · 挽留弹窗 · Variant A

来源为 Ardot 文件 `756907891796515` 节点 `548:4580` 的「挽留弹窗」（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/coin-purchase-retention-variant-a/preview.png" alt="金币充值页上的挽留弹窗参考图：促销金币包、25% OFF 徽标和 Weekly $18.99 主按钮" />

## Applicable Scenarios
适用于金币充值页的挽留状态：用户在离开充值流程前，通过促销金币包与订阅入口进行挽留。底层金币充值页面（余额、金币包与支付入口）是上下文，不属于模态框本身。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**。底层为金币充值页：Status Bar 390 × 44、Header / Modal 390 × 52（y44，Type=Back）、`Content` x16 y112 宽 358（Balance Hero、金币包行、Setting Row）与 Home Indicator 390 × 34（y810）；其上为遮罩和 `Modal / Retention`：x24 y207、宽 342、高度 hug，`padding 24`，`gap 16`，圆角 24，内容区宽 294。

### 区块与尺寸
| 区块 | 源稿尺寸 / 内容 |
| --- | --- |
| Title | 294 宽；`Please wait`，居中 |
| Body | 294 宽；`Get coins now. Keep collecting every day.`，居中 |
| Offer / Coins | 294 × 158，圆角 16；`25% OFF COIN VALUE` 徽标叠在顶部；`1,250 coins`、`Was $25.00 value`、`550 now + 7 daily rewards of 100 + 50`；金币图形在卡内 |
| Primary Button | 294 × 51；`Weekly $18.99`（源稿组件 Label） |
| Exit | 294 宽；`Exit anyway`，居中 |

### 对齐
模态左右 24、内容 294；标题、正文与 Exit 居中；Offer 卡内左侧为金币图形/总金币，右侧为折扣徽标与价值说明；主按钮通栏居中。背景金币充值页被遮罩覆盖，仅作为场景。

### 间距
模态内 `gap 16`，内边距 24；Offer / Coins 内顶部徽标位于 y-9（源稿叠出卡片顶边），总金币与 Was 价值等位于卡内左侧；主按钮与 Exit 之间的垂直间距由模态 gap 控制。徽标 135 × 20（Pill 内边距左右 8，圆角 10）；卡内文字与金币图形为独立坐标。

### 比例
模态宽 = `W − 48`（342），内容宽 = `W − 96`（294）；Offer 卡 294 × 158；徽标 132 × 20 的 Pill；按钮高 51；模态高度 hug。没有确认的百分比 token；金币图形和卡内文本尺寸为源稿值。

### 安全区域
模态左右 24，位于参考画布内；Status Bar 44 与 Home Indicator 34 为占位值。实际设备需以安全区约束模态位置；源稿未展示键盘、横屏、分屏与动态字号。

### 信息层级
标题 Please wait → 说明 → 促销金币包 / 25% OFF 徽标 / 总金币与价值 → Weekly $18.99 主按钮 → Exit anyway。促销金币包是视觉中心；主按钮引导购买，Exit anyway 是弱化退出入口，标题和说明只提供理由，不替代金额与 CTA。

## 固定规则
- 保持模态 342 宽、24 内边距、16 元素间距、内容 294 宽、圆角 24。
- 保持 Title、Body、Offer / Coins、主按钮、Exit 的顺序；Offer 卡保留 25% OFF 徽标、金币总数、Was 价格与明细。
- 保留主按钮 `Weekly $18.99` 与 `Exit anyway` 两个入口；底部无关闭图标（与部分其它模态不同），是否另有关闭方式待确认。
- 视觉颜色、字体、圆角与徽标样式引用 Flicker 设计规范；当前条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。1,250 coins、25% OFF、$25.00、550 now + 7 daily rewards 等金额与优惠属于目标 App 业务内容。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由源节点 `548:4580` 导出。

## 随屏幕调整
- **坐标与安全区域**：模态左右 24、内容宽 `W − 96`；Status Bar / Home Indicator 取实际 inset，模态在可用高度内重排；源稿 y207 仅为参考位置。
- **尺寸与间距类型**：Offer 卡 294 × 158、徽标 Pill、按钮高 51 为源稿固定值；模态高度 hug；无百分比 token；文本换行时卡片高度可能变化。
- **纵向定位**：源稿模态顶部 y207；实际居中/顶部/按内容锚定方式未定义；内容与底层页面的遮挡关系需在目标设备上验证。
- **固定组与弹性区**：标题/说明/Offer/按钮/Exit 组成固定块，gap 16 保持；突出徽标可叠在卡片顶边（源稿 y-9），不因屏宽改变叠层关系。
- **压缩与溢出顺序**：长文案、动态字号或翻译变长时先允许正文/卡片换行增高，再滚动模态内容；主按钮与 Exit 保持可达（候选）；不缩小必要文字与触控目标。
- **边界状态**：需验证窄屏、动态字号、横屏、键盘、不同设备安全区；已关闭/已购买/倒计时等状态未提供。

## Business Preservation
- 保留 `Please wait`、`Get coins now. Keep collecting every day.`、`25% OFF COIN VALUE` 徽标。
- 保留 Offer 卡的金币总数 `1,250 coins`、Was 价值、明细文案、金币图形与卡片形状。
- 保留主按钮 `Weekly $18.99` 与 `Exit anyway` 退出入口；两者都不能被移除。
- 金额、折扣、Weekly 价格属于目标 App 业务内容；需要产品确认后再用于其它页面。

## Exceptions
- 源稿金币合计 `1,250 coins` 与明细 `550 now + 7 daily rewards of 100 + 50`（合计 1,300）不一致；本版并列记录，未静默修正。
- 主按钮文案 `Weekly $18.99` 与 Offer 的 1,250 coins/25% OFF 不是同一商品；是否为跨售组合需业务确认。
- 本模态无关闭图标，只有 `Exit anyway`；与 M1-B/M2-B/CP1-B 等有右上关闭的弹层不同。
- 底层金币充值页被遮罩覆盖，模态内容本身不包含底层余额/金币包的信息。

## References
![金币购买挽留弹窗参考图](/references/coin-purchase-retention-variant-a/preview.png)

## Open Questions
1. `1,250 coins` 与 `550 now + 7 daily rewards of 100 + 50`（合计 1,300）的差异需作者确认；是文案、总额还是奖励计算错误。
2. `Weekly $18.99` 主按钮与 1,250 coins/25% OFF 属于什么组合；是否需要改成金币包购买文案。
3. 模态纵向锚点（居中/内容锚定）与内容超高时的滚动规则；源稿 y207 不能直接套用。
4. 是否应提供关闭图标或点击遮罩关闭；源稿只有 Exit anyway。
5. 目标设备安全区、横屏、键盘、动态字号及不同触发状态未提供。
6. 作者/设计师的审核人、日期、证据与 `published` 升格；当前保持 `draft`。
