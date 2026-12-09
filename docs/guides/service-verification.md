# 官方服务核实记录

核对日期：**2026-12-03（Asia/Shanghai）**。以下区分官方文档能力和本账号实测；额度与条款将变化，开通时复核账单页面。

## 免费额度

| 服务 | 当前官方说明 | 本 MVP 的使用方式 |
| --- | --- | --- |
| GitHub Free | 支持公开仓库，部分协作/保护功能受限 | 当前规范仓库已公开，不用 GitHub Pages |
| Workers Static Assets | 静态请求免费且不限量，资产存储无额外费用 | 纯静态 VitePress，无自写 Worker 鉴权逻辑 |
| Workers Free | 动态请求 100,000/日，CPU 10ms/次 | 当前无动态 API；不能将动态额度理解为全部静态浏览上限 |
| Workers 资产限制 | Free 每版本 20,000 文件，单文件 25 MiB | 构建后检查这两个限制 |
| Workers Builds Free | 每月 3,000 构建分钟、1 个并发、每次 20 分钟 | 公开 GitHub 仓库接入后使用原生 Git 构建，无 GitHub Actions 配置 |
| Zero Trust / Access Free | 官方价格页显示 50 用户上限，日志最长 24 小时 | 小团队按允许身份访问，开通时回读实际套餐和可用席位 |

参考 GitHub Docs 的《GitHub's plans》，以及 Cloudflare 的[静态资产计费](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/)、[Workers 价格与 Access 用户上限](https://www.cloudflare.com/plans/)、[平台资产限制](https://developers.cloudflare.com/workers/platform/limits/)和 [Builds 额度](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/)。

## 条款与适用边界

Cloudflare 当前 [workers.dev 文档](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)将默认域名视为 Free 网站，并定位为个人/业余且非业务关键的项目。**推断/建议**：可将免费默认域名用于此次非关键内部 MVP 验证，不将其描述为公司关键基础设施的长期服务承诺。正式组织使用仍由账号持有人结合组织规则与条款判断；本次不购买域名或服务。

[Self-Serve Subscription Agreement](https://www.cloudflare.com/terms/) §2.6 允许 Cloudflare 终止免费服务，免费不等于永久保证；§2.2.1 包含额度、支付卡资料处理等限制；§2.5.4 要求有内容使用权。检查这些条款并不等于对任意商业使用作出法律保证。

[Zero Trust 开通文档](https://developers.cloudflare.com/cloudflare-one/setup/)说明 Free 组织开通仍可能要求支付资料，Free 基础费为零。本次账号的实际结账页显示 $0/month、50 用户，但同时要求支付方式和账单地址，并包含超额计费授权。**这不能解释成所有使用均保证零扣费。**用户已选择暂不开通，未填写支付资料、未提交计费授权；后续改用获授权内容的公开 PoC，生产路由由 `demo` 分支开放，预览保持关闭。AI 模型、Figma、既有 Agent 和人工成本不计入新增托管费用；本 Hub 没有开通新的付费服务。

## 私有访问能力与实际状态

官方 [Workers Access 文档](https://developers.cloudflare.com/workers/configuration/cloudflare-access/)提供 Worker 级 All traffic 保护，覆盖关联生产、预览和路由，并明确包含 Static Assets。也可按 hostname 单独保护；这种方式仅保护所配置的入口。GitHub 仓库可见性不会保护站点；仅保护一个生产 hostname 不代表其他 hostname 已覆盖。

配置覆盖整个 hostname，不限定文档子路径，才能让 HTML、图片、catalog、release、搜索和 JS/CSS 统一通过 Access。此为部署配置要求，**不是本次已通过的线上实测结果**。预览显式关闭；未来启用时先给版本/别名/部署地址配置保护并逐一验证。官方关于预览默认值的文档曾有差异，所以不依赖默认设置。[预览显式开关](https://developers.cloudflare.com/changelog/post/2025-09-17-update-preview-url-setting/)。

首版通过 Wrangler OAuth 上传非敏感样例时，`workers_dev` 与 `preview_urls` 均为 false；用户选择暂不开通 Zero Trust。后续按用户要求建立了 `demo` 分支公开 PoC，生产路由开放，预览仍关闭。2026-12-08 用户授权将本轮三张参考图和提取草稿部署到公开 PoC；这不等于 Access 已配置或通过验收。未经公开发布授权的未来资产不得进入公开仓库。验证步骤见[部署说明](/guides/deployment)。
