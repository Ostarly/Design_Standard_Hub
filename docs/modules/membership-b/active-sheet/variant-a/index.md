---
kind: variant
id: membership-b-active-sheet-variant-a
module: membership-b-active-sheet
variant: A
name: "已订阅会员底部弹窗 A · 订阅状态"
summary: "聊天页上的已订阅会员底部弹窗：Premium 激活 tab、四项权益摘要、YOUR SUBSCRIPTION 卡（Premium、6 Months pass、Active、每日 100 coins 说明）、价格链接与 Get Premium。"
version: 0.1.0
status: draft
example: false
tags: [membership, active, bottom-sheet, chat]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-b-active-sheet-variant-a/preview.png
---

# MB7-A · 已订阅会员底部弹窗 · Variant A

已订阅会员底部弹窗，来源为 Figma 文件「Flicker」（key `hu0dB6Yfsu9gXsoYa9unVx`）Section `leno·会员/金币订阅权益`（节点 `548:2958`）内源帧 `已订阅会员底部弹窗`（节点 `548:3543`），用户于 2026-12-25 提供。参考画布 **390 × 844 设计单位**；参考图为 2x 导出 **780 × 1688 px**。本组为「会员订阅B」，与仓库已有「会员订阅」（M）、「金币购买」（CP）分组来源与视觉不同。当前为 Variant A 待审阅草稿。

<VariantMeta />

<ReferenceViewer src="/references/membership-b-active-sheet-variant-a/preview.png" alt="已订阅会员底部弹窗参考图：聊天页上的绿色底部面板，Premium 激活 tab、权益摘要、YOUR SUBSCRIPTION 状态卡与 Get Premium" />

## Applicable Scenarios

适用于已订阅会员在聊天页内打开 `Premium` tab 时，查看订阅状态：包含四项权益摘要、`YOUR SUBSCRIPTION` 卡（Premium、6 Months pass、$139.99、Active、每日金币说明）、价格说明入口与底部操作。它用状态卡取代 MB5 的三列套餐选择，对应“已订阅”的弹窗态；与整页已订阅界面（MB2）不同。

不适用于未订阅订阅弹窗（MB5）、完整权益说明（MB6）、金币 tab 的充值弹窗（MB8）、整页已订阅状态（MB2）或挽留/价格明细。源稿只显示静态状态；`Get Premium` 与已订阅状态的关系、tab 切换、关闭、管理订阅入口、支付与加载结果均未提供。

## Page Structure

参考画布 **390 × 844**；节点位置为源帧内 100% 设计单位（绝对边界换算）。层级为：聊天页背景（可见到 y290）→ 从 y290 起的绿色面板（390 × 554）。

