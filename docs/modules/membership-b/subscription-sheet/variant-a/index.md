---
kind: variant
id: membership-b-subscription-sheet-variant-a
module: membership-b-subscription-sheet
variant: A
name: "会员订阅底部弹窗 A · Premium 套餐"
summary: "聊天页上的会员订阅底部弹窗：Premium 激活 tab、500 GET NOW / 100 ADDED DAILY 与 3,500 coins 价值卡、四项权益、6 Months/Weekly/Monthly 三列套餐、价格链接与 Get Premium。"
version: 0.1.0
status: draft
example: false
tags: [membership, subscription, bottom-sheet, chat]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-b-subscription-sheet-variant-a/preview.png
---

# MB5-A · 会员订阅底部弹窗 · Variant A

会员订阅底部弹窗，来源为 Figma 文件「Flicker」（key `hu0dB6Yfsu9gXsoYa9unVx`）Section `leno·会员/金币订阅权益`（节点 `548:2958`）内源帧 `会员订阅底部弹窗`（节点 `548:3357`），用户于 2026-12-25 提供。参考画布 **390 × 844 设计单位**；参考图为 2x 导出 **780 × 1688 px**。本组为「会员订阅B」，与仓库已有「会员订阅」（M）、「金币购买」（CP）分组来源与视觉不同。当前为 Variant A 待审阅草稿。

<VariantMeta />

<ReferenceViewer src="/references/membership-b-subscription-sheet-variant-a/preview.png" alt="会员订阅底部弹窗参考图：聊天页上的绿色底部面板，Premium 激活 tab、金币价值卡、四项权益、三列套餐与 Get Premium" />

## Applicable Scenarios

适用于聊天页内从 `Premium` tab 打开的订阅底部弹窗：展示当期金币与现金价值、四项权益摘要、三档套餐（源稿 6 Months / Weekly / Monthly 横排，Weekly 选中）、价格说明入口与主按钮。它覆盖在聊天页之上，背景只露出顶部聊天头，不是整页订阅（MB1）。

不适用于整页订阅（MB1）、已订阅底部弹窗（MB7）、金币 tab 的充值弹窗（MB8）、完整权益说明（MB6）或价格明细弹窗（MB10 / MB11）。源稿只展示 `Premium` tab 激活与 Weekly 选中态；切换到 `Coins` tab、其他套餐选中、下拉关闭、点击遮罩、支付与失败状态均未提供。

## Page Structure

参考画布 **390 × 844**；节点位置为源帧内 100% 设计单位（绝对边界换算）。层级为：聊天页背景 → 底部面板；面板从 y135 覆盖到屏幕底部。

