---
kind: variant
id: benefits-variant-a
module: benefits
variant: A
name: "权益 A · 会员总览与订阅"
summary: 会员总览、订阅套餐、金币充值、每日奖励、挽留与价格明细共 11 屏；主内容列 16 边距，弹层使用 342 宽模态或全宽底部抽屉，会员订阅为整宽纵向套餐行。
version: 0.2.0
status: deprecated
example: false
tags: [benefits, membership, coins, paywall]
modes: [Enforce, Inherit, Adaptive]
preview: /references/benefits-variant-a/preview.png
---

# B-A · 权益 · Variant A

> **已停用**：本条合并记录已拆分为会员订阅 M 与金币购买 CP 下的子模块与 Variant。本文件只保留历史内容与编号，不再作为当前规范使用。

Ardot 设计稿「权益」切片（文件 `756907891796515`，节点 `548:4318`，11 屏）的布局与业务规范提取。当前为待审阅草稿，参考画布 390 × 844 设计单位；除非注明“候选/待确认”，下列数值均取自 2026-12-15 的源稿图层，未经作者复核。

<ReferenceViewer src="/references/benefits-variant-a/preview.png" alt="权益 Variant A 参考图：已订阅会员界面，含订阅卡、每日 VIP 金币卡、余额与权益列表" />

**修订说明（0.2.0）**：按当前 Ardot 源重新提取并替换参考图。会员订阅页的套餐由旧版三列横向卡改为整宽纵向行；补充金币充值、权益展开、每日奖励、挽留与价格明细弹层；移除了从切片归纳的视觉 token 表，视觉改引用 Flicker 设计规范。布局数值与 0.1.0 不兼容，旧实现需按本版重新校准；状态仍为 `draft`。

## Applicable Scenarios
适用于会员与金币两类付费内容的展示、购买与状态反馈：会员总览、订阅套餐、金币充值、权益展开、每日奖励、挽留弹窗、价格与金币价值明细，以及聊天内钱包/充值抽屉和已订阅摘要。11 屏对应关系见「屏与容器」。

不在本变体范围内：注册与开白流程、一般聊天布局、非付费个人中心页面。来源为 Flicker「权益」切片（内部交付稿，Ardot 文件 `756907891796515`，节点 `548:4318`），由用户于 2026-12-15 提供并用于本次规范库更新；参考图与数值可在团队内共享。

## Page Structure

参考画布 **390 × 844 设计单位**，坐标从各屏左上角起算。所有屏共用 Flicker 系统栏：Status Bar 390 × 44（y 0）、Home Indicator 390 × 34（y 810）。主页面 Header / Modal 为 390 × 52（y 44）；聊天上下文使用 Chat Header 390 × 76（y 44）与 Chat Bubble 200 × 44（源稿 x 24/166/24、y 150/198/262）作为底层场景。底层页面/聊天之上是遮罩，再上是抽屉或模态框。

### 屏与容器

| 源节点 | 屏名 | 类型 | 主要容器（源稿值） |
| --- | --- | --- | --- |
| 548:4379 | 已订阅的会员界面 | 全屏 | Content x16 y112 w358，纵向流；底部状态 Pill 与 Manage |
| 548:4486 | 会员订阅 | 全屏 | Content x16 y96 w358；三个 358×80 套餐行 |
| 548:4930 | 金币充值 | 全屏 | Content x16 y112 w358；两行 354×120 金币包行 |
| 548:4635 | 会员权益展开 | 底部抽屉 | Sheet / Your Premium 全宽，y64，内边距 24 |
| 548:4791 | 已订阅会员底部弹窗 | 底部抽屉 | Sheet / Premium Summary y380，390×464，内边距 16 |
| 548:4718 | 会员订阅底部弹窗 | 底部抽屉 | Sheet / Wallet y142，高度 hug，内边距 16 |
| 548:4857 | 金币充值底部弹窗 | 底部抽屉 | Sheet / Recharge y250，高度 hug，内边距 16 |
| 548:4580 | 挽留弹窗 | 模态 | Modal / Retention x24 y207 w342，内边距 24 |
| 548:4319 | 每日金币弹窗 | 模态 | Modal / Daily Reward x24 y146 w342，内边距 24 |
| 548:4897 | 金币价值详情 | 模态 | Modal / Price & Coin Value x24 y162 w342，内边距 24 |
| 548:4980 | 金币价值详情-2 | 模态 | Modal / Price Details x24 y111 w342，内边距 24 |

