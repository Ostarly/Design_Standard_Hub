---
kind: design-standard
id: leno
name: Leno
summary: 暗色社交发现界面：荧光青柠品牌、近黑表面、Boost 紫粉渐变、Poppins 字体，以及照片滑卡、匹配、资格与网络错误状态组件。
source: Figma 文件「Leno」Page 1，Section「🎨 Leno Design System / 设计规范」（节点 171:1185），由用户于 2026-12-25 提供；该 Section 为 1680 × 4680 的规范板，未含应用画面。
version: 0.1.0
status: draft
preview: /references/leno-design-system/reference.png
---

# Leno Design System

来源 Section 为 **1680 × 4680**，共 206 个节点、102 个文字节点；包含封面与六张规范板：`01 · Colors & Surfaces`、`02 · Gradients & Image Scrims`、`03 · Typography`、`04 · Spacing, Radius & Materials`、`05 · Buttons & Controls`、`06 · Key Components`。封面题字为 `Swipe & Match · Design System / 设计规范`，说明为 `Dark social discovery · immersive photo-first interface`。该 Section 没有应用画面，全部内容以设计规范板和组件样张组成。

本页按 Figma 可编辑图层的文字、fills、strokes、effects 和渐变参数读取，不是截图 OCR。参考图取自 Section 的 1x 导出、裁到规范板区域，并把透明/溢出边缘铺为源板底色 `#F3F4F0`，成图 **1568 × 4552**；它不是源 Section 的 1680 × 4680 全画布。当前保持 **draft**；源板没有版本、日期、维护人或设计审核记录。

<a class="design-reference-cover" href="/references/leno-design-system/reference.png" target="_blank" rel="noreferrer"><img src="/references/leno-design-system/reference.png" alt="Leno Design System 完整参考图：颜色、渐变、Poppins 排版、间距/圆角/材质、控件与关键组件" /><span>查看完整 1568 × 4552 原图</span></a>

## 视觉主题与氛围

源板直接写出的定位只有两句：`Swipe & Match · Design System / 设计规范` 与 `Dark social discovery · immersive photo-first interface`。其余视觉判断来自规范板与组件样张，属于来源观察：

- **暗色、强对比的社交发现界面**：Surface Base 接近纯黑（`#040500`），Raised 与 Overlay 形成少量深色台阶；界面文字以白色和白色透明度层级呈现。
- **荧光青柠是主品牌色**：`Brand / Primary #C3FE2A` 用于主按钮、Match / Like 图形、NEW MATCH、在线/激活导航等；深色表面上的高饱和青柠是这套系统最明确的识别点。
- **紫色是 Boost/特权侧的辅助强调**：`Accent / Purple #A179FF` 出现在色板和 `Boost accent` 渐变 `#A179FF → #F04DCE`；Boost 徽章另用 `#F368E0` 文字/描边和 `#281A2C` 底色。紫色没有取代青柠成为主行动色。
- **照片优先**：Swipe Card 使用全幅人物照片，底部压深色 Photo Scrim 后放白色姓名/资料；New Match Modal 使用带 5px 青柠描边的圆形头像。照片的留白、裁切和暗部都由组件本身定义，源板没有独立的摄影规范。
- **圆润但高张力**：卡片/弹窗使用 24–30 圆角，按钮与徽章使用全圆角 999，图标动作使用圆形；主要标题使用 Poppins SemiBold / Medium，形成较硬的几何字形与荧光色的组合。
- **组件语义明确**：`Dismiss / Say hi / Like`、`New Match Modal`、`Eligibility Modal`、`Call Banner`、`Connection State`、`Photo Scrim` 等名称和样张说明它面向 swipe/match 社交发现流程；这类业务解释不等于目标 App 的流程规范。
- 源板没有 Light/Dark 双主题说明。`Call Banner`、`Button · Light`、`Button · Ghost` 与 Online/Meta 徽章使用白色/浅色表面，和其余暗色样张并存；何时使用浅色表面未写规则，不能自行指定为另一个主题。

## 色彩调色板与角色

### 01 · Colors & Surfaces

源板给出 10 个命名色；下表保留原始名称、值、透明度标签和图层的实际写法。“用途”优先取组件样张能确认的用法，未在组件中出现的用途标为待确认。

