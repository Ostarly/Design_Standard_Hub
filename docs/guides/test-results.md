# 验证记录

本页记录首版实施的验证范围；本地构建不等于云端访问控制或完整 Figma 工作流通过。

## 本地结构、类型和构建

- `npm test`：8 项通过，覆盖索引确定性、版本指纹、缺图/不安全引用、审批约束、目录/属性模式/小节约束、Access 登录响应识别、必须有授权会话的验收门槛和授权重定向不会向其他域传送 Cookie。
- `npm run typecheck`：通过。
- `npm run build`：通过，六个 Variant 页面、参考图 SHA256、catalog 与 release 指纹一致。构建同时检查 Workers Free 文件数量/大小及禁止 source map。
- `wrangler deploy --dry-run`：通过，纯静态资产可打包。此项不是线上部署或鉴权测试。
- Extractor Skill 格式校验通过，并同步副本到用户指定的 Agent-Skills 目录。

## 浏览器交互

- 375 / 768 / 1024 / 1440px 四个宽度：没有横向溢出，六张预览均实际解码。
- 模块筛选、Tag 搜索、无结果、清空筛选、published 空列表：通过。
- Markdown 详情、图片放大、弹窗焦点、Escape 关闭、GitHub 编辑入口：通过。
- VitePress 全文搜索实际返回 Markdown 命中；Skill 正文从唯一源文件渲染：通过。
- 运行时异常：0。截图已实际查看，包括 375px 和 1440px。
- PNG canary 在浏览器实际解码为 64×64；后台标签页测试显式解码图片，并让原生弹窗键盘测试取得焦点，避免浏览器后台限制造成误报。
- 重现方式：启动 `npm run preview -- --port 4173`，在已有本地 Chrome 调试会话运行 `npm run test:browser`。默认调试端口 9222，可用 `CHROME_DEBUG_ORIGIN` 或 `CHROME_DEBUG_WS` 指定；不会安装或启动浏览器。证据写入忽略目录 `work/qa/`。

## GitHub 与官方 MCP

- GitHub CLI 和已连接 GitHub 插件可识别当前账号。
- 目标仓库 `Ostarly/Design_Standard_Hub` 已回读确认 private，初始为空。
- 已连接官方远程 `https://api.githubcopilot.com/mcp/` 并完成 initialize 和 tools/list；只读设置下提供 13 个工具，未宣告写入工具，包含 get_file_contents。
- 本次验证使用当前已有会话凭证且仅在进程内传递；没有把它配置到 Dashboard。日常使用仍应配置仅该仓库 Contents Read-only 的独立凭证。
- 私有仓库同一完整 commit SHA 下，官方 MCP 返回 catalog 文本和 150 字节 PNG embedded resource。已对比该 commit 的完整 catalog 以及图片二进制，两者完全一致，resource URI 也含指定 SHA，没有使用浮动 main。
- PNG SHA256 为 `a173d7f4230e2280ec1d7667b1c4044f6ed89712d966aed81aa4d8af6231b2a1`。已从官方 MCP 返回的 blob 解码并用本地图像工具打开，确认 64×64 非敏感图案可显示。实际目标 UI Agent 的 embedded resource 自动多模态解码仍需单独验证；这次本地解码不冒充该客户端已兼容。
- 匿名 raw 图片直链返回 404；匿名 GitHub API 探测返回 403，可能含限流因素，不能单独作为权限隔离通过的证据。仓库 private 状态已通过已鉴权 API 回读。

## Cloudflare 与 Access

- Wrangler 4.170.0 本地可运行。
- Wrangler OAuth 已授权，凭证由系统钥匙串加密保护；仅申请账号读取和 Worker 脚本/路由所需范围，没有申请计费或数据库权限。
- 已上传首版非敏感样例；Wrangler 返回 `No targets deployed`，没有开放生产或预览 URL。
- Zero Trust Free 结账页实际要求支付资料及超额计费授权；用户明确选择暂不开通，因此停止开户和 Access 配置，路由保持关闭。
- Access 的生产、预览、版本、图片、索引及身份矩阵均未线上验证，不能声称已经实现云端私有访问验收。
- 当前仅包含非敏感 draft，禁止在访问控制通过前发布真实资产。

## Figma 端到端

工具清单中可发现官方 Figma 写入工具，但账号连接探测未确认成功。未收到 App 实际截图和目标 Figma 文件，未执行设计写入及可编辑稿验收。此项不属于“本地网站构建成功”的证明范围。
