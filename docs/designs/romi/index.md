---
kind: design-standard
id: romi
name: ROMI
summary: "亮青主行动、黑白中性文字层级、Neue Reman Gt 标题与 Euclid Circular A 正文构成的 iOS 社交视觉系统；全浅色、390×844 基准，DRAFT。"
source: Figma 文件「ROMI (Copy)」(goa1QTFmQsW9lYnp0qPQaB) 的 Section 1（节点 13251:15）内 ROMI Design System v2.0 证据版规范板，用户于 2026-12-25 提供；规范板记录读取 UI + 💻设计中，未附设计审批或素材授权。
version: 2.0.0
status: draft
preview: /references/romi-design-system/reference.webp
---

# ROMI Design System v2.0

来源为用户提供的 Figma「ROMI (Copy)」切片 `13251:15`（Section 1）内由 10 个画板组成的 **ROMI Design System v2.0 证据版**。源板写明的入口是 `node 1712:10059`（Me），读取页为 `UI` 与 `💻设计中`，源板标示读取时间 `2026-12-25 14:00 CST`、文件 updated `2026-12-07`。以下按规范板逐类转录；本次没有独立重新读取其声称的 302 个基准画板，也没有替代源板的设计审批。规范保持 **draft**；无独立设计审核记录。

<a class="design-reference-cover" href="/references/romi-design-system/reference.webp" target="_blank" rel="noreferrer"><img src="/references/romi-design-system/reference.webp" alt="ROMI Design System v2.0 完整参考板" /><span>查看完整 1680 × 14520 参考板</span></a>

## 视觉主题与氛围

源板自述只记录可读出的事实：Token、样式、尺寸、组件与页面模式；“没有推断的品牌色、没有虚构的组件、没有补造的状态”。以下为对源板的归纳，而非新增的源稿原则：

- **高对比的浅色社交系统**：页面 `#F2F2F7`、白色卡片与黑色标题构成主体；亮青 `#8CE7FF` 是唯一主行动/选中/激活强调色，而不是大面积背景。旧青柠 `#DBFC3B` 在当前界面 0 次出现。
- **影像优先**：Swipe 使用全幅人物照片 + 黑色 scrim + 白字；Profile 使用头像圆环与黑描边 PROFILE 字标。照片是主要视觉内容，文字与控制保持清晰。
- **标题和正文分工**：Neue Reman Gt 用于标题、姓名、标签；Euclid Circular A 用于界面正文和控件；Excon 虽被定义但 0 次使用，SF Pro 是 iOS 系统字体。
- **动作是胶囊、容器是卡片**：动作按钮用 r999/r900；卡片 r20–24；输入框 r12；照片上的标签 r0。点击态、焦点态、加载态与错误态没有完整文档。
- **财富色与主色分离**：金色 `#FFC530` / `#FCC843`、购买渐变与深色金币卡只用于余额、金币、Premium、Purchase；不能当通用主 CTA。
- **仅 Light**：源板声明 App 当前仅 Light；iOS System Colors 的 Dark 变量不代表 ROMI 有深色主题。源板未记录响应式与动效规范。

## 色彩调色板与角色

### 核心 Token

