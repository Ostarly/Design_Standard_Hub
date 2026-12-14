# Design Standard Hub · 快速接入

目标：用 GitHub 官方远程 MCP 读到一份规范正文。先完成连接验证，网站版本核对、图片解码和 Figma 应用在后续任务中进行。本任务只允许必要的本地接入检查与配置，不授权修改规范、提交、部署或创建设计稿。

## 0. 首次选择使用角色

首次配置先问用户：“你希望以普通用户还是设计师身份使用？”用户已明确选择时直接沿用，不重复询问。选择仅作为本地使用偏好，不是权限凭证，也无需在网站注册。

| 使用角色 | 本次配置与能力 | GitHub 实际权限 |
| --- | --- | --- |
| 普通用户 | 配置只读连接，浏览、按编号读取并让 Agent 应用规范 | 公开仓库读取无需邀请，MCP 仍需本人认证 |
| 设计师 | 配置读取连接；需要导入并上线时，按导入指引准备本地仓库与运行环境，使用本人 Git 认证提交；仅在需要 MCP 远程写文件时配置独立写连接 | 必须有本仓库写权限；未获得时提示联系 Owner 授权，不声称已具备设计师写入能力 |
| 管理员 | 包含读取、规范维护及仓库管理能力 | 当前个人仓库的 Owner `Ostarly`；仅在核验登录账号与 Owner 身份后默认识别为管理员，不能靠自选获得 |

未能核验身份时保留用户选择的使用偏好，管理权限标为未验证。选设计师不自动修改仓库权限；选普通用户不撤销 GitHub 账号已有权限，只将本连接收窄为只读。每次写入仍需用户授权，升格必须有真实审核人、日期与证据。

## 1. 复用现有连接

仓库：`Ostarly/Design_Standard_Hub`（公开）。远程 MCP：`https://api.githubcopilot.com/mcp/`。

先查看现有 GitHub MCP 是否已有 `get_file_contents` 并尝试读取 `docs/catalog.json`。成功就复用，不重复安装。只有 GitHub App/connector 时，若其工具支持指定 commit，可先验证规范读取并如实报告通道名称；它不等于已配置独立 GitHub HTTP MCP。用户明确要求 HTTP MCP 时继续下面配置。

只检查相关服务和安全字段，不输出完整配置、密钥或 Token。不把 GitHub 网页登录、`gh` 登录、App 连接当作 MCP 已认证。

## 2. 没有连接时，按宿主配置

### Codex

Codex 远程连接需要可用的 Bearer 凭据。先复用已有 MCP；否则优先提供复用本人 `gh` 凭据的选项，无需一律新建 fine-grained PAT。不要仅因 Codex 支持 OAuth 就运行 GitHub OAuth 登录。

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

### 优先复用本人 gh 凭据

1. 如果 `gh` 已安装，先用 `gh api --hostname github.com user --jq .login` 核对当前有效账号，仅显示登录名；不要运行会显示 Token 的命令。账号与 GitHub App 身份分别核验，不能默认一致。
2. 询问用户是否复用这个账号的 `gh` 凭据；用户已明确指定复用时直接执行，不再要求创建 PAT。存在多个账号或账号不符时，让用户指定目标账号，不自行借用其他账号或共享 Owner 凭据。
3. 获准后，通过 `gh auth token --hostname github.com` 获取凭据，**输出仅在本地进程中捕获到 `GITHUB_MCP_TOKEN`，禁止作为单独工具输出显示**。多账号时使用已确认的 `--user`；若存在 `GH_TOKEN` / `GITHUB_TOKEN` 环境覆盖，先核对实际有效身份，不根据账户标签推断。关闭命令追踪，不输出环境、Token、凭据文件或包含真实 Token 的启动参数。获取失败或为空时停止启动并说明原因，不自动改用另一个账号。
4. 先确认用户实际使用的应用及启动方式，再让新进程继承该环境变量；不要固定使用 `/Applications/ChatGPT.app` 或猜测 Codex 可执行文件路径。如需退出客户端，让用户保存并退出；不要替用户强制退出正在工作的应用。在同一终端启动经核实的应用后，可清除该终端的变量；MCP 仍需实际读取正文验证认证成功。

