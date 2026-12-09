# Design Standard Hub · 快速接入

目标：用 GitHub 官方远程 MCP 读到一份规范正文。先完成连接验证，网站版本核对、图片解码和 Figma 应用在后续任务中进行。本任务只允许必要的本地接入检查与配置，不授权修改规范、提交、部署或创建设计稿。

## 1. 复用现有连接

仓库：`Ostarly/Design_Standard_Hub`（公开）。远程 MCP：`https://api.githubcopilot.com/mcp/`。

先查看现有 GitHub MCP 是否已有 `get_file_contents` 并尝试读取 `docs/catalog.json`。成功就复用，不重复安装。只有 GitHub App/connector 时，若其工具支持指定 commit，可先验证规范读取并如实报告通道名称；它不等于已配置独立 GitHub HTTP MCP。用户明确要求 HTTP MCP 时继续下面配置。

只检查相关服务和安全字段，不输出完整配置、密钥或 Token。不把 GitHub 网页登录、`gh` 登录、App 连接当作 MCP 已认证。

## 2. 没有连接时，按宿主配置

### Codex

按 GitHub 官方 Codex 远程安装指引，默认使用用户自己的 PAT。不要仅因 Codex 支持 OAuth 就运行 GitHub OAuth 登录。

在当前宿主实际使用的 `config.toml` 中新增下列条目；保留其他配置。若同名服务已存在，先复用或检查差异，不覆盖。桌面客户端与 PATH 中 CLI 版本可能不同，优先通过当前客户端的 MCP 设置编辑；需要 CLI 时只核对当前宿主使用的版本及 `mcp add --help`，不轮流试多个可执行文件。

```toml
[mcp_servers.github-standard-hub]
url = "https://api.githubcopilot.com/mcp/"
bearer_token_env_var = "GITHUB_MCP_TOKEN"
enabled_tools = ["get_file_contents"]

[mcp_servers.github-standard-hub.http_headers]
X-MCP-Readonly = "true"
X-MCP-Tools = "get_file_contents"
```

这是 Codex 的 TOML 格式，不添加其他客户端的 `type` 或 `transport` 字段。`enabled_tools` 是客户端允许列表，Header 进一步收窄服务端工具。配置保存不等于认证成功。

用户在本机安全机制中提供 `GITHUB_MCP_TOKEN`，且**启动当前 Codex 的进程必须能读到它**。在另一个终端里 export 或创建 `.env` 不代表已运行的桌面应用会继承。Token 不贴聊天、不写入仓库；不要自动读取 `gh` 或其他账号的凭据来填充。环境未就绪时，明确停在“等待本地凭据”，由用户完成后重启客户端再验证。

### 其他客户端

只使用该宿主支持的 HTTP/Streamable HTTP 配置格式，参数如下；不要照搬上面的 TOML：

- URL：`https://api.githubcopilot.com/mcp/`
- Header：`X-MCP-Readonly: true`、`X-MCP-Tools: get_file_contents`
- 认证：优先采用该客户端明确支持的 GitHub 授权；没有对应 OAuth 支持时，使用其安全凭据输入机制注入用户自己的 PAT。
- 有工具允许列表时，仅启用 `get_file_contents`。

宿主配置方式不明时，只查该宿主的一份官方安装说明。文档不可达或配置报错时，报告具体错误和缺少的一步；不要循环搜索、重复注册、切换宿主或安装 Docker。首次连通不需要 Docker、额外服务或付费订阅。

### PAT 权限

每人使用自己的凭据。仓库公开，普通读者无需被邀请；可创建 fine-grained PAT 的 Public repositories 只读访问凭据。Owner 需要限定仓库时可只选择本仓库，Contents 为 Read-only、Metadata 按 GitHub 默认。不要让普通用户去选择不属于自己的资源 Owner，也不要默认要求 classic PAT 的 `repo` 大权限。组织账号的审批和限制以 GitHub 实际提示为准。

本次不启用写连接。设计师导入/修订需另行具备仓库写权限和本次写入授权，不能共享管理员 Token。

## 3. 一次正文读取即完成基础接入验证

1. 用 MCP 读取 `docs/catalog.json`，首次可用 `ref: demo` 解析分支；核对当前工具实际参数名。如果返回已解析的完整 commit，保存为 SHA。没有完整 commit 时，通过该宿主已有的 GitHub 元数据能力获取 `demo` 的 commit；缺少此能力时请用户提供 SHA，不拿文件 blob SHA 代替。
2. 使用完整 SHA 作为工具的 `sha`，再次读取 catalog，按 `variants[].code` 定位 `O1-A`，在同 SHA 读取其 `path` 的完整 Markdown。工具报告 fallback 到默认分支则版本锁定失败。
3. 报告“GitHub MCP 正文读取成功”、所用通道、编号、名称和 SHA；如果还缺凭据、工具或正文，报告实际阻碍。通过网页/raw 或 App 读取只能报告其对应通道成功。

生产站：`https://design-standard-hub.standard-demo.workers.dev`。基础接入不请求该站，也不以 Cloudflare 可达性判断 MCP 认证。后续改图时按同 SHA 读取 `docs/guides/ui-agent.md`、选定设计规范、模块变体和参考图；再核对站点 `/release.json`。站点不可达时可使用明确锁定的仓库 SHA，声明“仓库版本，未核对网站”，不能声称与 Dashboard 一致。

图片必须实际解码并核对 catalog hash；Figma 必须具备节点写入和目标文件权限。这两项在实际应用规范前验收，不要求首次接入时完成。单纯配置成功不能声称能看图或能修改 Figma。

## 完成时只报告

- 连接：已复用 / 已配置待重启 / 等待本地凭据 / 失败原因。
- 正文：读取通道、是否成功、编号、版本、完整 commit。
- 后续：网站版本、图片、Figma 哪些尚未验证。

使用示例：“把上传的图片应用 Flicker + O1-A，输出可编辑 Figma 设计稿。”导入材料则按同 SHA 的 `skills/design-system-extractor/SKILL.md` 区分设计规范与模块规范。

官方依据：GitHub 的 Codex 安装说明：`github/github-mcp-server/docs/installation-guides/install-codex.md`、[Codex MCP 配置](https://developers.openai.com/codex/mcp/)。2026-12-09 核对；宿主不兼容时报告具体字段错误，不猜配置。