| 语义名称 / 源样式 | 值 | 角色 / 使用条件 | 源板证据与备注 |
| --- | --- | --- | --- |
| Accent / 主强调 | `#8CE7FF` | 主 CTA、选中、激活、进度与少量描边；配黑字 | `Color/Button/Accent Color`；539 次图层引用 / 347 次变量绑定 |
| Accent Press / 按下 | `#58CDE8` | 按下 / 强调态；部分实例仍标“状态=正常” | `Color/Button/Accent Color-Press`；175 次 / 165 次绑定 |
| Accent Disable / 浅底 | `#D9F6FF` | 禁用填充、选中底、浅色强调块 | `Color/Button/Accent Color-Disable`；199 次 / 210 次绑定 |
| Accent Deep / 深青 | `#197F9D` | 图标 / 图形深色层；未 token 化 | 90 次引用；不能替代主 Accent |
| Text / Primary | `#000000` | 标题、正文、按钮字、图标 | 9,595 次引用 |
| Text / Secondary | `#3C3C43` 60% | 次级正文、时间、城市；小字对比度失败 | 2,104 次；白底 3.44:1 / 页底 3.29:1 |
| Text / Tertiary | `#3C3C43` 30% | 占位、时间戳、弱说明 | 743 次；白底 1.74:1 |
| Text / Quaternary | `#3C3C43` 18% | 描边、分隔、极弱图形 | 92 次 |
| White scale | `#FFFFFF` 100/70/50/12% | 深色表面上的文字/分隔阶梯 | 基于 `#3C3C43` 的 alpha 或白色 alpha；不使用彩色正文 |
| Surface / Page | `#F2F2F7` | 页面底、分组底、输入底 | 402 次 |
| Surface / Card | `#FFFFFF` | 卡片、面板、抽屉 | 4,874 次 |
| Surface / Ink | `#2A2A2A` | 深色卡片、余额卡底；金币纹样叠加 | 12 次；照片上的深色卡与白字 |
| Mask / 遮罩 | `#000000` 70% | 半屏 sheet 背后的遮罩 | 47 次 |
| Border / Line | `#E5E5EA` | 分隔线、卡片描边、输入描边 | 342 描边 + 11 填充；与 Split `#E5E5EA` 同显示值 |
| Error / 错误·危险 | `#FF3B30` | 删除、阻断、错误 | 250 次、另 80 描边；白字对比 3.55:1，不达标 |
| Success / 成功·在线 | `#34C759` | Toggle On、在线点、成功状态 | 142 次；Toggle On 的填充 |
| Warning / 提醒 | `#FF9500` | 金币 / 提醒 / 奖励图形 | 53 次；不是通用正文色 |
| Purple / 备用 | `#AF52DE` | 声明备用，当前 0 次使用 | 另有 `#8B5AFF` 51 次；未统一，未见规范定义 |
| Badge / 提示红 | `#F73C4A` | 消息点、提示徽章；Exchange 橙为 `#FC803B` | 112 次；Exchange 橙 84 次未 token 化 |
| 余额数字 | `#FFC530` | 余额、金币、Premium/Purchase 场景 | 18 次；未 token 化，不能作通用主 CTA |
| Premium 图标 | `#FCC843` | Premium 图标 / 金币图案 | 13 次；场景色 |
| Purchase 渐变 | `#FCC843` → `#FFE49F` | 余额卡 Purchase CTA；黑字 | 10 次 `GRADIENT_LINEAR`；仅财富场景 |
| 金币 / 奖励插画 | `#FDD835` → `#FEEC9A` | 3D 金币、奖励与签到插画 | 69 / 71 次；位图/渐变场景色 |

### 层级与用色规则

- 文字先使用中性层级，再考虑强调：Primary / Secondary / Tertiary / Quaternary；深色表面用 white 100/70/50/12。Accent 强调文字仅 4 处。
- 主强调青只承担主 CTA、选中、激活、进度与少量描边，配合**黑字**；源板对比度实测 `#000 on #8CE7FF` 为 **14.99:1 PASS**，`#FFF on #8CE7FF` 为 **1.40:1 FAIL**。
- Secondary / Tertiary 在白底或页底的小字对比度不达标；源板将提升对比度列为 P0 待裁决，不应将当前值宣称为无障碍合格。
- 财富金只用于金币、余额、Premium、Purchase；不要用于通用主按钮。
- 金色、余额卡 `#2A2A2A`、金币插画与渐变未 token 化；源板建议定义 Wealth 组，需设计确认。
- 颜色变量存在损坏：`Color/Basic/Accent Color` 读取为无效值（`#NANNANNAN`），应改用 `Color/Button/Accent Color`（`#8CE7FF`）；旧青柠 `#DBFC3B` 当前 0 次，旧规范页不作为依据。

## 排版规则

### 字体家族与职责

