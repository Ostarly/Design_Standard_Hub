---
kind: variant
id: membership-active-variant-a
module: membership-active
variant: A
name: "已订阅会员 A · 会员总览"
summary: 已订阅状态下的会员总览：订阅卡、每日 VIP 金币卡、余额卡与两列权益网格；底部状态 pill 与 Manage Subscription。
version: 0.1.0
status: draft
example: false
tags: [membership, overview, active]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-active-variant-a/preview.png
---

# M2-A · 已订阅会员 · Variant A

来源为 Ardot 文件 `756907891796515` 节点 `548:4379` 的「已订阅的会员界面」（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/membership-active-variant-a/preview.png" alt="已订阅会员界面参考图：订阅状态卡、每日 VIP 金币卡、余额和权益列表" />

## Applicable Scenarios
适用于用户已订阅后的会员总览：查看当前订阅、每日 VIP 金币、可用余额、已包含权益与管理入口。适用于整页；聊天内已订阅摘要在 `M2-B`。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**；Status Bar 390 × 44（y 0），Header / Modal 390 × 52（y 44，Type=Close），Home Indicator 390 × 34（y 810）。主内容 Content 从 x16、y112 开始，宽 358，纵向自动布局 `gap=2`。

### 区块与有效间距
| 相邻元素 | 构成（源稿） | 有效间距 |
| --- | --- | ---: |
| Eyebrow → 标题 | gap 2 + Spacer 6 + gap 2 | 10 |
| 标题 → 副标题 | gap 2 + Spacer 10 + gap 2 | 14 |
| 副标题 → YOUR SUBSCRIPTION | gap 2 + Spacer 20 + gap 2 | 24 |
| 分区标签 → 订阅卡 | gap 2 + Spacer 6 + gap 2 | 10 |
| 订阅卡 → YOUR DAILY VIP COINS | gap 2 + Spacer 18 + gap 2 | 22 |
| 分区标签 → 每日金币卡 | gap 2 + Spacer 6 + gap 2 | 10 |
| 每日金币卡 → 余额卡 | gap 2 + Spacer 10 + gap 2 | 14 |
| 余额卡 → ALL INCLUDED | gap 2 + Spacer 12 + gap 2 | 16 |
| ALL INCLUDED → 权益网格 | gap 2 + Spacer 8 + gap 2 | 12 |

- 订阅卡 358 宽、高度 hug；纵向排列，`padding 16/14/16/14`、`gap 8`。顶部行 326 × 40：左组 240 × 40（图标 40 × 40 + 文本列 210 宽、间距 10），右侧 Active 胶囊 56 × 22；下方为 326 × 1 分隔线与 326 宽说明。
- 每日 VIP 金币卡 358 宽、高度 hug；`padding 16/14/16/12`、`gap 6`。顶部行 326 × 48，左侧 220 × 48（金币图标 42 × 42 + 文本列 150 宽、间距 12），右侧 Added today 胶囊 74 × 22；底部说明 326 宽。
- 余额卡 358 × 54，左右 `padding 16`；左侧标签、右侧余额组 72 × 20（金币图标 18 × 18 + 数值，间距 6）。
- 权益网格 358 宽，4 行、每行 26 高、行间距 4；每行两列，单元格宽 171、列间距 16，最后一行只有左列。单元格内勾选图标 14 × 14（x0、y6），文字从 x20、y4 开始，宽 151。
- 底部状态：`Pill / Coins Added` 位于 (16, 727)，358 × 51，水平排列，左右内边距 14、间距 8；其下 `Manage Subscription` 位于 (95, 794)，200 × 18 居中；Home Indicator 从 y810 开始。Pill 与 Manage 不在 Content 纵向流内，是独立底部区域。

### 对齐
内容主列从 x16 开始，标题、说明、卡片和权益网格按主列左边缘对齐；卡片内左组与右侧状态胶囊分列两端；余额标签左对齐、余额值右对齐；底部状态 pill 和 Manage 相对主内容区居中/贴底。

### 间距
主列有效纵向间距为 10 / 14 / 24 / 10 / 22 / 10 / 14 / 16 / 12；卡内 padding 与 gap 如上。权益网格行间距 4，单元格内勾选图标距左 0、距上 6，文字距左 20、距上 4。底部 Pill 与 Manage 的位置是源稿独立坐标，不参与主列纵向流。

### 比例
主内容列宽 = `W − 32`（源稿 358）；卡片宽随主列，没有屏宽百分比 token。订阅卡内左右 padding 16、其余子项按 326 宽排布；权益网格两列各 171、列间距 16；金币图标 42 × 42，余额金币图标 18 × 18。没有源稿确认的等比缩放关系。

