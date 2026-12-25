---
kind: design-standard
id: dora
name: Dora
summary: 深色近黑紫画布上的紫色品牌与渐变系统：金币黄、语义红蓝、Poppins 字体、胶囊控件、圆角卡片与柔光毛玻璃。
source: Figma 文件「设计规范整理」Page 1，Section「Dora 设计规范」（节点 3:598），由用户于 2026-12-25 提供；源板含 3 个 390 × 844 应用画面（首页 / 喜欢 / feeds）作为上下文。
version: 0.1.0
status: draft
preview: /references/dora-design-system/reference.png
---

# Dora Design System

来源 Section 为 **1680 × 6108**，包含封面、`01 — COLOR / 品牌色`、`02 — GRADIENT / 渐变`、`03 — TYPE / 字体`、`04 — RADIUS & MATERIAL / 圆角 · 质感`、`05 — CONTROLS / 控件`、`06 — COMPONENTS / 组件`，以及 3 个 390 × 844 应用画面（首页、喜欢、feeds）。本页按 Figma 可编辑图层的文字、fills、strokes、effects 和渐变参数读取，不用缩小截图 OCR 猜读。

下面的参考图为 Section 导出后裁去顶部应用画面、只保留封面与 01–06 规范板的 **1600 × 4080** PNG；原 Section 的应用画面和规范版式不在参考图内。当前保持 **draft**，源板没有版本、日期、维护人或设计审核记录。

<a class="design-reference-cover" href="/references/dora-design-system/reference.png" target="_blank" rel="noreferrer"><img src="/references/dora-design-system/reference.png" alt="Dora Design System 完整参考图：颜色、渐变、字体、圆角材质、控件与组件" /><span>查看完整 1600 × 4080 原图</span></a>

## 视觉主题与氛围

源板没有单独写出的品牌原则或设计宣言。以下是从可编辑颜色、渐变、控件、组件和 3 个应用画面直接观察到的视觉语言，属于来源观察，不是已批准的品牌文案：

- 深色近黑紫底承载界面：`Surface Base #050016`、`Surface Raised #0C0A10`、`Surface Card #1B171E`；亮紫色 `#8B5AFF` 及其浅/深变体承担品牌与主要动作。
- 紫色不是单一纯色：Brand、Match、Coin、Boost 四组渐变把品牌、匹配、金币和特权区分开；金币同时拥有黄色/橙色两档语义色。
- 形状偏圆润：卡片与弹窗使用 18–24 圆角，字段、chip 与按钮使用 12–16 或全圆角胶囊；控件有柔和的投影，浮层使用白 18% 的毛玻璃和 `background blur 14`。
- 组件命名直接指向匹配/滑卡/聊天/金币/特权场景：Swipe Card、Match Modal、Coin Product Card、Bottom Tab Bar、Photo Scrim；顶部应用画面也以首页、喜欢、feeds 为示例。它们说明规范面向带匹配与金币功能的移动端界面，但不代表目标 App 的业务步骤。
- 源板没有声明 Light/Dark 双主题。`Surface Light #F2F2F7` 是色板中的一个 token，规范板和 3 个应用画面仍以深色表面为主；是否支持浅色主题待确认。
- 本次没有选定其他设计规范作为 Dora 的视觉来源；Dora 自身是独立来源包。源板也没有给出图案插画、动效或可访问性专项规则。

## 色彩调色板与角色

### 01 — COLOR / 品牌色

源板给出 16 个命名色块（4 × 4）；以下色值与 Figma 图层 fill 一致。表格中的“角色”优先使用源板名称，并用 05/06 组件示例补充可确认的用法；源板没有为每个颜色写完整的交互状态。

