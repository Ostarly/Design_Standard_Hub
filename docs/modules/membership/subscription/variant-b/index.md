---
kind: variant
id: membership-subscription-variant-b
module: membership-subscription
variant: B
name: "订阅套餐 B · 聊天内订阅弹窗"
summary: 聊天钱包抽屉内的订阅套餐：Coins/Premium 分段、4 个权益 tile、钱包价值卡、三列套餐卡与 Get Premium 按钮。
version: 0.1.0
status: draft
example: false
tags: [membership, subscription, sheet, wallet]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-subscription-variant-b/preview.png
---

# M1-B · 订阅套餐 · Variant B

来源为 Ardot 文件 `756907891796515` 节点 `548:4718` 的「会员订阅底部弹窗」（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/membership-subscription-variant-b/preview.png" alt="会员订阅底部弹窗参考图：聊天场景上的钱包分段、权益 tile、价值卡和三列套餐卡" />

## Applicable Scenarios
适用于聊天场景中从钱包入口打开的订阅购买抽屉：在底部抽屉内切换 Coins/Premium、查看权益、订阅价值与套餐并进入支付。底层聊天页面是上下文，不是本变体主体；整页订阅在 `M1-A`。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**。底层为聊天页面：Status Bar 390 × 44（y 0）、Chat Header 390 × 76（y 44）与 3 条 Chat Bubble 200 × 44（分别位于 x24/y150、x166/y206、x24/y262）。其上为遮罩和 `Sheet / Wallet`：x0、y142、整宽 390、高度 hug，顶部圆角 24，`padding 16/14/16/34`，`gap 14`；Home Indicator 390 × 34（y810）。

### 区块与尺寸
| 区块 | 源稿尺寸 / 结构 |
| --- | --- |
| Sheet / Handle | 342 × 4；居中 Grabber 36 × 4 |
| Sheet / Header | 358 × 26；标题 `Coins`；关闭图标 24 × 24 位于右上 |
| Segment / Wallet | 358 × 46，圆角 30；Thumb 178 × 40；Coins/Premium 两个 176 × 22 文本区 |
| Row / Included | 358 × 14；左 `YOUR PREMIUM · INCLUDED FREE`，右 `View all benefits` |
| Benefits / Tiles | 358 × 64，`gap 7`；4 个 84 × 64 tile（`padding 6/6/8/8`、`gap 4`、图标 20 × 20、标签区 72 宽） |
| Card / Wallet Value | 358 × 126；GET NOW 500、ADDED DAILY 100、3,500 coins / 30 daily rewards、$70.00 价值与金币图形 |
| CHOOSE YOUR PASS + Plans / Row | 分区标签；行 354 × 126，三张 110 × 126 套餐卡，源稿 `gap 13`；6 Months 卡带 BEST VALUE 徽标 |
| Legal | 358 宽；`*OFF compared with coin value. 500 coins now; 100 added daily when you open the app.` |
| Primary Button | 354 × 51，`Get Premium` |

### 对齐
抽屉占满宽度，正文按左右 16 内边距排布，内容列 358 宽；tile 内部图标与标签居中；钱包价值卡内左侧 GET NOW、右侧 ADDED DAILY 与价值，余额/总数沿卡片左右边缘对齐；套餐行的套餐名左对齐、价格与折扣右侧对齐；主按钮在内容宽度内居中。底层聊天页面的气泡布局不属于本抽屉主体，但需保留遮罩关系。

### 间距
抽屉内部纵向 `gap 14`，上内边距 14、下内边距 34、左右 16；tile 横向间距 7；tile 内 `gap 4`、左右 6、上下 8；Plan 行内三张卡水平排列，源稿列距 13；卡片内套餐名/价格/折扣按组件定义。关闭图标与 Header 在同一顶部区域，Header 标题在左，关闭在右。

### 比例
抽屉整宽（`W`），内容区宽 = `W − 32`（源稿 358）；tile 固定 84 × 64，4 个 tile 加 3 个间距共 357（源稿容器标 358）；套餐卡固定 110 × 126，3 个卡加 2 个间距按 12 计算为 354，按源稿 13 计算为 356；源稿行宽标 354。Wallet Value 卡固定 358 × 126。没有源稿确认的百分比 token。

### 安全区域
底部抽屉贴底，底部内边距 34 为 Home Indicator 留出空间；抽屉顶部在源稿 y142，内容从遮罩前展开。Status Bar 44 与 Home Indicator 34 是参考画板占位值，真实设备 inset 需重新计算，抽屉内容应停在底部安全区上方。源稿未展示键盘、分屏与横屏。

