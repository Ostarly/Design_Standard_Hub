---
kind: variant
id: chat-variant-c
module: chat
variant: C
name: "Chat C · 内容优先"
summary: 现有富文本或 AI 内容较多的会话的非敏感结构示意，仅验证规范库流程。
version: 0.1.0
status: draft
example: true
tags: [content-first,ai-chat]
modes: [Enforce, Inherit, Adaptive]
preview: /references/chat-variant-c/preview.svg
---

# Chat — Variant C · 内容优先

::: warning Draft 示例 · 未批准
现有富文本或 AI 内容较多的会话的非敏感结构示意，仅验证规范库流程。 参考图为人工绘制的中性线框示意，不是设计师标准图；所有尺寸、比例、配色和字体都不能作为已批准规范。
:::

<VariantMeta />

<ReferenceViewer src="/references/chat-variant-c/preview.svg" alt="Chat C draft 布局示意图" />

## Applicable Scenarios
现有富文本或 AI 内容较多的会话。是否适用于当前业务需要根据输入 App 截图与功能清单确认。

## Page Structure
导航与会话身份 → 消息滚动区 → 输入与业务操作区。优先展示可读的长内容，保留输入和现有辅助操作。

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
![Chat C draft 示意图](/references/chat-variant-c/preview.svg)

## Open Questions
- 待确认：正式设计师参考图、画布尺寸与间距标注。
- 待确认：目标状态、长内容、RTL、键盘和安全区域。
- 待确认：审核人、日期、证据；补齐前保持 draft。