| 区块 | 参考位置 / 尺寸 | 类型与关系 | 来源与确认状态 |
| --- | --- | --- | --- |
| 背景聊天页（可见顶部） | iOS 状态栏实例 0, 0（390 × 50，系统 `9:41`）；返回按钮 16, 60（40 × 40，r20，`#0B0D03`）；头像 68, 58（44 × 44）；`Jennifer` 124, 62、`Active now` 124, 84；`•••` 338, 68 | 背景页顶部在面板上方可见；其余聊天内容被面板遮挡 | 节点 548:3360–548:3367 等；聊天页不是本弹窗内容，只作为上下文 |
| 面板背景 | `Rectangle 34624428` 0, 135（390 × 709，渐变 `#8EBB1F` → `#C9EBA1`） | 底部面板自 y135 起，延伸到画布底；导出图顶部为圆角 | 节点 548:3394；源节点未记录圆角，见 Open Questions |
| 面板顶部操作 | 关闭图标 350, 155（24 × 24，白色）；`Coins` 81, 155（47 × 24，白色 70%，Poppins SemiBold 16）；`Premium` 236, 155（80 × 24，白色，Poppins Bold 16）；下划线 261, 183（22 × 3，r2，`#C3FE2A`）；分隔线 16, 201（358 × 0.5，白色 30%） | 顶部为关闭按钮与双 tab；`Premium` 为激活项，下方黄绿短线；`Coins` 未激活 | 节点 548:3395–548:3403 |
| 金币价值卡 | 16, 213（358 × 143，r24，渐变 `#FCF7FF` → `#FBF5FF`）；左侧 GET NOW 53, 234 + 金币图 53, 253（28 × 27）+ `500` 89, 253（Poppins ExtraBold 26，`#8CC300`）；`+` 192, 240；右侧 ADDED DAILY 261, 234 + 金币图 261, 253 + `100` 297, 253；左下 `3,500 coins` 40, 287（Poppins Bold 20，黑色）与 `With 30 daily rewards` 40, 317；右下 `$70.00` 281, 290（Poppins Bold 20，黑色 50%）与 `COIN VALUE` 281, 320 | 上层两组金币数值与加号；下层左侧金币总值、右侧现金价值；浅色卡内用黑字与绿色金额 | 节点 548:3404–548:3422 |
| 权益摘要卡 | 16, 371（358 × 140，r20，`#FBF5FF` 30%）；标题 `YOUR PREMIUM · INCLUDED FREE` 113, 385；四个 20 × 20 图标在 x69 / 152 / 233 / 311，y410（`#445F00`）；四组说明在 x45 / 132 / 213 / 298，y441（各宽 69 / 61 / 60 / 47，高 34，居中）；`View all benefits` 152, 481（`#536800`，Poppins Bold 11） | 四项权益以图标 + 两行说明横排；下方为查看全部入口 | 节点 548:3423–548:3424、548:3441–548:3457 |
| 套餐标签行 | `CHOOSE YOUR PASS` 16, 534（Poppins Bold 10，黑色 70%）；`3 plans · all benefits` 275, 534（Poppins Regular 10，黑色 70%） | 左侧分区标签、右侧方案数量说明 | 节点 548:3424、548:3445 |
| 三列套餐 | 三卡 108 × 103，y563：6 Months x16（r16，`#8AAD00` 30%，白色 12% 描边；63% OFF 徽标 22, 557）；Weekly x141（r22，`#8AAD00`，`#D9FF78` 1.5 描边，选中）；Monthly x266（r16，`#8AAD00` 30%，白色 12% 描边；24% OFF 徽标 272, 557）；标题在 y588 / 589 / 586，价格在 y612 / 613 / 610 | 6 Months / Weekly / Monthly 三列；Weekly 居中选中；两侧卡片带 `63% OFF`、`24% OFF` 徽标，Weekly 无徽标 | 节点 548:3425–548:3437 |
| 套餐文案 | 6 Months `$139.99`；Weekly `$18.99`；Monthly `$39.99`；标题 Poppins Bold 13 白色；价格 Poppins Bold 18 白色 | 三档套餐标题与价格；金额属于源稿业务内容 | 节点 548:3432–548:3437 |
| 法务与价格链接 | `OFF compared with coin value. Daily app visits required.` 24, 678（342 × 17，黑色 70%，Poppins Regular 11）；`Coin value & daily rewards` 24, 695（342 × 17，`#8AAD00`，Poppins Bold 11） | 注释在上、链接紧接在下；左缘 x24 | 节点 548:3438–548:3439 |
| 主操作 | 24, 732（342 × 56，r999，`#111317`）；`Get Premium ` 143, 747（115 × 26，Poppins Bold 17，白色） | 深色胶囊主按钮，位于价格链接下方 | 节点 548:3440、548:3443 |
| 底部说明 | `500 coins now. 100 added daily when you open the app.` 42, 793（307 × 17，黑色 70%，Poppins Regular 11） | 主按钮下方的单行说明 | 节点 548:3444 |

### 对齐

- 面板内容主列 x16–374（358 宽）：金币价值卡、权益摘要卡、套餐标签与三列套餐都以 x16 对齐；法务注释、价格链接与主按钮向内缩到 x24（宽 342）。顶部 tab 的 `Coins` x81、`Premium` x236，二者之间的激活下划线位于 `Premium` 文本下方 x261–283。
- 价值卡内部：左右两组数值（GET NOW 组 x53、ADDED DAILY 组 x261）在卡片内分列；`+` 在两列中间 x192；左下的 `3,500 coins` 与 `With 30 daily rewards` 左对齐 x40；右下的 `$70.00`、`COIN VALUE` 右对齐到 x350。顶部的字与金币图按 28 × 27 图标高度对齐。
- 权益摘要的四个图标与说明列在 358 宽卡片内均布：图标 x69 / 152 / 233 / 311，说明列中心约 x79 / 162 / 243 / 321；标题和 `View all benefits` 水平居中于卡片。
- 三列套餐卡 x16 / 141 / 266，宽 108，间隙各 17；选中 Weekly 卡圆角 22、两侧圆角 16；三张卡的标题、价格均左对齐（Weekly 卡内文字经居中后 x170 / 167；6 Months x40；Monthly x293 / 292）。
- 背景聊天页的返回、头像、姓名与更多按钮保留在面板上方；面板顶部关闭按钮 x350–374，与主内容 x16–374 的右缘一致。面板覆盖聊天内容，不能把聊天输入框位置用于弹窗内容。
- 法务注释与价格链接的宽 342 与主按钮同宽；CTA 文本容器 x143–258（中心约 200），按导出图视觉居中。

