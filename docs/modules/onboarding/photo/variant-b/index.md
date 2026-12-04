---
kind: variant
id: onboarding-photo-variant-b
module: onboarding-photo
variant: B
name: "照片上传 B · 渐进引导"
summary: 验证选图、上传进度、失败重试及授权状态。
version: 0.1.0
status: draft
example: true
tags: [onboarding, photo]
modes: [Enforce, Inherit, Adaptive]
preview: /references/onboarding-photo-variant-b/preview.png
---

# 照片上传 · Variant B

此 PoC 草稿用于验证 Onboarding B 与子模块的关联。

<VariantMeta />

<ReferenceViewer src="/references/onboarding-photo-variant-b/preview.png" alt="照片上传 Variant B 结构示意" />

## Applicable Scenarios
验证选图、上传进度、失败重试及授权状态。 适用于已经具备该步骤的产品流程。

## Page Structure
在页首展示已有流程的进度，继续入口与进度反馈保持上下文一致。

## Enforce
待审阅的结构候选。保留现有选图、上传、重试及已有的跳过入口。 同组采用 Onboarding B，布局尺寸等待设计师确认。

## Inherit
沿用 App 的品牌色、字体家族、语义色及现有组件样式。图片颜色仅用于 PoC 示意。

## Adaptive
按屏幕宽度、文案长度、键盘及业务状态调整内容。验证选图、上传进度、失败重试及授权状态。

## Business Preservation
保留现有选图、上传、重试及已有的跳过入口。 对照原页面确认入口和状态。

## Exceptions
产品缺少该步骤时，记录实际流程。若和同字母布局冲突，交给设计师确认例外。

## References
![照片上传 Variant B 结构示意](/references/onboarding-photo-variant-b/preview.png)

## Open Questions
正式参考图、布局数值、适用产品与状态约束待设计师确认。
