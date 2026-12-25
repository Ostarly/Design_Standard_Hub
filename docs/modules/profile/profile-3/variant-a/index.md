---
kind: variant
id: profile-profile-3-variant-a
module: profile-profile-3
variant: A
name: "profile-3 · 我的"
summary: "我的：黑底 Profile、头像与个人统计、Daily Bonus 七日卡、Premium、Your Feed 信息流与深色底栏。"
version: 0.1.0
status: draft
example: false
tags: [profile, me, dark, feed]
modes: [Enforce, Inherit, Adaptive]
preview: /references/profile-profile-3-variant-a/reference.webp
---

# P3-A · profile-3 · 我的

深色个人中心页面，来源为 Figma「ellie」Page `02 · Screens` 的 Section `Section 3`（节点 `233:2014`）内源帧 `我的`（节点 `226:2348`）。参考画布 **390 × 948 设计单位**；参考图为 2x（780 × 1896 px WebP）。当前为 Variant A 待审阅草稿。

<VariantMeta />

<ReferenceViewer src="/references/profile-profile-3-variant-a/reference.webp" alt="profile-3 我的参考图：黑底 Profile、头像、统计、Daily Bonus、Premium 与 Your Feed" />

## Applicable Scenarios

适用于深色 Profile 页面：顶栏含 `Profile`、credits 胶囊和设置；中部是头像、姓名、编辑按钮、三项统计、每日奖励与 Premium 卡片；下部是 Your Feed 动态列表，底部为图标导航。源帧高 948，底部导航从 868 开始，内容显示到第一条 Feed 图片的一部分。

不适用于浅色 profile-4/5、profile-1 的完整资料总览或 profile-2 的暗暖个人中心；也不证明签到、Premium、Feed 帖子或底栏点击后的行为。

## Page Structure

参考画布为 **390 × 948**；坐标为源帧内 100% 设计单位。

| 区块 | 参考范围 / 尺寸 | 关系与来源 |
| --- | --- | --- |
| 画布 | 390 × 948；`#040500` | 源帧 `226:2348` |
| 系统状态栏 | 0, 0, 390 × 50；时间 `9:41` | 源帧 `Status Bar - iPhone` |
| 页头 | `Profile` 在 16, 56，70 × 33；Credits 胶囊 70 × 30 在 272, 58，圆角 24、底色 `#161616`；设置图标 24 × 24 在 350, 61 | 标题左对齐；credits/设置靠右；credits 含珍珠图标、`12` 与加号 |
| 头像与姓名 | 头像环形装饰约 100 × 100 在 145, 104；头像图 96 × 96 在 147, 106；皇冠图标 20 × 20 在 239.5, 214；姓名 `John, 37` 在 130.5, 206；Edit Profile 胶囊 104 × 32 在 143, 248 | 头像、姓名、编辑按钮居中；姓名右侧有皇冠 |
| 统计行 | 16, 292, 358 × 48；三组：80% Complete / 12 Credits / 37 Visitors；分隔线在 x=135.3 与 x=254.7 | 三列等分；数值在上、标签在下；标签为白色 60% |
| Daily Bonus 卡 | 16, 356, 358 × 146，圆角 16，底色 `#131313`；标题/说明在 32, 371；Check in 64 × 26 在 302, 377.5；7 个 44 × 71.5 日格从 32, 414 起，步长约 48 | 卡内顶部标题行与下方 7 格；第四格 `Day4 / Today` 以 `#1F2610` 背景和 `#C6F24E` 强调 |
| Premium 行 | 16, 518, 358 × 67，圆角 20，底色 `#232120`；图像 49 × 49 位于 32, 527；`Premium` 在 89, 530；`7 benefits included` 在 89, 557 | 左侧皇冠图、右侧标题/说明，整行可视为入口 |
| Your Feed 标题行 | 16, 601, 358 × 24；`Your Feed` 左对齐；`see all` 在 303, 603；右侧箭头在 358, 605 | 位于 Premium 行下方；其下 1px hairline 在 y=633 |
| Feed 列表 | 0, 650, 390 × 505 的内容区域（源树中还有继续向下的帖子）；首帖头像/作者/正文、358 × 259 圆角 30 图片在 16, 766 | 帖子纵向排列；第一条图片上部在底部导航之上可见；源稿后续内容超出视口 |
| 底部导航 | 0, 868, 390 × 80，底色 `#0B0D03`；5 个 42 × 42 图标位从 x=29.5 起，间距 72；home indicator 在 123, 935，144 × 5，白色 | 图标无文字标签；底栏覆盖 Feed 内容；Profile 图标位于最右 |

