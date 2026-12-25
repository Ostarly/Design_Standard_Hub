---
kind: variant
id: profile-profile-2-variant-a
module: profile-profile-2
variant: A
name: "profile-2 · Me · 个人中心"
summary: "Me · 个人中心：暖暗色渐变头部、资料统计、28% 完成度、Daily Bonus、Wallet、Premium、Privacy & safety 与五项文字底栏。"
version: 0.1.0
status: draft
example: false
tags: [profile, me, dark]
modes: [Enforce, Inherit, Adaptive]
preview: /references/profile-profile-2-variant-a/reference.webp
---

# P2-A · profile-2 · Me · 个人中心

Me 个人中心页面，来源为 Figma「ellie」Page `02 · Screens` 的 Section `Section 3`（节点 `233:2014`）内源帧 `Me · 个人中心`（节点 `226:2217`）。参考画布 **390 × 986 设计单位**；参考图为 2x（780 × 1972 px WebP）。当前为 Variant A 待审阅草稿。

<VariantMeta />

<ReferenceViewer src="/references/profile-profile-2-variant-a/reference.webp" alt="profile-2 Me 个人中心参考图：暖暗色个人资料、统计、资料完成度、Daily Bonus、Wallet 与底部导航" />

## Applicable Scenarios

适用于暗色/暖暗主题的个人中心：上方用渐变背景承载头像与身份、下方展示统计、资料完成度、每日奖励、钱包、Premium 与隐私设置，底部为五项文字导航。源帧为 390 × 986，属于较高参考帧；实际滚动视口待确认。

不适用于 profile-1 的浅色 iOS 总览、profile-3 的深色 Profile、个人资料编辑流程或购买流程。截图只展示“Me”激活的静态页面。

## Page Structure

参考画布为 **390 × 986**；坐标为源帧内 100% 设计单位。

| 区块 | 参考范围 / 尺寸 | 关系与来源 |
| --- | --- | --- |
| 画布与顶部光效 | 390 × 986，底色 `#161316`；顶部渐变矩形 -8, 0, 406 × 274；左上径向光斑 | 顶部身份区的背景，延伸到画布边缘 |
| 自定义状态信息 | `00:22` 位于 22, 8；`96%` 位于 310, 8，均白色暖调 | 源帧顶部左右角；没有标准信号图形可见 |
| 顶部操作按钮 | 两个 46 × 46 圆形按钮位于 270, 52 与 328, 52；黑色 10% 填充 | 一个为记录/文档样式，一个为设置齿轮；实际功能待确认 |
| 头像与身份 | 头像 128 × 128 位于 131, 123，圆角 78；姓名 `Ccc, 22` 在 148, 263；位置行在 156, 311，含 pin 图标与 `Woodbridge` | 头像水平居中；姓名、位置居中排列 |
| 三张统计卡 | 103/104/103 × 61，x=24 / 143 / 263，y=345，圆角 20；数值 0/0/2，标签 Likes/Visitors/Moments | 三个等量级统计卡横向排列 |
| 资料完成度卡 | 350 × 59 位于 20, 426，圆角 14，底色 `#1B181E`；进度条 y=467、宽 322，填充 84；右侧箭头 | 标题、百分比和进度条在同一卡内 |
| Daily Bonus 卡 | 350 × 117 位于 20, 497，圆角 14；白色 8% 叠加在深底上；标题/说明在 34, 511；Check in 按钮 73 × 28 位于 283, 519.5 | 日历/连续奖励行在卡内下部；橙色 Check in |
| Wallet 卡 | 350 × 92 位于 20, 626；径向暖光；`Wallet` 在 36, 654，`0 coins` 在 36, 676；Purchase 92 × 34 位于 262, 655 | 钱包数值与购买按钮；Purchase 为渐变小胶囊 |
| Premium 行 | 350 × 66 位于 20, 730，白色 8%；标题在 36, 744；副标题 `More reach, more matches` | 单行设置入口 |
| Privacy & safety 行 | 350 × 66 位于 20, 808，白色 8%；标题在 36, 822；副标题 `Your space，your choice` | 单行设置入口，位于底栏上方 |
| 底部导航 | 0, 902, 390 × 84；5 个 78 宽的项，图标 + 文字标签；`Match / Feeds / Likes / Chats / Me`；Me 为高亮 `#FF9B65`；home indicator 在 973 | 底部固定，带文字；源画面 Me 激活 |