**启动当前宿主的进程必须能读到 `GITHUB_MCP_TOKEN`**。另一个终端 export、创建 `.env` 或只刷新网页，不代表已运行的桌面应用会继承。没有可靠启动方式时报告这一步的缺口，不把“已有 gh 登录”视为 MCP 已认证。

只有没有可用 `gh` 登录、用户不愿复用、或该凭据经实际 MCP 调用证实不兼容时，再引导通过本机安全输入提供本人 PAT。先排查网络、宿主环境继承与具体认证错误，不把超时直接归因于 Token 无效。Token 不贴聊天、不写入配置正文或仓库。

### 其他客户端

只使用该宿主支持的 HTTP/Streamable HTTP 配置格式，参数如下；不要照搬上面的 TOML：

- URL：`https://api.githubcopilot.com/mcp/`
- Header：`X-MCP-Readonly: true`、`X-MCP-Tools: get_file_contents`
- 认证：优先采用该客户端明确支持的 GitHub 授权；没有对应 OAuth 支持时，使用其安全凭据输入机制注入用户自己的 PAT。
- 有工具允许列表时，仅启用 `get_file_contents`。

宿主配置方式不明时，只查该宿主的一份官方安装说明。文档不可达或配置报错时，报告具体错误和缺少的一步；不要循环搜索、重复注册、切换宿主或安装 Docker。首次连通不需要 Docker、额外服务或付费订阅。

### 需要新建 PAT 时的权限

复用 `gh` Token 不改变它原本的权限；MCP 只读 Header 和工具限制仅限制本连接，不会缩小凭据本身的权限范围。若用户希望独立、可单独撤销的更小权限凭据，可选择新建 fine-grained PAT。

每人使用自己的凭据。仓库公开，普通读者无需被邀请；可创建 fine-grained PAT 的 Public repositories 只读访问凭据。Owner 需要限定仓库时可只选择本仓库，Contents 为 Read-only、Metadata 按 GitHub 默认。不要让普通用户去选择不属于自己的资源 Owner，也不要默认要求 classic PAT 的 `repo` 大权限。组织账号的审批和限制以 GitHub 实际提示为准。

普通用户只配置上面的只读连接。设计师或管理员明确要求配置写能力时，在验证真实仓库写权限后新增独立写连接：复用官方 URL，使用本人的兼容写入凭据，去掉 `X-MCP-Readonly` 和只允许 `get_file_contents` 的限制；按同版本 `docs/guides/mcp-setup.md` 的“设计师写连接”说明配置，实际检查写工具。只读连接继续保留。没有写权限或写工具时报告缺口，不尝试绕过，不共享管理员 Token。配置写连接不授权直接修改规范。

## 3. 一次正文读取即完成基础接入验证

1. 用 MCP 读取 `docs/catalog.json`，首次可用 `ref: demo` 解析分支；核对当前工具实际参数名。如果返回已解析的完整 commit，保存为 SHA。没有完整 commit 时，通过该宿主已有的 GitHub 元数据能力获取 `demo` 的 commit；缺少此能力时请用户提供 SHA，不拿文件 blob SHA 代替。
2. 使用完整 SHA 作为工具的 `sha`，再次读取 catalog，按 `variants[].code` 定位 `O1-A`，在同 SHA 读取其 `path` 的完整 Markdown。工具报告 fallback 到默认分支则版本锁定失败。
3. 通过同一 MCP 在同 SHA 读取 `docs/guides/agent-router.md`（catalog 的 `agentWorkflow.path`），作为后续任务入口。检查其中的导入、应用、查阅与澄清流程；详细 Skill 按任务加载，不要求首次全部读取。旧版本没有该文件时报告“正文已连通，路由指引尚未加载”，不假定已接入全部流程。
4. 报告“GitHub MCP 正文读取成功”、所用通道、编号、名称和 SHA，以及路由指引是否已读取；如果还缺凭据、工具或正文，报告实际阻碍。通过网页/raw 或 App 读取只能报告其对应通道成功。

