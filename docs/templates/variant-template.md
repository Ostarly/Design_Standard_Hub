# Variant Template

复制下列内容到 `docs/modules/<module>/variant-a/index.md`，替换占位值并保持 draft；参考图放到 `docs/public/references/<id>/`。B/C 使用对应字母。模块首页必须有 `kind: module`、`id`、`name`、`summary`。

子模块位于 `docs/modules/<parent>/<child>/`，首页另填 `parent: <parent>`，`id` 为 `<parent>-<child>`。例如登录 A 的 `module` 是 `onboarding-login`，`id` 是 `onboarding-login-variant-a`。每个子模块须覆盖顶级模块已有的同字母 Variant。索引会生成 `parentVariant` 和 `childVariants`，正文按对应的组写规则。

```yaml
---
kind: variant
id: chat-variant-a
module: chat
variant: A
name: 待确认的 Variant 名称
summary: 场景与边界说明
version: 0.1.0
status: draft
example: false
tags: [conversation]
modes: [Enforce, Inherit, Adaptive]
preview: /references/chat-variant-a/preview.png
---
```

```markdown
# Module — Variant A

## Applicable Scenarios
适用业务场景、排除场景、来源截图及其授权范围。

## Page Structure
导航、内容、操作、安全区域和滚动关系。

## Enforce
设计师明确确认的结构约束。未确认的测量值移入 Open Questions。

## Inherit
默认保留当前 App 配色、字体家族、背景和语义色。

## Adaptive
长文本、语言、内容高度、动态字号、键盘与窄屏的适配规则。

## Business Preservation
功能、内容、入口、状态的保留清单。

## Exceptions
允许偏离的条件、原因与审批证据；没有则说明尚未定义。

## References
![参考图说明](/references/chat-variant-a/preview.png)

## Open Questions
待确认尺寸、字体、业务边界、审核信息。
```

仅当设计师真实确认后，改为 `status: published`，移除示例标记，并在 frontmatter 中添加真实记录：

```yaml
example: false
review:
  by: 实际审核人
  date: YYYY-MM-DD
  evidence: 可访问的审核记录或批准文件路径
```

结构校验只检查字段存在，无法判断审核真实性。`example: true` 不允许发布。PNG/WebP 预览建议小于 1 MiB；更大原图另存于私有库，勿用公开图片 CDN。新增后运行 `npm run catalog`，一起审阅并提交 Markdown、图片及索引。