### 安全区域
390 × 844 源稿中的 Status Bar 44 和 Home Indicator 34 是 Flicker 系统组件的占位值，不是目标设备固定 inset。内容从 Header 下方开始；底部 Manage 与 Home Indicator 的源稿位置需要按真实设备安全区重排，状态 pill 与 Manage 应留在底部安全区可触达范围内。

### 信息层级
Eyebrow（YOUR PREMIUM）→ 标题 → 副标题 → 订阅卡 → 每日金币卡 → 余额卡 → ALL INCLUDED → 权益网格 → 底部状态 pill → Manage Subscription。先说明会员状态与权益，再显示每日金币和余额，最后呈现领取反馈与管理入口；Active、Added today 和底部 pill 是状态层级，不改变功能顺序。

## 固定规则
- 保留顺序：眉题 → 标题 → 副标题 → 订阅卡 → 每日金币卡 → 余额卡 → ALL INCLUDED → 权益网格。
- 订阅卡、每日金币卡、余额卡与权益网格使用主列 358 宽；权益网格保持两列、4 行（最后一行只左列）和 26 高行。
- 底部“Today's coins added”pill 与 Manage Subscription 独立于 Content 纵向流，均需保留；源稿未体现其固定/滚动行为。
- 视觉颜色、字体、圆角和组件外观引用 Flicker 设计规范；当前条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。订阅状态、每日金币数、余额和权益文案来自目标 App；示例数值属于业务内容。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由该源节点导出。

## 随屏幕调整
- **坐标与安全区域**：以目标设备实时安全区的 `W`/`H` 为基准，Status Bar/Home Indicator 取实际 inset；背景可延伸至画布边缘，内容与底部操作留在安全区。源稿 390 × 844 只是参考。
- **尺寸与间距类型**：主列宽 `W − 32`；卡片宽度随主列，卡片高度 hug；权益网格列宽、行高、图标尺寸和组内 padding/gap 为固定值；素材等比缩放，不拉伸文字或图标。
- **纵向定位**：主列从 Header 下方开始并按上表间距流动；底部 Pill 与 Manage 的锚定方式（固定视口或随内容滚动）在静态稿中未体现，待确认。
- **固定组与弹性区**：卡片内部、标签与卡片、权益网格内部保持固定关系；分区之间的空白为可压缩的弹性区（候选）；底部状态 pill、Manage 以及卡片内容不被压缩掉。
- **压缩与溢出顺序**：短屏或长文案时先压缩分区弹性间距，再允许主列滚动；不缩小必要文字和触控目标。若底部 pill/Manage 与滚动内容冲突，优先保证其可达并允许内容继续滚动（候选）。
- **边界状态**：需验证窄屏、长文案、动态字号、横屏和实际设备安全区；过期/取消、加载、错误、无网络和空状态未在源稿展示，均为待确认。

## Business Preservation
- 保留订阅状态与 Active 徽标、套餐名称/周期/价格、YOUR PREMIUM 说明。
- 保留每日 VIP 金币与 Added today 状态、说明“Today's coins are in your balance. See you tomorrow.”。
- 保留 Available balance 与余额值、ALL INCLUDED 与 No extra cost、7 项权益及勾选状态。
- 保留底部“Today's coins added”状态 pill 与 Manage Subscription 入口。
- 删除或改名以上状态、入口或权益前需要业务确认。

## Exceptions
- 权益网格为 4 行、列间距 16；M1-A 订阅套餐页为 5 行、列间距 56，两页规则不能互相套用。
- 底部 Pill 和 Manage 不在 Content 自动布局中，和主列分开定位；源稿未说明其滚动行为。
- 本屏使用 Flicker 深色会员页面的视觉，未新增独立色板或字体；视觉以 Flicker 为准。

## References
![已订阅会员界面参考图](/references/membership-active-variant-a/preview.png)

## Open Questions
1. Pill / Coins Added 与 Manage Subscription 是否固定于视口底部、以及内容超出时的滚动顺序；静态稿未体现。
2. 目标设备实际安全区、横屏、动态字号和长文案下的布局结果。
3. 每日金币数值、余额与订阅周期价格是否为最终业务数据；Active/Added today 的状态切换规则需产品确认。
4. 过期/取消、加载、错误、无网络、空状态未提供；需要真实状态稿。
5. 作者/设计师的审核人、日期、证据与 `published` 升格；当前保持 `draft`。