### 间距

| 相邻边缘或关系 | 参考值（设计单位） | 类型与确认状态 |
| --- | ---: | --- |
| 面板顶（135）→ tab 顶（155） | 20 | 面板内顶部留白 |
| tab 底（179）→ 下划线顶（183） | 4 | 激活标记 |
| 下划线底（186）→ 分隔线（201） | 15 | 分隔线前留白 |
| 分隔线（201）→ 价值卡顶（213） | 12 | 分隔线到内容卡 |
| 价值卡底（356）→ 权益摘要卡顶（371） | 15 | 两张内容卡之间 |
| 权益摘要卡底（511）→ 套餐标签顶（534） | 23 | 卡片到套餐区 |
| 套餐标签底（549）→ 套餐卡顶（563） | 14 | 标签到套餐 |
| 折扣徽标顶（557）→ 卡片顶（563） | −6（向上叠出） | 6 Months / Monthly 的徽标叠层 |
| 套餐卡底（666）→ 法务注释顶（678） | 12 | 套餐到注释 |
| 法务注释底（695）→ 价格链接顶（695） | 0 | 无缝相接（节点 y678+17 = 695） |
| 价格链接底（712）→ 主按钮顶（732） | 20 | 链接到主操作 |
| 主按钮底（788）→ 底部说明顶（793） | 5 | 主操作到说明 |
| 底部说明底（810）→ 画布底（844） | 34 | 源画布底部留白；目标设备需加底部安全区 |
| 套餐卡横向间隙 | 17（16+108→141→249→266） | 三列均布 |
| 权益摘要图标底（430）→ 说明顶（441） | 11 | 图标到两行说明 |
| 价值卡内部：顶（213）→标签（234）；标签底（251）→金币图/数值（253）；数值行底（279）→总值（287）；总值底（317）→卡底（356） | 21 / 2 / 8 / 39 | 源卡内部留白 |

### 比例

- 面板宽 390（画布全宽），高 709 = 画布高 844 的 **84.0%**；内容宽 358 = 画布宽 **91.8%**（左右各 16）；主按钮/注释宽 342（`W − 48`，左右各 24）。价值卡高 143、权益摘要卡高 140、三列套餐卡 108 × 103；主按钮高 56。
- 三列套餐卡宽约为内容宽 358 的 30.2%，间隙 17 约 4.7%；价值卡内左右两组数值对称分布在内容宽上。圆角：价值卡 24、摘要卡 20、套餐卡 22 / 16、主按钮 999、tab 下划线 2、折扣徽标 6。
- 字体层级：tab 16 SemiBold / Bold；价值 GET NOW/ADDED DAILY 11 Bold、金额 26 ExtraBold、总值/现金 20 Bold；权益说明 11 Regular、标题 10 Bold；套餐标题 13 Bold、价格 18 Bold；折扣 9 Bold；注释 11 Regular；CTA 17 Bold。均为源稿测量。

### 安全区域

- 面板覆盖 390 × 844 的 y135–844；源稿背景聊天页使用 iOS 状态栏实例（50 高）与聊天头，但页面底部没有 Home 指示条。面板底部说明位于 y793–810，距离画布底 34。
- 目标设备应使用真实顶部/底部安全区：面板底部需要额外底部 inset，顶部圆角/关闭按钮/ tab 不能被刘海或灵动岛遮挡；背景聊天上下文可延伸到屏幕边缘。面板内容较长时需允许内部滚动；源稿没有定义滚动容器，待确认。
- 源稿没有键盘、横屏、分屏或动态字号展示；本页没有输入框。需要验证面板在短屏、长文案与更大字号下仍能让关闭、tab、套餐与 CTA 可达。

### 信息层级

