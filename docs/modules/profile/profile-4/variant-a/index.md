---
kind: variant
id: profile-profile-4-variant-a
module: profile-profile-4
variant: A
name: "profile-4 · 我的-未签到"
summary: "我的-未签到：浅色 Profile、资料完成度、Get more / My feeds、奖励三卡、Daily Bonus 七日卡与深色图标底栏。"
version: 0.1.0
status: draft
example: false
tags: [profile, me, light, rewards]
modes: [Enforce, Inherit, Adaptive]
preview: /references/profile-profile-4-variant-a/reference.webp
---

# P4-A · profile-4 · 我的-未签到

浅色 Profile 页面，来源为 Figma「ellie」Page `02 · Screens` 的 Section `Section 3`（节点 `233:2014`）内源帧 `我的-未签到`（节点 `226:2722`）。参考画布 **390 × 844 设计单位**；参考图为 2x（780 × 1688 px WebP）。当前为 Variant A 待审阅草稿。

<VariantMeta />

<ReferenceViewer src="/references/profile-profile-4-variant-a/reference.webp" alt="profile-4 我的-未签到参考图：浅色 Profile、资料完成度、奖励三卡、Daily Bonus 与底部导航" />

## Applicable Scenarios

适用于浅色、未签到状态下的 Profile 页面：顶部 Profile 标题、设置按钮；下方是头像/姓名/编辑、资料完成度、Get more / My feeds 两个 tab；Get more 下展示三张奖励卡和 Daily Bonus 日历；底部是深色图标导航。

不适用于已签到状态、My feeds 激活态、暗色 Profile 或带 You Feed 列表的 profile-3。源稿仅给出静态画面，签到、卡片按钮与 tab 切换行为未提供。

## Page Structure

参考画布为 **390 × 844**；坐标为源帧内 100% 设计单位。

| 区块 | 参考范围 / 尺寸 | 关系与来源 |
| --- | --- | --- |
| 画布与页头 | 390 × 844，白底；页头 0, 54, 390 × 52；`Profile` 在 16, 69；设置图标 24 × 24 在 350, 68 | 页头左侧标题、右侧设置 |
| 资料区 | 16, 130, 358 × 116；头像 116 × 116 在 16, 130；姓名 `John, 37` 在 145, 150；皇冠 20 × 20 在 254, 158；Edit Profile 97 × 31 在 145, 195 | 头像与右侧文字块并排 |
| 资料完成度卡 | 16, 267, 358 × 61，圆角 16，底色 `#F2F2F7`；文字在 28, 279；进度轨 152 × 8 在 28, 308（白底）；紫色填充 118 × 8；右箭头在 338, 285.5 | 卡片内标题 + 进度条 + 箭头 |
| 标签行 | 16, 346, 358 × 42；`Get more` 在 71, 356（黑色）；`My feeds` 在 238, 356（黑色 50%）；中间竖线在 x=195；选中下划线在 y=388，x=16、宽 177 | Get more 激活；tab 顶部内边距约 10 |
| 奖励卡组 | 16, 404, 358 × 127；三张 114 × 127 圆角 12，x=16 / 138 / 260；第一张渐变，后两张 `#F2F2F7` | 三张并列；第一张为 Credits、第二张 Premium、第三张 Visitors |
| 奖励卡内容 | 第一张：图标 26、`12 Credits`、按钮 Get more；第二张：皇冠、`Premium`、按钮 Upgrade；第三张：眼睛、`37 Visitors`、按钮 View；按钮 90 × 26 | 图标、标题、按钮纵向居中；按钮为白底胶囊 |
| Daily Bonus 卡 | 16, 543, 358 × 158，圆角 16，底色 `#F2F2F7`；标题/说明在 28, 555；Check in 按钮 73 × 28 在 289, 563.5（白底紫字）；7 个日格 44.3 × 73 从 28, 616 起，步长约 48.3 | Today 标记在第三格上方（x=130, y=610，34 × 12）；第三格为选中 |
| 底部导航 | 0, 764, 390 × 80；深色背景部分 0–46（`#050016`）；5 个 42 × 42 图标槽从 x=29.5 起，间距 72；home indicator 在 123, 831，144 × 5，白色 | 无文字标签；底栏覆盖页面下部 |

### 对齐