| 家族 | 角色 | 源板说明 |
| --- | --- | --- |
| Neue Reman Gt | Display：标题、姓名、年龄、标签、余额数字 | Heavy Condensed Italic 32 是页面标题的固定写法；Heavy Semi Condensed 用于 40 姓名与 16 标签；Bold 覆盖 18–48；不用于正文与按钮标签 |
| Euclid Circular A | UI / Body：按钮、表单、列表、聊天 | Regular / Medium，11–18；默认字距 −0.23；用于按钮标签、说明、聊天、列表与输入；不用于大标题与姓名 |
| Excon | 备用标题家族 | 定义 Heading/2 40 Bold、Heading/4 24 Bold，当前 0 次使用，不作为规范标题 |
| SF Pro | iOS 系统字体 | 状态栏、键盘等系统部件；不属于 ROMI 品牌，不用于新 UI 品牌文字 |

**可用性提醒：** 品牌字体未随文件提供为本机可编辑字体；样张是克隆/导出的真实文字层。改文案需安装有授权的 Neue Reman Gt 与 Euclid Circular A，不能用替代字体冒充。Variables 命名与语义相反：`font/字体/boby = Neue Reman Gt`、`font/字体/title = Euclid Circular A`、`font/字重 = "100 / 200"` 字符串，不能直接用于新建设计。

### Heading · 13 个本地样式

| 样式 | 字体/字重 | 字号 / 行高 / 字距 | 使用次数 | 样例 / 备注 |
| --- | --- | --- | ---: | --- |
| Heading/1 | Neue Reman Gt Bold | 48 / auto / −4% | 0 | 未使用 |
| Heading/2 | Excon Bold | 40 / auto / −4% | 0 | 未使用；不作为规范标题 |
| Heading/3 | Neue Reman Gt Bold | 32 / auto / 0 | 0 | 未使用 |
| Heading/4 | Excon Bold | 24 / auto / −4% | 0 | 未使用 |
| Heading/5 | Neue Reman Gt Bold Condensed | 24 / auto / −1% | 0 | 未使用 |
| Heading/6 | Neue Reman Gt Heavy Condensed Italic | 32 / auto / 0 | 97 | CHAT / SWIPE 页面字标 |
| Heading/7 | Neue Reman Gt Heavy Semi Condensed | 40 / auto / 0 | 14 | Becky, 27（Swipe 姓名） |
| Heading/8 | Neue Reman Gt Bold | 32 / auto / 0 | 71 | Who Viewed Me 等空态/标题 |
| Heading/9 | Neue Reman Gt Bold Semi Condensed | 24 / auto / 0 | 69 | How to upgrade… |
| Heading/10 | Neue Reman Gt Bold Semi Condensed | 18 / auto / 0 | 239 | Jennifer 等姓名 |
| Heading/标签 | Neue Reman Gt Heavy Semi Condensed | 16 / auto / −1% | 325 | PHOTOGRAPHY 等标签 |
| Heading/副标题 | Neue Reman Gt Bold | 18 / 22 / −0.23 | 28 | Get more |
| body7 | Neue Reman Gt Bold Semi Condensed | 11 / auto / 0 | 46 | Cody 等小字 |

### Body · 12 个本地样式

| 样式 | 字体/字重 | 字号 / 行高 / 字距 | 使用次数 | 样例 / 备注 |
| --- | --- | --- | ---: | --- |
| Body/Body/Regular | Euclid Circular A Regular | 18 / 22 / −0.23 | 35 | Block |
| Body/Body/Medium | Euclid Circular A Medium | 18 / 22 / −0.23 | 140 | Go slide |
| Body/Body1/Regular | Euclid Circular A Regular | 16 / 21 / −0.23 | 67 | Delete |
| Body/Body1/Medium | Euclid Circular A Medium | 16 / 21 / −0.23 | 52 | Delete account |
| Body/Body3/Regular | Euclid Circular A Regular | 15 / auto / −0.23 | 442 | Hi Fajar, nice to meet you |
| Body/Body3/Medium | Euclid Circular A Medium | 15 / auto / −0.23 | 151 | What’s on your mind? |
| Body/Body4/Regular | Euclid Circular A Regular | 13 / 18 / −0.23 | 297 | Type “Delete” to delete account |
| Body/Body4/Medium | Euclid Circular A Medium | 13 / 18 / −0.23 | 88 | Priority visibility in matches |
| Body/Body5/Regular | Euclid Circular A Regular | 12 / 16 / −0.23 | 378 | Today |
| Body/Body5/Medium | **Neue Reman Gt Medium** | 12 / 16 / −0.23 | 102 | 2h；源板标为异常/命名不一致，非 Euclid |
| Body/Body6/Regular | Euclid Circular A Regular | 11 / 13 / −0.23 | 44 | per month |
| Body/Body6/Medium | Euclid Circular A Medium | 11 / 13 / −0.23 | 4 | SAVE 75% |

