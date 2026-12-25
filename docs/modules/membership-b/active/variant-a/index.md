---
kind: variant
id: membership-b-active-variant-a
module: membership-b-active
variant: A
name: "已订阅会员 A · 状态与每日金币"
summary: "深黑底已订阅会员页：订阅状态卡、YOUR DAILY VIP COINS 卡、可用余额、权益网格、价格明细链接与今日金币已加入主按钮。"
version: 0.1.0
status: draft
example: false
tags: [membership, active, daily-coins, benefits]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-b-active-variant-a/preview.png
---

# MB2-A · 已订阅的会员界面 · Variant A

已订阅会员状态页，来源为 Figma 文件「Flicker」（key `hu0dB6Yfsu9gXsoYa9unVx`）Section `leno·会员/金币订阅权益`（节点 `548:2958`）内源帧 `已订阅的会员界面`（节点 `548:3127`），用户于 2026-12-25 提供。参考画布 **390 × 844 设计单位**；参考图为 2x 导出 **780 × 1688 px**。本组为「会员订阅B」，与仓库已有「会员订阅」（M）和「金币购买」（CP）分组是不同来源、不同视觉变体。当前为 Variant A 待审阅草稿。

<VariantMeta />

<ReferenceViewer src="/references/membership-b-active-variant-a/preview.png" alt="已订阅会员界面参考图：订阅状态卡、每日 VIP 金币卡、可用余额、四项权益与底部已领取主按钮" />

## Applicable Scenarios

适用于已经订阅会员的用户查看当前状态：展示订阅方案与 `Active` 状态、每日 VIP 金币 100 coins、可用余额、已包含的四项权益摘要、价格明细入口，并以“今日金币已加入”作为主操作。它与整页套餐选择（MB1）不同，不包含改选套餐、续费或价格卡。

不适用于未订阅用户的订阅选择（MB1 / MB5）、金币充值（MB4 / MB8）、挽留弹窗（MB3）、权益完整说明（MB6）或金币价值明细弹窗（MB10 / MB11）。源稿只提供静态状态；`Add today` 与“Today's coins added”之间的先后逻辑、点击后的结果、`Manage Subscription` 的去向均未提供。

## Page Structure

参考画布 **390 × 844**，背景 `#040500`；节点位置均为源帧内 100% 设计单位（绝对边界换算）。

| 区块 | 参考位置 / 尺寸 | 类型与关系 | 来源与确认状态 |
| --- | --- | --- | --- |
| 系统信息 | `9:41` 24, 12（28 × 21）；信号条 x296–317、y20–28；电池 348, 17（26 × 12） | 顶部自绘信息，`#12233A`，不是 iOS 状态栏实例 | 节点 548:3128–548:3133；参考画布占位 |
| 关闭入口 | 圆底 18, 48（36 × 36，`#0B0D03`）；`✕` 30, 55 | 左上独立入口 | 节点 548:3134–548:3135 |
| 页头 | `PREMIUM PASS` 18, 90；标题 `A little more, every day.` 18, 108（252 × 32）；副标题 `Your coins. Your connections. Your benefits.` 18, 140（259 × 18） | 单列左对齐，结构与 MB1 页头一致，文字不同 | 节点 548:3136–548:3138 |
| 订阅区标题 | `YOUR SUBSCRIPTION` 18, 164（342 × 17），白色 50%，Poppins Bold 11 | 卡片上方的分区标签 | 节点 548:3141 |
| 订阅卡 | 16, 188（358 × 104，r12，白色透明渐变）；白色皇冠图标块 32, 199（44 × 44，r12），图标 22 × 22；标题 `Premium` 88, 199；方案 `6 Months pass · $139.99` 88, 225；`Active` Pill 296, 206（62 × 26，r13） | 图标 + 标题/方案 + 右侧状态 Pill；下方分隔线与说明 | 节点 548:3142–548:3152 |
| 订阅说明 | 分隔线 36, 253（318 × 0.5，白色 20%）；说明 `100 coins are added daily when you open the app.` 36, 262（301 × 18） | 位于卡内标题行下方 | 节点 548:3143–548:3144 |
| 每日 VIP 金币卡 | 16, 308（358 × 132，r12，白色透明渐变）；标签 `YOUR DAILY VIP COINS` 34, 324；金币图 34, 349（39 × 38）；金额 `100` 82, 342（58 × 51，Poppins ExtraBold 34，`#C3FE2A`）；单位 `coins / day` 148, 364；`Add today` Pill 274, 353（84 × 26，r13）；说明 34, 406 | 卡片顶部标签；中部大金额 + 单位 + 右侧操作 Pill；底部备注 | 节点 548:3153–548:3160 |
| 余额行 | `Available balance` 16, 459（141 × 23，Poppins Bold 15）；金币图 306, 458.5（25 × 24）；余额 `1,100` 335, 457（44 × 27，Poppins ExtraBold 18） | 标签靠左、金额与金币图靠右，单独一行 | 节点 548:3161–548:3164 |
| 权益区 | `ALL INCLUDED` 16, 490；`No extra cost` 310, 490；4 行 × 2 列，图标 16 × 16 在 x16 / x222，行 y512 / 541 / 570 / 599；文字 11 px 在 x38 / x244，行 y511 / 540 / 569 / 598 | 与 MB1 相同的双列七项权益 + `View all details >` | 节点 548:3165–548:3188 |
| 价格明细链接 | `Price & coin value details` 18, 672（129 × 15，`#C3FE2A`，Poppins Bold 10） | 权益区与主操作之间的独立链接 | 节点 548:3139 |
| 主操作与底部 | 主按钮 18, 692（354 × 49，r16，`#D9FF78`），文字 `✓  Today's coins added` 115, 705；`Manage Subscription` 18, 747（354 × 20，居中，白色 70%，Poppins SemiBold 13）；Home 145, 830（100 × 4） | 已加入状态的主按钮 + 次级管理入口 | 节点 548:3189–548:3192、548:3140 |