| 名称 | 色值 | 功能角色 / 状态（源板名称与组件示例） | 来源与确认状态 |
| --- | --- | --- | --- |
| Primary / 主色 | `#8B5AFF` | 品牌紫；Ghost 描边、价格标签、Like 渐变、Match Modal 等 | 源板色块 + 组件示例 |
| Primary Light | `#A179FF` | Brand 渐变的亮端；封面副标题文字 | 源板色块 + 渐变示例 |
| Primary Deep | `#8358E9` | Brand 渐变的深端 | 源板色块 + 渐变示例 |
| Purple Ink | `#230645` | 深紫强调色；未见组件用法 | 源板色块；用途待确认 |
| Surface Base | `#050016` | 页面/底层深色表面（token 名称） | 源板色块；应用画面使用深色底 |
| Surface Raised | `#0C0A10` | 抬升的深色表面；Swipe Card 底色、Photo Scrim 暗端 | 源板色块 + 组件示例 |
| Surface Card | `#1B171E` | 卡片/二级按钮暗底；Dismiss、Hi、Coin balance 等 | 源板色块 + 组件示例 |
| Surface Light | `#F2F2F7` | 浅色表面 token；未见明确组件实例 | 源板色块；是否浅色主题待确认 |
| Coin / 金币 | `#FDD835` | 金币黄；金币渐变中段/金币语义 | 源板色块 + 金币组件 |
| Coin Deep | `#FF9500` | 金币橙；金币渐变深端 | 源板色块 + 金币组件 |
| Danger / Nope | `#FF3B30` | 危险/拒绝语义；源板名称含 Nope | 源板色块；组件状态未逐项给出 |
| Info / Hi | `#268BF1` | 信息/打招呼语义；源板名称含 Hi | 源板色块；组件示例中的打招呼文字另用 `#5BA9FF`，见下 |
| Neutral 0 | `#FFFFFF` | 白色；按钮、文字、卡片表面 | 源板色块 + 组件示例 |
| Neutral 300 | `#D9D9D9` | 中性浅灰 300 | 源板色块 |
| Neutral 500 | `#6C6F79` | 中性灰 500 | 源板色块 |
| Neutral 700 | `#3C3C43` | 中性深灰 700 | 源板色块 |

### 组件/板面中另见的颜色

下列颜色出现在 05/06 组件、样板或规范板的注释中，但不在 16 色色块表内；它们是否应升级为正式 token 需要设计师确认，不能把它们当作已批准色板的一部分。

| 颜色 | 出现位置 / 用法 |
| --- | --- |
| `#17151C` | 规范板白底标题与排版示例文字；Coin Product Card 的 `1200` 文字 |
| `#8E8B98` | 规范板的控件/组件说明文字与附录标签 |
| `#0B0912` | 规范板封面底色（带 28 圆角和阴影） |
| `#E6E5EC` | 色块边框 1px |
| `#ECEBF1` | Coin Product Card 边框 1px |
| `#EFEEF3` | Shadow · Card 示例边框 1px |
| `#F0EEF7` / `#E2DEF2` | 05 Filter chip 的填充 / 1px 描边 |
| `#EFEBFF` | 05 Meta row 的填充 |
| `#5BA9FF` | 05 Secondary 按钮 `Hi` 与 Swipe Card 动作栏 `Hi` 的文字 |
| `#5B5570` | 05 Filter chip 的 `Music` 文字 |
| `#6A4CC4` | 05 Meta row 的 `Little Rock` 文字 |
| `#0F0D14` | Bottom Tab Bar 底色 |
| `#FFE07A` / `#E88102` | Coin Product Card 的 60px 金币填充渐变亮端 / 2px 描边 |
| `#3A4A63` / `#7C6A78` | Swipe Card / Photo Scrim 的照片占位渐变；分别为亮端/中段 |
| `#C9A48A` / `#5E4230`、`#B58C9C` / `#5E4152` | Match Modal 两个照片占位块的渐变 |
| `#6A3FE0` | Frosted 示例底与 Match Modal 的同组紫色渐变深端 |

