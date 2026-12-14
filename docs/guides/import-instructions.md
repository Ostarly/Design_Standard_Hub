# 规范导入

把本页链接和设计材料发给 Agent。它会先给选项让你选择导入类型，再进入对应 Skill；已经接入 GitHub MCP 的 Agent 可直接从 catalog 加载。

<ImportInstructionsShare />

网页与下载文件直接来自仓库的 Skill 源文，不维护另一套说明。可<a href="/extractor.md" download>下载统一入口与共用规则</a>；专用流程分别见[设计规范导入](/guides/import-design-standard)和[模块与模块变体导入](/guides/import-module-variant)。读取文件或网页不会自动安装 Skill，也不会授予仓库权限。

配套资源包括[设计规范模板](/templates/design-standard-template)、[Variant 模板](/templates/variant-template)和[MCP 接入与权限](/guides/access-control)。需要用已有规范改设计时，使用 [UI Agent 工作流](/guides/ui-agent)。

**设计师要导入并上线，首次由 Agent clone 仓库、准备本地运行环境，之后复用；只读取或应用规范不需要 clone。** 下方「设计师首次准备导入与发布工作区」列出了账号写权限、clone、校验与上线的完整步骤。设计师使用本人 GitHub 账号，无需登录 Cloudflare。`draft` 可以上线供审阅，不等于已批准的正式规范。

导入时，Agent 先问你“设计规范”还是“模块与模块变体”。选择后者，再问“多张分别导入”还是“提取模块共性”。多张导入会先列出大模块和每张素材所属的小模块、建议名称与 Variant，供你审阅修改，确认后才详细提取。只想比较共性时，会先确认比较范围，并保留差异与例外。本次已经说清的答案无需重复填写。

可以直接说：“请按 Hub 引导我导入这些素材。”没有写权限也可完成草稿；写回、提交和发布按本次授权执行。

<!--@include: ../../skills/design-system-extractor/SKILL.md{8,}-->
