---
kind: design-standard
id: buzzme
name: Kiki Buzzme
summary: 暖白画布、单一 iOS Blue、SF Pro 字体与全幅人物照片构成的 photo-first 社交聊天设计系统。
source: Figma 文件「设计规范整理」Page 1，Section「buzzme 设计规范」（节点 1:1005）内的 Spec 画板「kiki buzzme · Design Spec」（节点 1:421），由用户于 2026-12-25 提供；源 Section 另含 3 个 390 × 844 应用画面。
version: 0.1.0
status: draft
preview: /references/buzzme-design-system/reference.png
---

# Kiki Buzzme · Design Spec

来源 Section「buzzme 设计规范」为 **1442 × 6798**，其中 Spec 画板（节点 `1:421`）为 **1280 × 5412**。画板自述是 “the system behind all 19 screens”，包含封面、Color、Type、Type roles、Spacing、Radius & Shadow、Components、Tone、Iconography 九张卡片；源 Section 另含 3 个 390 × 844 应用画面：`01 · Chats`（`23:2`）、`17 · Profile browser · Maya`（`23:126`）和 `19 · Profile · Emily（女用户个人页）`（`23:214`）。19 个完整画面并未随切片提供。

下面的参考图为 Spec 画板原尺寸 **1280 × 5412** 的 1x 导出 PNG，不含顶部的 3 个应用画面。本页所有文字、尺寸、颜色、圆角和投影均按 Figma 可编辑图层读取，不用截图 OCR 猜读。当前保持 **draft**；源板没有版本、日期、维护人或设计审核记录。

<a class="design-reference-cover" href="/references/buzzme-design-system/reference.png" target="_blank" rel="noreferrer"><img src="/references/buzzme-design-system/reference.png" alt="Kiki Buzzme 完整参考图：暖白表面、iOS Blue、SF Pro 排版、8pt 间距、圆角投影与组件样张" /><span>查看完整 1280 × 5412 原图</span></a>

## 视觉主题与氛围

源板直接给出的定位与语气：

- 封面标题：`kiki`；副题：`buzzme · photo-first social messenger`；主张：**Warm faces. Blue talk.**
- 封面说明：照片优先的社交 Messenger；一个自信的 iOS Blue 驱动聊天、通话、发现和礼物等全部动作；暖白画布 + 全幅真实摄影；是 19 个屏幕背后的一套系统。
- 标签：`Warm Off-White`、`iOS Blue #007AFF`、`SF Pro`、`Photo-first`、`Rounded & calm`、`19 screens`。
- Tone 章节：`kiki feels warm, light and human. Keep the rules below and every new screen stays on-brand.`

综合源板规则与样张可确认的视觉语言：

- 暖白表面承载界面：页面底 `Canvas #F2F4EF`，白卡片/行 `#FFFFFF`，输入/分段/胶囊用 `Fill #EEF0EA`；文字是四级近黑到灰的层级。
- **只有一个强调色**：iOS Blue `#007AFF` 负责主操作、链接、激活态和发出气泡；其余表面保持中性。绿色、红色、金色仅用于在线/成功、未读/错误、会员/金币等状态。
- 照片优先：真实人物照片占据个人页、头像和全幅图像区域；UI 壳层用白色卡片和暖白画布托住照片。
- 形状圆润：卡片/行 12–16 圆角，按钮/胶囊 22 或全圆角，头像/FAB 为圆形；不要硬 90° 角或方头像。
- 阴影克制：行和卡片几乎无阴影，Sheet 和 Modal 才使用明显投影；描边、填充、阴影不同时堆叠。
- 短、自然、像人写的文案：`Wave`、`Come say hi`、`Deal.` 等。
- 源板只描述浅色系统；没有 Dark mode、桌面/网页或横屏规范。

## 色彩调色板与角色

### 源板给出的颜色与固定角色