### 对齐

- 页头标题 `Profile` 左对齐 x=16；credits 胶囊与设置在右侧（capsule x=272–342，设置图标 x=350–374）；二者不占用标题的左侧空间。
- 头像/姓名/编辑按钮的中心约为 x=195；姓名右侧的皇冠与姓名同一行；编辑按钮居中。
- 统计行三等分：数值在其列居中，标签在其列居中；分隔线位于列边界。
- Daily Bonus / Premium / Your Feed 标题都从 x=16 起。Daily Bonus 内容内缩至 x=32；Check in 右缘约 366。Feed 头图从 x=16、宽 358；订阅/帖子内容与页面边距 16。
- 底部 5 个图标等距（间距 72），home indicator 居中。

### 间距

| 相邻边缘或关系 | 参考值（设计单位） | 类型 |
| --- | ---: | --- |
| 状态栏底（50）→ 标题顶（56） | 6 | 页头起始 |
| 头像顶（106）→ 姓名顶（206） | 头像高 96 后约 4 | 头像与姓名间距 |
| 姓名底（242）→ Edit Profile 顶（248） | 6 | 姓名到按钮 |
| Edit Profile 底（280）→ 统计行顶（292） | 12 | 按钮到统计 |
| 统计行底（340）→ Daily Bonus 卡顶（356） | 16 | 统计到奖励卡 |
| Daily Bonus 底（502）→ Premium 顶（518） | 16 | 卡片间距 |
| Premium 底（585）→ Your Feed 标题顶（601） | 16 | 卡片到分区标题 |
| Your Feed hairline（633）→ Feed 内容顶（650） | 17 | 标题区分隔到 Feed |
| Feed 可见顶部 → 底部导航顶（868） | 218 | 视口内可见 Feed 高度 |
| 内容左右边距 | 16 | 源画面固定 |

### 比例

- 内容卡宽 358 = 390 的约 91.8%；左右 16。
- 头像 96 × 96；顶部 credits 胶囊 70 × 30；统计三列各约 119 宽。
- Daily Bonus 的 7 个日格 44 × 71.5，7 格合计约 332（含间距），几乎填满卡内宽；Premium 图像 49，图片圆角 30，底栏图标 42。
- 这些数值是源画面观察；窄屏或长文案下不能把日格/图标直接压到失去可读性。

### 安全区域

- 参考帧 390 × 948；状态栏 50，底部导航 868–948，home indicator 935。真实设备安全区未知。
- 背景可延伸至边缘；标题、credits、统计、奖励卡和底部图标必须位于安全区。Feed 内容较厚，需在安全区内可滚动。
- 底部导航没有文字标签；保留 5 个图标槽和 home indicator 的避让区域。若目标设备更高/更矮，优先让中间内容滚动，而不是压缩 80 高底栏。

### 信息层级

1. **Profile 标题**、credits 胶囊（12 与加号）和设置是页头层。
2. **头像 / 姓名 / 编辑**是身份层；皇冠作为姓名旁的身份/会员标记，其业务含义未标注。
3. **三列统计**展示完成度、Credits、Visitors，位于头像正下方。
4. **Daily Bonus** 是页面最大的行动卡：标题、Check in 与七日进度；第 4 日为 Today 强调。
5. **Premium** 与 **Your Feed** 依次向下；Feed 内容在底栏之下继续；底栏为全局导航。

## 固定规则

- 保持页头（Profile、credits 胶囊、设置）、居中身份区、三列统计、Daily Bonus 七日行、Premium、Your Feed 与底部导航的顺序。
- 卡片与内容主列 x=16、宽 358；Daily Bonus 内日格按 7 列排列，第 4 个为 Day4/Today 状态；源稿的低对比文字与选中态必须保留。
- Your Feed 使用全宽 Feed 帖子行，帖子图片为圆角矩形；示例第一帖图片 358 × 259。
- 底部导航 5 个图标位，无文字标签；Profile 位于最右；保留下方 home indicator 的白色横条（如目标平台需要）。
- 不引入浅色主题、搜索、FAB 或其他页面的 Daily Bonus 布局。
- 源稿没有定义 credits 加号、Check in、Premium、see all、Feed 帖子操作和底部图标的点击结果。

## 视觉与业务来源

**未指定可复用的视觉设计规范。** 本屏字体/颜色只作为来源观察：