**样式落地口径：** 源板统计 6,417 个文字层，其中 2,700 命中本地样式、522 指向未解析样式、3,195 无样式；本地共 25 个文字样式（13 Heading + 12 Body）。新建设计须绑定样式。源板样张标注与明细表存在冲突：`Heading/10 · 24 Bold Semi Condensed` 的样张标签与表中 Heading/10 = 18 不一致，保留原值待确认；`Heading/副标题` 与 `Heading/标签` 的名称口径也按源板保留。

## 组件样式

以下为源板列出的主要组件与源层样张；“未展示”的状态不以经验补造。

| 组件 | 尺寸 / 结构 | 颜色 / 样式 | 状态与限制 |
| --- | --- | --- | --- |
| 顶部核心导航栏 | 390 × 50；6 变体：swipe / swipe boost / feed / chat / profile / activity；内边距 10/18；右侧图标 30–34 | 标题 Neue Reman Gt Heavy Condensed Italic 32；照片上用实心白字；浅底 Profile 为白字 + 黑描边 | 无禁用/加载态说明；移动端浅底标题必须保留描边或确认等价处理 |
| 底部导航栏 | 390 × 86 = 6 + 48/49 行 + 34 Home Indicator；5 变体；5 项各 78 × 48，gap 28 | 当前页图标与 4px 点用黑色，非当前项灰；白底 | 图标导航；Profile active 变体源样张可见；无文字标签的变体存在；缺禁用/加载说明 |
| 导航栏 | 390 × 56；1 组 2 变体 | 源组件库存（06） | 作为另一种导航外壳；具体页面使用条件需源稿补证 |
| Button | 5 变体 / 37 实例；外部库组件；大/正常 342×52 `#8CE7FF`；Press 334×51 `#58CDE8`；禁用 358×52 `#D9F6FF`；危险 342×51 `#FF3B30`；次要 149×51 `#FFFFFF`；反色 342×54 `#000000`；小正常 70×34 `#8CE7FF`；小禁用 70×34 `#D9F6FF` | 文字 Euclid Medium 13/16/18；大按钮高 51–54、圆角 999（反色实例 104.8）；小按钮 28–34；主 CTA 黑字青底 | 变体定义：大小 × 正常/禁用/按下；真实实例中 Press/禁用存在命名与颜色错位；小尺寸无按下；无 focus/loading/error 文档；须先读 09 |
| 输入框（Name 流程） | 342 × 60，r12，白底；1px `#0D0505` 描边；占位文字 `#3C3C43` 30% | 正文 Euclid；密码 / 输入态细节未列 | 禁止把禁用 CTA 当作标准 button 变体；源板 07 另有 226×62 r999 `#3C3C43` 60% 白字禁用态 |
| 卡片 / Cash 容器 | 源板列 342–358 宽；余额卡 358×200 r20；Premium 358×67 r20；常见 r20/r21/r24；白色卡片 | Page #F2F2F7 → Card #FFFFFF；深色卡 #2A2A2A + 金币纹样 | 圆角实测无变量；卡内布局按页面模式/模块变体，不把某张卡的比例当全局规则 |
| Swipe actions | 3 × 56 × 56，gap 16，放在照片底部；X 取消 / Hi 打招呼 / Heart 喜欢 | 容器透明，图形自带浅色圆底 | 动作的按下/禁用/加载态未完整定义；命中区 56 通过 44 阈值 |
| Tags / 标签 | 126×31 / 85×31；填充 `#FFFFFF` 20%；r0；内边距 6/8 | 字 Neue Reman Gt Heavy Semi Condensed 16 / −1%；白字 | 用于照片上的兴趣标签；标签容器 r0 与卡片 r20–24 不同 |
| Toggle | 51×31，r100；另有 48×29 实例（`#787880` 16%） | On `#34C759`；Off `#F2F2F7` | 2 套组件；只存在 On/Off；无禁用、加载、错误 |
| Pill / Badge | “80% Complete” 123×24，r148.5，`#8CE7FF` + 白色描边；提示红点 16×16 `#F73C4A` | 白字/图标 | 用于头像完成度与消息提示；未定义计数上限或清除逻辑 |
| 系统级控件 | iOS Status Bar、Home Indicator、Keyboard 计入实例数 | 系统组件 | 不属于 ROMI 品牌设计语言；截图作为参考，不当作品牌组件规范 |