颜色用途只按源板写出的名称与组件示例记录；源板没有定义色板之外的通用语义状态、暗/亮主题映射或对比度门槛。

## 排版规则

### 字体家族

- 主字体家族为 **Poppins**；源板字体章节标题为 `Typography — Poppins`。
- 源板列出的应用文字角色与字重见下表。演示文字使用 Poppins；规范板的封面 Logo `Dora` 为 Poppins Bold 62，副标题为 Poppins Medium 22，章节编号为 Poppins SemiBold 14 + 1.5 字距，章节标题为 Poppins SemiBold 30。它们是**规范板的文档排版**，不等同于应用文字角色。

### 字号与角色

| 角色 | 字体 / 字重 | 字号 / 行高 / 字距 | 来源与确认状态 |
| --- | --- | --- | --- |
| Display / 展示 | Poppins SemiBold | `40`；行高 AUTO，字距 0 | 源板标签 `Display · 40 / SemiBold`；行高未写 |
| Heading 1 / 一级标题 | Poppins SemiBold | `24`；行高 AUTO，字距 0 | 源板标签 |
| Heading 2 / 二级标题 | Poppins Medium | `22`；行高 AUTO，字距 0 | 源板标签 |
| Title / 标题 | Poppins Medium | `18`；行高 AUTO，字距 0 | 源板标签 |
| Button / 按钮文字 | Poppins Medium | `16`；行高 AUTO，字距 0 | 源板标签；控件示例确认 |
| Body / 正文 | Poppins Regular | `15`；行高 AUTO，字距 0 | 源板标签 |
| Caption / 说明 | Poppins Regular | `12`；行高 AUTO，字距 0 | 源板标签 |

- 源板未给行高、字距（除 0）或不同语言的单位换算；上表的 AUTO/0 是 Figma 文字样式读数。源板未给 Poppins 以外的中文字体回退、数字特性或可变字重。
- 排版示例文字全部使用 `#17151C`（白底板面）；应用画面的深色表面需要什么文字颜色、哪个角色使用 Neutral/白色透明度，源板没有逐角色写明。不要把 `#17151C` 从一个白底板面的示例直接推成应用正文默认色。
- 标题、正文与按钮的层级通过 Poppins 字重与字号建立（40/24/22/18/16/15/12）；没有独立的行高阶梯或中英文混排规则。
- 语气、多语言和缺字回退：待确认。

## 组件样式

### 05 — Controls / 控件

以下尺寸均为源板示例的可见外框（设计单位）；颜色/效果按 Figma 节点读取。`Primary / 主按钮` 等灰色小字是规范板注释，不是控件内容。