| 名称 | 值 | 角色 / 可见用法 | 确认状态 |
| --- | --- | --- | --- |
| Brand / Primary | `#C3FE2A` | 主品牌色；Primary 按钮、Match 徽章、Like 动作、激活导航，以及 Brand energy 渐变起点 | 源板色块 + 组件示例 |
| Surface / Base | `#040500` | 近黑基础表面；封面、Swipe Card、Bottom Navigation、文字色板底 | 源板色块 + 组件示例 |
| Surface / Raised | `#0B0D03` | 抬升暗色表面；Secondary 按钮、Dismiss 动作、Eligibility/New Match/Connection 弹窗 | 源板色块 + 组件示例 |
| Surface / Overlay | `#181B14` | 叠层表面 token；也出现在 Glass 材质的暗端；未见不透明组件填充 | 源板色块；具体用法待确认 |
| Accent / Purple | `#A179FF` | Boost/特权侧辅助强调；Boost accent 渐变起点 | 源板色块 + 渐变示例；独立控件用法待确认 |
| Text / Primary | `#FFFFFF` | 主文字、白色按钮、浅色表面 | 源板色块 + 组件示例 |
| Text / Secondary | `#FFFFFFB2`（70%） | 次级文字；弹窗正文、说明段落 | 源板标签；Figma 实际透明度约 70% |
| Text / Tertiary | `#FFFFFF80`（50%） | 三级文字/提示；源板单独列出，组件样张没有稳定的一一对应 | 源板标签；实际层约 50% |
| Border / Subtle | `#FFFFFF1F`（约 12%） | 细边线；Connection State 描边使用白色 10%，Swipe Card 动作描边使用白色 20% | 源板标签；组件实际值另有变化 |
| Status / Danger | `#EE1919` | 错误状态、错误图标、Try again 描边和文字；错误状态图标底色为 14% 红 | 源板色块 + 组件示例 |

- 源板没有定义独立的 Success、Warning、Info 或在线状态 token；Online 徽章使用组件内的 `#EEFAD1` / `#597500`（见下）。
- 文本 token 的十六进制带 alpha 写法与 Figma 样张的约 70% / 50% / 12% 一致；组件又使用了 72% / 82% / 88% 等白色透明度，因此不能把所有白色透明度都归入这三级 token。
- 源板没有给每个文字角色与上述颜色的强制配对表；暗色组件正文实际使用白色 70%，色板标签、组件样张的浅色/深色背景会改变对比上下文。

### 组件和板面中另见的颜色

以下颜色出现在组件样张、控件状态、材质或规范板注释中，但不在 10 个命名色里；需要确认是否升级为 token。带 `%` 的记录是 fill/opacity 的实测值。

| 颜色 / 透明度 | 出现位置与用途 |
| --- | --- |
| `#F3F4F0` | Section / 规范板的底色；不是 App 的 Surface token |
| `#171A14` | 规范板标题与正文；Call Banner 的姓名文字；不是 App 暗色文字 token |
| `#6F8F17` | 规范板章节编号、Ghost 按钮文字；深色标签色 |
| `#8A8D84` | 规范板排版角色标签 |
| `#7B7F76` | Swipe action 说明文字；Call Banner 组件说明文字 |
| `#868A82` | Call Banner 的副标题 |
| `#F368E0` / `#281A2C` | Boost 徽章文字与描边 / 徽章填充 |
| `#EEFAD1` / `#597500` | Online 徽章填充 / 文字 |
| `#F0F1ED` / `#4E524A` | Meta 徽章填充 / 文字 |
| `#F1A179` | Say hi 图标的线色（控件与 Swipe Card 内均使用） |
| `#262A24` | Say hi 圆形动作的底色；`#4B5048` 是 Dismiss/Say hi 的 1px 描边 |
| `#A8D91E` | Like 圆形动作的 1px 描边 |
| `#E3E5DF` | Button · Light 的 1px 描边 |
| `#B6D55D` | Button · Ghost 的 1px 描边 |
| `#87B216` | 半径样块的 1.5px 描边（填充为 Brand 18%） |
| `#E5E5DE` | Float 材质描边；Modal 材质为同色 8% 描边 |
| `#7A9739` | Glass 材质 45% 描边 |
| `#D7D9D0` | Glass overlay 渐变样本的 1px 描边 |
| `#82BF00` / `#F04DCE` | Brand energy / Boost accent 渐变终点 |
| `#050500` | Photo scrim 渐变起点（alpha 0，实际上不可见） |
| 白色 6% | Eligibility checklist 底 |
| 白色 10% | Connection State 的 1px 边框 |
| 白色 20% | Swipe Card 内三个动作圆形的 1px 描边 |
| 白色 55% | Eligibility/New Match/Connection 组件说明（位于白色规范板上，实际几乎不可见） |
| 白色 72% | Bottom Navigation 未激活图标文字；不等同于 Text/Secondary 的 70% |
| 白色 82% / 88% | Swipe Card 的 bio / meta 文字；不同于 Text/Secondary / Tertiary token |

