# 贡献与版本

## 单一来源

Markdown 和 `docs/public/references/` 是规范资产的唯一来源。`docs/catalog.json` 自动生成并提交；Dashboard 构建直接消费该文件，部署时复制为 `/catalog.json`。当前 GitHub 仓库公开，MCP 读取仍需完成客户端登录认证。

新建 Variant 时复制模板，添加参考图。顶级方案和子页面使用相同字母，校验会检查配套 Variant 是否齐全。修改已发布语义时更新 Variant 版本与更新记录。修改设计规范或库结构时同步更新 `hub.config.json`。

```sh
npm ci
npm run catalog
npm run validate
npm test
npm run typecheck
npm run build
git diff -- docs/catalog.json docs/modules docs/designs
```

`npm run build` 不默默更新过期索引，而是失败提示先生成和审阅。相同输入得到完全相同的 catalog，没有每次变化的时间戳。结构校验检查字段、目录、唯一 ID、引用图片、审批字段及必需小节，不评价 App UI。

## 设计规范与变体

设计规范在 `docs/designs/<id>/index.md`，按来源包名或指定名称命名，可跨包复用；依模板记录九类完整参数、来源、版本和状态。catalog schemaVersion 为 2，`designStandards` 与 `variants` 分别检索，两者固定同一 commit。

## 规范编号

编号格式为「模块缩写 + 页面序号 - Variant 字母」。Module 首页 frontmatter 的 `code` 是唯一维护来源，catalog 自动为每个 Variant 生成 `code`，如 `O1` + `A` → `O1-A`。编号与现有机器 `id`、路径并存，不更改旧链接。

| 编号 | 规范名称 |
| --- | --- |
| O1-A | Onboarding 登录页 Variant A |
| O2-A | Onboarding 名称页 Variant A |
| O3-A | Onboarding 照片页 Variant A |

`O` 表示 Onboarding，顶级整组方案未来可用 `O-A`；目前尚未收录整组方案，不能由编号推定它已存在。子模块从 1 开始编号，同一页面的 B/C 分别为 `O1-B` / `O1-C`，只有 catalog 收录后才能使用。

顶级模块使用 1–4 个大写英文字母，优先选常见英文名称的首字母；冲突时用更明确的缩写，例如 Chat 用 `C`、Checkout 用 `CO`。子模块使用父模块缩写 + 不含前导零的正整数，新页面取该模块历史上未使用的下一序号。编号按入库分配，不代表流程顺序或排序；改名、调序、修订规范版本都不改号，也不得把已使用编号分配给另一语义。停用条目保留 `deprecated` 记录以占用编号，不删除后回收。

新模块先选未占用 code；新 Variant 复用所属模块 code，标题写出完整编号以支持全文搜索。结构校验拒绝缺失、格式不合法、重复或与父模块前缀不匹配的 code。编号稳定性依靠保留记录及审阅历史，结构校验不读取 Git 历史。编号只负责定位，不表示已批准；实际版本仍由 Variant version 和固定 commit 决定。

## 同一版本的含义

catalog 的 `contentRevision` 是规范、模板、指引、Skill 和参考图的内容指纹，不在被提交的 catalog 中存当前 commit，避免提交号自引用。构建额外生成忽略文件 `/release.json`，带完整 commit、dirty 状态及同一内容指纹。

发布前提交全部来源和 catalog。`npm run deploy` 要求工作区干净。Dashboard 显示版本号，并在 `/release.json` 提供完整提交号，Agent 用同一提交读取。规范编辑在授权的工作区进行。

一次部署后回读 `/release.json`、`/catalog.json` 和目标 commit 中的 catalog，核对指纹；图片核对 sha256。若页面是旧缓存、部署落后或读取 fallback，停止把两端视为一致。发布头使用 `private, no-store` 降低缓存残留，已下载的旧页面仍需刷新重新核对。

## 审阅与回滚

只有有真实设计师确认记录的非示例资产才能设 published。当前人工审批不等于已强制启用的分支保护；不能把文档流程当作平台层面的强制控制。

经授权提交相关文件，复核差异不含 Token、个人路径和私密业务数据。回滚可在 Cloudflare 选择旧版本；确认旧版本也受 Access 保护，并让 Agent 改用回滚版本的 release SHA。
