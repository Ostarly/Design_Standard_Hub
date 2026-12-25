---
kind: variant
id: profile-profile-5-variant-a
module: profile-profile-5
variant: A
name: "profile-5 · Me"
summary: "Me：品牌图标与圆环头像、80% 完成度、Get more / My feeds、1200 Balance 余额卡、Premium 与无文字图标底栏。"
version: 0.1.0
status: draft
example: false
tags: [profile, me, balance]
modes: [Enforce, Inherit, Adaptive]
preview: /references/profile-profile-5-variant-a/reference.webp
---

# P5-A · profile-5 · Me

浅色个人资料页面，来源为 Figma「ellie」Page `02 · Screens` 的 Section `Section 3`（节点 `233:2014`）内源帧 `Me`（节点 `226:3194`）。参考画布 **390 × 849 设计单位**；参考图为 2x（780 × 1698 px WebP）。当前为 Variant A 待审阅草稿。

<VariantMeta />

<ReferenceViewer src="/references/profile-profile-5-variant-a/reference.webp" alt="profile-5 Me 参考图：PROFILE 品牌头部、圆环头像、余额卡、Premium 与底部导航" />

## Applicable Scenarios

适用于品牌化 Profile 页面：顶部 `PROFILE` 字标与设置，中央圆环头像与 80% 完成度，姓名和城市，Get more / My feeds 标签，余额卡与 Premium 入口，底部图标导航。此源帧只有这两个 tab 的内容，没有显示 Feed 列表或 Daily Bonus。

不适用于 profile-1 的完整资料页、profile-2 的暗色个人中心、profile-4 的浅色奖励卡页。源稿没有交互结果，Get more / My feeds 切换、Purchase、Premium 和底栏点击行为未定义。

## Page Structure

参考画布为 **390 × 849**；坐标为源帧内 100% 设计单位。

| 区块 | 参考范围 / 尺寸 | 关系与来源 |
| --- | --- | --- |
| 画布与系统栏 | 390 × 849；白底；状态栏 instance 0, 0, 392 × 52.3（右侧略超出画布） | 源帧状态栏；实际系统 inset 待确认 |
| 品牌头部 | 顶部导航 instance 0, 62, 390 × 50；`PROFILE` 在 18, 76；设置图标 30 × 30 在 342, 72 | 左侧字标、右侧设置；字标层 fill 为白色，预览中呈深色描边/斜体，视觉不一致 |
| 头像组 | 外层圆环 152 × 152 在 118, 110；内部头像 116 × 116 在 136, 128；编辑徽标 34 × 34 在 220, 118；`80% Complete` 胶囊 123 × 23.9 在 132.5, 245.1 | 圆环/头像居中；完成度胶囊叠在圆环下缘；编辑徽标在右上 |
| 姓名与城市 | 姓名 `John, 37` 在 152, 289；城市 `Beijing` 在 89, 322，宽 211 | 姓名居中；城市居中于姓名下方；字色为次级黑 60% |
| 标签行 | 0, 346, 390 × 42；`Get more` 在 65.5, 356（黑色粗体）；`My feeds` 在 248, 356（黑色 50%）；中心分隔线 x=195, y=360 | 两项等分；Get more 当前为激活态，主要靠文字深浅区分 |
| 余额卡 | 16, 404, 358 × 200，圆角 20，底色 `#2A2A2A`；背景含多个金币/像素风装饰图；`1200` 在 121, 464；金币图在 234, 465；`Balance` 在 163, 512；Purchase 按钮 231 × 37 在 79, 551 | 文案与按钮居中；余额是主要数字；按钮为黄色渐变胶囊 |
| Premium 行 | 16, 620, 358 × 67，圆角 20，底色 `#F2F2F7`；图标 32 × 32 在 32, 637.5；`Premium` 在 74, 636；`7 benefits included` 在 74, 659 | 图标、标题、副标题横向；整行入口 |
| 底部导航 | 0, 763, 390 × 86；5 个 78 宽图标项；图标 28 × 28，文字标签图层在源稿中隐藏；第二个图标徽标为 2；home indicator 在 123, 836，144 × 5 | 源画面无可见文字标签；Profile 图标位于最右，当前页面推测为激活态 |

### 对齐

