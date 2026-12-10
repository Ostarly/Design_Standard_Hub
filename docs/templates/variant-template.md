# Variant Template

复制下列内容到 `docs/modules/<module>/variant-a/index.md`，替换占位值并保持 draft；参考图放到 `docs/public/references/<id>/`。B/C 使用对应字母。模块首页必须有 `kind: module`、`id`、`code`、`name`、`summary`。

子模块位于 `docs/modules/<parent>/<child>/`，首页另填 `parent: <parent>`，`id` 为 `<parent>-<child>`。例如登录 A 的 `module` 是 `onboarding-login`，`id` 是 `onboarding-login-variant-a`。可以先导入单页，尚未建立整组方案时 `parentVariant` 为 null。建立顶级 Variant 时，每个已收录子模块须具有同字母条目；索引生成 `parentVariant` 和 `childVariants`，缺少匹配项会报错。

Module `code` 按[规范编号规则](/guides/contribution#规范编号)分配并保持稳定，如 Onboarding 为 `O`、登录页为 `O1`。Variant 的 `code` 由 catalog 自动生成，不在 Variant frontmatter 重复维护；标题写完整编号（如 `O1-A`），与名称并列。

按[模块与模块变体导入 Skill](/guides/import-module-variant)处理编号、来源与业务。`Page Structure` 按[五项布局信息](/guides/import-module-variant#每份-variant-必须交代的五项布局信息)逐项填写。缺少证据时保留条目，并标明待确认。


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
# C-A · Module — Variant A

## Applicable Scenarios
适用业务场景、排除场景、来源截图及其授权范围。

## Page Structure
先写页面区块、参考画布尺寸、单位和证据来源。

### 对齐
记录对齐基准、元素之间的关系和独立入口的位置。基准使用容器边缘、中轴或基线。

### 间距
分别记录固定组内间距和弹性组间留白，写清测量起止边缘。固定值注明设计单位及待确认状态，例如按钮底边到协议文字容器顶边固定 18。

### 比例
记录相对宽度、宽高比和百分比的分母，例如按钮宽度为横向安全区内可用宽度的 86%。截图坐标放在测量依据中。

### 安全区域
此处记录截图可见事实；在「随屏幕调整」说明顶部、底部与横向安全区如何决定可用宽高，以及方向、系统遮挡变化时如何重排。不要把参考截图的固定像素当作设备安全区。

### 信息层级
记录阅读顺序、主次操作、辅助信息，以及体现优先级的视觉线索。

## 固定规则
记录已确认的结构约束及证据。待审阅的结构候选明确标注；截图测量保留在 Page Structure。

## 视觉与业务来源
视觉采用本次选定的设计规范，页面布局采用本 Variant；保留目标 App 业务功能与必要信息。未选规范时先澄清，明确仅调布局时可沿用原 App。冲突参数交由设计师确认。

## 随屏幕调整
按[自适应布局必填规则](/guides/import-module-variant#自适应布局必填规则)填写：

- 坐标与安全区域：本页以完整画布还是安全区内可用宽高为基准；方向或系统遮挡后如何重算。
- 尺寸与间距类型：哪些固定、哪些用比例或弹性值，以及比例分母和间距边缘。
- 纵向定位：内容或操作组使用的锚点，位置值的来源与确认状态。
- 固定组与弹性区：必须保持的组内关系，以及可以调整的区块间距和素材。
- 压缩与溢出顺序：短屏、长文本、动态字号和键盘状态下的调整顺序。
- 边界状态：适用方向、待验证设备和无法同时满足时的取舍。

## Business Preservation
功能、内容、入口、状态的保留清单。

## Exceptions
允许偏离的条件、原因与审批证据；没有则说明尚未定义。

## References
![参考图说明](/references/chat-variant-a/preview.png)

## Open Questions
待确认的源稿尺寸、字体、系统安全区、滚动行为、业务边界和审核信息。逐项说明需要什么证据。
```

仅当设计师真实确认后，改为 `status: published`，移除示例标记，并在 frontmatter 中添加真实记录：

```yaml
example: false
review:
  by: 实际审核人
  date: YYYY-MM-DD
  evidence: 可访问的审核记录或批准文件路径
```

结构校验只检查字段存在，无法判断审核真实性。`example: true` 不允许发布。PNG/WebP/JPEG 预览必须小于 1 MiB；更大原图须确认公开发布授权后存放，勿用公开图片 CDN。新增后运行 `npm run catalog`，一起审阅并提交 Markdown、图片及索引。