| 控件 | 尺寸 / 外形 | 表面、描边与效果 | 文字与原始状态 | 确认状态 |
| --- | --- | --- | --- | --- |
| Primary / 主按钮 | `300 × 60`，全圆角 999 | Brand 渐变 `#A179FF → #8358E9`；黑色 22% 阴影 `y=8, blur=18` | `Send a message`；Poppins Medium 16 / `#FFFFFF` | 示例；Pressed/Disabled/Focus/Loading 未给 |
| Secondary / 深色 | `200 × 60`，全圆角 999 | `#1B171E` 实底；无阴影 | `Hi`；Poppins SemiBold 16 / `#5BA9FF` | 示例；状态未给 |
| Ghost / 描边 | `200 × 60`，全圆角 999 | 无填充；`#8B5AFF` 描边 1.6 | `View profile`；Poppins Medium 16 / `#8B5AFF` | 示例；状态未给 |
| On-brand CTA | `320 × 60`，全圆角 999 | Match 渐变 `#8B5AFF → #7A46F0`；无阴影 | `Chat`；Poppins SemiBold 16 / `#FFFFFF` | 示例；状态未给 |
| Dismiss 图标按钮 | `58 × 58` 圆形 | `#1B171E` 实底；内部 `24 × 24` 图标 | 注释 `Dismiss`；图标白色/近白（源板示例） | 示例；图标尺寸按节点读数 |
| Like 图标按钮 | `58 × 58` 圆形 | Brand 渐变；黑色 25% 阴影 `y=6, blur=14` | 注释 `Like`；内部约 `26 × 26` 图标 | 示例；图标颜色按示例 |
| Price tag / 价格标签 | `140 × 44`，全圆角 999 | `#8B5AFF` 实底 | `$3.99`；Poppins SemiBold 15 / `#FFFFFF` | 示例 |
| Filter chip / 筛选胶囊 | `132 × 44`，全圆角 999 | `#F0EEF7` 填充；`#E2DEF2` 描边 1 | `Music`；Poppins Medium 14 / `#5B5570` | 示例；`#F0EEF7` 不在 16 色表 |
| Coin balance / 金币余额 | `150 × 44`，全圆角 999 | `#1B171E` 实底；左侧 `18 × 18` 金币图标 | `179`；Poppins SemiBold 15 / `#FFFFFF` | 示例 |
| Meta row / 元信息行 | `190 × 44`，全圆角 999 | `#EFEBFF` 填充；`#8B5AFF` 描边 1；左侧两个 `18 × 18` 图标 | `Little Rock`；Poppins Medium 14 / `#6A4CC4` | 示例；`#EFEBFF` 不在 16 色表 |

控件只在源板上展示了默认态和上述示例；没有展示按下、禁用、聚焦、加载、错误或选中/未选中的统一矩阵。图标按钮、价格标签与筛选胶囊的交互边界也待确认。

### 06 — Components / 组件

| 组件 | 尺寸 / 结构与样式 | 关键参数 | 使用状态 / 缺口 |
| --- | --- | --- | --- |
| Swipe Card / 滑卡 | `280 × 440`，圆角 24；`#0C0A10` 底 + 图片占位渐变铺层；黑色 20% 阴影 `y=14, blur=34` | 渐变：垂直 `#3A4A63 → #7C6A78 → #0C0A10`；`LIKE` 徽章 `88 × 40`、圆角 10、`#8B5AFF`、Poppins Bold 20 白字；姓名 `Becky, 40` Poppins SemiBold 22 白；地点 `Little Rock, Arkansas` Poppins Regular 13.5 白 90%；底部动作栏 `64 × 54` 圆角 999、`100 × 54` 深底 `#1B171E`、`68 × 54` Brand 渐变；分别为 Dismiss、`Hi`（`#5BA9FF`）、Like 图形 | 示例内容；图片位置在示例中为渐变占位，不是实际照片；动作栏与 05 Controls 的尺寸不同，按本组件记录 |
| Coin Product Card / 金币卡 | `220 × 300`，圆角 18；`#FFFFFF` 填充、`#ECEBF1` 1px 描边；黑色 5% 阴影 `y=6, blur=16` | `60 × 60` 金币圆：渐变 `#FFE07A → #FF9500`、`#E88102` 2px 描边、内部 `D` 为 Poppins Bold 26 `#B26202`；`1200` Poppins Bold 26 `#17151C`；`$3.99` 按钮 `172 × 48` 全圆角、`#8B5AFF`、白字 Poppins SemiBold 16 | 示例；没有价格/库存/售罄状态 |
| Match Modal / 匹配弹窗 | `300 × 440`，圆角 24；Match 渐变 `#8B5AFF → #6A3FE0` | `NEW MATCH!` Poppins Bold 26 白；两张 `110 × 150` 圆角 14 照片占位块，白色 3px 描边，渐变分别为 `#C9A48A → #5E4230` 与 `#B58C9C → #5E4152`；说明 `You and Andrea liked each other!` Poppins Regular 14 白色 92%；`Chat` 按钮 `220 × 52` 全圆角、白色底、`#7A46F0` 文字 Poppins SemiBold 16 | 图片为渐变占位；遮罩与关闭交互未给 |
| Bottom Tab Bar / 底栏 | `360 × 72`，圆角 22；`#0F0D14` 填充；黑色 18% 阴影 `y=10, blur=24` | 左侧激活指示为 `40 × 40` 圆、`#8B5AFF`；可见 4 个 `22 × 22` 图标位置；规范板注释为 13.5 灰字 | 图标文字/名称未在组件内标明；激活/未激活的完整颜色和标签规则未给 |
| Photo Scrim / 图片蒙层 | `360 × 150`，圆角 16；两层叠加 | 底层垂直渐变 `#3A4A63 → #0C0A10`；上层黑色遮罩 `alpha 0 → 0.6`；示例文字 `Photo Scrim` Poppins Medium 14 白色 | 示例；遮罩比例/方向按 Figma 渐变读取，源板没有文字角度 |