1. **面板顶部**：`Coins` / `Premium` 双 tab 与选中下划线；`Premium` 为当前页；关闭按钮在右上。背景是聊天页，顶部保留聊天头。
2. **金币价值卡**：GET NOW 500 + ADDED DAILY 100，对应 `3,500 coins`、`$70.00` 与 `30 daily rewards`，是最大的说明卡。
3. **权益摘要**：`YOUR PREMIUM · INCLUDED FREE` + 四个图标/两行说明 + `View all benefits`，把权益缩成摘要。
4. **套餐**：`CHOOSE YOUR PASS` 与 `3 plans · all benefits`；6 Months / Weekly / Monthly 三列，Weekly 以实心 `#8AAD00`、r22 和较亮的描边居中选中，6 Months 与 Monthly 为半透明次级卡，顶部有 63% / 24% 折扣徽标。
5. **说明与操作**：法务单行注释、`Coin value & daily rewards` 链接；最后是深色 `Get Premium` 主按钮与底部“500 coins now…”说明。
6. 源稿没有给“选择套餐后价值卡是否变化”的视觉；本页只显示 Weekly 选中与当前价值卡数值并列。

## 固定规则

以下为按源帧保留的结构约束（草稿，待作者复核）：

- 保留“聊天页背景 + 从底部升起的绿色面板”层级；面板顶部 tab 行（关闭、Coins、Premium、激活下划线、分隔线）必须存在，`Premium` 为当前态时使用黄绿下划线。
- 保留金币价值卡的 GET NOW / ADDED DAILY 两组数值、加号、`3,500 coins` / `With 30 daily rewards` 与 `$70.00` / `COIN VALUE` 左右结构。
- 保留 `YOUR PREMIUM · INCLUDED FREE` 四项权益摘要、`View all benefits`、`CHOOSE YOUR PASS` / `3 plans · all benefits` 与三列套餐顺序（6 Months / Weekly / Monthly）；Weekly 保持居中选中，6 Months 与 Monthly 带 63% / 24% 折扣徽标。
- 保留法务注释、`Coin value & daily rewards` 链接、`Get Premium` 主按钮与底部 `500 coins now. 100 added daily when you open the app.` 说明；注释与链接内缩到 x24，主按钮同宽。
- 面板与背景聊天页的相对层级保持；源稿顶部命令为返回/头像/姓名/更多菜单，底部聊天输入区被面板遮挡。
- 源稿没有支付、关闭、tab 切换、套餐切换后的结果、遮罩点击或下拉手势证据；不补造。背景聊天内容和本弹窗的营销数值是源稿业务内容。

## 视觉与业务来源

**视觉观察（来自本帧，未声明设计规范绑定）：**

- 面板背景：从 `#8EBB1F` 到 `#C9EBA1` 的绿色渐变；导出图顶部为圆角（节点 `Rectangle 34624428` 无圆角记录），内部卡片为浅色 `#FCF7FF` → `#FBF5FF` 渐变（价值卡）与 `#FBF5FF` 30%（权益卡）。
- 字体（面板）：**Poppins**。tab 16 SemiBold（Coins）/ Bold（Premium）；价值标签 11 Bold；金额 26 ExtraBold；总值/现金 20 Bold；权益标题 10 Bold、说明 11 Regular、链接 11 Bold；套餐标题 13 Bold、价格 18 Bold、折扣徽标 9 Bold；注释 11 Regular；主按钮 17 Bold；底部说明 11 Regular。背景聊天页的状态栏是系统实例、发送按钮用 `Euclid Circular A`，不属于本面板的字层级。
- 颜色：面板渐变 `#8EBB1F` / `#C9EBA1`；浅卡 `#FCF7FF` / `#FBF5FF`；`Premium`/关闭/标题为白；`Coins` 与未激活文字白色 70%；激活下划线、选中描边 `#C3FE2A` / `#D9FF78`；价值金额 `#8CC300`；权益图标 `#445F00`、链接 `#536800`；套餐选中/次级底 `#8AAD00`（30% 半透明）、折扣徽标 `#F2C94C` + 文字 `#5A3A16`；主按钮 `#111317` + 白字；注释黑色 70%。
- 形状：面板（导出图圆角，节点未记录）、价值卡 r24、权益卡 r20、套餐卡 r22 / r16、折扣徽标 r6、主按钮 r999、tab 下划线 r2。顶部渐变面板与面板内卡片分别是圆角矩形；聊天页返回按钮为 40 × 40 r20。

**业务内容（源稿示例，不是规范）：**