**组件库现状：** 本地 134 个组件/组件集（118 COMPONENT + 16 COMPONENT_SET）；4,830 个实例（含系统控件）；6,417 文字层；23 个 paint styles、3 个 effect styles、25 个 text styles、42 个 variables / 2 集合。组件描述为 0，命名存在 `Frame 194218…`/`Variant2–5`/`Becky` 遗留、属性表与颜色错位；无 focus、pressed、loading、error 文档。完整清单与 P0/P1/P2 见源板 06、09。

## 布局原则

| 项目 | 源板实测 / 规则 |
| --- | --- |
| 基准画板 | 390 × 844；302 个 390×844 主画板；另有 61 个 390 宽加长 / 变体；共 363 个 390 宽画板 |
| 内容边距 | 左右 16 px；卡片宽 342–358；全宽元素 390 |
| 顶栏 / 底栏 | 顶部导航 390×50；底部导航 390×86；状态栏 50–54 随系统；Home Indicator 34 |
| Me 实例解剖 | 状态栏 0–52；顶栏 62–112（390×50，左右 18）；Tabs 346–388（390×42，左右 24）；Balance 404–604（358×200 r20）；Premium 620–687（358×67 r20，卡距 16）；Bottom nav 763–849；Home Indicator 34 |
| 布局网格 | 无栅格（columns / grid）、无 spacing 变量；数值来自实测分布 |
| 间距分布 | 自动布局间距 top 10：10（2913）、4（1209）、8（1020）、16（588）、12（551）、6（500）、2（274）、7（210）、24（144）、20（130）；无 4pt 体系，按组件语境取值 |
| 分区间距 | 常用 16；控件内 8–12；主按钮高 51–54；小按钮 28–34 |
| 纵向内容 | 内容纵向滚动；844 为基准，长页 981–1878，不把 844 写死为固定高度 |
| 边界 | 仅 390 宽；无平板 / 横屏 / 折叠画板；不要从 390 推导其他宽度规则；未定义 ≠ 可以自造 |

### 页面模式证据

源板 07 列出 6 个核心页面模式（用于说明骨架的可复用方式，不是本仓库的模块导入）：

- **个人主页 / Me**：状态栏 50 + 顶栏 50；PROFILE 白字黑描边；34×34 编辑；123×24 完成度胶囊；Tab 42；余额卡 358×200 r20；Premium 358×67 r20；底栏 86、5 项、Profile active 为黑图标+圆点。
- **发现 / Swipe**：全幅照片卡 + 底部渐变 scrim；姓名 40 Heavy Semi Condensed 白字；标签 126×31 / 85×31，白 20% r0；底部 3 个 56×56 动作（取消 / Hi / 喜欢），gap 16；顶栏 SWIPE 实心白字；more 36×36。
- **聊天 / Chat**：CHAT 白字黑描边；空态线描插画 + 28 Neue Reman Bold 标题 + 说明；空态主 CTA 183×52 r999 `#8CE7FF`（Euclid Medium 18）；底栏 5 项；消息点 16×16 `#F73C4A`；会话输入栏 390×56；低余额插入提示卡与 Recharge 按钮。
- **动态 / Feed**：与 Me 共用顶栏/Tab/底栏，My feeds 选中；资料头 + 帖子图 + 点赞/评论/分享行；图片 358 宽圆角；空态 32 Bold 标题；输入栏 390×56 白色 + 灰底胶囊；发送为 36×36 圆形。
- **充值 / Refill**：遮罩 `#000000` 70%；底部半屏 390×391 白底、顶圆角 21；标题 Refill + Record；2×3 金币档位，选中态 Accent 描边；主 CTA 342×51 r999 `#8CE7FF`；底部法律说明 11–13 / 13–18；金币金额用场景色 `#FFC530`。
- **引导 / Name**：全屏 Accent `#8CE7FF`；标题 32 Neue Reman Bold；左右 24；输入 342×60 r12 白底 + 1px `#0D0505` 描边；占位 `#3C3C43` 30%；CTA 226×62 r999 `#3C3C43` 60% 白字为禁用态、非标准 button 变体；iOS 键盘 336；Home Indicator；未使用底栏。

