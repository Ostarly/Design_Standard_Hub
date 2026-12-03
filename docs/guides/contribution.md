# 贡献与版本

## 单一来源

Markdown 和 `docs/public/references/` 是规范资产的唯一来源。`docs/catalog.json` 自动生成并提交；Dashboard 构建直接消费该文件，部署时复制为 `/catalog.json`，不在客户端请求 GitHub 私有 API。

新建 Variant 时复制模板，添加参考图；修改已发布语义需更新 Variant 的语义版本与更新记录。修改顶层规范或库结构时同时更新 `hub.config.json` 的库版本。当前六个示例全部 draft。

```sh
npm ci
npm run catalog
npm run validate
npm test
npm run typecheck
npm run build
git diff -- docs/catalog.json docs/modules docs/standard
```

`npm run build` 不默默更新过期索引，而是失败提示先生成和审阅。相同输入得到完全相同的 catalog，没有每次变化的时间戳。结构校验检查字段、目录、唯一 ID、引用图片、审批字段及必需小节，不评价 App UI。

## 同一版本的含义

catalog 的 `contentRevision` 是规范、模板、指引、Skill 和参考图的内容指纹，不在被提交的 catalog 中存当前 commit，避免提交号自引用。构建额外生成忽略文件 `/release.json`，带完整 commit、dirty 状态及同一内容指纹。

发布前提交全部来源和 catalog；`npm run deploy` 拒绝未提交工作区。GitHub MCP 用 release commit 固定读取，Dashboard 的 GitHub 查看链接固定到同一 commit。**编辑入口指向 main，用于创建下一版本**；编辑保存不代表网站已更新。

一次部署后回读 `/release.json`、`/catalog.json` 和目标 commit 中的 catalog，核对指纹；图片核对 sha256。若页面是旧缓存、部署落后或读取 fallback，停止把两端视为一致。发布头使用 `private, no-store` 降低缓存残留，已下载的旧页面仍需刷新重新核对。

## 审阅与回滚

只有有真实设计师确认记录的非示例资产才能设 published。Free 私有仓库的审批和分支保护能力可能受套餐限制，不能把人工流程当作已强制执行的系统控制。

经授权提交相关文件，复核差异不含 Token、个人路径和私密业务数据。回滚可在 Cloudflare 选择旧版本；确认旧版本也受 Access 保护，并让 Agent 改用回滚版本的 release SHA。