- 价值卡：GET NOW `500`；ADDED DAILY `100`；`3,500 coins`；`With 30 daily rewards`；`$70.00`；`COIN VALUE`。
- 权益摘要：`30 greetings every day`、`160 people to discover`、`1 min / day video free`、`See who likes you`；`View all benefits`。
- 套餐：6 Months `$139.99` / `63% OFF`；Weekly `$18.99`；Monthly `$39.99` / `24% OFF`；`3 plans · all benefits`。
- 法务：`OFF compared with coin value. Daily app visits required.`；`Coin value & daily rewards`；`500 coins now. 100 added daily when you open the app.`；`Get Premium`。
- 聊天头（背景）：`Jennifer`、`Active now`；聊天素材与文案属于源稿背景，目标 App 应以实际会话替换。

来源为 Figma「Flicker」（key `hu0dB6Yfsu9gXsoYa9unVx`）Section `leno·会员/金币订阅权益`（`548:2958`）源帧 `会员订阅底部弹窗`（`548:3357`），用户 2026-12-25 提供。本帧是「会员订阅B」的底部弹窗变体，与 MB1 的页头、价值卡数值、套餐顺序、折扣与 CTA 不同，也不同于旧 M / CP 分组。

## 随屏幕调整

- **坐标与安全区域**：面板是底部弹层，宽度取画布/视口全宽，背景聊天页延伸至屏幕边缘；以目标设备安全区为基准，面板底部内容需加上底部 inset，顶部 tab/关闭不能落入状态栏。源稿面板从 y135 开始，背景聊天头在其上方；在横屏、分屏、刘海/灵动岛或不同高度设备上要重算，不能固定 y135。
- **尺寸与间距类型**：内容列宽建议 `W − 32`（源 358），法务与主按钮宽 `W − 48`（源 342）；套餐三列在参考宽下 108 × 103，窄屏可按列宽等分并让卡高/文字自适应，不能缩字号。金币图 28 × 27、权益图标 20、tab 下划线 22 × 3 为固定尺寸。面板高度由内容决定；源稿 709 高是 390 × 844 下的结果，不是固定高度。价值卡与权益卡的文字换行时卡高应增长。
- **纵向定位**：面板锚定底部，顶部由内容高度决定（源稿 y135）；内容自上而下为 tab → 价值卡 → 权益摘要 → 套餐 → 注释/链接 → 主按钮 → 说明。CTA 与底部说明随内容位于面板底部上方；源稿未说明 CTA 是否吸底。候选方案：面板内容超出 `H` 时先压缩卡片间空白，仍不足则让面板内部滚动，并保证 CTA 可达。
- **固定组与弹性区**：tab 行、价值卡内部左右两列与上下两层、权益摘要四项横排、三列套餐（6 Months / Weekly / Monthly）、注释/链接、CTA/说明是固定组。卡片间距 15 / 23 / 14 / 12、套餐横向间隙 17 与面板底部留白是可压缩弹性区；顶部圆角与关闭、tab 必须在滚动时保持可见（候选）。聊天背景页在面板外，滚动面板时不应跟随滚动（待确认）。
- **压缩与溢出顺序**：短屏或长文案时，候选顺序为：压缩价值卡/权益卡/套餐区之间的空白 → 允许价值卡说明、权益两行说明、套餐标题/价格换行并增高卡片 → 面板内容滚动。`Get Premium` 主按钮与关闭/tab 保持可达，不缩小必要文字与触控目标；注释与说明可以换行；价值卡左右两组数值不可相互覆盖。源稿没有溢出示例。
- **边界状态**：需要验证窄屏、长金额、多语言（权益两行说明）、动态字号、横屏、分屏与不同底部安全区；本页无输入框，不涉及键盘。`Coins` tab 切换、其他套餐选中（6 Months / Monthly）、面板关闭/下拉、遮罩、支付取消/失败/加载与恢复购买状态未提供，待确认；没有证据前不补造。

## Business Preservation

- 保留顶部聊天背景、状态与聊天头（返回、头像、`Jennifer`、`Active now`、`•••`）作为面板上下文；保留面板右上关闭入口。
- 保留 tab：`Coins`（未激活）与 `Premium`（激活、下划线），保持 `Premium` 默认页。
- 保留金币价值卡：GET NOW `500`、ADDED DAILY `100`、加号、`3,500 coins`、`With 30 daily rewards`、`$70.00`、`COIN VALUE`。
- 保留权益摘要标题 `YOUR PREMIUM · INCLUDED FREE`、四项图标说明、`View all benefits`。
- 保留 `CHOOSE YOUR PASS` / `3 plans · all benefits`、6 Months / Weekly / Monthly 三列、`63% OFF` / `24% OFF` 徽标、Weekly 选中态与 `$139.99` / `$18.99` / `$39.99`。
- 保留 `OFF compared with coin value. Daily app visits required.`、`Coin value & daily rewards`、`Get Premium` 与 `500 coins now. 100 added daily when you open the app.`。
- 真实订阅价格、金币赠送、每日奖励、折扣与权益数量属于目标 App 业务内容；示例值不得覆盖目标业务，但弹层结构与入口必须保留。