源板还列出 Activity、详情、亲密度、签到、全屏充值、登录、Moderation、聊天余额不足、发布、语音条等模式；本次只记录这些模式的存在与源节点清单，具体结构由各自模块变体承担（源板 07 末段）。

## 深度与层次

### 圆角（实测，无 token）

| 圆角 | 使用次数 | 用途 |
| --- | ---: | --- |
| r2 | 388 | 细分隔/小装饰 |
| r4 | 220 | 小元素 |
| r8 | 216 | 小容器/缩略图 |
| r12 | 468 | 输入框等 |
| r14 | 116 | 小卡片/图像 |
| r16 | 270 | 控件/卡片局部 |
| r20 | 41 | 余额卡、Premium 等卡片 |
| r21 | 489 | 卡片/底部 sheet 顶圆角 |
| r24 | 97 | 卡片 |
| r999 | 519 | 主/次按钮、动作、胶囊 |
| r900 | 45 | 另测出的胶囊半径 |

**应用规则：** 胶囊型动作 999/900；卡片 20–24；输入 12（另有 14–16）；标签容器 r0；Home Indicator r100。以上为实测值，不是声明变量。

### 命名 Elevation 与效果

| 层级 | 参数 | 适用 |
| --- | --- | --- |
| L1 · `ROMI/elevation/L1` | `0 4 24 · #000000 8%` | 白色卡片 / 弹层 / 浮层 |
| L2 · `ROMI/elevation/L2` | `0 8 32 · #000000 16%` | 白色卡片 / 弹层 / 浮层 |
| L3 · `ROMI/elevation/L3` | `0 12 40 · #000000 20%` | 白色卡片 / 弹层 / 浮层 |

- Mask：`#000000` 70%（47 次）；Background blur：150 / 50 / 20；Photo scrim：`#000000` 0→1 / 1→0；深色卡：`#2A2A2A` + 金币纹样叠加。
- 其他未 token 化效果：`0 4 30 #FAF7E5@1` 暖色光晕 40 次；`0 3.68 11.04 #E9E9E9@0.25` 26 次；`0 7 1/4 #000000@0.04` 18 次；blur 150/50/20 分别 42/12/13 次。按场景使用，不要全部归入 L1–L3。
- 表面层级：Page `#F2F2F7` → Card `#FFFFFF` → Sheet `#FFFFFF` on Mask 70% → Dark card `#2A2A2A` / 照片 + scrim。
- L1–L3 属于浮起卡片与弹层；App 只使用 Light，iOS System Colors 的 Dark 模式不构成 ROMI 深色主题。

## 设计守则

源板 08 的每条守则都可回溯到当前图层或统计：

