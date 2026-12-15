---
kind: variant
id: membership-daily-variant-a
module: membership-daily
variant: A
name: "每日金币 A · 每日奖励弹窗"
summary: 会员页面上的每日金币奖励模态框：金币图形、+100 coins、余额行、Got it 与明日再来脚注。
version: 0.1.0
status: draft
example: false
tags: [membership, daily-reward, modal]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-daily-variant-a/preview.png
---

# M4-A · 每日金币 · Variant A

来源为 Ardot 文件 `756907891796515` 节点 `548:4319` 的「每日金币弹窗」（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/membership-daily-variant-a/preview.png" alt="每日金币弹窗参考图：会员页面遮罩上的每日奖励模态框" />

## Applicable Scenarios
适用于会员每日金币奖励到账或领取时，在会员页面上显示的模态提示：展示当日金币、余额与确认按钮。底层会员页面及订阅卡是上下文，不属于本变体主体。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**。底层为会员页：Status Bar 390 × 44、Header / Modal 390 × 52（y44，Type=Close）、`BG / Premium` x16 y112 宽 358、订阅卡及 Home Indicator 390 × 34（y810）；其上为遮罩和 `Modal / Daily Reward`：x24 y146、宽 342、高度 hug，`padding 24`，`gap 16`，圆角 24，内容区宽 294。

### 区块与尺寸
| 区块 | 源稿尺寸 / 结构 |
| --- | --- |
| Modal / Header | 294 × 20；眉题 `VIP DAILY REWARD`；关闭图标 24 × 24，位于右上 (294,22) |
| Modal / Coin | 294 × 96；金币图形 96 × 96，居中 |
| Title | 文字 `Your daily coins are here!`，源稿字号 26 / 行高 35，居中 |
| Modal / Amount | 294 × 48；横向 gap 8；`+100` 与 `coins` |
| Body | 294 宽：`Added to your balance automatically. A little more for your next connection.` 居中 |
| Modal / Balance | 294 × 54；左右 padding 16；`Available balance` 与 `1,100 coins`（含 18 × 18 金币图标） |
| Primary Button | 294 × 51，`Got it` |
| Footnote | 294 宽：`Come back tomorrow for your next daily reward.` 居中 |

### 对齐
模态框宽 342、左右各 24；内容区 294 宽（padding 24）。关闭图标在右上；金币图形、标题、金额行、正文与脚注水平居中；余额行标签左对齐、金额右对齐，余额值与金币图标成组；Got it 通栏。模态框在源稿中位于页面上方偏中，具体纵向锚点未定义。

### 间距
模态纵向 `gap 16`，内边距 24；金额行内部 gap 8；余额行左右 padding 16；金币图形 96 × 96，标题与金额行分别占据 35 和 48 高；关闭图标与 header 的 eyebrow 同行/邻近区域需按组件保留，源稿 y22 为独立坐标。

### 比例
模态宽 = `W − 48`（342），内容宽 = `W − 96`（294）；金币图形 96 × 96；按钮高 51；标题字号 26 / 行高 35 仅记录源稿值，视觉由 Flicker 规范定义。没有确认的百分比 token；模态高度随内容 hug。

### 安全区域
模态左右 24，位于 390 × 844 参考画布内；Status Bar 44 与 Home Indicator 34 为占位值。真实设备需按安全区重新约束模态纵向位置与内容高度；源稿未展示键盘、横屏、分屏与动态字号下的表现。

### 信息层级
眉题 `VIP DAILY REWARD` 与关闭 → 金币图形 → 标题 → +100 coins 金额 → 说明 → Available balance 余额行 → Got it → 明日再来脚注。金币图形与金额是视觉中心，余额是上下文，Got it 是主操作；脚注弱于主操作。

## 固定规则
- 保持模态宽 342、24 内边距、16 元素间距、内容宽 294 与底部 Got it。
- 保持内容顺序：header/关闭、金币图形、标题、金额、说明、余额、主按钮、脚注。
- 保留 +100 coins 示例、余额行、关闭入口与脚注；数值属于业务内容。
- 视觉颜色、字体、圆角与组件内部样式引用 Flicker 设计规范；当前条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。每日金币数量、余额与文案属于目标 App 业务内容。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由源节点 `548:4319` 导出。

## 随屏幕调整
- **坐标与安全区域**：模态左右保留 24，宽度 `W − 48`；Status Bar / Home Indicator 取实际 inset，内容在可用高度内重排；不把源稿 y146 当作固定坐标。
- **尺寸与间距类型**：模态内容宽 `W − 96`；金币图形 96 × 96、按钮高 51、间距 16 为固定源稿值；模态高度随内容 hug；无百分比 token。
- **纵向定位**：源稿模态顶部 y146 是参考位置；实际是居中、按内容高度锚定还是固定 y 未定义，需作者确认。内容变高时不得越过安全区。
- **固定组与弹性区**：金币图形、标题、金额、余额、按钮组成固定块；块间距 16 保持；模态外背景内容固定于遮罩后，不随模态压缩。
- **压缩与溢出顺序**：长文案/动态字号时先允许正文换行增高，再在可用高度内滚动模态内容；按钮与关闭入口保持可达（候选）；不缩小金币图形和必要字号。
- **边界状态**：需验证窄屏、长文案、动态字号、横屏、键盘；领取中、已领取、加载、错误、无网络等状态未在源稿中体现。

## Business Preservation
- 保留每日奖励弹窗的眉题、金币图形、标题、金额 `+100 coins`、说明、Available balance 余额行。
- 保留 Got it 主操作、右上关闭入口与 `Come back tomorrow for your next daily reward.` 脚注。
- 保留“点击主操作确认”的业务反馈；具体领取逻辑与状态切换需产品确认。
- 金额与余额示例是业务数据，不应固化为通用值。

## Exceptions
- 本模态内容宽度为 294（24 内边距），与底部抽屉的 358/342 内容宽度不同。
- 源稿标题字号 26、行高 35 是局部记录；视觉参数以 Flicker 规范为准，不在此定义完整字体系统。
- 底层为 `BG / Premium` 会员页，而非聊天场景；若从其它入口触发，需要确认底层遮罩状态。

## References
![每日金币弹窗参考图](/references/membership-daily-variant-a/preview.png)

## Open Questions
1. 模态的纵向锚点（居中/顶部/内容锚定）及内容超高时的滚动规则；源稿 y146 不能作为通用规则。
2. 每日金币领取数量的真实业务值、余额行与领取状态（已领取/未领取/失败）未在源稿中提供。
3. `+100` 与 `coins` 的金额排版是否随数值长度变化；长文案与动态字号未验证。
4. 目标设备安全区、横屏、键盘、分屏与加载/错误状态未提供。
5. 作者/设计师的审核人、日期、证据与 `published` 升格；当前保持 `draft`。
