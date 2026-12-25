---
kind: variant
id: profile-profile-6-variant-a
module: profile-profile-6
variant: A
name: "profile-6 · 34 · Me 个人中心"
summary: "34 · Me 个人中心：Me 标题与设置、头像/姓名、Games/Wins/Friends 统计、Romate Plus、Daily Bonus、菜单列表与五项文字底栏。"
version: 0.1.0
status: draft
example: false
tags: [profile, me, dm-sans]
modes: [Enforce, Inherit, Adaptive]
preview: /references/profile-profile-6-variant-a/reference.webp
---

# P6-A · profile-6 · 34 · Me 个人中心

Me 个人中心页面，来源为 Figma「ellie」Page `02 · Screens` 的 Section `Section 3`（节点 `233:2014`）内源帧 `34 · Me 个人中心`（节点 `226:3308`）。参考画布 **390 × 844 设计单位**；参考图为 2x（780 × 1688 px WebP）。当前为 Variant A 待审阅草稿。

<VariantMeta />

<ReferenceViewer src="/references/profile-profile-6-variant-a/reference.webp" alt="profile-6 34 Me 个人中心参考图：Me 标题、Alex 头像、统计卡、Romate Plus、Daily Bonus、菜单与底部文字导航" />

## Applicable Scenarios

适用于浅色个人中心主页：顶部 `Me` 标题与设置，头像/姓名/简介，Games/Wins/Friends 统计卡，Romate Plus 会员横幅，Daily Bonus 签到卡，Coins/Game tickets/Daily check-in/Edit profile 菜单；底部为五项文字导航。

不适用于 profile-1 的 Day 奖励和 Feed 缩略图页、profile-2 的暗色页面，也不是这些菜单或购买/签到流程本身。源帧为 390 × 844；Content 在 764 处被底栏遮住，菜单列表延伸出视口。

## Page Structure

参考画布为 **390 × 844**；坐标为源帧内 100% 设计单位。

| 区块 | 参考范围 / 尺寸 | 关系与来源 |
| --- | --- | --- |
| 画布与系统栏 | 390 × 844；`#F8F8FA`；状态栏 0, 0, 390 × 46 | 源帧状态栏带 Dynamic Island，时间 9:41 |
| 内容容器 | 0, 46, 390 × 718（clipped）；Body 内容在底部被底栏遮住 | `Content` 与 `Tab Bar` 分离；中间内容为滚动候选 |
| 页头 | 18, 52, 354 × 64；`Me` 在 18, 67.5；设置按钮 38 × 38 在 334, 62，白色圆底 | 标题左对齐；设置靠右 |
| 头像与简介 | 头像 91 × 91 在 150, 116（居中）；编辑徽标 28 × 28 在 216, 189；姓名 `Alex` 在 18, 221；简介在 18, 264 | 头像/徽标居中；姓名和简介按 354 宽左对齐 |
| 统计卡 | 18, 304, 354 × 83，白底圆角 17；三列各 111.3：Games 12 / Wins 7 / Friends 6；分隔线 x=138.3 / 250.7 | 三列等分；数值 DM Sans Bold 24、标签 DM Sans Medium 13 |
| Romate Plus 横幅 | 18, 402, 354 × 79，圆角 17，底色 `#22232B`；皇冠图片 44 × 44 在 33, 419.5；标题在 89, 421.5；副标题在 89, 444.5；箭头在 339, 432.5 | 深色会员横幅；标题暖橙 `#FFBF69`，副标题浅色 |
| Daily Bonus 卡 | 18, 496, 354 × 159.6，白底圆角 16；标题/说明在 30, 508；Check in 深色胶囊 73 × 28 在 287, 516.5；7 个 43.7 × 73 日格从 30, 569 起 | 第三格有 `Today` 标记（x=132, y=563，34 × 12）和橙色外框；其余格白底；第 7 格橙色 20% |
| 菜单列表 | 18, 670.6, 354 × 213，白底圆角 17；Coins 行 33, 671.6（86）；Game tickets 行 33, 730.6（10）；Daily check-in 行 33, 785.6；Edit profile 行 33, 834.6 | 图标 32/22、标签 DM Sans SemiBold 15、值和箭头靠右；行间有 1px `#E6E7EC` 分隔线 |
| 底部导航 | 0, 764, 390 × 80，白底；顶部 1px `#E6E7EC`；5 个 74.4 宽 tab，含图标与文字：Romate / Find / Feed / Chat / Me；Me 激活；Chat 17 × 17 未读徽标 3；home indicator 在 135.5, 831，119 × 5 | 文字底栏固定，覆盖 Content 底部 |