| 名称 | 色值 | 源板写出的角色 | 确认状态 |
| --- | --- | --- | --- |
| iOS Blue | `#007AFF` | Primary action · links · active tab · sent bubble | 品牌与唯一强调色 |
| Online Green | `#4FD06A` | Online dot · success · verified | 状态色 |
| Alert Red | `#FF3B30` | Unread badge · missed call · destructive | 状态色 |
| Premium Gold | `#E6B54A` | Premium · coins · gifts | 状态色 |
| Ink | `#14171A` | Titles · names · primary text | 文字层级 1 |
| Body | `#3A4148` | Message & bio body copy | 文字层级 2 |
| Secondary | `#8A9099` | Preview text · subtitles · meta | 文字层级 3 |
| Tertiary | `#A9AFB6` | Timestamps · section headers · hints | 文字层级 4 |
| Card | `#FFFFFF` | Sheets · rows · bubbles (incoming) | 表面；色块带 `#E3E6DE` 1px 描边 |
| Canvas | `#F2F4EF` | Page background · warm off-white | 页面底色 |
| Fill | `#EEF0EA` | Inputs · segmented control · chips | 填充 |
| Divider | `#C8CCC2` | Hairlines · separators | 分隔线 |

源板说明：暖白表面承载 App；一个 iOS Blue 负责任务动作；状态只用单一绿色/红色/金色；文字是近黑到灰的四级 ramp。文字颜色按角色固定，不跨级套用。

### 组件/样张中另见的颜色与不一致

以下颜色或用法出现在实际样张/规范板中，但不完全由上面的色板表覆盖；引用前需确认 token 化规则：

| 颜色 / 用法 | 位置与说明 |
| --- | --- |
| `#E7E9E3` | Spec 画板的底色（文档画布），不是 App 的 Canvas `#F2F4EF` |
| `#E3E6DE` | 色板中 Card 色块的 1px 描边 |
| `#EEF0EA` | Conversation row、Controls、Tab bar 的 1px 描边；也是 Fill token；与 Card 色块描边和 Divider 不一致 |
| `#EDF0E9` | Message bubbles 示例的接收气泡填充；不同于 Fill `#EEF0EA` |
| `#D43D2E` / `#329E47` | Tone Do/Don't 卡片标题文字；文档说明色，不是 App 色板 |
| `#FDECEA` / `#EAF6EC` | Tone Don't / Do 卡片底色；文档说明色，不是 App 色板 |
| `#667078` | 封面说明段落文字（画板文字，不是 App 角色） |
| `#59636B` | 封面标签文字（画板文字，不是 App 角色） |

源板中消息样张的接收气泡使用 `#EDF0E9`，色板却把 incoming bubbles 列为 Card `#FFFFFF`；组件样张的 Card/row/control 描边使用 `#EEF0EA`，色板的 Card 描边为 `#E3E6DE`、Divider 为 `#C8CCC2`。这些差异保留为待确认，不静默统一。

## 排版规则

### 字体家族与原则

- **SF Pro**，system-native。
- 源板原文：`SF Pro, system-native. Four weights carry the whole hierarchy; a single Regular Italic is reserved for AI / quoted voice lines.`
- 样张显示 Regular、Medium、Semibold、Bold 与 Italic 五种样式；没有给出中文字体回退、数字 OpenType 特性、动态字号或最小可读字号的下限。
- 封面排版示例：`Meet warmly.` 为 SF Pro Bold 56 / -1.5；`Aa Bb Cc Dd Ee · 0 1 2 3 4 5 6 7 8 9` 为 SF Pro Semibold 26 / -0.2（iOS Blue）；这些是封面展示，不是下方角色表中的 App 角色。

### 文字角色表

源板说明：`Every piece of text maps to one of these roles. Sizes carry a half-point ramp; color is fixed per role.` 下表为源板 Figma 样张的精确读数；除 Body 外未写行高。

