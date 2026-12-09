# 给 Agent 的本地接入指引

这是 Design Standard Hub 的首次接入任务。用户希望通过官方 GitHub MCP 读取规范、按编号应用设计，网页始终保持静态。本指引只授权与接入相关的本地检查和必要配置，不授权修改规范、推送仓库、迁移账号或生成额外设计稿。

## 先识别客户端

1. 检查当前 Agent 宿主、现有 MCP 工具和用户级/项目级配置；优先复用已连接的 GitHub MCP，不安装重复服务。不要打印任何现有密钥或整个配置文件。
2. 使用该宿主的官方文档或内置配置命令确定 HTTP MCP 配置方式，不能把一个客户端的配置直接套到另一个客户端。服务地址为 `https://api.githubcopilot.com/mcp/`。
3. 如需修改本地配置，先检查已有条目、保留其他服务并采用最小修改。涉及宿主要求的确认、账号授权、全局安装或重启时，按宿主规则处理。无法修改配置时给出该客户端的准确步骤，不能称为安装完成。

## 认证与权限

- 优先使用客户端支持的 GitHub OAuth；由用户在本地授权界面完成，不向聊天收集 Token。无 OAuth 时按宿主安全输入机制配置用户自己的兼容凭据。没有读取权限时不能借用管理员 Token。
- `Ostarly/Design_Standard_Hub` 当前为公开仓库。普通用户仍需完成本次 MCP 登录认证，但不需要仓库邀请即可读取；设计师修改需要 Owner 授予仓库写权限。只读连接设置不会把写权限授予任何账号。
- Owner 可使用限定仓库的 fine-grained PAT；需要写入的协作者必须拥有实际仓库写权限，并验证其客户端认证方式可用。classic PAT 授权范围较大，应让用户在本地明确选择，不能静默使用。
- 日常应用规范使用只读连接：Header `X-MCP-Readonly: true`；可启用 `X-MCP-Toolsets: repos`。`tools/list` 确认具有 `get_file_contents`，宿主若支持再收窄工具允许列表。这些设置只限制当前连接，不改变用户 GitHub 账号本身的权限。
- 本次默认不启用写连接。用户明确要导入/修订时才检查实际写权限、写工具和授权范围；升格还需真实审核人、日期、证据，不能用声明的“设计师”身份替代。
- 完整技术说明在同版本的 `docs/guides/mcp-setup.md`。不要擅自迁移 Organization、邀请用户或购买服务。

## 锁定版本并验证读取

生产站固定为 `https://design-standard-hub.standard-demo.workers.dev`。以下步骤不依赖本轮对话或本文件从哪里打开。

1. 读取生产站的 `/release.json`。生产版本要求 `dirty: false`、40 位 commit SHA；再用 GitHub MCP 在相同 SHA 读取 `docs/catalog.json`，比对 `libraryVersion` 和 `contentRevision`。
2. 网站与 GitHub 必须锁定同一 SHA；服务器提示回退默认分支时报告失败，不使用浮动 main 冒充一致版本。本地预览若 `dirty: true`，只用于本地验收；可另选一个已提交 SHA 验证连接，但须说明该提交可能尚无编号，不能称为线上一致。
3. 用 `variants[].code` 精确定位 O1-A（忽略首尾空格、英文字母大小写），读取条目 `path` 指向的完整 Markdown、相关标准和 `preview.path` 指向的图片。O2-A 为名称页、O3-A 为照片页；未收录的编号不能猜测。名称和机器 id 也可查找，名称歧义或编号与名称冲突时澄清。
4. 先用同 SHA 的 `docs/public/references/access-canary.png` 检查图片能力。只返回 URL 或 base64 文本不等于视觉模型看到了图片；客户端不支持 embedded resource 时，可以在已授权、同 commit 的本地 checkout 用图像工具读取并核对 catalog hash。不要为兼容而公开私有文件或分享临时签名链接。
5. 若 MCP 认证或工具调用失败，说明“GitHub MCP 接入未完成”。该仓库公开，不需要仓库邀请即可读取；失败时应排查登录认证、工具可用性或调用参数。可使用公开网页或 raw 文件辅助读取，但不能把网页读取冒充为 MCP 读取成功。

## 加载应用规范指引

读取同 SHA 的 `docs/guides/ui-agent.md` 与选定 `designStandards[].path` 的完整正文，应用选定规范的视觉参数和模块变体的页面结构，保留目标 App 业务和必要信息。未选规范时先澄清；明确仅调布局时可沿用原 App 视觉。用户指定 draft 可以进行草稿试排，不能声称已批准。

本次只做连接验证，不创建 Figma 节点。实际改图任务还需要用户上传 App 截图、指定目标文件，并确认现有 Figma MCP 有可编辑节点写入能力。遵循宿主要求加载 Figma 使用说明，不修改 App 代码。

导入规范时使用 `skills/design-system-extractor/SKILL.md`；读取此文件不等于自动安装 Skill，也不授予写权限。

## 完成时报告

- 当前宿主、复用或新增的 MCP 连接，是否需要重启。
- GitHub 认证和目标仓库读取分别是否成功，不展示凭据。
- 读取到的编号、名称、Variant 版本、commit 和 contentRevision。
- 正文是否已读取、图片是否已实际解码，以及 Figma 写入是否仅检查工具或仍未验证。
- 任一环节失败时说明具体阻碍和下一步本地操作；不能把写配置成功视为整条链路通过。

连接成功后，用户可以说：「把上传的图片应用〈已收录的设计规范名称〉 + O1-A，输出可编辑 Figma 设计稿。」