表中抽屉/模态的 y 为 390 × 844 源稿位置；抽屉适配以底部安全区为锚点，模态纵向定位规则待作者确认。

### 已订阅的会员界面（548:4379）

页面从 y112 开始，内容主列 x16、宽 358。Content 为纵向自动布局，`gap=2`；下列有效间距为“布局 gap × 2 + Spacer 高度”：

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

- 订阅卡 358 宽、高度 hug；纵向排列，`padding 16/14/16/14`、`gap 8`。顶部行 326 × 40：左组 240 × 40（图标 40 × 40 + 文本列 210 宽、间距 10），右侧 Active 胶囊 56 × 22；下方为 326 × 1 分隔线与 326 宽说明文字。
- 每日 VIP 金币卡 358 宽、高度 hug；`padding 16/14/16/12`、`gap 6`。顶部行 326 × 48，左侧 220 × 48（金币图标 42 × 42 + 文本列 150 宽、间距 12），右侧 Added today 胶囊 74 × 22；底部说明 326 宽。
- 余额卡 358 × 54，左右 `padding 16`；左侧标签、右侧余额组 72 × 20（金币图标 18 × 18 + 数值，间距 6）。
- 权益网格 358 宽，4 行、每行 26 高、行间距 4；每行两列，单元格宽 171、列间距 16，最后一行只有左列。单元格内勾选图标 14 × 14（x 0、y 6），文字从 x20、y4 开始，宽 151。
- 底部状态：`Pill / Coins Added` 位于 (16, 727)，358 × 51，水平排列，左右内边距 14、间距 8；其下 `Manage Subscription` 位于 (95, 794)，200 × 18 居中；Home Indicator 从 y810 开始。状态 Pill 与 Manage 不在 Content 纵向流内，是独立底部区域；静态稿未体现其滚动/固定行为。

### 会员订阅（548:4486）

Header 为 Close 形态，Content 从 y96 开始，x16、宽 358。源稿 Content 标注高度 569，但 Legal/Link 子项实际超出该框（绝对 y670–724）；下表按各子项自身位置记录，容器高度问题列在 Open Questions。

| 区块 | 绝对位置 / 尺寸（源稿） | 与上一块的间距 |
| --- | --- | ---: |
| Eyebrow `PREMIUM PASS` | y96，94 × 13 | — |
| Title `Make every chat count.` | y125，358 × 36 | 16 |
| Row / All Included | y177，358 × 14 | 16 |
| Benefits / Grid | y199，358 宽，5 行 × 26 + 4 × 4 | 8 |
| Section / CHOOSE YOUR PASS | y361，128 × 13 | 16 |
| Weekly 套餐行 | y390，358 × 80 | 16 |
| Monthly 套餐行 | y486，358 × 80 | 16 |
| 6 Months 套餐行 | y582，357 × 80 | 16 |
| Legal | y670，356 × 28 | 8 |
| Price & coin value details | y706，145 × 18 | 8 |
| Primary Button | x18 y732，354 × 51 | 8 |
| Footer `Restore purchase · Terms · Privacy` | y797，358 × 12 | 14 |

