# Design Standard Hub

- 规范唯一来源是 `docs/designs`、`docs/modules`；设计规范按来源命名，可跨包复用，与模块变体组合使用。
- `docs/catalog.json` 自动生成并随规范一起提交；不得手改。`npm run catalog` 后审阅 diff。
- `docs/public/references` 存放参考图；当前包含用户提供的登录页、名称页和照片页草稿来源。目录名 public 不代表获准公开，发布权限按资产逐项确认。
- Dashboard 在 `docs/.vitepress/theme`，复用 VitePress Markdown 和本地搜索。
- `skills/design-system-extractor/SKILL.md` 负责提取规范，`docs/guides/ui-agent.md` 负责应用规范。
- 网页保持静态，权限以 GitHub 实际授权为准，不接受用户自报角色或共享 Token；仓库当前公开，完成 GitHub MCP 认证即可读取，修改仍要求仓库写权限。具体流程见 `docs/guides/access-control.md`。
- 所有推测尺寸、字体与颜色标明待确认；没有审核人、日期和证据不得设为 published。
- 保留目标 App 业务功能；视觉采用本次选定设计规范，页面结构采用模块变体。未选规范时澄清，明确仅调布局时可沿用原 App 视觉；输出可编辑 Figma，不改 App 代码。
- 不做 UI Checker、独立 Canvas、数据库、自建 MCP。
- `scripts` 仅校验资产结构、生成索引、准备发布和验证访问，不评价 App UI。
- 验证：`npm run catalog && npm run validate && npm test && npm run typecheck && npm run build`。
- 页面改动用浏览器验证搜索、筛选、详情、图片和窄屏。
- 公开站定位为 PoC，仅发布已获授权的非敏感内容；公开站与本地可处于不同版本，交付时分别说明。Access 未验收前，不公开私有参考图或正式资产。
- 本项目用户要求提交时，默认将同一批已获公开授权的内容同步推送到 `main` 与 `demo`；`demo` 是公开 PoC 自动部署分支，保留其 Workers 路由设置。每次仍按当次任务范围审阅资产与权限，并回读部署结果。
- 本项目默认自动交付：完成用户要求的改动并通过适用检查、确认范围后，直接创建本地 commit、推送 `main` 与 `demo`，并等待公开 PoC 自动部署后回读验收，无需再次询问。一个 commit 只表达一个逻辑变更；资产发布授权范围仍须遵守本文件。
- 不提交密钥、真实本地路径、构建产物；提交规范和消息格式遵循用户全局规则。
- 中间文件进忽略的 `work/`；不擅自清理已有文件。