源板还展示 Swipe Card 的动作栏：`64 × 54`（Dismiss 图形）、`100 × 54`（`Hi`）、`68 × 54`（Like 图形）；它们是 06 卡片的独立示例，不套用 05 的 58px 图标按钮尺寸。规范板没有给出输入框、下拉、toast、加载骨架等组件，不能从模板注释补造。

## 布局原则

**源板没有提供应用层的栅格、页面边距、间距 scale 或断点表。** 这与 Flicker 这类包含 Layout 章节的规范不同；Dora 的 01–06 章节只定义颜色、渐变、字体、圆角材质、控件尺寸和组件样例。可确认的是：

- 规范 Section 自身为 `1680 × 6108`；规范卡片 1520 宽、左右各 80；规范卡片内部内容宽 1424，左右各 48；色块 338 宽、列间距 24。以上是**规范板的文档排版**，不能直接当作应用页面的栅格或边距。
- 5 个应用画面示例均为 `390 × 844`（节点：首页 `24:519`、喜欢 `24:602`、feeds `24:668`）；应用页面中的状态栏、安全区和底栏适配未在规范板中说明。
- 控件/组件的固定尺寸已在 05/06 记录；这属于组件自身的几何，不是应用页面的间距 token。
- 推荐分工：页面结构、区块对齐、页面边距与自适应由所选 [模块变体](/modules/) 决定；Dora 只提供颜色、字体、控件和组件视觉。若目标项目必须得到一套 Dora 页面栅格，当前源稿不足以确认，需要设计师补充。

没有可确认的 8pt/4pt 间距阶梯、栅格列数、屏幕边距、纵向节奏或“卡片之间必须 12/24”的规则；不要从规范板的 1520/48 排版反推应用页。

## 深度与层次

### 圆角

| 半径 | 名称 / 用途 | 来源与确认状态 |
| ---: | --- | --- |
| 28 | Sheet / 抽屉或面板；封面示例也使用 28 | 源板 04 圆角样本；封面圆角为节点读数 |
| 24 | Card / 卡片；Swipe Card、Match Modal | 源板样本 + 组件节点 |
| 16 | Field / 字段；Photo Scrim、Frosted 外框、圆角材质示例 | 源板样本 + 组件节点 |
| 12 | Chip / 胶囊 | 源板样本；未见独立 chip 示例验证 |
| 8 | Inset / 内嵌 | 源板样本 |
| 999 | Pill / 全圆角按钮、chip、字段 | 源板样本；控件节点读取为 999 或相应高度的一半 |

### 阴影与毛玻璃

