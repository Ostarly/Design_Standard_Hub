# 免费部署与私有访问

方案：GitHub 私有仓库 + Workers Static Assets Free + Zero Trust Access Free。当前路由配置 `workers_dev: false`、`preview_urls: false`，不会因为一次上传就主动开放默认地址。未配置自定义域名、未使用数据库、没有自建 MCP 或自写鉴权 Worker。

## 账号准备

1. 登录 Cloudflare，确认 Workers Free；进入 Zero Trust 创建组织，选择 Free，核对 50 席位上限和当前账单。支付资料若被要求，由账号持有人完成。本次实际开通页除了 $0 基础费，还包含超出免费额度可扣费的授权；因此不能承诺“绑卡后任何操作都不会收费”。账号持有人未同意时停止，不提交开通。
2. 记录 Zero Trust team name，确定允许访问的本人/同事邮箱或已有身份组。不要使用 Everyone、Bypass 或允许整个不受控域。只有登录入口，没有允许名单，不构成访问保护。
3. 在本地运行 `npx wrangler login` 完成浏览器授权，再 `npx wrangler whoami` 回读账号。不要把 Token 写入仓库或前端。

## 首次只发布非敏感 canary

当前仓库只有公开可接受的合成示例和一个非敏感 PNG canary；没有真实业务截图。首次部署保持这个条件。

```sh
npm ci
npm run validate
npm test
npm run typecheck
npm run deploy
```

`deploy` 要求已提交且工作区干净，然后重新构建并运行 Wrangler。首次上传保持两个外部路由开关为 false；在 Worker 的 Settings / Domains & Routes 中确认没有遗留自定义域名、路由或其他公开入口。

## 配置 Access 后再开放地址

优先使用当前官方的 **Worker 级 Access**：Workers & Pages → 本 Worker → Access → Protect this Worker behind Access → **All traffic** → 明确允许身份 → Apply Access。它按 Worker 关联生产、预览、默认域名、自定义域名和路由，比只保护单个 hostname 更完整。不要改动账号中其他 Worker 的规则。

如果当前账号尚未提供 Worker 级集成，可按官方自托管应用保护 `design-standard-hub.<account-subdomain>.workers.dev` 的整个 hostname，并分别补齐所有其他入口。需要设置路径时覆盖全部路径，不能只选 `/standard/*`。[当前官方配置路径](https://developers.cloudflare.com/workers/configuration/cloudflare-access/)。官方也明确 Static Assets 仍受 Access 保护；这里不通过自写 Worker 检查绕过静态资产路由。

添加明确 Allow 身份规则，无 Bypass。保存后重新打开应用，回读 hostname、路径、策略和允许身份。管理面显示成功仍不算验收通过。

仅在保护已配置并回读后，将 `wrangler.jsonc` 的 `workers_dev` 改为 true（`preview_urls` 仍保持 false），审阅并提交后重新部署。设置必须写入仓库，避免下一次部署覆盖面板配置。尚未完成真实访问测试时继续只使用 canary 样例。

预览暂不开放。以后需要预览时，对版本 URL、别名 Preview、部署 URL 的实际 hostname 都配置 Access；可使用官方账户级预览保护，也可显式保护每个 hostname。不要未经核实假定通配符覆盖所有形态。旧版本地址和未来新版本也要纳入，不能只测当前 main。自定义域名若另加，同样单独配置和验证。

## 访问控制验收（发布真实资产的门槛）

先用有权限的浏览器登录，取得当前应用有效 `CF_Authorization` 会话，仅在本地进程环境使用，不粘贴到聊天、提交或日志。脚本读取以下会话环境变量：

```sh
# ACCESS_TEAM: Zero Trust team name
# CF_ACCESS_COOKIE: 当前应用的会话值（通过安全输入设置）
npm run probe:access -- https://design-standard-hub.ACCOUNT.workers.dev
```

脚本先验证授权响应和本地部署产物的内容 hash，再验证匿名和无效 Cookie 都跳往**指定 Access team 登录页**。覆盖构建目录所有可访问 HTML、同源图片、PNG canary、catalog、release、JS/CSS、本地搜索 chunk 及 clean URL；普通 403、404、WAF 挑战或首页 302 不会冒充通过。先授权再匿名也会检查暖缓存是否泄露。脚本不会输出 Cookie。

启用的每个生产、版本、别名、预览和部署地址分别运行；多个 origin 可依次传入，但跨应用会话需分别获取。默认关闭的入口在面板和匿名请求两侧确认不可访问，记录 URL/开关/状态；脚本不把“关闭”冒充“Access 已保护”。

人工补充：未允许的真实账号登录后仍被拒绝；允许账号可以完整浏览、搜索、放大图片；退出并清理 Cookie 后复测直链。修改/撤销策略后回读并重测。记录时间、commit、域名、应用 ID、规则摘要、匿名/无效/未允许/允许四类身份和每种资源结果。未实际检查的未来 hostname 不在已验证范围。

全部通过后才允许上传真实资产；首次上传真实资产后再次核对 URL 覆盖与版本，不以演示通过代替真实发布证据。`noindex` 与 `_headers` 只是浏览/缓存辅助，不能代替 Access。

## GitHub 原生自动构建

本地首发和 Access 验证通过后，可在 Cloudflare 连接 GitHub App，仅授权这个私有仓库，生产分支 main：

| 设置 | 值 |
| --- | --- |
| Root directory | 仓库根目录 |
| Build command | `npm ci && npm run validate && npm test && npm run typecheck && npm run build` |
| Deploy command | `npx wrangler deploy` |
| Non-production builds | 首批关闭；仅在预览 Access 覆盖通过后开放 |

原生构建 checkout 必须是干净工作区。发布后检查 `/release.json` 的 `dirty` 为 false、commit 与 Cloudflare 构建提交一致；再与 GitHub 同 SHA 的 catalog 核对。若平台构建引入来源文件变化，修复构建配置，不绕过版本检查。这里没有 GitHub Actions 工作流和额外计费组件；免费额度耗尽时停止构建，不自动升级。

## 回滚

在 Cloudflare 选择已上传版本回滚后重测 Access，读取回滚后的 `/release.json`，Agent 使用该 commit。任何公开旁路、身份绕过、版本不一致或无法确认的访问结果，都停止真实资产发布并先修复。账号未授权时交付代码与步骤，不能声称已部署。

官方来源与额度见[服务核实记录](/guides/service-verification)。
