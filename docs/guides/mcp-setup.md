# GitHub MCP 与 Figma 接入

角色如何映射到 GitHub Read / Write / Owner、首次连接和管理协作者的步骤见[MCP 接入与权限](/guides/access-control)。

## 官方只读 GitHub MCP

使用 GitHub 官方 MCP Server（`github/github-mcp-server`）。远程地址为 `https://api.githubcopilot.com/mcp/`。GitHub 网页连接、CLI 登录和 MCP 客户端分别管理鉴权。

Owner 或受支持的 Organization 成员可创建仅选中 `Ostarly/Design_Standard_Hub` 的 fine-grained PAT，并授予 **Contents: Read-only**（Metadata 按 GitHub 要求提供）。设计师写入需兼容的自身凭据与写权限。当前个人库协作者不支持 fine-grained PAT 场景，应验证宿主 OAuth 兼容性；classic PAT 的 repo 范围较大，使用前需评估。组织可能要求管理员批准或 SSO；凭证必须在密钥管理/客户端安全输入中提供，不写入仓库、浏览器、截图或 URL。`X-MCP-Readonly` 只收窄工具，无法替代凭证权限，也不能让 Token 所有者获得其 GitHub 账号本来没有的仓库权限。

仓库当前为私有仓库。个人仓库没有 Read 协作者：协作者本身具有写权限，独立只读角色需 Organization。打开公开 Dashboard 不会自动获得私有库访问权，只读 Token 也不能替代账号权限隔离。用户必须使用自己的 OAuth/PAT，不能共享 Owner Token。

以下为客户端无关的连接参数，外层配置需按宿主调整；`Authorization` 必须由宿主安全注入，并非可直接粘贴的 Token：

```json
{
  "url": "https://api.githubcopilot.com/mcp/",
  "headers": {
    "X-MCP-Readonly": "true",
    "X-MCP-Toolsets": "repos",
    "X-MCP-Tools": "get_file_contents"
  }
}
```

工具集参数是组合关系，不应声称上述配置一定仅暴露一个工具；若客户端支持精确允许列表，再仅允许 `get_file_contents`。OAuth 需要宿主支持并注册相应 OAuth/GitHub App；不是任意客户端都自动具备。PAT 可作为支持 HTTP MCP 与安全 Header 注入的宿主的替代路径。

官方本地服务替代路径（需已安装 Docker，**本项目不自动安装**）：

```sh
docker run -i --rm \
  -e GITHUB_PERSONAL_ACCESS_TOKEN \
  ghcr.io/github/github-mcp-server \
  --read-only --toolsets=repos --tools=get_file_contents
```

Token 从当前会话安全环境传递；固定验证过的镜像版本或 digest，避免长期使用浮动版本。远程或本地官方服务均不等同于自建 MCP。

## 设计师写连接

上面的配置为读取用途。修改规范时，使用自己的兼容凭据与真实仓库写权限，单独启用以下远程连接参数：

```json
{
  "url": "https://api.githubcopilot.com/mcp/",
  "headers": {
    "X-MCP-Toolsets": "repos"
  }
}
```

写连接不要带 `X-MCP-Readonly: true` 或只允许 `get_file_contents` 的工具列表。Authorization 仍由宿主安全注入；实际 `tools/list` 必须确认可用写工具。仅启用写工具不会提升 GitHub 权限，只有用户本次明确授权后才调用。当前未用外部设计师账号验证此连接，不能称为已通过权限验收。

## 锁定读取

```json
{
  "owner": "Ostarly",
  "repo": "Design_Standard_Hub",
  "path": "docs/catalog.json",
  "sha": "从 Dashboard release.json 获取的完整 commit SHA"
}
```

catalog 的 `variants[].path`、`preview.path` 均为仓库路径。每次调用固定同 SHA；若服务器提示回退默认分支则本次版本核对失败。不要把图片 blob SHA 传到 commit 参数。

## 私有图片传输

当前官方源码的 `get_file_contents` 对小于 1 MiB 的二进制文件返回带 MIME 和 blob 的 embedded resource，**并非保证返回顶层 ImageContent**；大文件可能只给资源链接和临时下载地址。不同远程版本和客户端行为还需实测。SVG 可能被识别为文本，所以线框示例用于 Dashboard，不用于证明多模态传输成功。

先用非敏感 `docs/public/references/access-canary.png` 验证：

1. 在目标 Agent 客户端读取同 commit 的 PNG，确认它收到 `resource.blob` / 可解析图片资源，MIME 正确且能实际显示给视觉模型。只返回文字路径、链接或 base64 文本不算通过。
2. 验证匿名不能读取私有 GitHub API 和 raw 路径。临时签名下载 URL 可能在短时间内具有持有即访问的能力，不能分享、记录在公开日志或作为永久索引。
3. 若宿主不支持 embedded image，使用已有本地鉴权 clone，在相同 commit 建立独立 checkout，使用本地图像读取工具打开 PNG/WebP/JPEG；核对 catalog 图片 hash。不得为兼容而公开私有库或搭建自定义 MCP。
4. 真实图片的来源授权、GitHub 仓库权限和 Agent 模型服务的数据政策都需满足组织要求。Access 保护 Dashboard 不会自动改变 GitHub 或 Figma 权限。

本项目未将任何 Token 注入前端；Dashboard 图片全部同源。

## 现有 Figma MCP

规范分发与设计执行分开：应用规范使用 GitHub MCP 只读连接，导入修订按需使用写连接；现有 Figma MCP 负责可编辑节点写入。接入前检查宿主实际工具清单和 Figma 文件权限；只提供截图/读取工具的连接不满足执行要求。任务需要修改 Figma 时遵守该连接当前使用指南，不创建新的 MCP 服务。

本次仓库建设没有收到 App 截图和目标 Figma 文件，因此不虚构 Figma 设计产物或整条链路已通过。具体本次验证结果见[验证记录](/guides/test-results)。

查阅依据为官方仓库 `github/github-mcp-server` 的 README、`docs/server-configuration.md` 和 `pkg/github/repositories.go`。核对日期为 2026-12-03。