## 排版规则

### 字体家族与字号

- 唯一字体家族：**Poppins**；源板标题为 `Typography — Poppins`。没有给出中文字体、系统回退、数字 OpenType 特性或平台单位。
- 源板给出的 7 个应用文字角色如下。所有角色在 Figma 中均为 **AUTO 行高**，字距为 0（百分比 0）；源板没有写死行高或字距 token。

| 角色 | 字体 / 字重 | 字号 / 行高 / 字距 | 样张文字 |
| --- | --- | --- | --- |
| Display | Poppins SemiBold | `40` / AUTO / 0 | New Match! |
| Heading | Poppins Medium | `24` / AUTO / 0 | Discover people near you |
| Title | Poppins Medium | `18` / AUTO / 0 | Any, 30 |
| Button | Poppins Medium | `16` / AUTO / 0 | Open Settings |
| Body | Poppins Regular | `15` / AUTO / 0 | 23 miles away · Little Rock, Arkansas |
| Body Small | Poppins Regular | `13` / AUTO / 0 | Swipe left to skip |
| Caption | Poppins Medium | `11` / AUTO / 0 | Online now |

- 作为自动行高的读数，这 7 个样张在 Figma 里的文字框高依次为 `60 / 36 / 27 / 24 / 23 / 20 / 17`；它们是自动排版结果，不是源板明示的 line-height 规则。
- 排版样张的演示文字用 `#171A14`（白底板面）；源板没有写每个角色在暗色表面应使用哪个颜色层级，也没有说明 `Text / Primary #FFFFFF` 与 `#171A14` 的迁移关系。
- 规范板自身的排版（`Leno` Poppins Bold 62、副标题 Medium 20 `#C3FE2A`、章节标题 SemiBold 28 `#171A14`、章节编号 SemiBold 12 `#6F8F17`、排版标签 Regular 12 `#8A8D84`）是文档展示样式，不应当作应用角色。
- 源板没有写语气、中文/多语言混排、截断方式、大小写转换、动态字号或字体缺失回退。

### 组件中的实际文字例外

组件样张没有完全使用上表的字号/字重；以下是从 Figma 节点读取到的 override，实施时需确认这是否是正式组件级样式：

| 组件 | 实际文字规格 |
| --- | --- |
| Swipe Card | 姓名 `22 Medium / 28`；meta 与 bio 为 `12 Regular / 18`（白色 88% / 82%） |
| Call Banner | 姓名 `16 Medium`；副标题 `13 Regular / #868A82`；View 按钮 `14 Medium` |
| Eligibility Modal | ELIGIBLE `11 SemiBold`；标题 `24 SemiBold`；正文 `13 Regular`；清单项 `13 Medium`；Continue `15 Medium` |
| New Match Modal | NEW MATCH `11 SemiBold`；标题 `22 SemiBold`；正文 `13 Regular`；Say hi `15 Medium` |
| Connection State | 标题 `16 SemiBold`；正文 `12 Regular`；Try again `13 Medium` |
| Buttons & Controls | 四个大按钮 `16 Medium`；动作说明/导航标签 `11 Medium`；Boost 徽章 `13 Medium`、Match `12 SemiBold`、Online/Meta `13 Medium` |

这些尺寸和字重大多不在上表的 7 个角色中（如 22 Medium、24 SemiBold、16 SemiBold、15 Medium、12 Regular/18）。保留源值，不把其中任何一个擅自归并到 24 Medium 或 16 Medium。

## 组件样式