| 材质 / 层级 | 参数 | 使用位置 |
| --- | --- | --- |
| Shadow · Card | `#000000` 6%，`y=8, blur=20`，圆角 16；示例白底 + 1px `#EFEEF3` 边框 | 04 圆角材质样本 |
| Shadow · Float | `#000000` 16%，`y=18, blur=36`，圆角 16 | 04 圆角材质样本 |
| Frosted / 毛玻璃 | 底为 `#8B5AFF → #6A3FE0` 斜向渐变；内层 `124 × 78`、圆角 16、白 18% 填充 + 1px 白描边、`background blur 14` | 04 圆角材质样本；作为浮层/材质候选，具体用途待确认 |
| 封面阴影 | 黑 18%，`y=14, blur=40`；`#0B0912`、圆角 28 | 规范板封面，不是应用组件 |
| Primary 按钮 | 黑 22%，`y=8, blur=18` | 05 Primary |
| Like 图标按钮 | 黑 25%，`y=6, blur=14` | 05 Like |
| Swipe Card | 黑 20%，`y=14, blur=34` | 06 Swipe Card |
| Coin Product Card | 黑 5%，`y=6, blur=16` | 06 Coin Product Card |
| Bottom Tab Bar | 黑 18%，`y=10, blur=24` | 06 Bottom Tab Bar |

源板名称暗示 Card < Float < 模态级阴影的层次；它没有定义 elevation token 阶梯、半透明描边、背景遮罩或组件叠层统一规则。Frosted 的基础渐变和白色玻璃参数来自可编辑节点；源板没有写具体使用场景，故只能列为材质候选。Secondary、Ghost、On-brand CTA、Price tag、元信息行等没有阴影或材质规范。

## 设计守则

源板**没有** Do / Don't 文字规则或单独的 Tone 章节。以下是从名称和示例可直接观察到的约束候选，不应当当作源稿已批准的规则：

- 按角色选择渐变：Brand 用于 Primary 与 Like；Match 用于 On-brand CTA / Match Modal；Coin 用于金币卡与金币图标；Boost 只以 `#0634DD → #E10087` 色条出现。不要把四组渐变当作可互换的装饰。
- 使用深色基础表面（`#050016` / `#0C0A10` / `#1B171E`）；亮色表面示例来自规范板，不直接证明应用浅色主题。
- 控件以胶囊/全圆角为主，卡片/弹窗用 28/24/18 圆角，字段与示例用 16，chip 用 12，内嵌用 8；同一组件示例内不混用多种圆角。
- 语义色按名称使用：Danger/Nope `#FF3B30`、Info/Hi `#268BF1`、Coin `#FDD835` / `#FF9500`、Boost 渐变。源板的组件注释还把 Secondary 的 `Hi` 写成 `#5BA9FF`，说明语义色与组件色之间存在未统一的实际用法；先列为待确认，不要静默替换。
- 文字使用 Poppins 的已定义角色；不要从规范板注释 13.5/15 的字号推断新的应用角色。深色画布上的文字颜色映射未给出。
- 动效、手势、错误反馈、图标风格、空状态和无障碍对比度均未给出；不要从静态组件推定。
- 例外：没有经设计师确认的例外。选定其他设计规范替换颜色、字体或材质时属于视觉替换，仍需保留本规范的组件/业务角色与结构。

## 响应式行为

源板没有断点表、布局方向、动态字号、安全区或组件折叠规则；这里只记录可核验的参考尺寸和必须在目标项目中确认的事项：

- 应用画面示例为 `390 × 844`，但源板未说明这是强制基准；`1680 × 6108` 是规范 Section 的画布，不是应用基准。
- 样张中 Primary 高 60、图标按钮直径 58、On-brand CTA 高 60、chips 高 44；源板没有声明最小触控目标，也没有小屏下的缩放/折叠方案。不要把这些示例直接当成无障碍最小值。
- 未给出顶部/底部安全区、横屏、平板、分屏、键盘、动态字号、长翻译、RTL 或字体缺失规则。Poppins 对中文的覆盖未知，中文字体回退待确认。
- 页面级布局与自适应由 [模块变体](/modules/) 负责；Dora 只提供视觉角色。若在目标设备上需要缩放这些固定尺寸，必须由设计师/平台实现方确认，不能静默压缩开关或按钮。
- 响应式结论的边界：当前没有足够证据把 Dora 描述为“支持多断点”或“仅支持 390 × 844”；只确认源稿给出了 390 × 844 的示例画面。