生产站：`https://design-standard-hub.standard-demo.workers.dev`。基础接入不请求该站，也不以 Cloudflare 可达性判断 MCP 认证。后续改图时按同 SHA 读取 `docs/guides/ui-agent.md`、选定设计规范、模块变体和参考图；再核对站点 `/release.json`。站点不可达时可使用明确锁定的仓库 SHA，声明“仓库版本，未核对网站”，不能声称与 Dashboard 一致。

图片必须实际解码并核对 catalog hash；Figma 必须具备节点写入和目标文件权限。这两项在实际应用规范前验收，不要求首次接入时完成。单纯配置成功不能声称能看图或能修改 Figma。

## 4. 设计师导入并上线前的准备

前面验证的是读取能力。普通用户到此即可；设计师若要导入并上线，还要按同 SHA 的 `skills/design-system-extractor/SKILL.md` 中「设计师首次准备导入与发布工作区」核验本人仓库写权限、本地文件与命令执行能力，并复用或首次 clone 仓库、准备 Node.js 和项目依赖。先落实这些条件，再开始大量提取；仅选择角色或配置只读 MCP 不代表可以发布。

本地 Git 可直接提交发布，不必额外配置 MCP 写连接；只提供 MCP 写工具而不能运行项目检查时，也不能声称入库已验收。Cloudflare 由现有 `demo` 分支自动部署，设计师无需 Cloudflare 账号或部署 Token。当前仅接入任务不执行规范提交；用户已授权导入发布时继续对应流程。

## 完成时只报告

- 角色：用户选择的使用角色、实际权限是否验证、是否仍需 Owner 授权。
- 连接：已复用 / 已配置待重启 / 等待本地凭据 / 失败原因；凭据来自获准复用的本人 gh 或单独 PAT，不展示凭据值。
- 正文：读取通道、是否成功、编号、版本、完整 commit。
- 工作入口：路由指引已读取 / 缺哪一步。接入不自动执行导入、改图或发布；后续按用户意图加载对应流程，新会话按需重新读取。
- 后续：网站版本、图片、Figma 哪些尚未验证。
- 设计师发布准备：本地工作区、运行环境和实际仓库写权限是否就绪；尚未准备时明确不能仅凭读取成功宣称可发布。

使用示例：“把上传的图片应用 Flicker + O1-A，输出可编辑 Figma 设计稿。”导入材料时，在同 SHA 的 catalog 查 `importSkills`：设计规范选择 `import-design-standard`，模块与变体选择 `import-module-variant`，读取条目的 `path`、`sharedRules` 和 `template` 后执行。旧版本没有该索引时使用该版本的 `skills/design-system-extractor/SKILL.md`，不能假定新 Skill 已发布。MCP 负责读取说明，不会自动安装 Skill 或授予写权限。

导入开始时先给选项询问本次类型；模块再询问多张分别导入或提取模块共性。分别导入先给大模块和逐图小模块归属、建议名称与 Variant，等待用户审阅修改后再详细提取；本次已经明确的答案不重复询问。

凭据获取依据：`gh auth token` 官方手册（`https://cli.github.com/manual/gh_auth_token`）。

官方依据：GitHub 的 Codex 安装说明：`github/github-mcp-server/docs/installation-guides/install-codex.md`、[Codex MCP 配置](https://developers.openai.com/codex/mcp/)。2026-12-09 核对；宿主不兼容时报告具体字段错误，不猜配置。