### 05 · Buttons & Controls

| 控件 | 尺寸与形状 | 表面、描边、效果 | 文字 | 状态/备注 |
| --- | --- | --- | --- | --- |
| Button · Primary | `254 × 56`，圆角 999 | `#C3FE2A`；阴影 `#6F8F17` 18%，`y=8, blur=18` | `Open Settings`，Poppins Medium 16，`#040500` | 样张；无 pressed/disabled/focus/loading |
| Button · Secondary | `254 × 56`，圆角 999 | `#0B0D03`；无阴影 | `Hi`，Medium 16，`#FFFFFF` | 样张 |
| Button · Light | `254 × 56`，圆角 999 | `#FFFFFF`；`#E3E5DF` 1px 描边 | `Change photo`，Medium 16，`#040500` | 浅色按钮；与暗色系统的适用关系待确认 |
| Button · Ghost | `254 × 56`，圆角 999 | Figma 样张为白色 `#FFFFFF` 填充 + `#B6D55D` 1px 描边 | `View`，Medium 16，`#6F8F17` | 名字是 Ghost，但样张不是透明填充；需确认 |
| Swipe action · Dismiss | `64 × 64` 圆形 | `#0B0D03` 填充；`#4B5048` 1px 描边；白色 X 线图标 | 下方注释 `Dismiss`，Regular 11，`#7B7F76` | 样张 |
| Swipe action · Say hi | `64 × 64` 圆形 | `#262A24` 填充；`#4B5048` 1px 描边；`#F1A179` 线图标 | 下方注释 `Say hi`，Regular 11，`#7B7F76` | 样张 |
| Swipe action · Like | `64 × 64` 圆形 | `#C3FE2A` 填充；`#A8D91E` 1px 描边；`#040500` 实心图标 | 下方注释 `Like`，Regular 11，`#7B7F76` | 样张 |
| Badge · Boost | `68 × 40`，圆角 999 | `#281A2C` 填充；`#F368E0` 1px 描边 | `10x`，Medium 13，`#F368E0` | 样张 |
| Badge · Match | `148 × 40`，圆角 999 | `#C3FE2A` 填充 | `NEW MATCH`，SemiBold 12，`#040500` | 样张 |
| Badge · Online | `126 × 40`，圆角 999 | `#EEFAD1` 填充 | `●  Online`，Medium 13，`#597500` | 样张；颜色不在色板 |
| Badge · Meta | `142 × 40`，圆角 999 | `#F0F1ED` 填充 | `23 mi away`，Medium 13，`#4E524A` | 样张；颜色不在色板 |
| Bottom Navigation · Dark | `850 × 142`，圆角 21 | `#040500` 填充；`#C3FE2A` 10% 1px 描边 | 5 项：Home / Discover / Likes / Chat / Profile；标签 11 Medium，Home 为 `#C3FE2A`，其余白色 72%；图标框 28×28 | Home 激活；无 pressed/focus；宽度见布局待确认 |

控件样张没有给出完整的 pressed / disabled / focus / loading / error 状态，也没有给出容错文字或输入控件。四个大按钮的文案（`Open Settings`、`Hi`、`Change photo`、`View`）是样张内容，不代表实际业务。

### 06 · Key Components