| 区块 | 参考位置 / 尺寸 | 类型与关系 | 来源与确认状态 |
| --- | --- | --- | --- |
| 背景聊天页（可见顶部） | iOS 状态栏实例 0, 0（390 × 50）；返回 16, 60（40 × 40，r20，`#0B0D03`）；头像 68, 58（44 × 44）；`Jennifer` 124, 62、`Active now` 124, 84；`•••` 338, 68；`Today` 胶囊 170, 130（50 × 20，r20，白色 5%）；Prompt 卡 16, 185（328 × 89，白色 5%，内文 `Someone out there is probably staring at your profile right now thinking, ‘Should I say hi?’ Beat them to it.` 32, 201） | 背景聊天页在面板上方可见，包含聊天头与 Prompt；更靠下的聊天内容被面板遮挡 | 节点 548:3546–548:3555 等；背景不是本弹窗内容 |
| 面板背景 | `Rectangle 34624428` 0, 290（390 × 554，渐变 `#8EBB1F` → `#C9EBA1`） | 底部面板从 y290 延伸到画布底；导出图顶部为圆角 | 节点 548:3580；源节点未记录圆角 |
| 面板顶部 tab 行 | 关闭图标 350, 310（24 × 24，白色）；`Coins` 81, 310（47 × 24，白色 70%，Poppins SemiBold 16）；`Premium` 236, 310（80 × 24，白色，Poppins Bold 16）；下划线 261, 338（22 × 3，r2，`#C3FE2A`）；分隔线 16, 356（358 × 0.5，白色 30%） | `Premium` 为激活 tab；`Coins` 未激活；顶部有分隔线 | 节点 548:3581–548:3589 |
| 权益摘要卡 | 16, 371（358 × 140，r20，`#FBF5FF` 30%）；标题 `YOUR PREMIUM · INCLUDED FREE` 113, 385；四个 20 × 20 图标在 x69 / 152 / 233 / 311，y417（`#445F00`）；四组说明 y441（x45 / 132 / 213 / 298，宽 69 / 61 / 60 / 47，高 34，居中）；`View all benefits` 152, 481（`#536800`） | 四项权益摘要与 MB5 相同，但位于本面板的 y371；图标相对标签下移 7 | 节点 548:3590、548:3594–548:3624 |
| 订阅标签 | `YOUR SUBSCRIPTION` 16, 527（115 × 17，白色 70%，Poppins Bold 11） | 状态卡上方的分区标题 | 节点 548:3602 |
| 订阅状态卡 | 16, 552（358 × 118，r16，`#8AAD00` 30%，白色 12% 描边）；白色图标块 33, 569（44 × 44，r12，内含 22 × 22 皇冠图）；`Premium` 85, 570（140 × 24，Poppins Bold 16，黑色）；`6 Months pass · $139.99` 85, 594（140 × 18，Poppins Regular 12，黑色 70%）；`Active` Pill 297, 578（62 × 26，r13，`#DFF3E4`，文字 `#2F8A5C` 12 Bold）；分隔线 33, 632（326 × 0.5，白色 40%）；说明 `100 coins are added daily when you open the app.` 33, 638.5（326 × 17，白色 70%，Poppins Regular 11） | 状态卡包含图标块、标题/方案、Active Pill 与下方说明；本帧没有套餐选择卡 | 节点 548:3603–548:3616 |
| 法务与价格链接 | `*OFF compared with coin value. Daily app visits required.` 24, 678（342 × 17，黑色 70%，Poppins Regular 11）；`Coin value & daily rewards` 24, 695（342 × 17，`#8AAD00`，Poppins Bold 11） | 状态卡下方两行；与 MB5 的法务文案不同（此处有开头 `*`） | 节点 548:3591–548:3592 |
| 主操作与底部说明 | 主按钮 24, 732（342 × 56，r999，`#111317`）；`Get Premium` 141, 747（115 × 26，Poppins Bold 17，白色）；底部说明 `500 coins now. 100 added daily when you open the app.` 42, 793（307 × 17，黑色 70%，Poppins Regular 11） | 主按钮与底部说明位于面板底部；文案仍为购买语义词，见 Exceptions | 节点 548:3593、548:3596–548:3597 |

### 对齐

- 面板内容主列 x16–374（358 宽）；权益卡、`YOUR SUBSCRIPTION` 标签、订阅状态卡都以 x16 对齐；法务/价格链接与主按钮内缩至 x24（宽 342）。顶部 tab 和关闭图标位于 y310；`Premium` 的下划线位于 x261–283。
- 权益摘要卡内四项与 MB5 同构：图标 x69 / 152 / 233 / 311，说明列约中心 x79 / 162 / 243 / 321；标题与 `View all benefits` 居中于卡片。与 MB5 相比，本面板的图标位于 y417（MB5 为 y410），说明仍为 y441，源稿在摘要卡内部有 7 单位的图标/说明间距差异。
- 订阅状态卡内部：图标块 x33（距卡左 17）、标题/方案 x85（图标块右缘 x77 后 8）、`Active` Pill 右缘 x359（卡右缘 x374，内部右 15 左右）；下方分隔线/说明 x33，宽 326。标题 `Premium` 与 `Active` 同处顶部行；说明在分隔线之后。
- 主按钮 x24–366；`Get Premium` 文本容器 x141–256；底部说明 x42–349（容器），导出图视觉位于按钮下方中部。背景聊天页的 Prompt 卡 x16–344 在面板上方，面板顶部 y290 与聊天内容衔接。
- 结算区（法务、链接、CTA、底部说明）水平内缩 8，与主列 16 的边缘不共线，按源节点保留。

### 间距

