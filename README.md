# Design Standard Hub

跨 App 的设计规范中心：选择可跨包复用的设计规范，再组合模块变体；应用选定视觉语言，保留目标 App 业务功能。输入已开发 App 截图，经只读 GitHub MCP 获取规范，由现有 Figma MCP 输出可编辑设计稿；不修改 App 代码。

技术：VitePress / Vue 3 / TypeScript；公开 GitHub 仓库；Cloudflare Workers Static Assets Free。**v0.3.0 收录 Onboarding 登录页 A、名称页 A 和照片页 A 的用户参考图与提取草稿。生成的示例已移除；用户已授权本次将三张参考图和规范部署至公开 PoC，均保持 draft。Access 尚未开通。**

请 Agent 整理、导入或修订规范时，从[规范导入 Instructions](IMPORT_INSTRUCTIONS.md) 开始。网页正文和可下载的 Extractor Skill 共用 `skills/design-system-extractor/SKILL.md`，只维护一套执行规则。

规范仓库现已公开。普通用户完成 GitHub MCP 登录后可读取公开仓库，无需仓库邀请；设计师修改仍需仓库写权限，管理员为 Owner。网页继续保持静态，不承担注册或角色判断；连接与写权限设置见 [MCP 接入与权限](docs/guides/access-control.md)。

首次连接可在接入页直接复制完整 Markdown 指引发给 Agent，由它在用户本地检查连接、配置官方 MCP 并引导授权；网页只保留基础接入与权限说明。

## 按编号使用规范

O1-A = Onboarding 登录页 Variant A，O2-A = 名称页 A，O3-A = 照片页 A。加载 UI Agent Instructions 后，可说「把上传的图片应用〈已收录的设计规范名称〉 + O1-A，输出可编辑 Figma 稿」。仍支持名称；编号固定，版本独立，当前三项均为 draft。详见[编号规则](docs/guides/contribution.md#规范编号)。v0.4.0 支持编号，公开站版本以 release.json 为准。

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
| `docs/designs/` | 可跨包复用的设计规范，详情完整展示九类参数；目前尚未导入完整规范 |
| `docs/modules/` | 顶级方案、子模块及其 Markdown 规范，子模块跟随顶级 Variant 的字母 |
| `docs/public/references/` | 同源参考图、非敏感 PNG canary |
| `docs/templates/` | 设计规范与 Variant 模板、发布字段 |
| `skills/design-system-extractor/SKILL.md` | 设计师标准图提取为规范草稿 |
| `docs/guides/ui-agent.md` | 固定版本、组合设计规范与 Variant与 Figma 交付指引 |
| `docs/catalog.json` | 从 frontmatter 生成并提交的检索索引 |
| `docs/.vitepress/theme/` | Dashboard、模块/Variant 卡片、图片预览、Markdown 与搜索 |
| `scripts/` | 结构校验、索引、构建版本、发布与 Access 验收 |
| `tests/` | 结构/版本/不安全引用/访问门槛回归验证 |

不做 UI Checker、独立 Canvas、数据库、自建 MCP 或付费服务。

## 新增与维护

复制 Variant 模板，加入真实授权参考图，保持 draft；运行 `npm run catalog`，随 Markdown、图片一起审阅提交。没有实际设计师批准记录不得设 published。`npm run build` 遇到过期 catalog 会失败，不自动掩盖差异。结构校验不判断设计正确性。

## 版本一致

提交的 catalog 带确定性 `contentRevision`；构建生成 `/release.json`，带完整 Git commit 和 dirty 状态。Dashboard 展示版本信息，GitHub MCP 必须读取同一 commit。`npm run deploy` 要求工作区干净。

## 免费部署与 MCP

详见 [部署与 Access](docs/guides/deployment.md)、[服务额度和条款核实](docs/guides/service-verification.md)、[MCP 配置与图片传输](docs/guides/mcp-setup.md)。

`main` 保留关闭外部路由的配置，`demo` 用于已授权内容的公开 PoC，预览路由保持关闭。现有 Cloudflare Workers Builds 连接 `demo` 分支，推送后检查测试与构建结果，并回读 `/release.json`；不要仅凭推送成功判断已上线。需要手动部署时，在干净的 `demo` 工作区运行 `npm run deploy`。

公开演示无需 Access。未经公开授权的未来资产不要进入本公开仓库或站点；若重新建立私有环境，待整个 hostname 的 Access 实测通过后再发布。免费不等于无需账号，Zero Trust Free 开通可能要求支付资料。官方可保护生产/预览/版本域名，不代表本账号已经配置。

日常 Agent 完成 GitHub MCP 登录后使用只读工具；公开仓库无需额外 Contents Read-only 凭证即可读取，但 MCP 连接自身仍需认证。Token 不放入前端。小图片在官方 MCP 中可能返回 embedded resource，需要目标客户端真实解码验证；否则使用相同 commit 的公开原始文件 + 图像读取。Figma 连接必须有实际节点写入能力。

## 当前交付与验证

本地 v0.4.0：16 项测试、索引校验、类型检查和生产构建通过，新增编号搜索及显示的四宽度浏览器回归通过；该版本按本次授权进入提交与部署流程，最终上线状态以线上 release.json 及发布验收为准。历史 v0.3.0：2026-12-08 本地及公开 PoC 的 375 / 768 / 1024 / 1440px 浏览器套件通过，覆盖三个 Variant、搜索筛选、原图解码、详情和图片放大，页面运行错误为 0。线上 release、catalog、参考图指纹及 Skill 下载与仓库一致。首版官方 GitHub MCP 曾按同一 SHA 读取私有 catalog 与 PNG，并完成本地图像解码；本次未复测该连接。具体结果见 [验证记录](docs/guides/test-results.md)。

公开地址用于 PoC 演示，预览路由关闭。Access 尚未开通或线上验证；当前仓库公开，未经公开发布授权的未来资产不得提交。Figma 端到端验证仍待目标客户端及测试文件。 [公开 PoC](https://design-standard-hub.standard-demo.workers.dev/)

## v0.5.0 本地改版

设计规范、模块 & 模块变体两个独立入口。旧全局 Design Standard 和共性候选移除；大模块默认折叠。规范展示九类完整参数，按来源包命名但可跨包使用。目前完整规范为 0 套，三份变体保持 draft，不从截图虚构视觉参数。新组合流程见 UI Agent Instructions。尚未提交、推送或部署。