| 组件 | 尺寸 / 结构与样式 | 文字与内部细节 | 状态与缺口 |
| --- | --- | --- | --- |
| Swipe Card | `300 × 620`，圆角 30；`#040500` 填充；黑色 18% 阴影 `y=12, blur=28`；`clipsContent=true`。Profile photo 为 `348 × 620`（比卡片每边外扩 24），裁在卡片内；底部 `300 × 300` Photo scrim 从透明过渡到 `#040500` | 姓名 `Any, 30`：Poppins Medium 22 / 28，白；meta 12 Regular / 18，白 88%；bio 12 Regular / 18，白 82%。底部三个动作圆 `56 × 56`，分别为 Dismiss / Say hi / Like，配色沿用发光青柠与暗色体系 | 照片为 FILL；无标签题名；无按压/拖动/加载状态；卡片动作圆比 05 的 `64 × 64` 小 |
| Call Banner | `420 × 98`，圆角 24；白色 `#FFFFFF` 填充；黑色 16% 阴影 `y=10, blur=28` | 头像 54 圆形照片；姓名 `Alene` Medium 16 `#171A14`；副标题 `video call right now` Regular 13 `#868A82`；View 按钮 `72 × 38`、圆角 999、青柠底、14 Medium `#040500` | 这是浅色卡片；规范板没有说明它放在深色底还是照片上。注释 `Call Banner · urgent, lightweight entry` 说明用途为紧急、轻量的通话入口 |
| Eligibility Modal | `420 × 350`，圆角 30；`#0B0D03` 填充；黑色 22% 阴影 `y=16, blur=32` | `ELIGIBLE` 状态条 `92 × 33`、圆角 999、青柠底；16px 勾选图标与 SemiBold 11 `#040500`；标题 `You’re ready to connect` SemiBold 24 白；正文 13 Regular、白色 70%；checklist `372 × 82`、圆角 16、白色 6% 底，含两条 13 Medium 白字；Continue `372 × 50`、圆角 999、青柠底、15 Medium `#040500` | 注释 `Eligibility Modal · confirms readiness before going live`；无关闭按钮/遮罩规格；组件说明在白色规范板上是白色 55%，渲染不可见 |
| New Match Modal | `320 × 430`，圆角 30；`#0B0D03` 填充；黑色 25% 阴影 `y=18, blur=36` | `NEW MATCH` 11 SemiBold `#C3FE2A`；匹配头像 `132 × 132`、5px `#C3FE2A` 描边；标题 `You and Alene matched` 22 SemiBold 白；正文 13 Regular、白色 70%；Say hi `272 × 50`、圆角 999、青柠底、15 Medium `#040500` | 注释 `New Match Modal · unlocked mutual connection state`；组件说明在白色规范板上是白色 55%，渲染不可见 |
| Connection State | `520 × 164`，圆角 24；`#0B0D03` 填充；`#FFFFFF` 10% 1px 描边；无阴影 | 状态圆 `48 × 48`、`#EE1919` 14% 底；错误图标 22px、`#EE1919` 线；标题 `Unable to connect` SemiBold 16 白；正文 `Check your connection and try again.` 12 Regular、白色 70%；Try again `114 × 44` 透明底、`#EE1919` 1px 描边、13 Medium `#EE1919` | 注释 `Connection State · recoverable network error` 在白色规范板上不可见。样张的 `Message` 容器为白色 `#FFFFFF`，其中标题/正文却是白色，因此当前渲染中正文区域显示为白块；需要设计师确认容器应透明还是文字应改色 |

所有 Key Components 样张的组件注释、照片和文案都属于规范板示例；照片和示例姓名不应当作产品数据。组件样张没有给出输入、搜索、列表、Toast、骨架屏等组件，也没有给 pressed / disabled / focus / loading 的统一状态。

## 布局原则

源板有 **Spacing scale**，但没有应用页面栅格、屏幕边距、参考设备、断点或页面级布局规则。规范板给出的是 spacing token 与组件样张，不应把规范板上的排布当作 App 页面布局：

| token | 值 | 源板可见形式 |
| --- | ---: | --- |
| spacing / 2xs | 4px | 24 × 16 圆角条（样张） |
| spacing / xs | 8px | 48 × 16 圆角条 |
| spacing / sm | 12px | 72 × 16 圆角条 |
| spacing / md | 16px | 96 × 16 圆角条 |
| spacing / lg | 24px | 144 × 16 圆角条 |
| spacing / xl | 32px | 192 × 16 圆角条 |

- Section 自身为 `1680 × 4680`，背景 `#F3F4F0`；封面与六张规范板宽 1520、左右各 80；规范板用白色、24 圆角和 `7%` 黑阴影。这些是**规范板的文档排版**，不是产品页面的间距规则。
- 源板没有定义屏幕水平边距、栅格列数、顶部/底部导航高度、页面最大宽度或设备画布。组件尺寸从 300 宽的 Swipe Card 到 850 宽的 Bottom Navigation 都有；不能据此推断一个统一的设备宽度。
- Bottom Navigation 的 850 × 142 样张与其他组件尺寸不在同一比例体系；在没有参考屏幕的情况下，只能记录原值，不能把它当作手机/桌面断点。
- 组件在规范板上的摆法（例如四个 254 宽按钮横向排列、组件叠放）属于展示布局，不是使用时的页面结构。
- 若与 [模块变体](/modules/) 组合：模块变体提供页面区块、对齐、宽度与自适应；Leno 提供视觉、组件几何和 spacing / radius token。组合时如果 Bottom Navigation 或组件固定尺寸与模块变体冲突，应列出并等待确认。