- `ALL INCLUDED` 行为左右两端（标签左、No extra cost 右）。权益网格共 5 行、每行 26 高、行间距 4；左列宽 171、列间距 56，右列宽度随文案变化（源稿行宽 348–358 不等）。前两行权益为强调文字，保留源稿 `Get now 1,000 conis`、`Add daily 100 conis` 原样；`conis` 拼写及强调原因待作者确认。
- 套餐行整宽、高 80、圆角 14；三行纵向排列，间距 16。卡内左侧为套餐名（x12、y27），右侧为价格（y27），折扣在价格下方（y55）；`BEST VALUE` 徽标叠在 6 Months 行左上。当前源稿视觉顺序为 Weekly → Monthly → 6 Months。
- Primary Button 宽 354、x18，比内容列 358 窄 4；Footer 居中，位于按钮下 14。主按钮是否固定于底部视口未在静态稿中体现。
- 当前会员订阅页没有副标题和 GET NOW 价值卡；旧版 0.1.0 的这两项已按源稿移除。

### 金币充值（548:4930）

Header 为 Back 形态；Content x16 y112、宽 358，纵向自动布局 `gap=0`：

| 区块 | 源稿布局 |
| --- | --- |
| Card / Balance Hero | 358 宽、高度 hug，`padding 16`、`gap 4`；内部 Balance / Row 326 × 64，左文本列 200 宽（gap 2），右侧 96 × 96 金币图标 |
| Spacer | 1 × 22 |
| CHOOSE A PACK | 分区标签 |
| Spacer | 1 × 8 |
| Packs / Row ×2 | 每行 354 × 120，三张 110 × 120 金币包，`gap 12`；两行之间 Spacer 10 |
| Note | (16, 592)，358 × 15，`Coins are added instantly after purchase.` 居中 |
| Primary Button `Continue` | x16 y630，354 × 51 |
| Secondary Button `Continue with IAP` | x16 y700，354 × 48 |

金币包网格为 3 列 × 2 行，单卡固定 110 × 120、圆角 14，行内间距 12；源稿示例至少一张卡含 `+10%` 标签。余额与金币包数值属于业务内容，不写成通用固定值。主/次按钮 x16、宽 354，与内容列 358 存在 4 的宽度差。

### 弹层

弹层分两种容器；所有弹层都覆盖遮罩。底部抽屉贴底、顶部圆角 24，带居中 grabber（36 × 4）与右上关闭图标；模态框宽 342、左右边距 24、内边距 24、元素间距 16、圆角 24。抽屉和模态的关闭、主按钮位于内容底部。

| 弹层 | 容器（源稿） | 内边距 / 间距 | 关键内容（源稿尺寸） |
| --- | --- | --- | --- |
| 会员权益展开 | Sheet / Your Premium，y64，390 宽 | padding 24/14/24/34，gap 14 | handle 342×4；header 342×35 + close；7 行 Benefit / Detail 342×56，分隔线 342×1；按钮 342×51 `Got it` |
| 已订阅会员底部弹窗 | Sheet / Premium Summary，y380，390×464 | padding 16/14/16/34，gap 18 | 内容 358 宽；handle；Segment 358×46；权益 tiles 354×64，gap 7；Active Subscription 卡 358 宽；次按钮 358×48 `Manage Subscription`；footnote |
| 会员订阅底部弹窗 | Sheet / Wallet，y142，高度 hug | padding 16/14/16/34，gap 14 | handle；header 358×26；Segment 358×46；included 行 358×14；tiles 358×64；Wallet Value 卡 358×126；Plans / Row 354×126（3×110×126）；primary 354×51 `Get Premium` |
| 金币充值底部弹窗 | Sheet / Recharge，y250，高度 hug | padding 16/14/16/34，gap 18 | handle；Segment；余额行 + 39×39 金币；hint；两行 Packs / Row 354×120；primary 358×51 wrapper `Got it`；footnote |
| 挽留弹窗 | Modal / Retention，x24 y207，342 宽 | padding 24，gap 16 | 标题/正文居中；Offer / Coins 294×158，含叠在顶边的折扣徽标；primary 294×51 `Weekly $18.99`；Exit anyway |
| 每日金币弹窗 | Modal / Daily Reward，x24 y146，342 宽 | padding 24，gap 16 | Modal Header 294×20（`VIP DAILY REWARD`）；金币 96×96；标题 26/35；Amount 294×48；Balance 294×54；primary 294×51 `Got it`；footnote |
| 金币价值详情 | Modal / Price & Coin Value，x24 y162，342 宽 | padding 24，gap 16 | Header 294×35 + close；Subtitle `Weekly · $18.99`；明细行 294×28；分隔线 294×1；折扣 badge 64×20；Legal；primary 294×51 `Got it` |
| 金币价值详情-2 | Modal / Price Details，x24 y111，342 宽 | padding 24，gap 16 | Header；Subtitle `6 Months · $139.99`；更多明细行 294×28；折扣 badge；Legal；primary 294×51 `Got it`；Footer / Restore |