| 角色 | 字重 | 字号 / 行高 / 字距 | 固定颜色 | 样张文字 |
| --- | --- | --- | --- | --- |
| Screen title / 页面大标题 | Bold | `26` | `#14171A` | Chats |
| Profile name / 个人页名字 | Bold | `22` | `#14171A` | David, 41 |
| Nav title / 导航标题 | Bold | `15` | `#14171A` | Notifications |
| Name (list) / 列表姓名 | Semibold | `15.5` | `#14171A` | Emily, 34 |
| Menu item / 菜单项 | Medium | `14.5` | `#14171A` | Premium |
| Body / 正文 | Regular | `14 / 20` | `#14171A` | Just got back from the range. |
| Message preview / 消息预览 | Medium | `12.5` | `#8A9099` | Come over and find out |
| Subtitle / meta / 副标题 | Regular | `13` | `#8A9099` | Product designer · coffee |
| Timestamp / 时间戳 | Regular | `11.5` | `#A9AFB6` | 2m |
| Section header / 分组标题 | Semibold | `11 · +0.8` | `#A9AFB6` | PEOPLE YOU MAY LIKE |
| Segmented / 分段控件 | Semibold | `13.5` | `#14171A` / `#8A9099`（选中/未选中） | All / Missed |
| Button / 按钮文字 | Bold | `12` | `#FFFFFF` | Wave |
| CTA / 主按钮 | Bold | `14` | `#FFFFFF` | Continue — $9.99/mo |
| Unread badge / 未读数字 | Bold | `9.5–11.5` | `#FFFFFF` | 2 |
| AI / quote / AI · 引用 | Regular Italic | `12` | `#8A9099` | “So what do you usually do?” |

- 除 Body `14 / 20` 与 Section header 的 `+0.8` 字距外，源板没有给其他角色的行高或字距；上表未注明的行高按 Figma 自动行高读取。
- 组件样张中还出现 **Search 14 Regular**、**Wave 15 Bold**、**View profile 13.5 Semibold** 等实际字段/按钮文字；它们不与上表的 Button `12` / CTA `14` 完全一致。上面“每段文字都映射到角色表”的说明和样张实际值存在例外，使用这些组件前需确认以哪一组为准。
- 色板把 `Body #3A4148` 定义为消息与简介正文色，但文字角色表中的 Body 使用 `#14171A`，消息气泡样张的正文也使用 `#14171A`；发出气泡则为白色字。角色颜色与色板 Body token 的对应关系需确认。
- 会话行样张的预览 `Voice message · 0:12` 使用 Subtitle/meta `13 Regular`，而不是 Message preview `12.5 Medium`；组件可能按内容类型选用不同角色。
- 源板样张的 UI 文案为英文；中文角色名只是规范板说明。没有给出中英混排、文本截断、最小字号或文案长度规则。

## 组件样式

源板 Components 卡片说明这些是“the recurring building blocks, in their real proportions — a conversation row, chat bubbles, controls and the tab bar”。下面区分 **规格板样张容器** 与 **实际组件内容尺寸**；1080 宽的白底/灰底是展示容器，不应当作手机组件宽度。

### Conversation row / 会话行

- 样张容器 `1080 × 88`，白底、圆角 16、1px `#EEF0EA` 描边；内部会话行内容约 `390 × 76`。
- 头像 `54 × 54` 圆形真实照片；右下在线点 `14 × 14`、`#4FD06A` 填充、白色 2.5px 边框。
- 姓名 `Emily, 34`：SF Pro Semibold 15.5、`#14171A`。
- 语音消息预览：`Voice message · 0:12`，SF Pro Regular 13、`#8A9099`；前面有蓝色线性语音图标（约 `13 × 13`）。
- 时间 `2m`：SF Pro Regular 11.5、`#A9AFB6`；未读数 `2` 在 `20 × 20` 的 `#FF3B30` 圆形徽章内，SF Pro Bold 11.5 白字。
- 行内层级为头像 → 姓名/预览 → 时间/未读；样张未说明整行热区、分割线缩进或手势。

### Message bubbles / 聊天气泡