### 对齐

- 页头、订阅分区与价格明细链接共享 x18 左缘；两张状态卡 x16–374；权益网格 x16 与 x222 两列。订阅卡内部图标列 x32，文字列 x88；每日 VIP 卡金币图 x34，金额 x82，单位 x148，说明 x34。两张卡右侧的 `Active` 与 `Add today` Pill 右缘均为 x358（卡右缘 x374，留 16 内边距）。
- 订阅卡标题行：皇冠图标块 44 × 44、标题/方案两行（起始 y199 / y225）与 `Active` Pill（y206）在同一横向区域；分隔线与说明左缘 x36，说明宽 301。
- 每日 VIP 卡：标签 x34；金币图 x34、金额 x82、单位 x148 组成同一行；`Add today` 位于该行右侧 y353；底部说明 x34 与标签同左缘。金额文字容器 y342–393，金币图 y349–387；单位容器 y364–384。
- 余额行左标签 x16，金额组 x306–379。源节点中余额数值容器右缘 x379，略超过卡片与内容列右缘 x374（差 5），按源稿保留。
- 权益第 4 行左列 `Priority Matching`（x39）与右列 `View all details >`（x224），图标在 x17 / x222；与上三行文字左缘 x38 / x244 有 1–2 单位差异。
- `Manage Subscription` 的文本框 x18–372，文字在框内居中；导出图居中于主按钮下方。

### 间距

| 相邻边缘或关系 | 参考值（设计单位） | 类型与确认状态 |
| --- | ---: | --- |
| eyebrow 底（105）→ 标题顶（108） | 3 | 页头组内 |
| 标题底（140）→ 副标题顶（140） | 0 | 源稿紧贴 |
| 副标题底（158）→ `YOUR SUBSCRIPTION` 顶（164） | 6 | 页头到订阅分区 |
| 分区标签底（181）→ 订阅卡顶（188） | 7 | 标签到卡片 |
| 订阅卡底（292）→ VIP 卡顶（308） | 16 | 两张状态卡之间 |
| Subscription 卡内部：顶（188）→ 图标块顶（199） | 11 | 卡内留白 |
| 图标块底（243）→ 分隔线（253） | 10 | 卡内两行之间 |
| 分隔线（253）→ 说明顶（262） | 9 | 说明与分隔线 |
| 说明底（280）→ 卡底（292） | 12 | 卡内底部留白 |
| Active Pill：标题行顶（199）→ Pill 顶（206） | 7 | 与标题/方案同一行区域 |
| VIP 卡内部：顶（308）→ 标签顶（324） | 16 | 卡内留白 |
| 标签底（341）→ 金额顶（342） | 1 | 紧接 |
| 金额/金币行底（约 393）→ 说明顶（406） | 13 | 卡内底部说明 |
| 说明底（424）→ 卡底（440） | 16 | 卡内底部留白 |
| VIP 卡底（440）→ 余额行顶（459） | 19 | 卡片到余额 |
| 余额行底（约 482）→ `ALL INCLUDED` 顶（490） | 8 | 余额到权益区 |
| 权益行间距 | 29（511→540→569→598） | 两列共享行节奏 |
| 末行权益底（约 615）→ 价格明细链接顶（672） | 57 | 大段留白 |
| 链接底（687）→ 主按钮顶（692） | 5 | 链接到主操作 |
| 主按钮底（741）→ `Manage Subscription` 顶（747） | 6 | 主操作到次级入口 |
| Manage 底（767）→ Home 指示条顶（830） | 63 | 底部参考区 |