- `会员权益展开` 的 Benefit / Detail 行：图标 24 × 24 位于 (0, 16)，标题 310 × 20 位于 (32, 9)，说明 310 × 15 位于 (32, 32)；7 行依次为 Free Video Call、More Likes、See Who Likes You、Weekly Boost、7 Weekly Feed Greetings、3 Weekly Super Hi、Priority Matching。
- 模态明细行统一 294 × 28：标签 190 宽左对齐、值 90 宽右对齐；折扣 badge 64 × 20，圆角 10。
- 底层场景：`会员订阅底部弹窗`、`金币充值底部弹窗`、`挽留弹窗`、`金币价值详情` 以聊天页面为底层；`会员权益展开`、`每日金币弹窗`、`金币价值详情-2` 以会员页面为底层。底层不是本变体的主体布局。
- 抽屉内容宽度：y64 权益展开为 342（24 边距）；其余底部抽屉为 358（16 边距）。`已订阅会员底部弹窗` 的权益 tiles 354 宽、次按钮 358 宽、Segment 358 宽，源稿存在 4 的宽度差（见 Open Questions）。

### 对齐

- **全屏主列**：内容左边缘为 x16、宽 358；文字和卡片按容器左边缘对齐，内容块之间以左边缘为基准。标题/副标题使用容器宽度，自然换行。
- **底部按钮**：会员订阅主按钮 354 宽、x18（左右 18）；金币充值主/次按钮 354 宽、x16（左 16、右 20）。两种对齐源稿不同，不做静默统一。
- **弹层内部**：模态内容 294 宽（x24 + padding 24），标签左、值右，关闭图标 24 × 24 在右上；按钮水平居中。底部抽屉以居中 grabber 为顶部基准，内容左对齐，主按钮在容器中水平居中（源稿宽度见弹层表）。
- **套餐与列表**：套餐名左侧对齐，价格与折扣右侧对齐；权益网格两列按左列/列间距定位，勾选图标在每格左侧、文字左对齐；`ALL INCLUDED` 行为左右两端。
- **关闭入口**：模态/抽屉的关闭图标为 24 × 24、位于内容右上；Header 标题在关闭图标左侧占据剩余空间。

### 间距

- **全屏主列**：会员总览的有效间距为 10 / 14 / 24 / 10 / 22 / 10 / 14 / 16 / 12（依次见上表）；会员订阅页的纵向边界与间距见上表（16 / 16 / 8 / 16 / 16 / 16 / 16 / 16 / 8 / 8 / 8 / 14）；金币充值页用 Spacer 22 / 8 / 10 组织余额、分区与两行金币包，底部按钮与 Note 使用源稿绝对 y。
- **卡片组内**：订阅卡 16 左右、14 上下、8 间距；每日金币卡 16 左右、14 上、12 下、6 间距；余额卡左右 16；权益网格行间距 4；金币包网格列距 12、行距 10；套餐行整宽、高 80、行距 16。
- **弹层**：抽屉 `gap` 为 14 或 18，内边距 16 或 24，底部留 34 给 Home Indicator；模态 `gap 16`、`padding 24`，明细行高 28、分隔线 1。关闭图标、按钮与间距关系见弹层表；抽屉/模态的底部按钮组与上方内容分组。
- **边缘**：所有弹层/模态不进入系统状态栏；抽屉底部内容停在底部安全区之上，模态左右保留 24。参考画布 390 × 844 不是设备安全区承诺。