- `PROFILE` 标题与设置图标分居左右（x=18 / x=342）；字标高 32、设置 30。
- 头像环外缘 x=118–270，中心 x=194；完成度胶囊 x≈132.5–255.5，位于圆环下缘正中；姓名和城市也居中。
- 标签行 `Get more` / `My feeds` 关于 x=195 对称，中间竖线在 x=195；这两个标签不采用下划线，选中态主要由文字颜色表示。
- 余额卡与 Premium 行左右对齐 x=16、宽 358；余额文本在卡片中轴附近，Purchase 按钮居中；底部 5 项等宽。

### 间距

| 相邻边缘或关系 | 参考值（设计单位） | 类型 |
| --- | ---: | --- |
| 状态栏底（约 52.3）→ 品牌头部顶（62） | 约 9.7 | 顶部留白 |
| 品牌头部底（112）→ 头像环顶（110） | 头像略向上进入头部下沿 | 源层重叠，需确认 |
| 头像环底（262）→ 姓名顶（289） | 27（含完成度胶囊） | 身份区 |
| 姓名底（约 313）→ 城市顶（322） | 9 | 姓名与城市 |
| 城市底（约 330）→ 标签顶（346） | 16 | 城市到标签 |
| 标签底（388）→ 余额卡顶（404） | 16 | 标签到余额卡 |
| 余额卡底（604）→ Premium 顶（620） | 16 | 卡片间距 |
| Premium 底（687）→ 底部导航顶（763） | 76 | 内容到底栏 |
| 主列左右边距 | 16 | 源画面固定 |

### 比例

- 余额卡宽 358 = 390 的约 91.8%；左右 16。头像环 152，内部头像 116，编辑徽标 34，完成度胶囊 123 × 23.9。
- 余额卡高 200；Purchase 231 × 37（约画布宽 59%）；Premium 高 67；底部图标项 78。
- 顶部字标 110 × 22；设置图标 30；姓名文本框 211 宽。以上为源画面局部观察。

### 安全区域

- 参考帧 390 × 849，略高于常见 844；状态栏高度 52.3 且 x 宽度到 392（源层略有超出）；底部导航 763–849，home indicator 在 836。
- 适配时以目标设备真实 inset 为准；背景/顶部区域可延伸，但字标、设置、头像、按钮、卡片和底栏图标应位于安全区。源稿字标/头部的白色 fill 与深色描边预览差异需确认。
- 对较矮设备，优先保持底部导航与头像/余额卡可访问，允许中间内容滚动；是否滚动源稿未说明。

### 信息层级

1. **PROFILE 品牌标题与设置**是页头；头像圆环与 `80% Complete` 是视觉中心。
2. **姓名与城市**建立身份；姓名使用公司品牌字体，城市为次级信息。
3. **Get more / My feeds** 控制内容分区；Get more 激活。
4. **1200 Balance 余额卡**是页面最大的信息块；Purchase 为卡内主操作。
5. **Premium** 是次级功能入口；底部 5 个图标负责全局导航，图标没有可见文字标签。

## 固定规则

- 保持品牌头部、圆环头像 + 完成度、姓名/城市、Get more / My feeds、余额卡、Premium 和底部图标导航的顺序与结构。
- 顶部字标宽 110、设置 30；头像环 152、内头像 116、编辑徽标 34；余额卡 x=16、宽 358、高 200；主列边距 16。
- 余额卡内 `1200`、金币图形、`Balance` 和 Purchase 按钮必须同时保留；Get more 以深色文字表示激活，My feeds 以 50% 黑表示未激活。
- 底部导航 5 个图标位、无可见文字标签；保留第二个图标的徽标 2 和 home indicator 区域（如目标平台需要）。
- 不引入 Feed 列表、Daily Bonus 或 profile-1/2/3 的其他卡片。
- 源稿没有定义标签切换、Purchase、Premium、设置和底栏的点击结果。

## 视觉与业务来源

**未指定可复用的视觉设计规范。** 来源视觉观察：

