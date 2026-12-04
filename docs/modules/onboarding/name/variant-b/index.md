---
kind: variant
id: onboarding-name-variant-b
module: onboarding-name
variant: B
name: "姓名填写 B · 渐进引导"
summary: 验证填写、长姓名、校验失败和继续入口。
version: 0.1.0
status: draft
example: true
tags: [onboarding, name]
modes: [Enforce, Inherit, Adaptive]
preview: /references/onboarding-name-variant-b/preview.png
---

# 姓名填写 · Variant B

此 PoC 草稿用于验证 Onboarding B 与子模块的关联。

<VariantMeta />

<ReferenceViewer src="/references/onboarding-name-variant-b/preview.png" alt="姓名填写 Variant B 结构示意" />

## Applicable Scenarios
验证填写、长姓名、校验失败和继续入口。 适用于已经具备该步骤的产品流程。

## Page Structure
在页首展示已有流程的进度，继续入口与进度反馈保持上下文一致。

## Enforce
待审阅的结构候选。保留已有姓名字段、校验提示和键盘操作。 同组采用 Onboarding B，布局尺寸等待设计师确认。

## Inherit
沿用 App 的品牌色、字体家族、语义色及现有组件样式。图片颜色仅用于 PoC 示意。

## Adaptive
按屏幕宽度、文案长度、键盘及业务状态调整内容。验证填写、长姓名、校验失败和继续入口。

## Business Preservation
保留已有姓名字段、校验提示和键盘操作。 对照原页面确认入口和状态。

## Exceptions
产品缺少该步骤时，记录实际流程。若和同字母布局冲突，交给设计师确认例外。

## References
![姓名填写 Variant B 结构示意](/references/onboarding-name-variant-b/preview.png)

## Open Questions
正式参考图、布局数值、适用产品与状态约束待设计师确认。