| # | 守则 | 证据 / 边界 |
| --- | --- | --- |
| 1 | Accent 青是主行动色 | 主 CTA、选中、激活、进度；黑字；`#8CE7FF` 539 次，主按钮 342×52，37 个 button 实例 |
| 2 | 财富金只服务金币场景 | 余额、金币、Premium、Purchase；不做通用主 CTA；`#FFC530` 18 / `#FCC843` 13 / 渐变 10 / 余额卡 `#2A2A2A` 12 |
| 3 | 文字先中性层级，再强调 | Primary/Secondary/Tertiary/Quaternary；深色用 white 100/70/50/12；Accent 强调文本仅 4 处 |
| 4 | 照片必须压暗 | 全幅人物图 + 黑色 scrim + 白字；浅底标题白字黑描边；scrim 渐变 47 次 |
| 5 | 390 骨架不要自造 | 左右 16；顶栏 50；底栏 86；卡片 342–358；不发明 24 边距或其他栏高 |
| 6 | 胶囊做动作，卡片做容器 | 动作 999/900；卡片 20–24；输入 12；标签直角 r0 |
| 7 | 两类字体各司其职 | Neue Reman = 标题/姓名/标签；Euclid = UI/正文；不互换；Neue Reman 991 次、Euclid 1,709 次 |
| 8 | 复用源组件与系统控件 | 导航 / button / 标签 / 动作 / Toggle / 头像状态；保留 iOS 状态栏与 Home Indicator；134 组件/16 集、4,830 实例 |
| 9 | 旧规范页不复用 | 旧青柠 `#DBFC3B` 当前 0 次；旧页仅剩 1 个子节点；以 v2.0 证据版为准，旧页保留不删 |

**DO：** 用 Accent 做主动作/选中；财富色仅用于余额/金币/Premium；使用 #3C3C43 与白色透明度层级；照片压暗后放白字；保持 16/50/86 骨架；复用源组件与样式。

**DON’T：** 白字压 Accent（1.40:1）；把金色当通用主按钮；用 30%/18% 承载正文（1.74/1.37:1）；把 12–15 黑字直接压照片；自造 24 边距或不同底栏高度；重画导航/按钮或改 `Variant2` 命名。

### 无障碍核对（源板实测）

| 前景 / 背景 | 对比度 | 结果 | 用途 |
| --- | ---: | --- | --- |
| `#000000` on `#8CE7FF` | 14.99:1 | PASS | 主按钮 / 浅青 |
| `#000000` on `#D9F6FF` | 18.58:1 | PASS | 禁用底 / 浅底 |
| `#FFFFFF` on `#8CE7FF` | 1.40:1 | FAIL | 禁用白字用法 |
| `#3C3C43@60` on `#FFFFFF` | 3.44:1 | FAIL | 次级 12–15px 正文 |
| `#3C3C43@60` on `#F2F2F7` | 3.29:1 | FAIL | 页底次级文字 |
| `#3C3C43@30` on `#FFFFFF` | 1.74:1 | FAIL | 占位 / 三级文字 |
| `#FFFFFF` on `#FF3B30` | 3.55:1 | FAIL | 危险按钮 16px 白字 |
| `#FFFFFF` on `#2A2A2A` | 14.35:1 | PASS | 余额卡白字 |
| `#FFFFFF@70` on `#000000` | 9.90:1 | PASS | 深色次级 |
| `#FFC530` on `#2A2A2A` | 9.08:1 | PASS | 余额数字 |

说明：60% / 30% 变量叠加在白底后的合成值；小字正文需 ≥4.5:1、大字 ≥3:1。触摸目标：56 动作 / 48–49 Tab 行 / 51–54 CTA 通过；30–34 顶栏图标、34 编辑、36 more、34 小按钮低于 44，需扩大命中区或确认。未验证焦点可见性、键盘操作、屏幕阅读器标签、减弱动效、色盲区分、动态字号与对比度模式。

## 响应式行为

源板没有响应式规范；以下为**有证据的边界**，不是可推导的断点表：

- 画板只覆盖 390 宽；无平板、横屏或折叠画板。302 个 390×844 主画板 + 61 个 390 宽加长/变体 + 共 363 个 390 宽画板。
- 无断点、无栅格样式、无间距或圆角变量；无深色主题（只存在 iOS System Colors 的 Dark 模式变量）。无 RTL / 多语言证据。
- 状态栏 50 / 52 / 54、Tab 行 48 / 49、画板 844 / 849 存在 1–5px 差异；源板要求在上下文中保留，不统一。长页高度 981–1878。
- 触摸目标：56px 动作、48–49px Tab 行、51–54px CTA 通过 44px 门槛；30–34px 顶栏图标、34px 编辑、36px more、34px 小按钮需扩大命中区域或待确认。
- 未验证/未定义：焦点、键盘、屏幕阅读器标签、减弱动效、色盲区分、动态字号、其他宽度、折叠策略、方向、动效参数；不要从 390 推导其他宽度规则。