| 相邻边缘或关系 | 参考值（设计单位） | 类型与确认状态 |
| --- | ---: | --- |
| 面板顶（290）→ tab 顶（310） | 20 | 面板顶部留白 |
| tab 底（334）→ 下划线（338）→ 分隔线（356） | 4 / 14 | 激活标记与分隔线 |
| 分隔线（356）→ 权益卡顶（371） | 15 | tab 到权益摘要 |
| 权益卡底（511）→ `YOUR SUBSCRIPTION` 顶（527） | 16 | 摘要到订阅区 |
| 订阅标签底（544）→ 状态卡顶（552） | 8 | 标签到状态卡 |
| 状态卡底（670）→ 法务注释顶（678） | 8 | 卡片到注释 |
| 法务注释底（695）→ 价格链接顶（695） | 0 | 无缝相接 |
| 价格链接底（712）→ 主按钮顶（732） | 20 | 链接到主操作 |
| 主按钮底（788）→ 底部说明顶（793） | 5 | 主操作到说明 |
| 底部说明底（810）→ 画布底（844） | 34 | 源画布底部留白；目标设备需加底部安全区 |
| 状态卡内部：顶（552）→ 图标块顶（569） | 17 | 卡内留白 |
| 标题/方案到状态 Pill：标题（570）与 Pill（578） | 8 | 顶部行 |
| 顶部行底（约 612）→ 分隔线（632） | 20 | 卡内两大行之间 |
| 分隔线（632）→ 说明顶（638.5） | 6.5 | 说明与分隔线 |
| 说明底（655.5）→ 卡底（670） | 14.5 | 卡内底部 |
| 权益摘要内部：标题（385）→ 图标（417）→ 说明（441）→ 链接（481）→ 卡底（511） | 32 / 24 / 40 / 30 | 源卡内部留白 |
| 状态卡底到下方按钮整组（670→732） | 62 | 其中包含注释、链接与 20 间距 |

### 比例

- 面板宽 390（画布全宽），高 554 = 画布高 844 的 **65.6%**；内容主列宽 358 = 画布宽 **91.8%**（左右各 16）；法务与主按钮宽 342（`W − 48`）。权益卡高 140、状态卡 358 × 118（约 3.03:1）、主按钮 342 × 56；图标块 44、Pill 62 × 26、tab 下划线 22 × 3。
- 圆角：权益卡 20、状态卡 16、图标块 12、Pill 13、主按钮 999、下划线 2。面板渐变 `#8EBB1F` → `#C9EBA1`，状态卡 `#8AAD00` 30% 并带白色 12% 描边。
- 字体层级：tab 16；权益标题 10 Bold、说明 11 Regular、链接 11 Bold；订阅标签 11 Bold；状态卡标题 16 Bold、方案 12 Regular、Pill 12 Bold、说明 11 Regular；注释 11 Regular；CTA 17 Bold；底部说明 11 Regular。源稿未声明比例 token。

### 安全区域

- 源画面面板从 y290 起，占画布下部 554；背景聊天页在 y0–290 可见（状态栏、聊天头、Today、Prompt）。面板底部说明 y793–810，距画布底 34；没有 Home 指示条。
- 目标设备应以真实安全区约束：底部内容加底部 inset，顶部面板圆角/关闭与 tab 不被刘海或灵动岛遮挡；背景聊天页延伸到边缘。横屏、分屏、动态字号、键盘（本页无输入框）未展示。
- 若面板内容超过可用高度，需要定义滚动范围（权益摘要/订阅卡/说明）并保证 CTA 可达；源稿没有滚动容器。不能把 y290 / 554 当作所有设备固定值。

### 信息层级

1. **背景聊天页**：聊天头、Today 胶囊与 Prompt 卡露在面板上方，提供会话上下文。
2. **面板顶部**：`Coins` / `Premium` 双 tab，`Premium` 激活（黄绿下划线）；右上关闭。
3. **权益摘要**：四项图标/说明 + `View all benefits`。
4. **订阅状态卡**：`YOUR SUBSCRIPTION` 标签下是 Premium 图标块、`Premium`、`6 Months pass · $139.99`、绿色 `Active` Pill 与每日 100 coins 说明；它是本页唯一的状态核心。
5. **说明与操作**：法务注释、`Coin value & daily rewards` 链接、深色 `Get Premium` 主按钮和底部 `500 coins now...` 说明；它们与 Active 状态存在语义词冲突（见 Exceptions / Open Questions）。
6. 源稿没有改选套餐、续费、取消、管理订阅、加载或失败状态；不得由本页推断。

