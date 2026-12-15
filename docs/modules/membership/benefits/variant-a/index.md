---
kind: variant
id: membership-benefits-variant-a
module: membership-benefits
variant: A
name: "会员权益 A · 权益展开抽屉"
summary: 会员权益展开底部抽屉：7 项权益详情、分隔线、说明与 Got it 主按钮；底层会员页面被遮罩覆盖。
version: 0.1.0
status: draft
example: false
tags: [membership, benefits, sheet]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-benefits-variant-a/preview.png
---

# M3-A · 会员权益 · Variant A

来源为 Ardot 文件 `756907891796515` 节点 `548:4635` 的「会员权益展开」（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/membership-benefits-variant-a/preview.png" alt="会员权益展开参考图：全宽底部抽屉内的 7 项权益详情与 Got it 按钮" />

## Applicable Scenarios
适用于会员页面中点击“查看全部权益”后展开的权益详情抽屉：逐项查看权益说明并确认关闭。底层为会员页面，不属于本变体主体。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**。底层会员页面包含 Status Bar 390 × 44、Header / Modal 390 × 52（y44，Type=Close）、`BG / Premium` x16 y112 宽 358 及订阅卡；底层在抽屉和遮罩之后。`Sheet / Your Premium` 为 x0 y64、整宽 390、高度 hug，顶部圆角 24，`padding 24/14/24/34`，`gap 14`；内容区宽 342。

### 区块与尺寸
| 区块 | 源稿尺寸 / 结构 |
| --- | --- |
| Sheet / Handle | 342 × 4（Grabber 36 × 4） |
| Sheet / Header | 342 × 35；标题 `Your Premium`；关闭图标 24 × 24，位于 x342 / y20 |
| Subtitle | 342 宽：`Included at no extra cost with your pass.` |
| Benefit / Detail ×7 | 每行 342 × 56；图标 24 × 24 在 (0,16)，标题 310 × 20 在 (32,9)，说明 310 × 15 在 (32,32) |
| Divider ×6 | 342 × 1，位于各权益行之间 |
| Button | 342 × 51，`Got it`，位于抽屉底部 |

7 个权益依次为 Free Video Call、More Likes、See Who Likes You、Weekly Boost、7 Weekly Feed Greetings、3 Weekly Super Hi、Priority Matching。

### 对齐
抽屉整宽；内容统一 342 宽（左右 24 边距）。标题/说明左对齐；权益行图标在左、标题与说明从 x32 开始，同一行内图标、标题、说明垂直对应；关闭图标在 header 右侧；`Got it` 按钮通栏并居中文本。

### 间距
抽屉纵向 `gap 14`；上内边距 14、左右 24、下 34。权益行高 56，图标距行顶 16；标题距行顶 9，说明距行顶 32；分隔线夹在权益行之间。说明与标题文本区 310 宽，长文案换行会增高行高（候选，需确认）。

### 比例
抽屉内容区 = `W − 48`（源稿 342）；权益行 342 × 56；图标 24 × 24；标题/说明文本区 310 宽；主按钮 342 × 51。没有百分比 token；抽屉高度由内容决定。

### 安全区域
底部抽屉贴底，底部内边距 34 为 Home Indicator 留出空间；顶部在源稿 y64，支持内容向上增长。Status Bar / Home Indicator 为参考画布占位值，目标设备需按实际安全区重排。源稿未展示键盘、横屏与分屏。

### 信息层级
顶部 handle → 标题 Your Premium 与关闭 → 一句副标题 → 7 行权益详情（图标 + 标题 + 说明）→ 底部 Got it。权益标题优先于说明；说明提供解释，不与标题争夺层级；主操作固定在最下方，关闭在右上。

## 固定规则
- 保持底部抽屉整宽、顶部圆角 24、贴底、底部 padding 34；handle 居中，关闭图标位于右上。
- 保持标题、副标题、7 个权益详情行、分隔线、Got it 按钮的顺序。
- 权益详情使用图标 24 × 24、标题/说明从 x32 开始的统一结构；7 项权益文案须完整保留。
- 视觉颜色、字体、圆角与图标样式引用 Flicker 设计规范；当前条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。权益图标、标题与说明来自目标 App 业务内容。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由源节点 `548:4635` 导出。

## 随屏幕调整
- **坐标与安全区域**：抽屉以底部安全区为锚、整宽展开，左右 24 内边距；实际 Status Bar / Home Indicator inset 重算，内容不进入底部安全区。
- **尺寸与间距类型**：内容宽 `W − 48`；权益行固定高 56、图标 24 × 24、文本区 310 宽；抽屉高度随内容增长；源稿没有比例 token。
- **纵向定位**：底边固定，顶部随内容高度向上扩展；源稿 y64 仅是该状态位置。若内容超出可用高度，候选为抽屉内容区滚动、关闭与 Got it 可达（待确认）。
- **固定组与弹性区**：权益行内部图标/标题/说明、分隔线与行间距保持固定；行间和区块间可压缩（候选）；抽屉底部 CTA 不被压缩掉。
- **压缩与溢出顺序**：长说明或多语言文案时优先允许说明换行并增高行高，再滚动抽屉；不缩小必要文字、图标和触控目标；按钮保持可达。
- **边界状态**：需验证长文案、动态字号、窄屏、横屏、键盘；加载、空、错误、已领取/已过期等状态未提供。

## Business Preservation
- 保留 7 个权益详情项：Free Video Call、More Likes、See Who Likes You、Weekly Boost、7 Weekly Feed Greetings、3 Weekly Super Hi、Priority Matching。
- 保留标题 `Your Premium`、副标题 `Included at no extra cost with your pass.`、Got it 与关闭图标。
- 保留图标、标题、说明、分隔线的对应关系；不得因为精简而删除权益项或说明。
- 权益说明文案属于业务内容，改写或移除需业务确认。

## Exceptions
- 本抽屉使用 24 水平边距（内容 342），与 M1-B/M2-B/CP1-B 的 16 水平边距（内容 358）不同，不能共用同一组宽度。
- 源稿 y64 的顶部位置只在低高度抽屉下成立；权益行换行后抽屉高度会变化。
- `Got it` 按钮宽度为 342，与底部抽屉其余 354/358 主按钮不同。

## References
![会员权益展开参考图](/references/membership-benefits-variant-a/preview.png)

## Open Questions
1. 权益说明在长文案/动态字号下是否允许换行并增高；源稿每行固定 56 高，缺少溢出规则。
2. 抽屉内容超出可用高度时的滚动区域、关闭与 Got it 的可达性。
3. 其余权益图标、说明文案和 7 项顺序是否为最终业务内容；目标 App 是否还有更多权益项。
4. 目标设备安全区、横屏、键盘与分屏未提供。
5. 作者/设计师的审核人、日期、证据与 `published` 升格；当前保持 `draft`。