- 字体：`PROFILE` 为 Neue Reman Gt Heavy Condensed Italic 32；姓名 Neue Reman Gt Bold Semi Condensed 24；城市 Neue Reman Gt Medium 12；80% Complete 为 Euclid Circular A Medium 15；余额 `1200` 为 Neue Reman Gt Bold Semi Condensed 52；`Balance` 为 Euclid Circular A Medium 16；Purchase 为 Neue Reman Gt Bold Semi Condensed 18；Premium 使用 Euclid Circular A。
- 主要颜色：白色背景；主文字黑；完成度胶囊 `#8CE7FF`；余额卡 `#2A2A2A`；余额数字 `#FFC530`；Premium 图标圆底 `#FCC843`；Premium 行 `#F2F2F7`；底部徽标 `#F73C4A`；Purchase 为黄/橙色渐变。
- 源稿中存在装饰性金币位图和超出画布的顶部状态栏宽度；`PROFILE` 的文字层 fill 为白色，预览中却呈深色描边/斜体，与本文件 Feed-4 的 `FEED` 字标现象相似，需要源文件确认。

业务保留：`PROFILE` 品牌、设置、圆环头像、80% 完成度、姓名/城市、Get more / My feeds、余额 1200、Balance、Purchase、Premium 及底部 5 个图标入口。目标 App 的真实用户名、城市、余额和会员权益可替换，但这些内容结构应保留。

## 随屏幕调整

- **坐标与安全区域**：按目标设备可用 `W/H` 调整；背景可延伸到边缘，字标、设置、头像、姓名、城市、卡片和底栏位于安全区。源状态栏 392 宽超出画布 2，目标实现不应复制该溢出。
- **尺寸与间距类型**：余额卡与 Premium 行宽建议 `W − 32`；头像环 152、内头像 116、编辑徽标 34、标签两等分；余额卡内文字和按钮按卡片中心线排列。高 200 的余额卡是源稿尺寸，短屏下需确认可否压缩装饰图而不是压缩内容。
- **纵向定位**：品牌头部、头像/姓名/城市、标签、余额卡、Premium 依次向下；底部导航固定在底部安全区。若高度不足，保留主要操作和底栏，允许中间内容滚动（候选）。
- **固定组与弹性区**：顶部字标、图标、头像环、完成度胶囊、余额数字、Purchase 和底栏是固定组；姓名、城市、标签文字和 Premium 说明为弹性内容；装饰金币图可裁切/缩放但不能遮挡文字。
- **压缩与溢出**：窄屏时可压缩卡片内装饰图和空白，但不缩小 Purchase 的触摸区域；长姓名/城市/余额数字不得溢出。标签虽然表现为两个文字项，仍需可点击区域。
- **边界状态**：窄屏、动态字号、横屏、键盘及加载/空/错误未提供；本页无输入框。底部导航文字标签在源层被隐藏，实际是否显示由平台确认。

## Business Preservation

保留 PROFILE 品牌、设置、头像与完成度、姓名/城市、Get more / My feeds、余额/购买、Premium 与底部图标导航。示例 John/Beijing/1200 为来源数据；目标 App 应以真实用户资料与余额为准。底栏标签的业务名称需补充，不能因源层隐藏而消失。

## Exceptions

源稿没有定义例外。若目标 App 没有余额或 Premium，需要产品或设计确认是否隐藏；不要删除后仍沿用本页标题与头像区。

## References

![profile-5 Me 参考图](/references/profile-profile-5-variant-a/reference.webp)

来源：Figma「ellie」Page `02 · Screens` / Section `Section 3`（`233:2014`）/ 源帧 `Me`（`226:3194`）。用户于 2026-12-25 提供。参考图为 2x 导出 780 × 1698 px，预览文件 `/references/profile-profile-5-variant-a/reference.webp`。

## Open Questions

- 390 × 849 与 2px 超出的状态栏是否为源画板误差；真实设备顶部/底部安全区、home indicator 的适配方式。
- Get more / My feeds 的切换内容（My feeds 内容未出现）；底部导航 5 个图标无文字标签，名称与激活状态待定。
- `1200` 的币种/单位、Purchase 与 Premium 的跳转和支付流程；80% Complete 的完成度计算。
- PROFILE 文字层实际外观与 fill 不一致的原因；品牌字体的可用性/授权。
- 头像圆环的具体渐变/描边参数、编辑徽标的点击行为。
- 是否与既有视觉规范绑定；源稿与本文件 Feed-4 画面共享 Neue Reman/Euclid 与青色视觉，但本页未声明。
- 人物照片与示例资料的公开授权。