## 固定规则

以下为按源帧保留的结构约束（草稿，待作者复核）：

- 保留聊天页背景 + 从底部升起面板的层级；面板顶部关闭、`Coins` / `Premium` tab、`Premium` 激活下划线与分隔线都要存在。
- 保留 `YOUR PREMIUM · INCLUDED FREE` 四项权益摘要、`View all benefits`；保留本面板内图标相对 MB5 下移的源稿位置关系（行内图标/说明比例），不要直接套用整页。
- 保留 `YOUR SUBSCRIPTION` 标签与状态卡：白色皇冠图标块、`Premium`、`6 Months pass · $139.99`、`Active` Pill、分隔线与 `100 coins are added daily when you open the app.` 说明；本帧没有套餐选择卡，不能补成三列套餐。
- 保留法务注释 `*OFF compared with coin value. Daily app visits required.`、`Coin value & daily rewards`、`Get Premium` 主按钮与 `500 coins now. 100 added daily when you open the app.` 底部说明。
- 保留主按钮/链接内缩 x24、权益/状态卡 x16 的两种主列宽度关系；保留底部 5 的主按钮—说明间距。
- 源稿未提供改选套餐、管理订阅、tab 切换、关闭/支付/加载/失败行为；不据此补造。

## 视觉与业务来源

**视觉观察（仅来自本帧，未声明设计规范绑定）：**

- 面板背景为 `#8EBB1F` → `#C9EBA1` 的绿色渐变；导出图顶部圆角（节点无圆角记录）；权益摘要卡 `#FBF5FF` 30%；状态卡 `#8AAD00` 30%、白色 12% 描边。
- 字体（面板）为 **Poppins**：tab 16 SemiBold / Bold；权益标题 10 Bold、说明 11 Regular、链接 11 Bold；订阅标签 11 Bold；状态卡标题 16 Bold、方案 12 Regular、Pill 12 Bold、说明 11 Regular；法务 11 Regular、价格链接 11 Bold；CTA 17 Bold；底部说明 11 Regular。背景聊天头/状态栏为源页面的系统与聊天样式，不属于本面板。
- 颜色：面板渐变；`Premium`、关闭、标题/卡片标题等白色；未激活 `Coins` 白色 70%；激活下划线/选中 `#C3FE2A`；权益图标 `#445F00`、`View all benefits` `#536800`；状态卡 `#8AAD00` 30%；`Active` Pill `#DFF3E4` 底 + `#2F8A5C` 字；法务黑 70%、`Coin value & daily rewards` `#8AAD00`；CTA `#111317` + 白字。
- 形状：面板顶部圆角（导出图）；权益卡 r20；状态卡 r16；图标块 r12；Pill r13；CTA r999；tab 下划线 r2。白色皇冠图/图标为位图或矢量素材。
- 背景聊天页可见的 `Jennifer`、`Active now`、Prompt 文案与头像只作上下文；其下方 Pinned 等聊天元素被面板遮住。

**业务内容（源稿示例，不是规范）：**

- 权益摘要：`30 greetings every day`、`160 people to discover`、`1 min / day video free`、`See who likes you`；`YOUR PREMIUM · INCLUDED FREE`、`View all benefits`。
- 订阅状态：`Premium`、`6 Months pass · $139.99`、`Active`、`100 coins are added daily when you open the app.`。
- 底部：`*OFF compared with coin value. Daily app visits required.`、`Coin value & daily rewards`、`Get Premium`、`500 coins now. 100 added daily when you open the app.`。
- 背景：聊天 Prompt `Someone out there is probably staring... Beat them to it.`、`Jennifer`、`Active now` 等属于聊天示例。
- 这些价格、状态、金币说明与权益文案是源稿业务内容；目标 App 应由订阅数据与权益配置替换，不应照搬 `$139.99` / 100 coins / `Active` / `500 coins now`。