### 对齐

- `Me` 标题与设置按钮位于页头两端：标题 x=18、设置 x=334–372；页头总宽 354。
- 头像中心 x≈195.5，居中；编辑徽标叠在头像右下（x=216, y=189）。姓名/简介从 x=18 左对齐，宽度 354。
- 统计卡、Romate Plus、Daily Bonus、菜单列表共用主列 x=18、宽 354；统计卡三列等分；菜单图标在 x=33（内缩 15），文字 x=66/73/76，值靠右，箭头 x=343。
- 底部 5 个 tab 等分 372 宽内容区；图标在上、标签在下；Me 激活，Chat 徽标在图标右上。

### 间距

| 相邻边缘或关系 | 参考值（设计单位） | 类型 |
| --- | ---: | --- |
| 状态栏底（46）→ 页头顶（52） | 6 | 顶部留白 |
| 页头底（116）→ 头像顶（116） | 0 | 头像紧跟页头下沿 |
| 头像底（207）→ 姓名顶（221） | 14 | 头像到姓名 |
| 姓名底（258）→ 简介顶（264） | 6 | 姓名到简介 |
| 简介底（284）→ 统计卡顶（304） | 20 | 简介到统计 |
| 统计卡底（387）→ Romate Plus 顶（402） | 15 | 卡片间距 |
| Romate Plus 底（481）→ Daily Bonus 顶（496） | 15 | 卡片间距 |
| Daily Bonus 底（655.6）→ 菜单顶（670.6） | 15 | 卡片间距 |
| 菜单列表（源层）到可滚动范围底部 | 内容延伸至 883+ | 被底栏裁剪，需要纵向滚动（候选） |
| 主列左右边距 | 18 | 源画面固定 |

### 比例

- 主列宽 354 = 390 的约 90.8%；左右 18。
- 头像 91；统计卡高 83；三个统计列各 111.3；Romate Plus 高 79；Daily Bonus 高 159.6；菜单列表高 213（可见部分约 93 高）。
- Daily Bonus 的 7 个日格 43.7 × 73；底部 tab 各 74.4 × 55；图标 23；home indicator 119 × 5。以上为源画面观察。

### 安全区域

- 参考画面 390 × 844；顶部状态栏 46；底部 tab 从 764 开始并覆盖 Content 到 764；home indicator 831。真实设备顶部/底部安全区需重算。
- 背景可延伸到屏幕边缘；头像、统计、横幅、Daily Bonus、菜单和底部文字导航须在安全区内。Content 被裁剪在 764，不代表业务内容只到 764；菜单最后一行已延伸到 883+，需允许滚动到达。
- 底栏文字和未读徽标应当避让目标设备的底部手势区。

### 信息层级

1. **Me 标题与设置按钮**是页头；头像、Alex、简介构成身份区。
2. **Games/Wins/Friends 统计**位于身份区后，是主要数据。
3. **Romate Plus** 是深色横幅，暖橙标题和高对比皇冠作为会员卖点。
4. **Daily Bonus** 是签到主体；Check in 在卡内右上，7 个日格展示进度，第三格 Today 被标注。
5. **菜单列表**承载金币、游戏券、每日签到、编辑资料等入口；底部 5 项带文字导航，Me 激活。

## 固定规则

- 保持 Me 标题/设置、居中头像、左对齐姓名/简介、三列统计、Romate Plus、Daily Bonus、四行菜单与五项文字底栏的顺序与结构。
- 主列 x=18、宽 354；统计卡三等分；Daily Bonus 七日行；菜单图标/文字/值/箭头的对齐关系。
- 底部导航为带文字的 5 项：Romate / Find / Feed / Chat / Me，Me 激活，Chat 未读 3；不要替换为主要图标无标签的底栏。
- Content 区域延伸超过底栏；保持菜单可滚动到达，底部导航固定（候选；源稿未明确）。
- 源稿没有搜索、返回、悬浮 FAB、深色主题或其他 Profile 页面的奖励卡；不补造。
- 源稿未定义设置、Romate Plus、Check in、菜单行和底部 tab 的点击结果。

## 视觉与业务来源

**未指定可复用的视觉设计规范。** 来源视觉观察：