- 页头标题 x=16，设置图标 x=350；资料区头像左对齐 x=16，文字块从 x=145 起；姓名与皇冠在同一行，编辑胶囊位于姓名下方。
- 资料完成度卡、两个 tab、奖励卡组、Daily Bonus 卡共用 x=16 与宽 358 的主列；卡片内部左右 12–16。
- 奖励三卡的卡片间距约 8，卡内标题/按钮居中；Daily Bonus 的 7 个日格在卡内横向排布，Today 标记悬在第三格上方。
- 标签行 `Get more` / `My feeds` 左右各 145 宽，中间竖线在 x=195；激活下划线从 x=16 延伸至 x=193。底部 5 个图标等距，home indicator 居中。

### 间距

| 相邻边缘或关系 | 参考值（设计单位） | 类型 |
| --- | ---: | --- |
| 状态栏底（54）→ 页头顶（54） | 0 | 页头从系统栏下开始 |
| 页头底（106）→ 资料区顶（130） | 24 | 页头到资料区 |
| 头像区底（246）→ 完成度卡顶（267） | 21 | 资料区到完成度 |
| 完成度卡底（328）→ Tab 顶（346） | 18 | 进度卡到 tab |
| 下划线（388）→ 奖励卡顶（404） | 16 | 标签区到卡片 |
| 奖励卡底（531）→ Daily Bonus 顶（543） | 12 | 奖励卡到每日奖励 |
| Daily Bonus 卡底（701）→ 底部导航顶（764） | 63 | 卡片到底栏的留白 |
| 主列左右边距 | 16 | 源画面固定 |

### 比例

- 主列宽 358 = 390 的约 91.8%；左右 16；资料区与完成度卡、奖励卡组、Daily Bonus 卡共享主列。
- 头像 116 × 116；奖励卡各 114 × 127（约主列宽的 32%）；按钮 90 × 26；Daily Bonus 日格 44.3 × 73。
- 页头标题 71 宽；设置 24；Tab 下划线 177 宽；底部图标 42；home indicator 144。均为源画面局部值。

### 安全区域

- 参照 390 × 844 竖屏：顶部状态栏 54；底部导航从 764 开始并覆盖内容；home indicator 位于 831。真实设备 inset 可能不同。
- 背景可延伸到边缘；头像、完成度、奖励卡、Daily Bonus 和底部导航应位于安全区。Daily Bonus 卡本身未碰到导航区，但长内容或增大的文字可能需要页面滚动。
- 底部导航使用深色填充，home indicator 为白色；目标平台必须处理其底部安全区。

### 信息层级

1. **Profile 标题与设置**是页头；头像、姓名与 Edit Profile 构成身份区。
2. **资料完成度**（80%）是紧接身份区的状态反馈。
3. **Get more / My feeds** 控制内容模式，`Get more` 激活，下划线明确选中。
4. **三张奖励卡**并列展示 Credits、Premium、Visitors；每张有单独操作按钮。
5. **Daily Bonus** 提供连续签到/每日奖励；第三格 Today 被强调。底部导航负责全局入口，`Profile` 位于最右并激活。

## 固定规则

- 保持页头、资料区、完成度卡、Get more / My feeds、三张奖励卡、Daily Bonus 和深色底部导航的顺序与结构。
- 主列 x=16、宽 358；头像 116；奖励卡 114 × 127、三列等宽、间距 8；Daily Bonus 日格 7 列；这些是源稿几何。
- Get more 当前激活；不把 My feeds 的内容显示成当前状态。选取下划线 177 宽，Source 的中间竖线在 x=195。
- 源稿没有返回按钮、搜索、顶部状态栏标题（除 Profile）或额外悬浮 FAB；不补造其他页面的控件。
- 源文件中还有位于 x=12, y=144 的隐藏椭圆、x=529 的离屏 coin 实例；它们不是可见页面内容，不纳入本规范。
- 源稿未定义 tab 切换、Check in、Get more/Upgrade/View、Profile 设置和底部导航的点击结果。

## 视觉与业务来源

**未指定可复用的视觉设计规范。** 本屏视觉观察如下：