- 样张外层容器 `1080 × 172`、圆角 16、`#F2F4EF` 底；上行接收、下行发出、末行短接收。
- 接收气泡：样张宽 `261` / `62`、高 `40`、`#EDF0E9`；发出气泡：宽 `305`、高 `40`、`#007AFF`。气泡宽度随内容变化，不应强制所有行等宽。
- 消息文字为 Body 14 / 20；接收文字 Ink `#14171A`，发出文字 `#FFFFFF`；接收左对齐、发出右对齐。
- Radius & Shadow 表写“Message bubbles”使用圆角 16；但 Figma 中的气泡样张 frame 本身未见 `cornerRadius` 属性（样张展示为直角矩形）。以圆角 16 为源板声明的规则时，需设计师确认样张是否漏切圆角。
- 没有给出气泡尾角形状、连续多条合并、链接/图片/表情消息、发送状态或失败态。

### Controls / 控件

| 控件 | 尺寸与样式 | 文字与字号 | 确认状态 |
| --- | --- | --- | --- |
| Segmented / 分段控件 | 轨道 `164 × 40`、全圆角、`#EEF0EA`；选中滑块 `62 × 32`、全圆角、`#FFFFFF`、黑色 8% 阴影 `y=1, blur=3` | `All`（选中）/`Missed`（未选中）SF Pro Semibold 13.5；`#14171A` / `#8A9099` | 样张；没有禁用/加载 |
| Search / 搜索框 | `240 × 37`、全圆角、`#EEF0EA`；左侧放大镜描边 `#8A9099`，1.8px，约 13px | `Search` SF Pro Regular 14、`#8A9099` | 样张；高度仅 37，源板没有最小触控目标 |
| Wave / 打招呼按钮 | `101 × 42`、全圆角、`#007AFF` | `Wave` SF Pro Bold 15、`#FFFFFF` | 样张；与 Button 12 的角色表不同 |
| View profile / 查看资料 | `127 × 38`、全圆角、白底、`#007AFF` 1.5px 描边 | SF Pro Semibold 13.5、`#007AFF` | 样张；高度仅 38 |
| FAB / 新建 | `52 × 52`、圆形、`#007AFF`；蓝色（`#007AFF`）35% 阴影 `y=4, blur=12`；加号由 2 条 `20 × 2.6` 白色圆角矩形组成 | 无文字 | 样张；没有按压态 |

控件样张没有给出 pressed / disabled / focus / loading / error，也没有说明轮廓按钮和 FAB 的禁用规则。搜索框、Wave、View profile 的高度都小于常见的 44；源板未写最小触控目标，使用前应补确认。

### Tab bar / 底栏

- Components 卡片内的展示条为 `1080 × 80` 白色样张容器；内部 `TabBar` 为 **390 × 80**，白底，顶部 1px `#EEF0EA` 边线。
- 5 个图标项：`npill/chats`、`calls`、`contacts`、`activity`、`me`；每项命中区 `56 × 36`，图标约 `20 × 20`。激活项 Chats 的图标填充 `#007AFF`；其余为 `#A9AFB6` 线性图标。样张中没有文字标签，但 Spacing 表另写了 `tab icon ↔ label 4`；标签是否显示及具体位置未在样张中出现。
- 未读数字徽章 `16 × 16`、`#FF3B30` 圆形、白色 2px 描边，数字 `4` 为 SF Pro Bold 9.5 白色。
- 没有给出选中指示器、按压态、标签字号、底部安全区或与键盘/滚动的关系。

### Iconography / 图标

源板原文：`Clean line icons, ~20px on a 1.8px stroke with rounded caps. One color at a time: Ink at rest, Blue when active, Tertiary when disabled.`

- 样张图标容器 `56 × 56`、白底、圆角 14、1px `#EEF0EA` 描边；容器内图标约 19–21px；下方标签 SF Pro Medium 12、`#8A9099`。
- 图标序列：Chats、Calls、People、Activity、Profile、Add；Add 只出现在这组图标样张里，不属于上方 5 项 Tab bar 样张。
- 图标状态颜色：静止 Ink `#14171A`；激活 Blue `#007AFF`；禁用 Tertiary `#A9AFB6`。Tab bar 的未选中图标样张实际使用 `#A9AFB6`，与“静止 Ink”的图标章节表述并不完全一致。
- 图标线宽在 19–21px 图标上可能因矢量节点取整出现 1.3–1.7px 的实际值；源板的规范文字是 1.8px。没有给出填充图标、双色图标或插画风格。

