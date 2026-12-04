# Design Standard Hub

跨 App 的设计规范中心：统一布局、对齐、比例与层级，默认继承原 App 配色和字体，保留业务功能。输入已开发 App 截图，经只读 GitHub MCP 获取规范，由现有 Figma MCP 输出可编辑设计稿；不修改 App 代码。

技术：VitePress / Vue 3 / TypeScript；GitHub 私有仓库；Cloudflare Workers Static Assets Free + Access Free。**首版六个 Variant 都是非敏感 draft 示例，不是设计师已批准规范。**

请 Agent 整理、导入或修订规范时，从[规范导入 Instructions](IMPORT_INSTRUCTIONS.md) 开始。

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
| `docs/standard/` | 顶层 Design Standard：布局、间距、对齐、比例、文字、反例、Figma 交付 |
| `docs/modules/{onboarding,chat}/variant-{a,b,c}/` | 六个完整布局示例及 Markdown 规范 |
| `docs/public/references/` | 同源参考图、非敏感 PNG canary |
| `docs/templates/variant-template.md` | 新 Variant 模板与发布字段 |
| `skills/design-system-extractor/SKILL.md` | 设计师标准图提取为规范草稿 |
| `docs/guides/ui-agent.md` | 固定版本、匹配 Variant、视觉继承与 Figma 交付指引 |
| `docs/catalog.json` | 从 frontmatter 生成并提交的检索索引 |
| `docs/.vitepress/theme/` | Dashboard、模块/Variant 卡片、图片预览、Markdown 与搜索 |
| `scripts/` | 结构校验、索引、构建版本、发布与 Access 验收 |
| `tests/` | 结构/版本/不安全引用/访问门槛回归验证 |

不做 UI Checker、独立 Canvas、数据库、自建 MCP 或付费服务。

## 新增与维护

复制 Variant 模板，加入真实授权参考图，保持 draft；运行 `npm run catalog`，随 Markdown、图片一起审阅提交。没有实际设计师批准记录不得设 published。`npm run build` 遇到过期 catalog 会失败，不自动掩盖差异。结构校验不判断设计正确性。

## 版本一致

提交的 catalog 带确定性 `contentRevision`；构建生成 `/release.json`，带完整 Git commit 和 dirty 状态。Dashboard 展示两者，GitHub MCP 必须读取同 commit。`npm run deploy` 拒绝脏工作区；GitHub 编辑入口指向 main，用于下一版，与当前已部署版区分。

## 免费部署与 MCP

本分支 `demo` 用于公开演示。Cloudflare Workers Builds 收到推送后运行测试、类型检查与部署。发布后打开 [线上版本清单](https://design-standard-hub.standard-demo.workers.dev/release.json)，核对 `commit` 与本次推送一致。

从 `main` 同步页面功能或说明时，只带入确认可以公开的变更。真实规范与业务截图留在私有工作分支，`demo` 只包含可公开的演示内容。

详见 [部署与 Access](docs/guides/deployment.md)、[服务额度和条款核实](docs/guides/service-verification.md)、[MCP 配置与私有图片传输](docs/guides/mcp-setup.md)。

默认关闭生产和预览外部路由；先用非敏感样例实测整个 hostname 的 Access，再发布真实资产。免费不等于无需账号，Zero Trust Free 开通可能要求支付资料。官方可保护生产/预览/版本域名，不代表本账号已经配置。

日常 Agent 使用仅本仓库 Contents Read-only 凭证 + 官方 MCP 只读工具。私有图片不放 Token 到前端，不公开仓库。小图片在官方 MCP 中可能返回 embedded resource，需要目标客户端真实解码验证；否则使用相同 commit 的本地鉴权 checkout + 图像读取。Figma 连接必须有实际节点写入能力。

## 当前交付与验证

本地 8 项测试、类型检查、生产构建和四宽度浏览器验证通过；官方 GitHub MCP 已按同一 SHA 读取私有 catalog 与 PNG，并完成本地图像解码。具体结果见 [验证记录](docs/guides/test-results.md)。

当前生产地址承载公开样例，预览路由关闭。Access 尚未开通或线上验证，正式素材留在私有环境。Figma 端到端验证仍待目标客户端及测试文件。 [公开样例](https://design-standard-hub.standard-demo.workers.dev/)