### 比例

- 两张状态卡宽 358 = 画布宽 390 的 **91.8%**，左右各 16；主按钮宽 354 = `W − 36`（源 x18）。订阅卡 358 × 104（约 3.44:1），VIP 卡 358 × 132（约 2.71:1）。
- 皇冠图标块 44，每日金币图 39 × 38，余额金币图 25 × 24，权益图标 16，Home 指示条 100 × 4 为固定测量值。订阅卡与 VIP 卡使用白色透明渐变，源稿未给出比例或颜色 token。
- 权益为 4 行 × 2 列，行距 29；第 4 行右列是链接。金额 `100` 使用 34 px ExtraBold，`1,100` 使用 18 px ExtraBold；这些是源稿层级，不是跨设备字号指令。

### 安全区域

- 源画面顶部为自绘状态信息（y12–29），底部 Home 指示条 y830–834；它们不是设备安全区。关闭圆 y48、页头 y90；主按钮 y692–741、`Manage Subscription` y747–767。
- 目标设备应以真实顶部/底部安全区约束关闭、标题、卡片、主按钮与管理入口；背景可延伸到刘海与手势区后面。源稿未展示刘海、灵动岛、横屏、分屏或键盘；本页无输入框。
- 顶部信号/电池 `#12233A` 在深底上对比度很低，未改色；若目标设备使用真实状态栏，应由系统绘制。

### 信息层级

1. **页头**：`PREMIUM PASS`、标题与副标题建立“已订阅、每日更多”的语境。
2. **订阅卡**：`Premium`、`6 Months pass · $139.99` 与绿色 `Active` Pill 是当前身份；分隔线下的每日金币说明补充权益。
3. **每日 VIP 金币卡**：`YOUR DAILY VIP COINS` 标签、金币图、荧光黄绿大号 `100`、`coins / day` 是最醒目的数值；`Add today` 是卡片内操作。
4. **余额**：`Available balance` 与 `1,100` 是账户状态，不与每日奖励混在同一视觉层。
5. **权益与链接**：双列权益摘要和 `View all details >`、`Price & coin value details` 是次级信息。
6. **主操作**：底部亮黄绿按钮显示 `✓  Today's coins added`，是完成态；`Manage Subscription` 是弱化的次级入口。
7. 顶部的白色/白色 70% 文字、绿色 Pill 与黄绿金额构成对比层次；源稿没有给禁用或加载样式。

## 固定规则

以下为按源帧保留的结构约束（草稿，待作者复核）：

- 保留关闭圆形入口、`PREMIUM PASS`、标题 `A little more, every day.`、副标题与 `YOUR SUBSCRIPTION` 标签的顺序。
- 保留订阅卡：皇冠图标块、`Premium`、`6 Months pass · $139.99`、`Active` Pill、分隔线与 `100 coins are added daily when you open the app.` 说明；状态 Pill 在右侧，不能移到卡外。
- 保留每日 VIP 金币卡：标签 `YOUR DAILY VIP COINS`、金币图、大字 `100`、`coins / day`、`Add today` Pill 与底部说明；金额 `100` 的荧光黄绿强调不能与普通正文同色。
- 保留余额行（标签在左、金币图与 `1,100` 在右）、`ALL INCLUDED` / `No extra cost` 四项双列权益、`View all details >` 与 `Price & coin value details` 入口。
- 保留 `✓  Today's coins added` 主按钮和 `Manage Subscription` 次级入口，顺序为主按钮在上、管理入口在下；不得把它们合并或移除。
- 源稿没有提供套餐改选、续费、取消订阅、支付、加载或失败状态；这些不能据此页补造。

## 视觉与业务来源

**视觉观察（来自本帧，未声明设计规范绑定）：**

