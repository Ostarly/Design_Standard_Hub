---
kind: variant
id: onboarding-variant-c
module: onboarding
variant: C
name: "Onboarding C · 说明优先"
summary: 先说明当前步骤的用途或选项，再呈现原有操作。
version: 0.1.0
status: draft
example: true
tags: [preferences,selection]
modes: [Enforce, Inherit, Adaptive]
preview: /references/onboarding-variant-c/preview.svg
---

# Onboarding — Variant C · 说明优先

::: warning Draft 示例 · 未批准
本组 PoC 包含登录 C、姓名 C 和照片 C。下方总览图示意说明与选项的关系，具体页面使用对应的子模块参考图。
:::

<VariantMeta />

<ReferenceViewer src="/references/onboarding-variant-c/preview.svg" alt="Onboarding C draft 布局示意图" />

## Applicable Scenarios
适合用户需要先理解登录、姓名或照片的用途再继续的流程。对照原有业务确认必须呈现的说明与入口。

## Page Structure
当前步骤标题 → 用途或注意事项 → 现有操作与选项。保留原有流程顺序。

## Enforce
以下为待审阅的结构建议，不构成正式标准：关联内容共同对齐；主操作可定位；安全区域不遮挡内容；头像与图片不拉伸。具体尺寸与比例待设计师确认。

## Inherit
默认沿用输入 App 的品牌色、字体家族、背景和语义颜色。截图无法确认的准确值注明近似；不采用本示意图的中性配色替代 App 视觉身份。

## Adaptive
内容高度、长文本换行、动态字号、语言方向、屏幕宽度和键盘状态按内容适配。不得用缩小全部内容掩盖溢出。

## Business Preservation
逐项登记截图可见内容、按钮、状态和功能。全部保留；截图未覆盖的行为标为未知，不擅自删除、增加或重新定义。

## Exceptions
业务要求与布局冲突时列出差异和原因，请设计师决定。记录获准偏离的规则、确认人和日期；不要混搭其他 Variant。

## References
![Onboarding C draft 示意图](/references/onboarding-variant-c/preview.svg)

## Open Questions
- 待确认：正式设计师参考图、画布尺寸与间距标注。
- 待确认：目标状态、长内容、RTL、键盘和安全区域。
- 待确认：审核人、日期、证据；补齐前保持 draft。