## 深度与层次

### 圆角与材质

| 参数 | 源板值 | 用途 |
| --- | --- | --- |
| radius / sm | 12px | 样块展示；组件中未见稳定使用 |
| radius / md | 16px | 样块展示；可用于较小容器 |
| radius / card | 21px | Material 样块与 Bottom Navigation 使用 21 |
| radius / sheet | 30px | Swipe Card、Eligibility Modal、New Match Modal |
| radius / full | 999 / pill | 按钮、徽章、动作圆形；Call Banner 按钮、Continue、Say hi |

- 圆角 token 的实际样块为 `76 × 76`、Brand 18% 填充、`#87B216` 1.5px 描边。
- 组件未按 token 名称一一对应：Call Banner 与 Connection State 使用 24（不是 16/21），Swipe Card 使用 30，Eligibility 与 New Match Modal 使用 30，Bottom Navigation 使用 21，按钮/徽章全圆角。`card 21` 的命名与实际 Call Banner/Connection State 24、Swipe Card 30 不一致。

| 材质 | 参数 |
| --- | --- |
| Float | 110 × 110、圆角 21；`#FFFFFF` 填充；`#E5E5DE` 1px 描边；黑色 22% 阴影 `y=8, blur=24` |
| Modal | 110 × 110、圆角 21；`#0B0D03` 填充；`#E5E5DE` 8% 1px 描边；黑色 30% 阴影 `y=18, blur=40` |
| Glass | 110 × 110、圆角 21；斜向渐变 `#C3FE2A` 34% → `#181B14` 16%；`#7A9739` 45% 1.5px 描边；内阴影 `#FFFFFF` 48%，`y=1, blur=8` |

- **源稿没有 background blur / backdrop-filter 效果**；Figma 中全部效果只有 DROP_SHADOW 与 INNER_SHADOW。Glass 的透明感来自半透明渐变和白色内阴影，不是毛玻璃模糊。
- **Photo scrim**：02 节展示 320 × 118 的横向样本 `transparent → #040500`；Swipe Card 内部另用 300 × 300、覆盖在照片下部的纵向深色 scrim（`#040500` 由不透明到透明）。横向样本和卡片中的纵向应用方向不同，源板没有统一的方向 token。
- **Glass overlay**：02 节样本为 320 × 118、圆角 16、`#FFFFFF` 渐变，源板文字写 `white 18% → 4%`；Figma 实际 stop 为 **20% → 4%**，另有 `#D7D9D0` 1px 描边。Material · Glass 的 34% → 16% 是另一套玻璃材质，不应与这个 overlay 混为一谈。
- 组件阴影层级：Primary 按钮为 `#6F8F17` 18%、`y=8, blur=18`；Swipe Card 黑 18%、`y=12, blur=28`；Call Banner 黑 16%、`y=10, blur=28`；Eligibility Modal 黑 22%、`y=16, blur=32`；New Match Modal 黑 25%、`y=18, blur=36`。Connection State 与 Bottom Navigation 无阴影，只用描边/边框分出边缘。
- 源板自身（非应用组件）另有 7% 黑阴影 `y=10, blur=30` 用于六张白色说明板；不要把它当作 App 阴影 token。

## 设计守则

源板**没有** Tone、Do 或 Don't 章节。以下是从源板文案和组件样张直接可见的约束候选，属于“来源观察”，不是设计师已发布的规则：