### 比例

- 没有确定的比例 token；以下是由 390 宽推得的派生量，需按目标宽度重新计算：主内容列宽 = `W − 32`（源稿 358），弹层模态宽 = `W − 48`（342）、模态内容宽 = `W − 96`（294），抽屉内宽（16 边距）= `W − 32`（358）。
- 权益网格：左列 171，列间距在会员总览页为 16、在会员订阅页为 56；单元格高度 26、网格行间距 4。两屏规则不同，不在本版强行合并。
- 套餐：会员订阅页整宽行 358 × 80，三行纵向；抽屉/价格明细页使用 110 × 126 三列卡，源稿行宽 354，列距有 12 与 13 两种记录。`3 × 110 + 2 × 12 = 354`；使用 13 的记录会成为 356，需作者确认。
- 金币包：110 × 120，三列、列距 12，两行行距 10。权益 tiles：84 × 64，横向间距 7，内部 `padding 6/8`、`gap 4` 与 20 × 20 图标。

### 安全区域

- 源稿是 390 × 844 的静态画板，Status Bar 44 与 Home Indicator 34 是 Flicker 系统组件占位；不能把它们当作所有目标设备的固定 inset。背景铺满画布；内容与交互控件位于可用区域；底部抽屉内容在源稿底部留出 34，模态与全屏页的交互按钮同理应留在安全区。
- 全屏页的主按钮、提示与 Footer 使用源稿 y 坐标，这些是 390×844 采样，不是设备安全区的固定公式。底部抽屉以底部安全区为锚，模态保留左右 24 与可用高度约束。
- 源稿未展示刘海、灵动岛、手势区实际值、横屏、键盘、分屏与动态字号；这些是「随屏幕调整」中的待确认项。

### 信息层级

- **会员总览**：Eyebrow（YOUR PREMIUM）→ 衬线标题 → 副标题 → 分区标签与三张信息卡（订阅、每日金币、余额）→ ALL INCLUDED 权益网格 → 底部“Today's coins added”状态 pill → Manage Subscription。主阅读先品牌/说明，再订阅状态与每日金币，再余额与权益；底部 pill 提供领取反馈，Manage 为次级入口。
- **会员订阅**：Eyebrow → 标题 → ALL INCLUDED 双列权益 → CHOOSE YOUR PASS → 三个整宽套餐行 → Legal → Price & coin value details → 底部 Get Premium → Footer。主操作为底部实心按钮；套餐行为可选择组，BEST VALUE 徽标与选中态帮助定位 6 Months，价格与折扣在每行右侧。
- **金币充值**：余额英雄卡 → CHOOSE A PACK → 2 行金币包 → Note → Continue / Continue with IAP。余额和金币包是购买前上下文，主/次支付入口在底部；源稿同时保留两个入口。
- **弹层**：底部抽屉先 handle 与标题，再内容/选项，最后主按钮；模态框以标题、说明/金额、明细行、法务、Got it 的顺序组织。挽留弹窗将 offer 与价格放在标题后，Exit anyway 作为弱化退出入口；每日奖励以金币和金额为视觉中心；价格明细以明细行和折扣徽标解释价值。
- 颜色、字体、字重、字距和组件内部样式由使用时选择的 Flicker 设计规范提供；本文只记录布局位置与层级关系，不重复维护视觉 token。

## 固定规则
以下为按当前源稿可确认的结构约束；数值为源稿值，尚未获得作者复核。所有弹层与状态仍保持 `draft`。