## AI 助手提示指南

使用时应同时指定视觉规范与页面结构，例如：

> 应用 **ROMI Design System v2.0** 作为视觉规范，结合〈已收录的模块变体编号与名称〉作为页面结构；保留目标 App 的业务功能、真实数据与必要状态，输出可编辑 Figma 设计稿。

源板提供的复用提示（与正文参数一致）：

```text
使用 ROMI Design System v2.0 为 ROMI 设计新页面：
• 390×844；左右 16；顶栏 50；底栏 86；
• Accent #8CE7FF 做主动作；正文 #000 / #3C3C43 60/30/18；
• 标题/姓名/标签 = Neue Reman Gt；UI 正文 = Euclid Circular A；
• 动作胶囊 r999；卡片 r20–24；标签 r0 白 20%；
• 复用 button / 顶部核心导航栏 / 底部导航栏 / tag / action / Toggle；
• 照片必须压暗；财富金只用于金币 / 余额 / Premium / Purchase；
• 不要用旧青柠 #DBFC3B；缺失状态、响应式、动效标注「待确认」。
```

应用时先读 01 的范围与 04 的边界，再配合 09 的 Open Issues；视觉规范提供参数，模块变体提供页面区块和业务状态。遇到冲突时列出具体冲突与影响，交由设计师裁决，不静默覆盖。

## 来源与待确认

- 本次来源为用户提供的 Figma 文件「ROMI (Copy)」`goa1QTFmQsW9lYnp0qPQaB` 的 [Section 1（节点 13251:15）](https://www.figma.com/design/goa1QTFmQsW9lYnp0qPQaB/ROMI--Copy-?node-id=13251-15)；该切片包含 10 个规范板（封面 + 01–09），当前仓库只读取该规范板，不重新读取其声称的 302 个界面。
- 规范板自身记录的原始入口为 `node 1712:10059`（Me）；读取页 `UI`（24 sections / 40 top-level）与 `💻设计中`（11 sections / 19 top-level）；方法为 Figma 原生 API 逐层读取；来源 updated `2026-12-07`、读取时间 `2026-12-25 14:00 CST`。源板版本 `v2.0`、状态 `DRAFT FOR REVIEW`；无设计审批记录，本仓库条目按源板保留 **draft**。
- 源板列出的未验证/待确认：设计师意图、动效参数、隐藏交互态、响应式、深色模式、无障碍标签、素材授权。规范板与源界面存在冲突/异常：
  - P0：`Color/Basic/Accent Color` 变量读取无效，改用 `Color/Button/Accent Color`（`#8CE7FF`）；字体变量命名与真实角色相反；Secondary/Tertiary/危险按钮的对比度不达标，需提升或限定场景。
  - P1：旧规范页与旧青柠 `#DBFC3B` 保留/归档未定；`#AF52DE` 0 次、`#8B5AFF` 51 次但未统一；`Heading/1–5` 与 Excon 0 次；`Body5/Medium` 使用 Neue Reman Gt Medium；组件命名、条件与状态存在 Frame 名 / Variant2–5 / Becky 遗留；金/币色未 token 化；button 为外部库且有 Press/禁用颜色错位。
  - P2：尺寸差异（状态栏 50/52/54、Tab 48/49、画板 844/849、动作 50/56/64）；缺失 focus/loading/error/dark/responsive/motion 规范；素材授权未记录。
  - 源板样张标注 `Heading/10 · 24 Bold Semi Condensed` 与样式表 Heading/10 = 18 不一致；`Daily Bonus` 类页面若有重复文案/示例数据，应作为源稿问题，不应写进规范。
- 预览为源规范板的 1680 × 14520 裁切板（10 个画板），WebP，1,007,878 字节，SHA-256 `a2609f25424e3c82c00b26ffefaf48040a715b02e7412a605da9199a9926d915`；原始导出为 Figma `13251:15`。素材（人物照片、金币插画、图标等）的跨产品/公开发布授权未记录；本条目只用于 PoC，不授权外部分发。
- 本仓库新增的是设计规范条目；没有任何页面结构变体、目标 App 代码或 Figma 设计稿被修改。
