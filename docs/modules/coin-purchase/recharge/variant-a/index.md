---
kind: variant
id: coin-purchase-recharge-variant-a
module: coin-purchase-recharge
variant: A
name: "金币充值 A · 整页充值"
summary: 金币充值整页：余额卡、2×3 金币包、说明、Continue 与 Continue with IAP 两个支付入口。
version: 0.1.0
status: draft
example: false
tags: [coins, recharge, purchase]
modes: [Enforce, Inherit, Adaptive]
preview: /references/coin-purchase-recharge-variant-a/preview.png
---

# CP1-A · 金币充值 · Variant A

来源为 Ardot 文件 `756907891796515` 节点 `548:4930` 的「金币充值」（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/coin-purchase-recharge-variant-a/preview.png" alt="金币充值整页参考图：余额卡、两行金币包、说明与 Continue/Continue with IAP 按钮" />

## Applicable Scenarios
适用于整页金币充值：查看可用余额、选择金币包并进入支付。聊天内充值抽屉见 `CP1-B`。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**；Status Bar 390 × 44（y0），Header / Modal 390 × 52（y44，Type=Back），Home Indicator 390 × 34（y810）。`Content` 从 x16、y112 开始，宽 358，纵向自动布局 `gap=0`。

### 区块与尺寸
| 区块 | 源稿尺寸 / 布局 |
| --- | --- |
| Card / Balance Hero | 358 宽、高度 hug；`padding 16`、`gap 4`；Balance / Row 326 × 64；左文本列 200 宽（gap 2，含 Balance、179、coins · never expire）；右侧 96 × 96 金币图标 |
| Spacer | 1 × 22 |
| CHOOSE A PACK | 分区标签 |
| Spacer | 1 × 8 |
| Packs / Row ×2 | 每行 354 × 120，三张 110 × 120 金币包，行内 `gap 12`；两行之间 Spacer 10 |
| Note | (16, 592)，358 × 15；`Coins are added instantly after purchase.` 居中 |
| Primary Button `Continue` | x16 y630，354 × 51 |
| Secondary Button `Continue with IAP` | x16 y700，354 × 48 |

金币包网格为 3 列 × 2 行，单卡固定 110 × 120、圆角 14；源稿示例至少一张卡带 `+10%` 标签。

### 对齐
内容主列左边缘 x16；余额卡与金币包行沿主列左边缘，金币包行宽 354（比内容列 358 窄 4）。余额卡内左侧文本列、右侧金币图标分列两端；金币包名称、数量与价格在卡内左列。Note、主按钮与次按钮均为 354 宽，水平位置 x16；按钮文字居中。

### 间距
主列纵向以 Spacer 22 / 8 / 10 组织余额、分区和两行金币包；余额卡内 padding 16、gap 4；金币包行内 gap 12，两行之间 10。Note 位于 y592（高 15），主按钮 y630，次按钮 y700：Note 底边到主按钮顶边 23，主按钮底边到次按钮顶边 19。以上是源稿绝对坐标推导，未经作者确认。

### 比例
主内容列宽 = `W − 32`（源稿 358）；金币包固定 110 × 120、三列、列距 12；行宽 354 = 3 × 110 + 2 × 12。主/次按钮宽 354 = `W − 36`，但 x16 时右侧留白为 20，与内容列左右 16 不对称。余额卡内金币图形 96 × 96；没有百分比 token。

### 安全区域
Status Bar 44 与 Home Indicator 34 是参考画布占位值，不是目标设备固定 inset。Header 为 Back；内容从 Header 下方 y112 开始；两个底部按钮必须留在安全区，主按钮与次按钮的间距不得压缩到无法触达。源稿未展示刘海、灵动岛、键盘、横屏与分屏。

### 信息层级
Header Back 与余额卡（Available Balance 上下文）→ CHOOSE A PACK → 2 行金币包 → Note → Continue → Continue with IAP。余额是购买前上下文；金币包是选择主体，数量/价格/加赠标记形成对比；Continue 为主操作，Continue with IAP 为次级支付入口；Note 说明到账即时性。

## 固定规则
- 保持 Header 为 Back；Content 从 y112 开始；余额卡、分区、2 行金币包、Note、两个按钮的顺序不变。
- 金币包网格保持 3 列 × 2 行、单卡 110 × 120、列距 12、行距 10；保留选中态与加赠标签。
- 保留余额（179 示例）、`coins · never expire`、Note 与两个支付入口 `Continue` / `Continue with IAP`。
- 视觉颜色、字体、圆角与包卡外观引用 Flicker 设计规范；当前条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。余额、金币包数量、价格与加赠比例属于目标 App 业务内容。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由源节点 `548:4930` 导出。

## 随屏幕调整
- **坐标与安全区域**：以实际安全区的 `W`/`H` 为基准；Status Bar/Home Indicator 取真实 inset；内容从 Header 下方开始，两个支付按钮留在安全区。
- **尺寸与间距类型**：主列宽 `W − 32`；金币包固定 110 × 120、3 列、列距 12；按钮固定高 51/48、宽 354；余额卡高度随内容 hug；没有百分比 token。
- **纵向定位**：余额卡和金币包从上向下流动；主/次按钮是否固定于底部视口未在静态稿体现，详见 Open Questions。若金币包行数变化，需按可用高度决定滚动或固定底部。
- **固定组与弹性区**：余额卡内文本/金币、金币包内数量/价格/标签、两行网格保持固定；分区空距可压缩（候选）；Note 与两个支付按钮不得被压缩掉。
- **压缩与溢出顺序**：短屏或长文案时先压缩空距，再允许内容滚动；不缩小必要文字、价格与触控目标；Continue 与 Continue with IAP 均需可达（候选）。
- **边界状态**：需验证窄屏、动态字号、横屏、键盘与分屏；已选包、余额不足、加载、支付失败、恢复购买等状态未在源稿中提供。

## Business Preservation
- 保留余额数值、`coins · never expire`、余额卡结构与金币图标。
- 保留 CHOOSE A PACK、6 个金币包（源稿示例中一张含 `+10%` 标签）、金币数量/价格/加赠信息。
- 保留 `Coins are added instantly after purchase.`、`Continue`、`Continue with IAP`、Header Back。
- 金币包数值、价格和加赠比例属于业务数据，不固化到布局规则。

## Exceptions
- 金币包行宽 354 比内容列 358 窄 4；按钮也是 354 且 x16，导致右侧 20 留白，与主列左右 16 不对称。
- 余额卡内金币图形 96 × 96 大于余额行 326 × 64 的视觉高度，卡片高度为 hug；源稿未给出裁切规则。
- 主按钮与次按钮同时存在（Continue / Continue with IAP），未合并为单一支付入口；是否为同一流程的两个分支需产品确认。
- 本页是整页充值；CP1-B 是聊天内抽屉，两者不可直接互换。

## References
![金币充值整页参考图](/references/coin-purchase-recharge-variant-a/preview.png)

## Open Questions
1. 主/次支付按钮是固定视口底部还是随内容滚动；内容增加时的滚动区域与按钮可达性。
2. 金币包行宽 354 与内容 358 的 4 单位差、按钮 x16 右侧 20 的不对称是否为设计意图。
3. 余额数值、金币包价格、数量、`+10%` 标签与 6 个包的具体值是否为最终业务数据。
4. `Continue` 与 `Continue with IAP` 的分支关系、支付失败/加载/禁用状态未提供。
5. 目标设备安全区、横屏、键盘、动态字号未验证。
6. 作者/设计师的审核人、日期、证据与 `published` 升格；当前保持 `draft`。