- 系统栏 44 与 Home Indicator 34 为参考画布占位；Header 使用 Modal 52 或 Chat 76 两种形态，不能混用；主内容列使用 16 水平边距，模态使用 24 边距。
- 会员总览保持顺序：眉题 → 标题 → 副标题 → 订阅卡 → 每日金币卡 → 余额卡 → ALL INCLUDED → 权益网格；底部“Today's coins added”状态与 Manage Subscription 独立于内容纵向流。
- 会员订阅保持顺序：标题/眉题 → ALL INCLUDED 5 行权益 → CHOOSE YOUR PASS → 整宽纵向套餐行（Weekly/Monthly/6 Months；高 80、间距 16）→ Legal → Price & coin value details → 底部 Get Premium → Restore/Terms/Privacy。保留套餐选中态与 BEST VALUE 标记。
- 金币充值保持顺序：余额英雄卡 → CHOOSE A PACK → 2×3 金币包 → Note → Continue / Continue with IAP；保留金币包选中态与加赠标签。
- 底部抽屉贴底、顶部圆角 24、内容底部 padding 34；grabber 居中，关闭图标 24×24 在右上；模态 342 宽、24 内边距、元素间距 16、圆角 24；所有弹层覆盖遮罩。
- 本文的 8 个弹层/模态（会员权益展开、已订阅会员底部弹窗、会员订阅底部弹窗、金币充值底部弹窗、挽留弹窗、每日金币弹窗、金币价值详情、金币价值详情-2）作为本 Variant 的页面状态记录，不另建 B/C。信息精简和视觉修改必须保留 Business Preservation 的功能与入口。

## 视觉与业务来源
- **视觉**：采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；模块只决定布局、容器尺寸、间距、信息层级与状态关系。颜色、字体、组件外观、圆角、描边与动效不在此重复定义。
- **页面布局**：采用本 Variant 的 11 屏布局与弹层结构；源稿为 Ardot 文件 `756907891796515`、节点 `548:4318`。截图测量和源稿图层值已在 Page Structure 中标注；未提供视觉规范的参数不得从该切片补造。
- **业务来源**：目标 App 的会员/金币业务；源稿中的价格、金币数量、折扣比例、法务文案和示例金额是业务内容，不应作为通用固定值复制到其他 App。源稿中“conis”、重复的 `See who likes you` 等文字和促销数字需由作者确认。
- **授权与状态**：本次导入按用户 2026-12-15 的「直接导入」指令更新现有 B-A；参考图由该 Ardot 文件导出并替换旧版。当前没有作者/设计师的正式审核记录，不能升为 `published`。

## 随屏幕调整
以下为适配规则；标注“候选”的实现方式不是源稿已验证行为，需作者确认。

