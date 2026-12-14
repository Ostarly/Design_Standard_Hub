# Design Standard Hub

跨 App 的设计规范中心：选择可跨包复用的设计规范，再组合模块变体；应用选定视觉语言，保留目标 App 业务功能。输入已开发 App 截图，经只读 GitHub MCP 获取规范，由现有 Figma MCP 输出可编辑设计稿；不修改 App 代码。

技术：VitePress / Vue 3 / TypeScript；公开 GitHub 仓库；Cloudflare Workers Static Assets Free。Onboarding 登录页 A、名称页 A、照片页 A 与 Flicker Design System 1.0 已在本地收录，全部保持 draft。生成示例已移除；公开 PoC 上的内容以对应线上版本为准，Access 尚未开通。

请 Agent 整理、导入或修订规范时，从[规范导入 Instructions](IMPORT_INSTRUCTIONS.md) 开始。Dashboard 的「规范导入」页只介绍如何选择，按钮复制 `demo` 分支上 `IMPORT_INSTRUCTIONS.md` 的 GitHub 链接。Extractor 维护共同规则，两份专用 Skill 分别负责设计规范、模块与模块变体。详细指南与下载直接使用 Skill 源文；GitHub MCP 可从 catalog 的 `importSkills` 找到同版本 Skill、共同规则与模板。

导入改为用户引导：先选择设计规范或模块与模块变体；模块再选择多张分别导入或提取模块共性。分别导入先提供大模块、逐图小模块归属与建议命名表，用户审阅后再提取；共性比较先确认范围，记录支持证据、差异和例外。

设计师要导入并上线，按统一入口先核验本人仓库写权限、复用或首次 clone 本地仓库并准备运行环境，再提取、生成 catalog、检查和提交同步 `demo`。只读和应用已有规范无需 clone；本地 Git 发布不要求 MCP 写连接或 Cloudflare 账号。draft 可上线供审阅，正式审核与部署状态分别记录。

规范仓库现已公开。普通用户完成 GitHub MCP 登录后可读取公开仓库，无需仓库邀请；设计师修改仍需仓库写权限，管理员为 Owner。网页继续保持静态，不承担注册或角色判断；连接与写权限设置见 [MCP 接入与使用](docs/guides/access-control.md)。

首次连接时，从「MCP 接入与使用」复制 `demo` 分支上 [接入指引](docs/guides/agent-setup.md) 的 GitHub 链接发给 Agent。角色选择、授权与规范读取验证都在本地 Agent 中完成。

接入后读取同 SHA 的 `docs/guides/agent-router.md`，按用户意图分流到导入、应用或只读查阅。catalog 的 `agentWorkflow` 提供指引路径与哈希；网页的导入和应用作为 MCP 入口下的二级页面。GitHub MCP 负责读取，意图判断由用户侧 Agent 执行。

## 按编号使用规范