- 字体：全部为 **Poppins**。页头 eyebrow 10 Bold、标题 21 Bold、副标题 12 Regular；分区标签 11 Bold；订阅卡标题 17 Bold、方案 12 Regular、说明 12 Regular、Pill 12 Bold；VIP 标签 11 Bold、金额 34 ExtraBold、单位 13 Bold、说明 12 Regular、Pill 12 Bold；余额标签 15 Bold、金额 18 ExtraBold；权益 11 Regular；链接 10 Bold；主按钮 15 Bold；管理入口 13 SemiBold。
- 色与填充：背景 `#040500`；状态卡为白色透明渐变（源节点 `gradientStops`，卡片圆角 12）；`Active` / `Add today` Pill 为 `#DFF3E4` 底、`#2F8A5C` 字；每日金额与权益图标为 `#C3FE2A` / `#D9FF78`；主按钮 `#D9FF78` 底、黑色文字；分隔线白色 20%；其余正文为白色、白色 70% / 50%。
- 形状：关闭圆 36；皇冠块 44 r12；状态卡 r12；Pill r13；主按钮 r16；Home 指示条 r2。右侧金币图为位图素材。
- 顶部状态图标 `#12233A`、底部 Home 指示条与背景 `#040500` 的组合只作为源画面记录。

**业务内容（源稿示例，不是规范）：**

- 方案：`Premium`、`6 Months pass · $139.99`、`Active`。
- 每日奖励：`YOUR DAILY VIP COINS`、`100`、`coins / day`、`Add today`、`Today's coins are in your balance. See you tomorrow.`。
- 账户：`Available balance`、`1,100`；说明 `100 coins are added daily when you open the app.`。
- 权益：Free daily 1-min video call / More Likes / See Who Likes You / Weekly Boost / 7 Weekly Feed Greetings / 3 Weekly Super Hi / Priority Matching，以及 `No extra cost`、`View all details >`、`Price & coin value details`、`✓  Today's coins added`、`Manage Subscription`。
- 这些数值、套餐名称、权益文案和状态是源稿业务内容；目标 App 应使用真实订阅状态与金额，不应把 100 / 1,100 / $139.99 当作默认。

来源为 Figma「Flicker」（key `hu0dB6Yfsu9gXsoYa9unVx`）Section `leno·会员/金币订阅权益`（`548:2958`）源帧 `已订阅的会员界面`（`548:3127`），用户 2026-12-25 提供。本帧是「会员订阅B」变体，视觉与仓库已有 M / CP 组（暗色/橙色）不同；它与 MB1 共享页头与权益网格，但增加了订阅状态卡和每日 VIP 金币卡，且没有套餐选择。

## 随屏幕调整

- **坐标与安全区域**：以目标设备可用宽高为基准：`W = 画布宽 − 左右 inset`，`H = 画布高 − 上下 inset`。背景可延伸；状态卡、按钮、Pill 与关闭入口留在安全区内。源稿自绘状态区约 y0–40 与 Home 指示条 y830–834 不是设备 inset；在刘海、灵动岛、横屏、分屏或不同底部手势区下应重算，不能沿用 390 × 844 的坐标。
- **尺寸与间距类型**：状态卡建议宽 `W − 32`（源 358），主按钮宽 `W − 36`（源 354）；权益网格两列宽度固定按源稿排版，卡片高度由文本内容撑开。皇冠块 44、金币图 39 × 38 / 25 × 24、Pill 高度 26、关闭圆 36 为固定尺寸。若卡内说明换行，卡高增长而不是缩字号；两张卡之间的 16 与权益到链接的 57 可作为可压缩留白。
- **纵向定位**：页头与两张状态卡在顶部按顺序排列；余额与权益随后；主按钮与 `Manage Subscription` 位于源稿 y692–767。源稿未说明主按钮是否吸底及内容是否滚动。候选方案是以底部安全区为基准保留主按钮组，权益/说明溢出时滚动上方内容；底部留白与 Home 条之间不需要保留源稿的 63，具体待确认。
- **固定组与弹性区**：订阅卡（图标块、标题/方案、Active Pill、分隔线、说明）与 VIP 卡（标签、金币图、金额、单位、Pill、说明）是固定组内关系；权益两列、余额行和主操作组内部保持顺序。卡片之间、权益区到链接、链接到主按钮、主按钮到管理入口的留白为弹性区；文本与权益可换行增高，图标和 Pill 不缩放。
- **压缩与溢出顺序**：短屏先压缩权益到链接（源 57）、主按钮到 Footer 区域（63）和两张卡之间的空白；再让标题、方案、说明、权益文本换行；必要时让权益/状态内容滚动并保持主按钮与管理入口可达。不得把 `100` 主金额或权益图标缩小到难以阅读，也不得让主按钮覆盖正文。源稿没有溢出示例，最终顺序待设计确认。
- **边界状态**：需要验证窄屏、长方案名称（如 6 Months pass 的本地化）、动态字号、横屏、分屏与长权益表；本页无输入控件，不涉及键盘。套餐改选、续费、取消、支付失败、`Add today` / `Today's coins added` 的点击结果、管理订阅的去向与加载状态均未提供，待确认；不要凭静态画面增加或隐藏按钮。若大字号与固定布局冲突，保留完整内容与操作，优先滚动/重排。