- **坐标与安全区域**：以目标设备实时安全区的 `W = 可用宽`、`H = 可用高` 为基准；390 × 844 只是参考画布。Status Bar/Home Indicator 取实际 inset，背景可延伸至画布边缘，交互控件留在安全区。全屏页内容在主列边距内重算；抽屉底边锚定底部安全区；模态保持左右 24、宽度 `W − 48`，纵向在可用高度内重排。键盘、分屏和横屏不在静态稿中，需按实际可用区重算，不能把键盘遮占与 inset 重复扣减。
- **尺寸与间距类型**：主列宽 `W − 32`、模态 `W − 48`、模态内容 `W − 96`、抽屉内宽（16 边距）`W − 32`；卡片/行高、按钮高度、图标尺寸和组内 padding/gap 使用源稿固定值；宽容器宽度随可用宽变化。套餐行固定高 80，三列套餐卡固定 110 × 126，金币包固定 110 × 120；素材等比缩放，不拉伸字体或图标。源稿没有百分比 token，百分比规则只在需要时作为候选提出。
- **纵向定位**：全屏页内容从 Header 下方开始；会员订阅页源稿主按钮 y732、Footer y797，会员总览状态 pill y727、Manage y794。底部操作/提示是否固定于视口、内容是否滚动在静态稿中未体现；候选方案是将底部组锚定底部安全区、上方内容可滚动。底部抽屉始终以底边为锚、高度随内容增长；模态的纵向 y 值只是源稿位置，居中或按内容锚定需确认。
- **固定组与弹性区**：卡片内部（标题/说明、图标/文本、数值/标签）、按钮与关闭图标、分区标签与内容保持固定关系；分区之间、卡片之间是可压缩或可滚动的弹性区（候选）。会员总览/会员订阅的底部 CTA、Footer 与法律入口，以及抽屉/模态的底部按钮应保持可触达；不能为了塞入内容压缩必要文案或触摸目标。
- **压缩与溢出顺序**：短屏、长文案或动态字号时，候选顺序为：先压缩区块/卡片之间的弹性间距 → 允许内容区滚动 → 不缩小必要文字、图标与按钮；抽屉/模态高度超过可用高度时，仅让内容区滚动，关闭与底部主按钮保持可达（待确认）。仍无法容纳时放开纵向定位目标并按阅读顺序滚动，底部内容须能滚动到安全区内。固定组内间距（如卡内 padding/gap、按钮组）不因屏宽缩小。
- **边界状态**：至少覆盖窄屏、长文案、动态字号、竖屏/横屏；有输入时另加键盘状态。源稿展示了默认、选中、已订阅（Active）、已领取（Added today）、折扣徽标和 BEST VALUE 等状态；过期/取消/恢复购买、加载、空、失败、重试、禁用、键盘、滚动和横屏状态没有证据，均为待确认。多语言文案变长时保留完整 CTA、协议和关闭入口；若可达性与比例目标冲突，以内容/操作完整性优先并由作者裁决。

## Business Preservation
- **会员总览 / 已订阅摘要**：保留订阅状态与 Active 徽标、套餐名称/周期/价格、每日 VIP 金币与 Added today 状态、可用余额、ALL INCLUDED 权益列表、No extra cost 说明、Today's coins added 状态、Manage Subscription；底部抽屉保留 Coins/Premium 分段、4 个权益 tiles、Active Subscription 摘要卡、footnote 与 Manage Subscription。
- **会员订阅 / 会员订阅底部弹窗**：保留 Weekly、Monthly、6 Months 三档、价格与折扣、BEST VALUE 徽标、权益列表（含强调项）、Get Premium、View all benefits、Price & coin value details、Legal、Restore purchase/Terms/Privacy；Wallet Value 卡保留 GET NOW、ADDED DAILY、总金币、价值与说明；保留 Coins/Premium 分段和关闭入口。
- **金币充值 / 金币充值底部弹窗**：保留余额、金币包 3×2 网格、选中态、加赠标签、Choose a pack、Continue 与 Continue with IAP（页）、Got it（抽屉）、Note、Contact support 文案与关闭入口；金币包数值、价格与加赠比例属于目标 App 业务内容。
- **会员权益展开**：保留 7 个权益详情行（Free Video Call、More Likes、See Who Likes You、Weekly Boost、7 Weekly Feed Greetings、3 Weekly Super Hi、Priority Matching）的图标、标题、说明、分隔与 Got it。
- **每日金币弹窗**：保留 VIP DAILY REWARD、金币图形、+100 coins 示例、说明、Available balance、Got it 与明日再来 footnote；关闭入口必须保留。
- **挽留弹窗**：保留 Please wait、说明、25% OFF COIN VALUE、金币 offer、总金币与 was 价格、明细、Weekly $18.99 主按钮与 Exit anyway 次级退出；具体金额和促销属于业务内容。
- **金币价值详情 / -2**：保留周/6 个月价格、Added after payment、每日奖励行、Total coins、Nominal coin value、折扣 badge、Legal、Got it；-2 追加的 180 天、订阅价格折扣等行按源稿保留，Footer/Restore/Terms/Privacy 保留。
- 功能、入口和状态的删除或改名必须经业务确认；不得因为源稿是英文而删掉必要协议、恢复购买或退出入口。