O1-A = Onboarding 登录页 Variant A，O2-A = 名称页 A，O3-A = 照片页 A。接入并加载 Agent 工作入口后，可说「把上传的图片应用〈已收录的设计规范名称〉 + O1-A，输出可编辑 Figma 稿」。仍支持名称；编号固定，版本独立，当前三项均为 draft。详见[编号规则](docs/guides/contribution.md#规范编号)。v0.4.0 支持编号，公开站版本以 release.json 为准。

## 直接运行

Node.js 22.12+，本地安装项目依赖：

```sh
npm ci
npm run dev
```

打开终端打印的本地地址。生产预览：

```sh
npm run catalog
npm run validate
npm test
npm run typecheck
npm run build
npm run preview
```

## 目录

| 路径 | 用途 |
| --- | --- |
| `docs/designs/` | 可跨包复用的设计规范，详情完整展示九类参数；当前含 Flicker draft |
| `docs/modules/` | 顶级方案、子模块及其 Markdown 规范，子模块跟随顶级 Variant 的字母 |
| `docs/public/references/` | 同源参考图、非敏感 PNG canary |
| `docs/templates/` | 设计规范与 Variant 模板、发布字段 |
| `skills/design-system-extractor/SKILL.md` | 导入分流、共同证据/版本/审核与入库规则 |
| `skills/import-design-standard/SKILL.md` | 可跨包复用的设计规范，九类视觉参数提取 |
| `skills/import-module-variant/SKILL.md` | 模块编号、A/B/C、页面布局、业务与自适应提取 |
| `docs/guides/ui-agent.md` | 固定版本、组合设计规范与 Variant与 Figma 交付指引 |
| `docs/catalog.json` | 从 frontmatter 生成并提交的检索索引 |
| `docs/.vitepress/theme/` | Dashboard、模块/Variant 卡片、图片预览、Markdown 与搜索 |
| `scripts/` | 结构校验、索引、构建版本、发布与 Access 验收 |
| `tests/` | 结构/版本/不安全引用/访问门槛回归验证 |

不做 UI Checker、独立 Canvas、数据库、自建 MCP 或付费服务。

## 新增与维护

按材料选择设计规范或模块与模块变体导入 Skill，使用对应模板，加入真实授权参考图，保持 draft；运行 `npm run catalog`，随 Markdown、图片一起审阅提交。没有实际设计师批准记录不得设 published。`npm run build` 遇到过期 catalog 会失败，不自动掩盖差异。结构校验不判断设计正确性。

## 版本一致

提交的 catalog 带确定性 `contentRevision`；构建生成 `/release.json`，带完整 Git commit 和 dirty 状态。Dashboard 展示版本信息，GitHub MCP 必须读取同一 commit。`npm run deploy` 要求工作区干净。

## 免费部署与 MCP

详见 [部署与 Access](docs/guides/deployment.md)、[服务额度和条款核实](docs/guides/service-verification.md)、[MCP 配置与图片传输](docs/guides/mcp-setup.md)。

`main` 保留关闭外部路由的配置，`demo` 用于已授权内容的公开 PoC，预览路由保持关闭。现有 Cloudflare Workers Builds 连接 `demo` 分支，推送后检查测试与构建结果，并回读 `/release.json`；不要仅凭推送成功判断已上线。需要手动部署时，在干净的 `demo` 工作区运行 `npm run deploy`。

公开演示无需 Access。未经公开授权的未来资产不要进入本公开仓库或站点；若重新建立私有环境，待整个 hostname 的 Access 实测通过后再发布。免费不等于无需账号，Zero Trust Free 开通可能要求支付资料。官方可保护生产/预览/版本域名，不代表本账号已经配置。

日常 Agent 完成 GitHub MCP 登录后使用只读工具；公开仓库无需额外 Contents Read-only 凭证即可读取，但 MCP 连接自身仍需认证。Token 不放入前端。小图片在官方 MCP 中可能返回 embedded resource，需要目标客户端真实解码验证；否则使用相同 commit 的公开原始文件 + 图像读取。Figma 连接必须有实际节点写入能力。

## 当前交付与验证

2026-12-14 统一 MCP 工作入口：20 项测试、索引校验、类型检查及生产构建通过。浏览器在 375 / 768 / 1024 / 1440px 完成回归，验证统一导航层级，接入、导入与应用页的 GitHub 链接复制和失败回退。外部客户端的新接入、意图分流及执行效果尚未端到端验收；线上版本以 `release.json` 回读为准。

Flicker 源稿转录、目录、原图指纹及规范页面曾于 2026-12-09 验证。历史公开 PoC 与 GitHub MCP 读取记录见[验证记录](docs/guides/test-results.md)；线上内容以 `/release.json` 对应提交为准。

公开地址用于 PoC 演示，预览路由关闭。Access 尚未开通或线上验证；当前仓库公开，未经公开发布授权的未来资产不得提交。Figma 端到端验证仍待目标客户端及测试文件。 [公开 PoC](https://design-standard-hub.standard-demo.workers.dev/)

## v0.5.0 本地改版

设计规范、模块 & 模块变体两个独立入口。旧全局 Design Standard 和共性候选移除；大模块默认折叠。规范按来源命名、可跨包使用，展示九类完整参数。Flicker 与三份 Onboarding 变体均为 draft。Flicker 已随 `main` 与 `demo` 提交；线上自动部署待回读，尚未组合到 Figma 做端到端验证。
