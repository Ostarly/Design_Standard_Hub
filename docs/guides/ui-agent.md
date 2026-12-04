# UI Agent Instructions

可将本页作为现有 UI Agent 的任务指引。输入是已开发 App 的截图；输出是可编辑 Figma 设计稿。不修改 App 代码。

## 固定规范版本

1. 从用户正在浏览的 Dashboard 读取 `/release.json`，或由用户提供已部署的完整 Git commit SHA。只接受 `dirty: false` 且 commit 是 40 位 SHA 的版本；本地预览不可冒充已发布版本。
2. 用官方 GitHub MCP 的 `get_file_contents` 读取 `docs/catalog.json`，**传入同一 `sha`**。核对 `contentRevision` 和 `libraryVersion` 与 Dashboard 一致。任何一次读取返回 fallback 到默认分支的提示，都中止版本锁定。
3. 随后所有规范、图片、Skill 读取继续传相同 `sha`。不要默认读取 main，也不要把文件 blob SHA 当 commit SHA。Dashboard 已部署版本落后于 main 时仍读取部署 SHA。
4. 如果没有 Dashboard，明确选择一个仓库 commit，并声明此次是仓库工作流，不宣称与线上 Dashboard 已核对。

## 识别与匹配

记录输入截图的画布、可见功能、状态、内容、配色和字体线索。不能从静态图推出未展示的交互、精确字体或 pt 数值，标为待确认。

先读顶层 Design Standard，再按 catalog 识别模块。优先使用用户指定的完整 Variant，否则推荐业务结构最接近的已批准方案并说明原因。没有适用的 published 规范时报告缺口，经用户明确允许可做 draft 探索。

有子模块时，先确定顶级 Variant，再按该条目的 `childVariants` 读取同字母条目。仅收到一个子页面时，先按 `parentVariant` 核对所属方案。只处理原 App 中实际存在的步骤。若适用子模块缺少匹配项，或该项尚未批准，报告缺口并停在该步骤的规范应用前。

## 应用约束

| 模式 | 执行方式 |
| --- | --- |
| Enforce | 只执行有批准依据的布局、对齐、间距、比例、信息层级约束 |
| Inherit | 保留输入 App 配色、背景、语义色和字体家族；不确定则注明近似值 |
| Adaptive | 按内容处理高度、换行、多语言、动态字号、键盘和安全区域 |

保留每项业务内容、功能入口和状态。新增或删除功能、改变业务规则、覆盖品牌视觉，均需要本次明确要求。遇到冲突列明例外与影响，请设计师决定。

## 参考图与执行

先实际读取参考图，不能仅凭私有 URL 或 base64 文本声称已看图。按[私有图片验证](/guides/mcp-setup#私有图片传输)处理；客户端无法解码则采用同 SHA 的本地 clone + 图像读取工具。禁止公开仓库或复制临时带 Token 链接到 Dashboard。

使用已经接入的 Figma MCP 进行写入。先确认客户端具有创建/修改节点、文本、Frame、Auto Layout 和目标文件权限；只有读取工具时明确报告，不声称能写。加载当前客户端所需的 Figma 使用说明后再调用工具。本 Hub 不替代 Figma MCP，也不新建 Canvas。

## 交付验收

- 交付 Figma 链接或节点 ID、顶级及本次用到的子模块 Variant ID 与版本、commit SHA、contentRevision、输入与输出对照。
- 主体是可编辑节点，关键容器使用 Auto Layout，字体和文本可编辑；参考图仅作为参考层。
- 核对功能保留清单、继承属性和近似值，说明所有偏离、未知项与未验证状态。
- 人工编辑文本、调整宽度，检查长内容、空/加载/错误、键盘与安全区域等适用状态。没有实际操作的验收标为未验证。

本流程不运行 UI Checker，不访问 App 代码，也不将 Figma 生成完成当作设计师批准。