来源为 Figma「Flicker」（key `hu0dB6Yfsu9gXsoYa9unVx`）Section `leno·会员/金币订阅权益`（`548:2958`）源帧 `已订阅会员底部弹窗`（`548:3543`），用户于 2026-12-25 提供。本帧是「会员订阅B」的已订阅底部弹窗，和 MB5（未订阅套餐）、MB2（整页已订阅）、MB7 的整页对应（MB2）均不同层；与旧 M/CP 分组也不同。

## 随屏幕调整

- **坐标与安全区域**：面板锚定底部、宽度取视口全宽；背景聊天页延伸到屏幕边缘。以目标设备安全区为准，底部内容加底部 inset；顶部圆形面板边缘/关闭/tab 不可被状态栏或刘海遮挡。源稿面板顶 y290、底 844 是 390 × 844 下的结果，在横屏、分屏、灵动岛或更矮屏幕下要重算，不能固定。
- **尺寸与间距类型**：内容列宽建议 `W − 32`（源 358）；法务/主按钮宽 `W − 48`（源 342）。权益图标块 44、状态卡图标块/皇冠 44/22、Pill 62 × 26、tab 下划线 22 × 3 为源稿固定测量；状态卡、权益卡高度随文字换行可增长；说明/标签宽度为源稿值。面板高度由内容决定（源 554）；不能为保证截图的 554 而压缩文字或按钮。
- **纵向定位**：面板从底部升起，内容自上而下为 tab → 权益摘要 → `YOUR SUBSCRIPTION` 状态卡 → 注释/链接 → CTA → 底部说明。源稿未说明 CTA 是否吸底、面板是否可扩展；候选是内容超出可用高度时滚动中间内容，保持关闭/tab 与 CTA 可达。源稿 CTA 位于面板底上方 34；实际设备底部 inset 应参与定位。
- **固定组与弹性区**：tab 行、权益摘要内部四项、状态卡内部三行、注释/链接与 CTA/底部说明为固定组内关系；卡片之间的 15 / 16 / 8、注释到链接 0、链接到 CTA 20、CTA 到说明 5 是可压缩/调整的弹性区。图标块与 Pill 不随屏宽缩放；权益/状态文字可换行并增大卡片高度。聊天背景页不跟随面板内容滚动（候选）。
- **压缩与溢出顺序**：短屏或长文案时先压缩卡片之间空白与底部留白，再允许权益说明/状态卡方案/说明换行并增大卡片高度，最后让面板内部滚动；`Get Premium` 与关闭/tab 必须始终可达，不能覆盖权益或状态信息。不得通过缩字号、压扁 44 高图标块或裁切 Active Pill 维持 554 高。源稿没有溢出示例。
- **边界状态**：需验证窄屏、长方案（`6 Months pass · $139.99` 的本地化）、动态字号、横屏、分屏和 RTL（若支持）；本页无输入框，不涉及键盘。`Coins` tab 切换、其他已订阅方案、管理订阅、关闭/下拉/遮罩、支付/续费/取消与加载失败状态均未提供，待确认。
- **比例/无障碍冲突**：若权益或状态文案长度超过可用空间，应优先保留完整权益、Active 状态与 CTA，改用滚动/重排而非缩文字；源稿未定义断点。

## Business Preservation

- 保留背景聊天页上下文与面板的层级关系；保留面板右上关闭、`Coins` / `Premium` tab 与 `Premium` 激活下划线。
- 保留四项权益摘要（`30 greetings every day`、`160 people to discover`、`1 min / day video free`、`See who likes you`）、标题 `YOUR PREMIUM · INCLUDED FREE` 与 `View all benefits`。
- 保留 `YOUR SUBSCRIPTION` 标签与状态卡：皇冠图标块、`Premium`、`6 Months pass · $139.99`、`Active` Pill、分隔线与 `100 coins are added daily when you open the app.`。
- 保留法务注释、`Coin value & daily rewards`、`Get Premium` 主按钮与 `500 coins now. 100 added daily when you open the app.` 底部说明（但需在业务上确认已订阅状态是否应显示购买引导，见 Open Questions）。
- 保留 `Active` 状态的绿色 Pill 与状态卡位置；真实订阅方案、价格、每日金币与激活状态由目标 App 数据决定。不得删除关闭、tab、权益入口或主按钮。