## Exceptions

- 源稿选中 Weekly（7 天周期），但价值卡写 `With 30 daily rewards` 与 `3,500 coins`，底部说明写 `500 coins now. 100 added daily...`；这组数值与 Monthly（30 天）/ Weekly 的对应关系不一致，按原文并列保留，详见 Open Questions。`$70.00` 与 3,500 coins 在 50 coins=$1 的口径下自洽，但 Weekly 的 7 天周期不在该卡内说明。
- `6 Months` 与 `Monthly` 带 `63% OFF` / `24% OFF` 徽标，Weekly 无徽标；徽标相对卡顶向上叠出（y557 对 y563）。徽标不是普通卡片内文本。
- 源节点 `Rectangle 34624428` 只记录 `cornerRadius` 为空/0，但导出图上面板顶部两个角明显为圆角；本页按导出图描述顶部圆角，实际半径待确认。
- 背景聊天页使用的系统状态栏与 `Euclid Circular A` 发送按钮不参与面板排版；面板内主要使用 Poppins。`Get Premium ` 文本末尾带空格（节点原值）。
- 权益摘要的四项说明（30 greetings / 160 people / 1 min/day / see who likes you）与 MB1/MB6 的权益标题和数量（如 7 Weekly Feed Greetings、3 Weekly Super Hi）不是同一组文案；这是不同层级的摘要，不能据此页改写完整权益。
- 三列套餐顺序（6 Months / Weekly / Monthly）与 MB1 的套餐顺序（Weekly / Monthly / 6 Months）及数值不同；不能把本页作为 MB1 的局部内容。
- 源稿没有显示面板顶部圆角半径、底部 Home 指示条及 Safe Area；这些需在入库前确认。

## References

![会员订阅底部弹窗参考图](/references/membership-b-subscription-sheet-variant-a/preview.png)

来源：Figma「Flicker」（key `hu0dB6Yfsu9gXsoYa9unVx`）Section `leno·会员/金币订阅权益`（节点 `548:2958`）/ 源帧 `会员订阅底部弹窗`（节点 `548:3357`），用户于 2026-12-25 提供。参考图为源帧 2x 导出（780 × 1688 px），存放在 `/references/membership-b-subscription-sheet-variant-a/preview.png`。本页属于「会员订阅B」，与 M / CP 组及整页订阅不同。

## Open Questions

1. 价值卡显示 `500 + 100 daily`、`3,500 coins`、`With 30 daily rewards`，但选中套餐是 Weekly（7 天）；这是默认展示 Monthly 价值的数据、Weekly 卡的漏项，还是源稿占位？切换套餐后价值卡与底部说明应如何联动？
2. 6 Months / Monthly 的 `63% OFF` / `24% OFF` 如何计算、面向什么基准；Weekly 为什么没有折扣徽标；三档套餐是否都应有 coins / daily rewards 说明（本帧仅列标题与价格）。
3. 面板顶部圆角的实际半径及底部安全区行为（源稿面板到 y844，未见 Home 指示条）；在矮屏/大字号内容超出时是滚动、扩展还是压缩。
4. `Coins` tab 的切换去向是否就是 MB8 的金币充值弹窗；`Premium` 是否为默认页；关闭、下拉、点击遮罩如何退出；返回聊天后状态是否保留。
5. 权益摘要四项文案与完整权益页（MB6）的标题/数量不一致（30 greetings / 160 people / 1 min / see who）。本弹窗应采用哪套口径，是否动态绑定订阅档位？
6. `Get Premium`、`View all benefits`、`Coin value & daily rewards` 的目标页面/弹层与支付流程；加载、失败、取消、恢复购买与已订阅状态均未展示（已订阅状态见 MB7）。
7. 目标设备的真实安全区、横屏、分屏、动态字号与多语言（尤其是三列套餐与两行权益说明的宽度）；背景聊天页在面板打开时是否变暗/禁用。
8. 视觉规范绑定与发布审核：本组深绿/荧光黄绿与仓库 Flicker 规范的暖色不同；请确认绑定关系，并补齐审核人、日期、证据与 `published` 升格记录。当前保持 `draft`。