## Business Preservation

- 保留关闭入口、`PREMIUM PASS`、`A little more, every day.` 与 `Your coins. Your connections. Your benefits.`。
- 保留订阅卡的所有元素：皇冠图标块、`Premium`、`6 Months pass · $139.99`、`Active` 状态、分隔线、`100 coins are added daily when you open the app.`。
- 保留每日 VIP 金币卡：`YOUR DAILY VIP COINS`、金币图、`100`、`coins / day`、`Add today`、`Today's coins are in your balance. See you tomorrow.`。
- 保留 `Available balance` 与 `1,100` 余额行、`ALL INCLUDED` / `No extra cost`、四项权益、`View all details >`。
- 保留 `Price & coin value details`、`✓  Today's coins added` 主按钮、`Manage Subscription` 次级入口与底部 Home 指示条（作为参考画布观察）。
- 真实套餐、价格、每日金币、余额与领取状态应由订阅/钱包数据决定；示例数值不具规范效力，不能用本页删除或改写目标 App 的管理、恢复、结算流程。

## Exceptions

- 本页显示 `6 Months pass · $139.99` 且状态为 `Active`；同一 Section 的 MB1 默认选中 `Weekly`，MB5 的套餐顺序与金额也不同。它们是不同静态快照，不组成同一价格状态；不可把 MB1/MB5 的套餐值套到本页。
- 本页同时出现 `Add today` Pill 和 `✓  Today's coins added` 主按钮：前者暗示操作，后者呈完成态。源稿没有说明前后状态或是否同时可见，按两处原文保留。
- 本页没有 MB1 的金币价值卡或套餐选择，也没有 MB5/MB7 的底部弹窗 CTA `Get Premium`；权益摘要沿用 MB1 的双列内容，但图标与文字列从 x18 / x40 / x246 改为 x16 / x38 / x244（源稿差异）。
- 余额数值文本容器右缘 x379，超过内容列右缘 x374；权益第 4 行左图标/文字与上三行有 1 px 差异；未静默修正。
- 顶部信号/电池颜色 `#12233A` 在深底上近乎不可见；`benefit/2/icon2` 等图层名只是素材名称，不能当作业务语义。
- 本页缺少加载、错误、支付、订阅变更与键盘状态；不补造。

## References

![已订阅会员界面参考图](/references/membership-b-active-variant-a/preview.png)

来源：Figma「Flicker」（key `hu0dB6Yfsu9gXsoYa9unVx`）Section `leno·会员/金币订阅权益`（节点 `548:2958`）/ 源帧 `已订阅的会员界面`（节点 `548:3127`），用户于 2026-12-25 提供。参考图为源帧 2x 导出（780 × 1688 px），存放在 `/references/membership-b-active-variant-a/preview.png`。本页属于「会员订阅B」，与 M / CP 分组及旧版暗色/橙色会员界面不同。

## Open Questions

1. `Add today` 与 `✓  Today's coins added` 的关系：是“可领取 → 已领取”的前后状态、每日自动加入后的完成提示，还是两个独立入口？点击 `Add today` 后按钮文案、余额与卡片描述如何变化？
2. 订阅方案 `6 Months pass · $139.99` 与 MB1 默认选中 Weekly、MB5/MB7 的套餐金额不同；该状态页是否应显示用户实际购买方案？`Manage Subscription` 打开何处（商店订阅管理、应用内套餐切换或其他）？
3. 每日 VIP 金币 `100` 与余额 `1,100` 的数字来源；是否与每日奖励、订阅周期或促销绑定；源稿的 `$139.99`、`100`、`1,100` 是否为最终业务值。
4. 主按钮与 `Manage Subscription` 是否固定在底部安全区，还是随页面滚动；权益区与链接之间的 57 留白在矮屏/大字号下是否可压缩。
5. 目标设备真实顶部/底部安全区、刘海/灵动岛、横屏、分屏、动态字号和平板宽度下的表现；本页无键盘，但需确认是否存在授权/支付弹层。
6. 加载、网络错误、订阅过期、恢复购买、取消续费、其他套餐的 `Active` 变体均未提供；是否需要在主按钮或状态卡上表达这些状态。
7. 源稿未指定设计规范绑定；仓库现有 Flicker 规范是暖色深色体系，与本页深绿/荧光黄绿不同。确认目标视觉规范，并补齐作者/设计师审核人、日期、证据与 `published` 升格记录；当前保持 `draft`。
