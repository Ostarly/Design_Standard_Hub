---
kind: variant
id: competitor-ui-colors-chatroulette-variant-a
module: competitor-ui-colors-chatroulette
variant: A
name: "Chatroulette · 配色规范"
summary: "Web random video · 极简/信任；五色配色卡与使用比例，采样近似值。"
version: 0.1.0
status: draft
example: false
tags: [color, palette, competitor, board-1, chatroulette]
modes: [Enforce, Inherit, Adaptive]
preview: /references/competitor-ui-colors-chatroulette-variant-a/reference.webp
---

# CUI2-A · Chatroulette · 配色规范

该 Variant 转写用户提供图片中的 **COLOR SYSTEMS / 13 SOCIAL PRODUCTS** 的 **Chatroulette** 配色卡。采样日期 **2026-12-24**；色值来自公开页面/截图的近似采样，不是官方 design token。缩略图为按卡片重绘的配色概览，完整来源卡片见下方参考图。当前为 Variant A 待审阅草稿。

<VariantMeta />

<ReferenceViewer src="/references/competitor-ui-colors-chatroulette-variant-a/source-card.webp" alt="Chatroulette 配色卡片（来自 COLOR SYSTEMS / 13 SOCIAL PRODUCTS）" />

## Applicable Scenarios

适用于需要参考 Chatroulette 的配色角色、五色顺序与用色比例的竞品配色研究、视觉方向比较或配色 token 起草。它只描述这张来源配色卡，不提供页面版式、字体、组件、动效或业务状态规范；也不能证明 Chatroulette 官方当前实际使用这些具体标签与色值。若用于正式项目，应以该产品官方品牌资源与设计系统为准，并另行处理商标/素材授权。

## Page Structure

来源卡的结构是：产品标题与副标题在上，五个横向色块及名称/hex 在中，下方一条 `USAGE RATIO` 比例条，最后是一句用色说明。页面布局不属于本 Variant；以下按原卡顺序记录五色与比例：

| 序号 | 角色 | 色值 | USAGE RATIO |
| --- | --- | --- | ---: |
| 1 | Base | `#1F2123` | 78% |
| 2 | Ink | `#FFFFFF` | 10% |
| 3 | Accent | `#E86048` | 4% |
| 4 | Line | `#3A3C3F` | 5% |
| 5 | Muted | `#A7A7A7` | 3% |

比例顺序：`78 / 10 / 4 / 5 / 3`，对应上表五个色块。原卡比例是用色面积提示，不是页面布局坐标。

**用色说明（来源卡原文）：**

> 炭黑大底 + 白字；珊瑚橙只是一个标点，用来点标题句号/选中态，不做大面积按钮。细线和大留白撑起高级感。

## 固定规则

- 保留 Chatroulette 的五个颜色角色名称、hex 与顺序；本页中的色值不替换为未经来源确认的品牌近似值。
- 原卡用量最高的是 **Base `#1F2123`（78%）**；使用时应优先体现它在原卡中的主导作用。
- 原卡的五个色块来自 **COLOR SYSTEMS / 13 SOCIAL PRODUCTS**（2026-12-24）；这是采样近似值，不是官方 design token。
- 使用上述颜色时保留原卡的比例关系；不要把单个采样色、渐变或某一次 App 截图当作永久品牌规范。
- 若与 Chatroulette 官方品牌规范、无障碍要求或平台设计模板冲突，以官方/平台要求为准，并将冲突交设计师或品牌负责人确认。

## 视觉与业务来源

来源为用户于 2026-12-25 提供的竞品配色图片素材：**COLOR SYSTEMS / 13 SOCIAL PRODUCTS**。采样日期 `2026-12-24`。来源板脚注原文：

> Colors computed from current app icons / US App Store screenshots; approximate, not official design tokens. Sources: official web pages + US App Store listings. LiveJasmin / Chaturbate / Flirt4Free / OnlyFans palettes are observed from safe landing pages or public brand assets; no adult imagery used.

本组仅转写图中的配色信息；产品名称、图标、UI 截图与品牌素材归各自权利人所有。页面不表示与这些产品存在合作或授权关系。

## 随屏幕调整

配色卡中的角色、hex 和用色比例不随视口变化；本 Variant 不声明响应式布局、深色主题、动态颜色或字号适配。若把这些色值用于目标界面，应在实际屏幕、文本尺寸和状态下重新评估对比度、可读性与可点击区域；这些验证都不在当前来源卡内。

## Business Preservation

保留用户可见的产品名称 **Chatroulette**、五色色板及其顺序、USAGE RATIO 比例和来源说明；不得用近似色静默替换，也不得把“采样近似值”改称官方 token。目标 App 的业务功能、品牌标识和真实数据由目标项目决定；本条目不复制这些产品的业务内容。

## Exceptions

- 色值、标签与比例是 2026-12-24 对公开页面/截图/图标的近似采样；同一产品会随版本、图标、主题和屏幕变化，当前值不保证是最新官方值。
- 来源板没有给出色盲模式、焦点/禁用/加载等状态的独立颜色；不能据此补造完整交互色板。
- 本页不提供官方品牌授权或素材许可；如需对外发布、商用或作为品牌规范使用，应另行确认。
- 当前仓库条目为 `draft`，没有设计负责人审批或官方品牌方确认。

## References

- 来源板：`COLOR SYSTEMS / 13 SOCIAL PRODUCTS`，采样日期 `2026-12-24`；用户于 2026-12-25 提供。
- 原始卡片图像：[source-card.webp](/references/competitor-ui-colors-chatroulette-variant-a/source-card.webp)
- 配色概览缩略图：[reference.webp](/references/competitor-ui-colors-chatroulette-variant-a/reference.webp)
- 返回本组：[竞品ui色彩搭配组件](/modules/competitor-ui-colors/)
- 来源卡脚注：Colors computed from current app icons / US App Store screenshots; approximate, not official design tokens. Sources: official web pages + US App Store listings. LiveJasmin / Chaturbate / Flirt4Free / OnlyFans palettes are observed from safe landing pages or public brand assets; no adult imagery used.

## Open Questions

- 这些值是否为 Chatroulette 当前官方 design token？来源卡只给出采样近似值，未提供官方变量文件或设计系统链接。
- 该产品是否需要在浅色/深色主题、动态颜色及无障碍模式下维护独立色板？来源卡未完整定义。
- 当前用色比例（`78 / 10 / 4 / 5 / 3`）的统计方法和样本范围是什么？来源卡只列为 USAGE RATIO，未提供计算口径。
- 品牌名称、图标、截图与配色的使用许可范围？当前仅作为用户提供的竞品参考材料收录。
- 待设计负责人确认是否将本条目从 draft 升格；在此之前不得标记为 published / approved。
