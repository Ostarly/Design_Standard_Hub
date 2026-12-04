# 规范导入 Instructions

把这个链接和设计材料一起发给你的 Agent。不同设计师可以使用同一份 Instructions，持续为 Design Standard Hub 新增规范草稿或修订已有规范。

<ImportInstructionsShare />

## 可以现在开始

规范库已有目录、模板和校验规则。**即使还没有已发布规范，也可以导入草稿。** 公开 PoC 用 Onboarding 和 Chat 的非敏感样例验证流程。每次导入前，在私有仓库 `Ostarly/Design_Standard_Hub` 查阅 `AGENTS.md`、`docs/catalog.json` 和目标模块，确认最新状态。 [顶层规范](/standard/)

## 每次导入都这样做

1. **收集设计材料。** 请发起人提供目标模块、适用场景，以及授权使用的参考图、Figma Frame 或设计说明。把标准参考和待调整的 App 截图区分开。没有确认过的规则或尺寸标为待确认。
2. **定位新增或修订项。** 按同模块现有 A/B/C 的语义匹配。子页面先确认它所属的顶级方案，再写对应的同字母 Variant。已有同位置的草稿、示例或正式规范时，先对照差异再决定是否修订。发现并行修改或规则冲突时，保留双方内容，交给设计师或维护人处理。
3. **整理成草稿。** 按 [Variant 模板](/templates/variant-template) 和[提取流程](/guides/extractor)写清 Enforce、Inherit、Adaptive、业务保留项及待确认项。保存为 `draft`。真实设计材料留在授权的私有工作区。若暂缺可入库的预览图，先交付 Markdown 草稿，待参考图补齐再纳入索引。
4. **更新和校验。** 具备写入权限且材料齐全时，录入 Markdown 和参考图，运行 `npm run catalog` 和 `npm run validate`。交付文件位置、材料来源、冲突与待确认项及校验结果。只有读取权限时，交付可录入的 Markdown 草稿。提交、推送和部署按任务授权操作。 [贡献与版本](/guides/contribution) · [GitHub MCP 接入](/guides/mcp-setup)

## 什么时候算正式规范

设计师确认该条 Variant 和它依赖的规则后，才可设为 `published`，并记录审核人、日期和证据。有子模块时，顶级方案的同字母子方案都通过审核后，整组才能标为正式。其他设计师和 Agent 可以同时准备新的草稿。

需要用已有规范改设计时，从已批准的 Variant 选择适用规则。 [UI Agent 工作流](/guides/ui-agent)