### 对齐

- 头像、姓名、位置行按 390 宽居中；顶部两个圆形按钮靠右，分别位于 x=270 / 328。
- 三张统计卡从 x=24 起横向排列，卡间距约 16；每张卡的数值、图标和标签在卡内居中。
- 资料完成度、Daily Bonus、Wallet、Premium、Privacy & safety 都以 x=20、宽 350 排列，右缘为 370；卡内文字从 x=34/36 开始。
- 底部导航 5 项等宽，图标在上、标签在下；当前项 Me 在右端并高亮。底栏 top 对齐 902，home indicator 在其内部居中。

### 间距

| 相邻边缘或关系 | 参考值（设计单位） | 类型 |
| --- | ---: | --- |
| 状态文字底（约 23）→ 顶部操作按钮顶（52） | 29 | 顶部留白 |
| 头像顶（123）→ 姓名顶（263） | 140（含头像高度） | 身份区纵向关系 |
| 统计卡顶（345）→ 头像底（251） | 94（未计姓名/位置） | 身份区到统计 |
| 统计卡底（406）→ 完成度卡顶（426） | 20 | 统计到进度卡 |
| 完成度卡底（485）→ Daily Bonus 顶（497） | 12 | 卡间距 |
| Daily Bonus 底（614）→ Wallet 顶（626） | 12 | 卡间距 |
| Wallet 底（718）→ Premium 顶（730） | 12 | 卡间距 |
| Premium 底（796）→ Privacy & safety 顶（808） | 12 | 卡间距 |
| Privacy & safety 底（874）→ 底栏顶（902） | 28 | 内容到底栏 |
| 主列左右边距 | 20 | 源画面固定 |

### 比例

- 内容卡宽 350 = 390 的约 89.7%；左右 20；统计卡宽约 26%–27%。
- 头像 128（约画布宽 32.8%）；顶部操作按钮 46；完成度卡高 59。
- Daily Bonus 卡高 117；Wallet 92；Premium/Privacy 各 66；底部导航 84。所有数值均为源画面观察，不应直接复制为所有屏幕固定值。

### 安全区域

- 参考帧 390 × 986；顶部身份区光效从 y=0 开始，底部 home indicator 位于 973。真实设备安全区未知。
- 顶部渐变光效可延伸至边缘，但姓名/位置/选项和底部导航必须在安全区内；若视口更矮，建议内容滚动、底部导航固定（候选）。
- 底部导航使用固定 84 高；若目标设备底部 inset 更大，应整体上移而不是压进系统手势区。

### 信息层级

1. **头像、姓名、位置**是身份层；上方两个圆形图标为页面级操作。
2. **统计卡**展示 Likes / Visitors / Moments，紧接身份信息。
3. **资料完成度**用进度条和百分比提示待补全。
4. **Daily Bonus**是内容主卡，橙色 Check in 为其主操作；Wallet 与 Purchase 是单独的资产入口。
5. **Premium / Privacy & safety**是次级入口；底部导航中 Me 激活。

## 固定规则

- 保持顶部暖暗色渐变、居中头像/姓名/位置、三张统计卡、完成度卡、Daily Bonus、Wallet、Premium、Privacy & safety 和五项文字底栏的顺序与层级。
- 卡片采用 x=20、宽 350；统计卡 x=24/143/263；文字与内部元素按源帧左/右对齐；不把 Daily Bonus 或 Wallet 拆成多个独立页面。
- 底部导航标签为 Match / Feeds / Likes / Chats / Me，Me 当前项高亮；保留 home indicator 区域的处理。
- 顶部两个圆形按钮的源语义（第一个是记录/文档图标、第二个是设置）仅作为图标观察，功能未定义。
- 源画面没有搜索、返回、侧栏或其他浮动按钮；不要从其他 Profile 页面补入。
- 源稿只给出静态状态；完成度提升、签到、购买、邀请和点击进入的下一层页面均未定义。

## 视觉与业务来源

**未指定可复用的视觉设计规范。** 本页数值与视觉只作为来源观察：