- 主行动用荧光青柠 Brand/Primary，并用 `#040500` 深色文字；激活导航、Match/Like 动作、Match 徽章与完成按钮也使用这一组关系。
- 暗色表面按 Base → Raised → Overlay 的命名分层；文字使用白色及其透明度。实际组件正文常为白色 70%，但 token 没有给每个字号/组件强制映射。
- 照片上的白字必须配 Photo Scrim（Swipe Card 的底部深色 scrim）；New Match、Swipe Card 与 Call Banner 都在照片/头像上使用人物图片。
- 错误状态使用 Danger `#EE1919`：14% 底的状态圆、红色标题图标与 Try again 描边；错误说明文案是「Check your connection and try again.」，属于可恢复错误。
- Boost 使用紫色/粉色侧：Boost badge 用 `#F368E0` + `#281A2C`，Boost accent 渐变用 `#A179FF → #F04DCE`；它与青柠主行动色区分。
- 卡片/弹窗使用较大圆角（24/30），按钮/徽章使用全圆角；这与 radius token 的 12/16/21/30/999 并存，但组件实际圆角并不完全对齐 token 名称。
- Call Banner、Button · Light、Button · Ghost、Online/Meta 徽章使用浅色表面；源板没有写它们与暗色组件的切换条件。不要自行把其中一个解释成正式浅色主题。
- 不要在未确认前把 Connection State 的白色 Message 容器照搬为最终规范：该容器与白色文字冲突，当前样张不可读；需要设计师决定修哪一侧。
- 源板没有正式的禁止模式、图标系统、动效或插画规则；本页保留缺口，不将单一组件示例提升为全系统规则。

## 响应式行为

- 源稿没有参考设备、屏幕尺寸、断点、安全区、横屏/平板、折叠/滚动、动态字号、文本缩放、截断或方向规则。唯一明确的布局尺度是 spacing token `4 / 8 / 12 / 16 / 24 / 32`，但未注明应用方式。
- 组件尺寸是固定样张：Primary 按钮 `254 × 56`、Swipe actions `64 × 64`、Swipe Card `300 × 620`、Call Banner `420 × 98`、Eligibility Modal `420 × 350`、New Match Modal `320 × 430`、Connection State `520 × 164`、Bottom Navigation `850 × 142`。这些尺寸跨越多个数量级，且没有参考画布，不能据此推导“移动端 390”或任何固定断点。
- 源稿没有最小触控目标。Swipe Card 内动作圆为 56，05 节动作圆为 64，按钮高 56；这些只是样张值，不能当作 accessibility 最小值。
- 没有写明 pressed / disabled / loading / focus 状态，也没有布局方向的 RTL、键盘避让、模态滚动、长文案换行或图片裁切焦点规则。
- 字体固定为 Poppins，没有系统回退、中文回退或动态字号适配；图片均为 FILL，未见响应式裁切方式。
- 页面级自适应由 [模块变体](/modules/) 负责；Leno 仅提供视觉 token 和组件几何。若目标项目需要某种设备或断点，需由设计/开发另行确认，不能把 850 宽的 Bottom Navigation 样本直接当作全平台规则。

## AI 助手提示指南

可组合表述：

> 应用 **Leno Design System** 作为视觉规范，结合〈已收录模块变体编号与名称〉作为页面结构；保留目标 App 的业务功能、必要信息与真实状态，输出可编辑 Figma 设计稿。

快速参考（仅列源稿已记录参数）：

```text
Dark surfaces: Base #040500 · Raised #0B0D03 · Overlay #181B14
Brand #C3FE2A · Accent #A179FF · Danger #EE1919
Text #FFFFFF / #FFFFFFB2 / #FFFFFF80 · Border #FFFFFF1F
Gradients: Brand energy #C3FE2A→#82BF00 · Photo scrim transparent→#040500
Glass overlay white 18%→4% (Figma actual 20%→4%) · Boost #A179FF→#F04DCE
Type: Poppins Display 40 SemiBold · Heading 24 Medium · Title 18 Medium
Button 16 Medium · Body 15 Regular · Body Small 13 Regular · Caption 11 Medium
Spacing: 4 / 8 / 12 / 16 / 24 / 32
Radius: 12 / 16 / 21 / 30 / full; Material Float y8 blur24 22% · Modal y18 blur40 30%
Glass material: #C3FE2A 34%→#181B14 16% + white inner shadow 48% y1 blur8 (no blur)
Components: Swipe Card 300×620 · Call Banner 420×98 · Eligibility Modal 420×350
New Match Modal 320×430 · Connection State 520×164 · Bottom Navigation 850×142
No reference canvas, page grid, margins, breakpoints or formal Do/Don't in the source.
```