## 布局原则

### 8pt 基准与间距

源板给出 `8pt grid with a 4-point half-step. Content breathes on a fixed 16px screen margin.` 间距条的实际 token 为 `4 / 8 / 12 / 16 / 24 / 32`（没有显示 20）。另有以下明确间距：

| 位置 | 源板值 |
| --- | ---: |
| Screen side margin / 屏幕边距 | 16 |
| Card / sheet padding / 内边距 | 16 |
| Avatar ↔ text gap / 头像文字间距 | 12 |
| List row vertical padding / 行内边距 | 10 |
| Between rows / 行间距 | 4 + divider |
| Section gap / 组间距 | 24 |
| Tab icon ↔ label / 标签间距 | 4 |

### 参考画布与布局边界

- 源 Section 的 3 个应用画面为 `390 × 844`。在这个参考宽度下，固定 16px 屏幕边距得到约 358px 内容宽（源板只写了 margin，没有单独写内容宽 token）。
- 19 个屏幕声称的系统规范中只提供了 3 个画面：Chats、Profile browser · Maya、Profile · Emily；本次切片未附完整 19 屏，不能从这 3 屏外推所有页面结构。
- 1080 宽的 Components 卡片是规范板的展示容器；真正的 TabBar 内宽为 390，会话行内容约 390 宽。不要把样张容器宽度做成手机页面宽度。
- 有明确的 8pt/4pt 基准和 16px 边距，但没有给出页面网格列数、顶部导航高度、底部安全区、键盘避让、弹层高度比例或固定底栏高度。Tab bar 样张高 80，Sheet/Modal 高度未给。
- 页面结构不在本设计规范内定义；与 [模块变体](/modules/) 组合时，区块和页面布局由模块变体提供。

## 深度与层次

### 圆角

| 圆角 | 源板用途 |
| ---: | --- |
| 8 | Chips · thumbnails |
| 12 | Cards · sheets |
| 16 | Message bubbles |
| 22 | Buttons · pills |
| Full (`999`) | Avatars · FAB |

源板原则：`Soft, generous corners keep the app friendly. Shadows are barely-there for surfaces and deep only for modals that lift off the screen.` 不堆叠边框、阴影与填充；不使用 90° 硬角或方头像。

### 表面与阴影

| 层级 | 参数（源板样张） | 使用位置 |
| --- | --- | --- |
| Surface / 卡片/行 | `#000000` 12%，`y=1, blur=3`；样张另有同色 3%、`y=1, blur=1` 的辅助投影；行/卡片边框 `1px #EEF0EA` | 卡片、行、surface |
| Sheet / 底部弹层 | `#000000` 35%，`y=6, blur=16` | 底部弹层 |
| Modal / 弹窗 | `#000000` 45%，`y=16, blur=34` | 弹窗 |
| Segmented 选中滑块 | `#000000` 8%，`y=1, blur=3` | 分段控件选中态 |
| FAB | `#007AFF` 35%，`y=4, blur=12` | 蓝色 FAB |
| 图标按钮容器 | 白底、`1px #EEF0EA` 描边，无阴影 | Iconography 样张 |
| Spec 画板卡片 | `#000000` 较浅的 `y=2, blur=10` + `y=1, blur=2`；圆角 24 | 规范文档画板，不是 App 组件 |

- 页面/卡片对 Canvas：Canvas `#F2F4EF`，白卡片浮在其上；没有渐变材质或玻璃模糊规范。
- 层次关键词：暖白底 → 白卡片（微弱阴影/细描边）→ Sheet → Modal；行和卡片不使用重阴影。白卡片与描边是否二选一，由“Don't stack border + shadow + fill”一条约束，但具体到 Surface 样张仍同时可见细边框与轻光影。
- 没有给出 z-index、遮罩颜色/透明度、弹窗关闭方式或 Sheet 拖拽手柄规范。