- 字体：Pontano Sans SemiBold 28（姓名）、Actor Regular 12（位置/标签）、Poppins Regular 14/12、Euclid Circular A Medium/Regular 16/12、Inter Regular 15/12。顶部两个状态文本是 Inter Regular 12。
- 主要颜色：画布 `#161316`；暖白文字 `#F2E9DF`；浅粉 `#F3D2D5`；次级暖粉灰 `#C7A1A4`；橙色主操作 `#FF7039`；当前导航文字 `#FF9B65`；卡片用白色 8% 叠加；顶部有金色/暖棕渐变光效。
- 头像、统计数据、Daily Bonus、Wallet 徽标均含有位图或渐变；不是统一纯色图标。

业务保留：个人身份、统计、资料完成度、Daily Bonus（含连续奖励行、Check in）、Wallet（余额 0 coins 与 Purchase）、Premium、Privacy & safety、Match/Feeds/Likes/Chats/Me 底栏和 home indicator 区域。源图示例资料与金额是可替换数据。

## 随屏幕调整

- **坐标与安全区域**：以目标设备扣除 inset 后的 `W/H` 为基准；顶部光效/渐变可延伸至屏幕边缘，个人资料、统计、卡片和底栏需要位于安全区。986 是源参考高度，不是通用设备高度。
- **尺寸与间距类型**：内容卡宽建议 `W − 40`（参考 350）；三张统计卡在内容宽内等分/近似等分，保持间距 16；头像 128、顶部按钮 46、FAB 类圆形按钮和各 icon 为固定尺寸。卡片间垂直间距按源稿保持 12（候选），内容区可滚动。
- **纵向定位**：顶部渐变与头像/姓名区在页面上部；完成度、Daily Bonus、Wallet、Premium、Privacy & safety 依次向下；五项底栏固定在底部安全区。若屏幕较矮，不应压缩底栏高度来容纳内容，而应让中间区域滚动。
- **固定组与弹性区**：头像、姓名、统计标签、操作图标和底部导航为固定结构；卡片背景、奖励行、Wallet 数值和文字行可随内容/动态字号增高。长副标题允许换行；头像和按钮不拉伸。
- **压缩与溢出**：短屏优先减少卡片之间的空白并允许纵向滚动；保持 Daily Bonus 的 Check in、Wallet 的 Purchase 和底栏五个点击区域可达。较长的标题/副标题不得被截断到失去含义；源稿未定义截断策略。
- **边界状态**：窄屏、长文案、动态字号、横屏、键盘、空/加载/错误状态未给出。顶部状态为源帧自定义 `00:22` / `96%`；目标平台是否沿用自有系统状态栏需确认。

## Business Preservation

保留头像、身份、位置、统计、资料完成度、Daily Bonus/Check in、Wallet/Purchase、Premium、Privacy & safety 及五项带文字的底部导航。目标 App 的数值、文案、统计数据、图标与入口路径应以实际业务为准；不得将 `Ccc`、`Woodbridge`、`0`、`2` 等示例数据当作产品数据。

## Exceptions

源稿没有定义例外。若某个入口在不支持（如 Daily Bonus 不是七天、没有 Visitors/Moments 统计）时隐藏，应由业务确认；不要用其他页面的结构静默替换。

## References

![profile-2 Me 个人中心参考图](/references/profile-profile-2-variant-a/reference.webp)

来源：Figma「ellie」Page `02 · Screens` / Section `Section 3`（`233:2014`）/ 源帧 `Me · 个人中心`（`226:2217`）。用户于 2026-12-25 提供。参考图为 2x 导出 780 × 1972 px，预览文件 `/references/profile-profile-2-variant-a/reference.webp`。

## Open Questions

- 390 × 986 是整页画板还是特定设备视口？实际纵向滚动/固定底栏策略、是否需要 home indicator 由平台决定。
- 顶部两个圆形按钮的真实功能；源状态条 `00:22` / `96%` 的替代系统状态栏是否保留？
- 资料完成度、统计（Likes/Visitors/Moments）、Daily Bonus 连续奖励的完整数据和交互；源稿每日奖励行未完整展开。
- Wallet/购买、Premium、Privacy & safety 和底部导航的目标页面。
- 源稿中 Daily Bonus 文案 `z days` 与数字逻辑是否需要由产品确认；`Ccc, 22` 等字段为来源数据。
- 与已收录 Flicker 规范共享暖暗配色、橙色与 Pontano Sans 等特征，但本页未声明绑定；是否应使用 Flicker 视觉待确认。
- 真实设备安全区、动态字号、窄屏、横屏及人物/图片素材授权。