## AI 助手提示指南

可组合表述：

> 应用 **Dora Design System** 作为视觉规范，结合〈已收录模块变体编号与名称〉作为页面结构；保留目标 App 的业务功能、必要信息与真实状态，输出可编辑 Figma 设计稿。

快速参考（仅列已记录参数，缺失项不要补造）：

```text
Dark surfaces: Base #050016 · Raised #0C0A10 · Card #1B171E · Light #F2F2F7
Primary #8B5AFF · Light #A179FF · Deep #8358E9 · Purple Ink #230645
Coin #FDD835 / #FF9500 · Danger #FF3B30 · Info #268BF1
Neutral: #FFFFFF / #D9D9D9 / #6C6F79 / #3C3C43
Gradients (linear): Brand #A179FF→#8358E9 · Match #8B5AFF→#7A46F0
Coin #FFD180→#FDD835→#FF9500 (source label #FDD835→#FF9500) · Boost #0634DD→#E10087
Type: Poppins Display 40 SemiBold · H1 24 SemiBold · H2 22 Medium · Title 18 Medium
Button 16 Medium · Body 15 Regular · Caption 12 Regular (line-height not specified)
Radii: 28 / 24 / 16 / 12 / 8 / 999
Shadows: Card y8 blur20 6% · Float y18 blur36 16% · Frosted blur14 white 18%
No app grid, spacing scale, breakpoints, safe-area or state matrix in the source.
```

Dora 提供视觉语言，模块变体提供页面结构，目标 App 提供业务功能和真实状态。与其他规范或模块变体的局部尺寸冲突应列出；源板未定义的参数先确认，不静默覆盖。

## 来源与待确认

- 来源：Figma 文件「设计规范整理」，Page 1，Section「Dora 设计规范」节点 `3:598`（1680 × 6108）；用户于 2026-12-25 提供。该 Section 另含三个 390 × 844 应用画面：首页 `24:519`、喜欢 `24:602`、feeds `24:668`；它们是上下文，不构成本页面的独立应用流程规范。
- 参考图：`docs/public/references/dora-design-system/reference.png`，由 Section 的 1760 × 6188 导出图裁出封面与 01–06 规范板，成图 **1600 × 4080**、839,958 字节，SHA-256 `248c88d161d1d7603c0dd27831525318a59aae942c968144be4af0996b0dd04f`。规范板的全部文字均按可编辑 TEXT 节点读取；渐变、效果、控件尺寸按图层属性读取；不是从截图猜读。
- 未提供：规范版本、日期、维护人、审核记录、源稿链接、应用页面栅格/间距/安全区、响应式断点、动效、图标规范、交互状态矩阵、中文回退和对比度规则。
- 保留的源板不一致：Coin 渐变文字只写 `#FDD835 → #FF9500`，实际节点还有 `position 0` 的 `#FFD180` 与 `position 0.5` 的 `#FDD835`；正文提到 Secondary 文字 `#5BA9FF` 与色板 `Info / Hi #268BF1` 不同；多个组件颜色（`#F0EEF7`、`#E2DEF2`、`#EFEBFF`、`#5B5570`、`#6A4CC4`、`#ECEBF1`、`#EFEEF3` 等）不在 16 色表；配色表文字背景为白底板面，应用示例使用深色表面。以上均保留为待确认。
- 主题范围：规范板没有说明是否支持浅色主题、平板/桌面或横屏。Surface Light 的存在只证明有一个浅色 token。
- 预览图与规范板本身来自用户提供的 Figma 文件；规范板的照片/人物/业务文案等素材未在本页复制。对外复用具体素材前应确认授权。
- 当前无真实设计审核记录，保持 `draft`；不得解释为已批准的生产规范。