## 设计守则

源板有明确的 Tone 章节，原文引导：`kiki feels warm, light and human. Keep the rules below and every new screen stays on-brand.`

### Do · 该这样

- Let real photography lead — full-bleed profiles, image previews.
- One iOS blue for every action; everything else stays neutral.
- Keep surfaces warm off-white; float white cards gently.
- Round everything; shadows barely-there except modals.
- Short, human microcopy — “Wave”, “Come say hi”.
- Green = online / success, red = unread / missed, gold = premium.

### Don't · 不该这样

- Don't tint surfaces cool gray — the neutrals are warm.
- Don't add a second accent that competes with blue.
- Don't drop heavy shadows on rows and cards.
- Don't stack border + shadow + fill on one element.
- Don't shrink body under 13px or gray it past `#8A9099`.
- Don't use hard 90° corners or square avatars.

补充的图标规则（Iconography 章节）：`Clean line icons, ~20px on a 1.8px stroke with rounded caps. One color at a time: Ink at rest, Blue when active, Tertiary when disabled.`

源板没有给出错误文案格式、插画规范、动效时长或无障碍例外；以上 Do/Don't 是源板已明确的规则，不应再从视觉样张外推为额外禁止项。

## 响应式行为

- 源板没有断点表、导航折叠、平板/横屏、动态字号、Text Size、屏幕旋转、分屏或多语言长度规则；只提供了 `390 × 844` 参考画布、固定 16px 屏幕边距和 8pt/4pt 间距基准。
- 样式控件样张的高度为 Segmented 40、Search 37、View profile 38、Wave 42、FAB 52；没有给出最小触控目标。源板要求“round everything”，但这不等于可访问性尺寸合格；低于 44 的示例在实际项目中需确认。
- Tab bar 固定为 390 宽样张；安全区（顶部/底部）、home indicator、键盘、滚动隐藏和页面切换行为均未定义。
- 图标约 20px/1.8px 的规范没有随字号/动态类型缩放的说明；SF Pro 的系统 native 特性不等同于已定义 Dynamic Type 行为。
- 浅色系统是唯一给出的模式；Dark mode、高对比度、减弱动态和 RTL 未定义。英文文案为主，中文/其他语言回退未定义。
- 页面结构和多设备适配由 [模块变体](/modules/) 与目标 App 提供；本页只固定视觉 token 和组件几何。不要把 390px 的样张尺寸直接当成所有设备的固定宽度。

## AI 助手提示指南

可组合表述：

> 应用 **Kiki Buzzme · Design Spec** 作为视觉规范，结合〈已收录模块变体编号与名称〉作为页面结构；保留目标 App 的业务功能、必要信息与真实状态，输出可编辑 Figma 设计稿。

快速参考（与上方源板一致）：

```text
Warm Off-White Canvas #F2F4EF · Card #FFFFFF · Fill #EEF0EA · Divider #C8CCC2
iOS Blue #007AFF · Online Green #4FD06A · Alert Red #FF3B30 · Premium Gold #E6B54A
Ink #14171A · Body #3A4148 · Secondary #8A9099 · Tertiary #A9AFB6
SF Pro: Screen title 26 Bold · Profile name 22 Bold · Nav title 15 Bold
List name 15.5 Semibold · Menu item 14.5 Medium · Body 14/20 Regular
Message preview 12.5 Medium · Subtitle 13 Regular · Timestamp 11.5 Regular
Section header 11 +0.8 Semibold · Segmented 13.5 Semibold · Button 12 Bold · CTA 14 Bold
Unread badge 9.5–11.5 Bold · AI quote 12 Regular Italic
8pt grid + 4pt half-step · screen margin 16 · radii 8 / 12 / 16 / 22 / 999
Surface shadow y1 blur3 12% · Sheet y6 blur16 35% · Modal y16 blur34 45%
Do: photo-first, one blue, warm surfaces, rounded, human copy, green/red/gold states
Don't: cool grays, second accent, heavy shadows, stacked border+shadow+fill, small/over-gray body, 90° corners
No breakpoints, safe-area, dynamic type, or full 19-screen set in the source.
```