## Exceptions
- 会员订阅页使用整宽纵向套餐行（358 × 80，间距 16）；会员订阅底部弹窗与两个价格明细背景仍使用 110 × 126 三列套餐卡。两者不是同一布局，但属于同一个 B-A 的按屏例外。
- 会员订阅页权益网格为 5 行、列间距 56；会员总览权益网格为 4 行、列间距 16；两屏的权益网格不能互相套用。
- 会员订阅 Content 从 y96 起（紧贴 Header），其余全屏主内容从 y112 起；会员订阅底部抽屉内容从 y142 开始，已订阅摘要抽屉为 y380 固定高 464。
- 权益展开抽屉使用 24 水平内边距（内容 342），其余底部抽屉使用 16 水平内边距（内容 358）；模态统一 24 内边距与 16 间距。
- 会员订阅主按钮 x18（左右各 18），金币充值主/次按钮 x16（右 20）；抽屉内主按钮与内容容器再出现 354/358、342/358 的宽度差。均按源稿记录，未做静默修正。
- 没有为任何弹层/模态新建 B/C Variant；所有状态均归入 B-A。

## References
![会员总览（已订阅）参考图](/references/benefits-variant-a/preview.png)

![会员订阅参考图](/references/benefits-variant-a/preview-pass.png)

其余 9 屏（会员权益展开、已订阅会员底部弹窗、会员订阅底部弹窗、金币充值底部弹窗、挽留弹窗、每日金币弹窗、金币价值详情、金币价值详情-2、金币充值）按同一 Ardot 节点的图层与截图读取；未逐屏附公开图片。

## Open Questions
1. 目标设备的安全区实际值、状态栏/Home Indicator inset、横屏、键盘、分屏和动态字号的适配结果；源稿只提供 390 × 844 静态画板。
2. 会员订阅 Content 容器高度 569 与其子项 Legal/Link 超出容器（绝对 y670–724）不一致，是否需要重设容器高度或自动布局。
3. 会员订阅主按钮 354@x18 与金币充值按钮 354@x16（右 20）的对齐差异；抽屉内主按钮 354/358、次按钮 358/342、内容宽度 354/358 的差异，需确认统一策略。
4. 套餐卡列距源稿有两处：底部弹窗 Plans/Row 标 gap=13、价格明细背景标 gap=12；3×110+2×12=354，若用 13 则总宽 356，需确认应为哪个值，以及 357/358 的宽度取整来源。
5. 两个权益网格的列间距 16 与 56、行数 4/5 的差异是否为设计意图；会员订阅页权益网格行宽 348–358 不一致的规则。
6. 源稿文字/商务数据需要确认：`Get now 1,000 conis`、`Add daily 100 conis` 的 `conis` 拼写；会员订阅底部弹窗两个权益 tile 的 `See who Likes You` / `See who likes you` 是否重复；挽留弹窗总额 1,250 与明细 `550 now + 7 daily rewards of 100 + 50`（合计 1,300）不一致；各套餐折扣 badge 与价格是否为最终业务值。
7. 主按钮、底部状态 pill、Footer、Manage、抽屉主按钮是固定视口元素还是随内容滚动；抽屉/模态内容过长时的滚动区域与关闭/主按钮可达性。静态稿未体现。
8. 模态框的纵向定位是居中、按内容高度锚定还是固定 y；源稿 y146/162/207/111 不能直接作为通用规则。
9. 过期、取消、恢复购买、支付失败、加载、空、错误、禁用、键盘、横屏和滚动等边界状态未在源稿中展示；需要真实状态稿或产品规则。
10. 作者/设计师的审核人、日期、证据与 `published` 升格；当前 B-A 已标记 `deprecated`，本文不代表已批准。