- 字体：页头/姓名/统计以 DM Sans 为主（Bold 24/33、Medium 13）；Daily Bonus 标题与 Check in 使用 Euclid Circular A（Medium 16/13），日格使用 Poppins SemiBold/Regular 12/10/8；状态栏时间为 SF Pro Semibold 15。
- 主要颜色：页面 `#F8F8FA`；卡片 `#FFFFFF`；主文字 `#181A21`；次级 `#686B78`；底栏未选中 `#747682`；激活 `#191B22`；横幅 `#22232B`；会员文字 `#FFBF69`；Today/奖励橙 `#FF941A` / `#FF9C2B`；未读徽标 `#ED521D`；分隔线 `#E6E7EC`。
- 卡片圆角：统计/Romate Plus/菜单 17，Daily Bonus 16，日格 8；头像圆形；图标为独立图标组件和位图。

业务保留：Me 标题/设置、头像与编辑徽标、Alex 与简介、Games/Wins/Friends、Romate Plus（50 tickets and 20 swaps daily）、Daily Bonus（标题/说明、Check in、七日格）、Coins 86、Game tickets 10、Daily check-in、Edit profile、底部五项文字导航和 Chat 未读 3。源图姓名和数值是示例数据。

## 随屏幕调整

- **坐标与安全区域**：按目标设备可用 `W/H` 重算；背景延伸至边缘，主列和底栏位于安全区。844 是源参考；由于菜单在源帧已延伸出屏幕，目标实现必须允许内容滚动到底。
- **尺寸与间距类型**：主列宽建议 `W − 36`（参考 354）；头像 91；统计三列等分；Daily Bonus 七日格按可用宽分配；Romate Plus/菜单行高度由文字决定；底部 tab 各 74.4 宽按 5 等分。卡片间距 15、主边距 18 来源于源画面。
- **纵向定位**：页头、头像、身份、统计、横幅、Daily Bonus、菜单依次向下；底部导航固定在底部安全区；内容区域滚动时标题是否固定未给出。内容底部必须留出跨过底栏的空间，否则最后一行无法访问。
- **固定组与弹性区**：头像、图标、数值、Check in 胶囊和底栏固定；姓名/简介、统计标签、横幅副标题、签到说明和菜单文字可换行/增高。每日格与 tab 宽度可弹性分配，但不应压缩到失去可读性。
- **压缩与溢出**：短屏优先允许中间内容滚动，保留五项底栏与 Daily Bonus 的 Check in；长菜单/长简介自然换行；统计数字变大时保持三列可行或改行但需确认。源稿没有长文本/空状态。
- **边界状态**：窄屏、动态字号、横屏、键盘、空/加载/错误与菜单下方的完整内容未提供。本页没有输入控件；如新增菜单页或签到弹窗，需要重新定义键盘/遮罩。

## Business Preservation

保留 Me 标题、设置、头像与编辑、姓名/简介、Games/Wins/Friends 统计、Romate Plus、Daily Bonus（Check in 与七日奖励）、Coins/Game tickets/Daily check-in/Edit profile 菜单、底部五项文字导航与 Chat 未读。源画面中的 Alex、数值、奖励和会员权益是示例数据；目标 App 替换为真实业务数据，但结构与入口应保留。

## Exceptions

源稿没有定义例外。如果目标 App 没有游戏/Daily Bonus/Romate Plus，需先确认哪些内容替换或隐藏；不要只保留头像而删除任务可能依赖的入口。

## References

![profile-6 34 Me 个人中心参考图](/references/profile-profile-6-variant-a/reference.webp)

来源：Figma「ellie」Page `02 · Screens` / Section `Section 3`（`233:2014`）/ 源帧 `34 · Me 个人中心`（`226:3308`）。用户于 2026-12-25 提供。参考图为 2x 导出 780 × 1688 px，预览文件 `/references/profile-profile-6-variant-a/reference.webp`。

## Open Questions

- Content 区域在底栏后的完整滚动长度；设置、Romate Plus、Daily Bonus、Coins/Game tickets/Daily check-in/Edit profile 和底部 tab 的真实目标。
- Daily Bonus 奖励天数、第三格 Today 与第 7 格 Big Gift 的业务状态；源稿中的日期标签由组件实例承载，需业务数据确认。
- 菜单值（86、10）的币种/单位、未读 Chat 3 的真实来源、统计数值（Games/Wins/Friends）、Romate Plus 的具体权益。
- 底部导航激活态在 Me 以外的页面状态；本页源稿只显示 Me 激活。
- 本页与 Feed-3 `06 · Feed 动态` 共享 DM Sans/白色卡片/“Romate”导航的视觉特征，是否应绑定同一个设计规范未确认。
- 真实设备安全区、动态字号、窄屏、横屏和人物照片/示例内容授权。