### 信息层级
顶部为抽屉 handle 与 `Coins` 标题；随后是 Coins/Premium 分段、INCLUDED FREE 行、4 个权益 tile、Wallet Value 价值卡、CHOOSE YOUR PASS 与套餐卡、Legal，最后是底部 Get Premium。分段控件与 `View all benefits` 是导航入口，套餐选择用选中态/BEST VALUE 徽标表达，主 CTA 位于最底部。

## 固定规则
- 保持底部抽屉整宽、顶部圆角 24、贴底、底部 padding 34；handle 居中，右上关闭图标必须保留。
- 保持 Coins/Premium 分段、权益 tile、Wallet Value 卡、CHOOSE YOUR PASS、三列套餐卡、Legal 与 Get Premium 的顺序。
- 保留 `YOUR PREMIUM · INCLUDED FREE`、`View all benefits` 与 4 个 tile；套餐卡保留名称、价格、折扣与 BEST VALUE 徽标。
- 视觉颜色、字体、圆角与组件内部样式引用 Flicker 设计规范；当前条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。金币数字、订阅价格、折扣和文案属于目标 App 业务内容；源稿的 GET NOW 500、ADDED DAILY 100、$70.00、30 daily rewards 等值仅作示例。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由源节点 `548:4718` 导出。

## 随屏幕调整
- **坐标与安全区域**：抽屉以底部安全区为锚、整宽展开，内边距随实际安全区计算；背景聊天内容可延伸至画布边缘，交互控件留在安全区；不把源稿 y142 或底部 34 当作固定设备值。
- **尺寸与间距类型**：抽屉内宽 `W − 32`；tile 固定 84 × 64、套餐卡固定 110 × 126、Wallet Value 卡固定 358 × 126；抽屉高度随内容 hug；源稿没有比例 token。
- **纵向定位**：抽屉底边固定，顶部随内容增高向上扩展；源稿 y142 仅是该状态的位置。若内容超高，候选方案是内部滚动并保持顶部关闭与底部 CTA 可达（待确认）。
- **固定组与弹性区**：分段/权益 tile/钱包卡片组内关系固定；卡片间和分区间的间距可压缩；套餐卡与 tile 不拉伸；底层聊天不应挤压抽屉内容。
- **压缩与溢出顺序**：短屏或长文案时先压缩分区空距、再滚动抽屉内容；不缩小必要文字和触控目标；Keep CTA 与关闭入口可达（候选，需确认）。
- **边界状态**：需验证窄屏、长文案、动态字号、键盘和横屏；已选中套餐、加载、支付失败和已订阅状态未在源稿中展示，待确认。

## Business Preservation
- 保留 Coins/Premium 分段与两个切换入口、`YOUR PREMIUM · INCLUDED FREE`、`View all benefits`。
- 保留 4 个权益 tile（`7 Weekly Feed Greetings`、`See who Likes You`、`1 min/day Video Free`、`See who likes you`；重复标签待确认）。
- 保留 Wallet Value 卡的 GET NOW、ADDED DAILY、总金币、每日奖励说明与价值入口。
- 保留 Weekly / Monthly / 6 Months 三档、价格、折扣、6 Months 的 BEST VALUE 徽标、Legal 与 Get Premium。
- 保留右上关闭入口和底部抽屉交互。

## Exceptions
- 本页套餐卡是 110 × 126 三列卡片；M1-A 整页是 358 × 80 纵向套餐行，两者不能互套。
- 4 个 tile 加间距合计 357，而源稿容器标 358；Plan 行标宽 354，源稿列距 13 与 3 × 110 + 2 × 13 = 356 不一致，需作者确认。
- 源稿中出现两个 `See who Likes You` / `See who likes you` tile 以及 Monthly 卡内两条 Meta（24% OFF 与 43% OFF）相邻/重复记录；本版保留源稿，未静默修改。
- 底层聊天与遮罩属于上下文场景，若目标 App 没有聊天钱包入口，本变体不自动成立。

## References
![会员订阅底部弹窗参考图](/references/membership-subscription-variant-b/preview.png)

## Open Questions
1. 套餐卡列距应以 12 还是 13 为准，Plan 行宽 354 与 3×110 的计算差如何统一；tile 容器 358 与 4×84+3×7=357 的 1 单位差是否为取整。
2. 重复 tile 标签、两个 `See who likes you` 与 Monthly 的重复 Meta 文字是否为设计错误；需要作者确认。
3. 抽屉内容超高时的滚动区域、关闭与 Get Premium 的可达性；源稿高度为 hug，没有交互证据。
4. Coins/Premium 分段的点击行为、当前选中态与 View all benefits 的去向；源稿是静态画板。
5. 源稿业务金额、折扣与权益文案是否为最终值；目标设备安全区与键盘状态未提供。
6. 作者/设计师的审核人、日期、证据与 `published` 升格；当前保持 `draft`。
