# Design Standard Hub 规范导入 Instructions

负责整理或导入规范的 Agent 先读 [AGENTS.md](AGENTS.md) 和[统一入口与共同规则](skills/design-system-extractor/SKILL.md)，给选项明确询问用户本次导入哪类，不按图片外观自行决定：

- [设计规范导入 Skill](skills/import-design-standard/SKILL.md)：视觉语言、九类参数、证据与跨包复用。
- [模块与模块变体导入 Skill](skills/import-module-variant/SKILL.md)：模块编号、A/B/C、页面布局、业务与自适应。

选择模块与模块变体后，继续询问“多张分别导入 / 提取模块共性”。分别导入先列大模块、逐图小模块归属与建议命名表，等待用户审阅或修改后再详细提取；共性提取先确认模块及素材范围，保留差异。直接加载专用 Skill 也执行相同引导，本次已明确的答案不重复询问。

通过 GitHub MCP 读取时，在同一完整 commit 的 [catalog.json](docs/catalog.json) 查 `importSkills`，依次读取所选 `path`、`sharedRules` 和 `template`。网页和下载文件从这些 Skill 源文生成，参数规则不复制维护；读取不等于安装或获得写权限。

可在 Dashboard 的「规范导入」页面复制链接，发给有网页读取能力的 Agent。只读不需要 clone；设计师要导入并上线时，按共同规则的「设计师首次准备导入与发布工作区」复用或 clone 本地仓库，核验本人写权限、运行项目检查后提交发布。MCP 写连接并非使用 Git 发布的必要条件；无需设计师登录 Cloudflare。涉及私有素材或文件写入时，使用已授权的工作区和工具。