Kiki Buzzme 提供视觉语言，模块变体提供页面结构，目标 App 提供业务功能和真实状态。与其他规范或模块变体的尺寸冲突应列出；源板未定义的参数先确认，不能静默覆盖。

## 来源与待确认

- 来源：Figma 文件「设计规范整理」，Page 1，Section「buzzme 设计规范」节点 `1:1005`（1442 × 6798）；其中的 Spec 画板「kiki buzzme · Design Spec」节点 `1:421`（1280 × 5412）；用户于 2026-12-25 提供。源 Section 还包含 3 个 390 × 844 应用画面：`01 · Chats`（`23:2`）、`17 · Profile browser · Maya`（`23:126`）、`19 · Profile · Emily（女用户个人页）`（`23:214`）。
- 命名：卡片标题与名称取源板标题 **Kiki Buzzme**，URL id 取 Section 名 `buzzme`；封面 logo 写 `kiki`，副标题写 `buzzme · photo-first social messenger`，App 文案中出现 `Buzzme`。三者不是同一个层级的命名，保留原样。
- 参考图：`docs/public/references/buzzme-design-system/reference.png`，为 Spec 画板 1x 导出的 **1280 × 5412** PNG，567,562 字节，SHA-256 `2d7976ec38cface83b7f8920044b709de7911e07e077ec93f47391c09d181b83`；只含规范板，不含上方 3 个应用画面。
- 源板说明“behind all 19 screens”，但本次切片仅有 3 个应用画面；其余 16 个屏幕未提供，不能据本页声称已覆盖完整 19 屏流程。
- 保留的源板不一致：
  - 色板的 Card 描边 `#E3E6DE`、Divider `#C8CCC2` 与组件样张的 `#EEF0EA` 描边不一致；接收气泡样张使用 `#EDF0E9`，色板却把 incoming bubbles 列为 Card `#FFFFFF`。
  - Radius 表说 Message bubbles 为 16，样张气泡 frame 本身没有可见圆角属性。
  - “Every piece of text maps to one of these roles”与样张实际文字不一致：Search 14 Regular、Wave 15 Bold、View profile 13.5 Semibold 均不在角色表；`Wave` 的 Bold 15 也不同于 Button 12。
  - 色板 Body `#3A4148` 与角色表 Body `#14171A`、消息气泡正文 `#14171A` 不一致；发出气泡文字为白色。会话行预览 `Voice message · 0:12` 使用 Subtitle 13 Regular，而源板的消息预览角色为 Medium 12.5。
  - 图标章节要求静止时 Ink，但 Tab bar 未选中图标样张是 `#A9AFB6`；Iconography 标签是 `#8A9099`。
  - Tab bar 的展示容器 1080 宽、内部 TabBar 390 宽；组件样张的实际宽度需要按内部组件读取，不能按样张容器。
  - 多个可用触控尺寸低于 44：Search 37、View profile 38、Segmented 40、Wave 42；源板没有最小触控目标规则。
  - 封面展示的 56px “Meet warmly.” 不属于角色表；角色表最大的 Screen title 为 26px。
- 未提供：版本/日期/作者/审核、19 屏完整画面、断点/横屏/平板/安全区、动态字号、多语言/回退、动效、加载/错误/空状态、模态与 Sheet 的交互、图标可点击热区和对比度门槛。
- 预览图与规范板由用户提供的 Figma 文件导出；人物照片和 App 业务文案等素材未在本页重复使用。公开复用具体素材前应确认授权。
- 当前无真实设计审核记录，保持 `draft`；不得解释为已批准的生产规范。