Leno 提供视觉语言，模块变体提供页面结构，目标 App 提供业务功能和真实状态。遇到组件固定尺寸、圆角/typography token 与模块规则冲突，列出冲突与影响；源板未定义的参数先确认，不静默覆盖。

## 来源与待确认

- 来源：Figma 文件「Leno」Page 1，Section「🎨 Leno Design System / 设计规范」节点 `171:1185`（1680 × 4680）；用户于 2026-12-25 提供。六个规范板节点为 `171:1187` 至 `171:1192`；该 Section 没有应用画面，也没有独立的设计原则/Tone 章节。
- 可读范围：Figma 中 206 个节点、102 个文字节点；正文、颜色、尺寸、fills/strokes、effects、gradient stops 均按可编辑图层读取。Swipe Card 与 Call Banner 的图片是 Figma IMAGE fill（有 imageHash），不是截图测量。源规范板自身为 Poppins、白卡、24 圆角与 7% 阴影的文档版式。
- 参考图：`docs/public/references/leno-design-system/reference.png`，由 Section 1x 导出裁至规范板区域、铺平透明/边缘后得到 **1568 × 4552** PNG，880,582 字节，SHA-256 `c182b8d3edc6d91fbf0984202e33fa6eaf994945cb2b4933b9609b8a338301ee`。预览包含封面及 01–06；来源 Section 的完整画布更大，且封面 Brand glow 向外溢出。
- 未提供：版本、日期、维护人、设计审核、设备参考画布、页面级栅格/边距、断点/安全区、动态字号、完整状态矩阵、输入控件、图标系统、动效、字体回退、多语言与对比度规则。
- 保留的源稿不一致：
  - `Glass overlay` 文字标称白色 `18% → 4%`，Figma 实际为 `20% → 4%`；Material · Glass 另有 `34% → 16%` 的斜向渐变和白色内阴影，二者不是同一个材质样本。
  - 源板列出的 `radius/card = 21`，但 Call Banner 和 Connection State 使用 24，Swipe Card、Eligibility、New Match Modal 使用 30；Bottom Navigation 与 Material 样块使用 21。圆角 token 与组件实例没有一一对应。
  - 排版角色只有 7 档，但组件实际使用了 22 Medium、24 SemiBold、16 SemiBold、15 Medium、12 Regular / 18、14 Medium 等不在角色表中的组合；部分文字颜色使用 72% / 82% / 88% 白，而非 70% / 50% 文字 token。
  - 05 的 Swipe actions 为 `64 × 64`，06 的 Swipe Card 内部动作为 `56 × 56`；Primary 等按钮高 56，Eligibility/New Match 的按钮高 50。组件之间的动作尺寸不统一。
  - Bottom Navigation 样张为 `850 × 142`；同页的 Swipe Card 为 300×620、弹窗为 320–520 宽；源稿没有说明使用同一设备画布，也没有共同页宽。
  - 06 的 `Eligibility Modal`、`New Match Modal`、`Connection State` 组件注释是白色 55%，位于白色规范板上，渲染不可见；Call Banner 的注释是 `#7B7F76` 12px，能够看见；Swipe Card 没有标签题名。组件注释属于文档层，不是 App 文案。
  - Connection State 的 `Message` 容器为白色 `#FFFFFF` 填充，内部标题和正文都是白色，因此在样张中呈现为空白色块；这是当前源图层冲突，需要确认容器透明或文字颜色修正。
  - Button · Ghost 名为 Ghost，但样张使用白色 `#FFFFFF` 填充；Call Banner、Button · Light、Online/Meta badge 使用浅色表面，源稿没有定义浅色组件与暗色界面的使用边界。
  - 色板没有 Success/Online 等命名 token；Online 徽章使用 `#EEFAD1` / `#597500`，Meta 徽章使用 `#F0F1ED` / `#4E524A`，Boost 徽章使用 `#281A2C` / `#F368E0`，都需确认是否正式 token。
  - 封面品牌辉光（`#C3FE2A` 14%）和纯白 6% 是板面装饰；参考图已裁掉一部分画布外溢出，不应把它们当成 App 表面。
- 规范来源中的照片、人物和示例姓名属于用户提供的规范板素材；公开站复用具体照片前仍需确认素材授权范围。
- 无真实设计审核记录，当前保持 `draft`；不得解释为已批准的生产规范。