- 字体：标题 Poppins SemiBold 22；姓名 Gilmer Medium 24；编辑按钮 Euclid Circular A Medium 13；完成度 Euclid Circular A Regular 15；Tab Euclid Circular A Medium/Regular 18；Daily Bonus 标题 Euclid Circular A Medium 16；Check in/日格文字 Poppins Medium/SemiBold/Regular 12–13/8–10。
- 主要颜色：白底；Card 背景 `#F2F2F7`；主文字 `#000000` / `#000100`；紫色主色 `#8358E9`；奖励按钮文字 `#FF9C2B`；访客粉 `#F07E8C`；第一天卡片为黄橙渐变；底部导航内底 `#050016`。
- 圆角：完成度/奖励卡 16/12，胶囊按钮 46/999，头像圆形；底部导航无文字标签。

业务保留：Profile 标题与设置、头像/姓名/皇冠、Edit Profile、资料完成度、Get more / My feeds、三张奖励卡及其按钮、Daily Bonus 七日状态与 Check in、底部导航。源图年龄、积分、访客数和奖励数值为示例数据。

## 随屏幕调整

- **坐标与安全区域**：按目标设备可用宽高重算；主背景可延伸至边缘，页头、卡片、文字与底栏在安全区内。390 × 844 是源参考；若内容因文案/字号变多，允许 middle content 滚动或增高页面。
- **尺寸与间距类型**：主列宽建议 `W − 32`；资料区头像 116、奖励卡三等分、Daily Bonus 日格七等分；卡片内按钮 90 × 26 可保持不变。底部导航 80 高和 home indicator 区域按目标平台处理。
- **纵向定位**：页头与资料区在顶部；完成度/标签/奖励卡/Daily Bonus 依序向下；底部导航固定在底部安全区。源画面 Daily Bonus 与底部导航之间留有 63 的空白；在较矮屏幕可以考虑压缩留白，但不应压缩签到点击热区。
- **固定组与弹性区**：头像、图标、胶囊按钮和底部导航固定；资料文字、完成度文字、奖励卡标题和日格内容可换行或增高。奖励卡三列保持同宽，中间列是 Premium。Daily Bonus 卡的长说明需能换行。
- **压缩与溢出**：短屏先压缩空白和卡间距，再允许页面纵向滚动；三张奖励卡与 Daily Bonus 的七格都不能横向溢出主列。长按钮文案需扩大或换行，不能缩小到失去触达。
- **边界状态**：窄屏、动态字号、横屏、键盘、加载/空/错误与已签到/My feeds 激活态未提供；源稿当前的 `Get more` 和 Today 只代表这一静态状态。

## Business Preservation

保留 Profile 页头与设置、头像/姓名/皇冠、Edit Profile、资料完成度、Get more / My feeds、Credits/Premium/Visitors 三卡及按钮、Daily Bonus 七日签到行、Check in 和底部导航。`我的-未签到` 名称暗示存在已签到状态，但本页未提供；目标 App 应实现真实状态。示例数据不固化。

## Exceptions

源稿没有定义例外。如果目标 App 没有 Credits、Visitors 或 Premium，需要确认卡片是否隐藏或替换；不要去掉 Daily Bonus 却被误当作本页的完整结构。

## References

![profile-4 我的-未签到参考图](/references/profile-profile-4-variant-a/reference.webp)

来源：Figma「ellie」Page `02 · Screens` / Section `Section 3`（`233:2014`）/ 源帧 `我的-未签到`（`226:2722`）。用户于 2026-12-25 提供。参考图为 2x 导出 780 × 1688 px，预览文件 `/references/profile-profile-4-variant-a/reference.webp`。

## Open Questions

- `我的-未签到` 与已签到/激活 My feeds 的其他状态的关系；源稿没有提供这些变体。
- 资料完成度 80% 与进度条填充长度的业务计算；完成度卡右箭头目标。
- Get more / My feeds 切换、Check in、Get more / Upgrade / View 按钮的真实行为与目标。
- Daily Bonus 第 3 格 Today 与 7 天奖励的完成状态；源稿日格内出现重复 `Day 6` 标签，需业务数据确认。
- 底部导航无文字标签的入口名称与激活状态；源画面 Personal tab 只有 icon。
- 源文件存在隐藏椭圆和离屏 coin 实例；是否是从 Feed 页面复用而来的残留组件，需清理/确认。
- 真实安全区、动态字号、横屏、窄屏和人物/图片素材授权；是否与已收录 Dora 规范绑定（图中紫色 `#8358E9`、圆角按钮与其视觉相近，但本页未声明）。