- 字体：Poppins SemiBold/Medium/Regular 用于标题、姓名、按钮、统计与标签；Feed 帖子使用 Euclid Circular A Regular 15/12；计数使用 Arial Regular 13；状态栏使用 SF Pro；另有 `5+` 的 Pangram Regular 18（Feed 深层层）。 
- 主要颜色：画布 `#040500`；白 `#FFFFFF`；lime 强调 `#C6F24E`；卡片 `#131313` / `#232120`；白色 60% 用于次级标签；分隔线白色 10%；Feed 分隔条 `#F2F2F2`（源树深层）。 
- 头像为圆形位图并与环形/皇冠图层叠放；Daily Bonus 中金币与礼盒为位图；底部导航没有标签文字。

业务保留：个人资料（姓名、完成度、Credits、Visitors）、Edit Profile、Daily Bonus/Check in、Premium、Your Feed/see all、Feed 内容和五项图标导航。`John, 37`、`80%`、`12`、`37` 以及奖励数值是示例数据。

## 随屏幕调整

- **坐标与安全区域**：按目标设备可用宽高重算；背景与底栏背景可延伸到边缘，页头、身份、统计、卡片和 Feed 文字留在安全区内。948 是源参考高度；设备高度不同时应优先调整内容滚动，而非拉伸内容。
- **尺寸与间距类型**：内容卡宽建议 `W − 32`（参考 358）；头像 96、顶部胶囊 70 × 30、图标 24、底栏 80 为固定尺寸。统计三列等分，7 个日格按可用宽调整，保持每格可读和可点击；固定 16 的外边距和卡片间距按源画面保留或由设计确认。
- **纵向定位**：页头/头像区/统计在顶部；Daily Bonus 与 Premium 在上半部；Your Feed 在下方；Feed 列表应可纵向滚动。底部导航建议固定在底部安全区；源稿未定义滚动时页头是否固定，需确认。
- **固定组与弹性区**：头像、图标、日格和底栏为固定/半固定组；姓名、统计、卡片文字、Feed 段落为弹性内容。长文本会撑高 Feed 帖子，不能让头像与文字相互挤压；奖励卡日格增多或文案变长时，需确认是否横向滚动或换为可压缩布局。
- **压缩与溢出**：短屏优先保留底部导航和 Daily Bonus 核心操作（Check in），中间内容可滚动；长文案自然换行，不缩小图标；每日格 7 列不能溢出卡片。底栏不应盖住最后的内容而无法滚出。
- **边界状态**：窄屏、动态字号、横屏、键盘、空/加载/错误与 Feed 后续内容未提供。底部导航的图标名称、点击目标与激活状态没有文字说明；源帧还存在被覆盖的重复日格层，实际组件以可见卡内日格为准。

## Business Preservation

保留 Profile 标题、credits 胶囊（12 与加号）、设置、头像、姓名、皇冠标记、Edit Profile、80%/12/37 三项统计、Daily Bonus（Check in 与七日状态）、Premium、Your Feed/see all、Feed 帖子和底部 5 项导航。目标 App 的真实资料、奖励和 Feed 内容可替换，但结构、入口与状态要保留。

## Exceptions

源稿没有定义例外。如果目标 App 不提供积分、访客统计或 Your Feed，需要产品/设计负责人确认是否隐藏；不要在没有说明的情况下移除。

## References

![profile-3 我的参考图](/references/profile-profile-3-variant-a/reference.webp)

来源：Figma「ellie」Page `02 · Screens` / Section `Section 3`（`233:2014`）/ 源帧 `我的`（`226:2348`）。用户于 2026-12-25 提供。参考图为 2x 导出 780 × 1896 px，预览文件 `/references/profile-profile-3-variant-a/reference.webp`。

## Open Questions

- 390 × 948 是整页参考还是可滚动视口？底部导航是否固定；Feed 和页面下半部如何滚动。
- Credits 胶囊的 `+`、Daily Bonus 七日行（特别是 Day4 选中）、Check in、Premium、see all 及底栏图标的业务行为。
- 源树中 Daily Bonus 卡外还存在七个重叠的日格副本；它们被卡覆盖，本页规范以可见卡内 7 格为准，源组件是否需要清理待确认。
- 顶部皇冠（239.5, 214）是会员等级、身份标签还是装饰；Credits 与积分/金币的换算。
- 与已收录 Leno 规范共享深色底 + 荧光绿 + Poppins 的视觉特征（但绿色为 `#C6F24E`），本页未声明绑定；是否应归属同一视觉体系待确认。
- 真实安全区、home indicator、动态字号、窄屏、横屏与素材/人物照片的公开授权。