## Exceptions

- **已订阅状态仍使用 `Get Premium` 与 `500 coins now...`**：状态卡显示 Active 和 6 Months pass，但底部 CTA 与说明仍指向购买/获得 500 金币的语境。本页按源稿保留这两处文案，不擅自改成“管理订阅”；需要作者确认是否是源稿未更新的占位。
- 状态卡 `Active` 与 MB2 的整页已订阅状态一致使用 `Premium` / `6 Months pass · $139.99` / `Active` / `100 coins are added daily...`，但 MB2 另有每日 VIP 金币卡、可用余额与 `Today's coins added` 主按钮；本页没有这些内容，二者不能合并成同一页面。
- 权益摘要与 MB5 同源（30 greetings / 160 people / 1 min / see who），但本页图标 y417、MB5 图标 y410；摘要卡内部留白不同。MB1/MB6 的 7 项权益也不等于这四个摘要。
- 本页没有套餐选择卡，也没有 `BEST VALUE`、`71% OFF*`、`51% OFF*` 或三列价格；不得从 MB5 复制。
- 顶部 tab 的 `Coins` 为未激活；面板下方 `Get Premium` 是深色 `#111317` 胶囊而非 MB1/MB5 的亮色 CTA；不得互换。
- 源节点 `Rectangle 34624428` 未记录面板圆角，导出图顶部有圆角；底部无 Home 指示条，安全区待确认。
- 背景聊天页包含更下方的 Prompt、Call cancelled、Outgoing opener、Preview Dock 等节点；在本帧中它们被面板遮挡，不属于可见内容。
- 源稿状态卡和底部说明的金额写法（`6 Months pass · $139.99` 与 `500 coins now`）不代表本面板已完成购买；这是静态例值。

## References

![已订阅会员底部弹窗参考图](/references/membership-b-active-sheet-variant-a/preview.png)

来源：Figma「Flicker」（key `hu0dB6Yfsu9gXsoYa9unVx`）Section `leno·会员/金币订阅权益`（节点 `548:2958`）/ 源帧 `已订阅会员底部弹窗`（节点 `548:3543`），用户于 2026-12-25 提供。参考图为源帧 2x 导出（780 × 1688 px），存放在 `/references/membership-b-active-sheet-variant-a/preview.png`。本页属于「会员订阅B」，与 M / CP 分组、MB5、MB2 不同。

## Open Questions

1. **已订阅状态下的 CTA 冲突**：状态卡为 `Active`，但主按钮仍是 `Get Premium`、底部说明仍是 `500 coins now. 100 added daily...`。这是源稿占位还是另有含义（如续费/升级）？是否应改为“Manage Subscription”或“Today's coins added”（参考 MB2）？
2. `YOUR SUBSCRIPTION` 卡显示 `6 Months pass · $139.99`，但源稿没有其它已订阅方案示例；该卡是否随用户实际方案/价格变化，Active 状态的判定与续费日期是否要展示。
3. 本面板与 MB5 的 `Premium` tab 状态切换关系：未订阅显示套餐（MB5），已订阅显示状态卡（MB7）；切换逻辑与状态来源，以及 `Coins` tab 是否进入 MB8。
4. 权益摘要的 4 项文案是否与 MB6 完整 7 项数据同源（数量口径不同）；`View all benefits` 是否进入 MB6；点击权益是否有详情。
5. 关闭 `✕`、点击遮罩/下拉、系统返回、主按钮、`Coin value & daily rewards` 的行为；支付/续费/取消/加载/失败状态。
6. 面板顶部圆角半径与底部 Safe Area；短屏、大字号与长方案文案下面板如何滚动、CTA 是否固定。
7. 背景聊天页在面板打开时是否仍可交互/被遮罩；面板展开时 Prompt 等聊天内容是否保持可见；这是否仅适用于聊天内入口。
8. 目标设备安全区、横屏、分屏、动态字号和多语言；视觉规范绑定与发布审核（本组配色与仓库 Flicker 规范的暖色不同），补齐审核人、日期、证据与 `published` 升格记录。当前保持 `draft`。
