---
kind: variant
id: coin-purchase-recharge-variant-b
module: coin-purchase-recharge
variant: B
name: "金币充值 B · 聊天内充值弹窗"
summary: 聊天场景中的金币充值抽屉：Coins/Premium 分段、余额行、选择金币包提示、2×3 金币包、Got it 与支持说明。
version: 0.1.0
status: draft
example: false
tags: [coins, recharge, sheet]
modes: [Enforce, Inherit, Adaptive]
preview: /references/coin-purchase-recharge-variant-b/preview.png
---

# CP1-B · 金币充值 · Variant B

来源为 Ardot 文件 `756907891796515` 节点 `548:4857` 的「金币充值底部弹窗」（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/coin-purchase-recharge-variant-b/preview.png" alt="金币充值底部弹窗参考图：聊天场景中的钱包分段、余额、金币包和 Got it" />

## Applicable Scenarios
适用于聊天场景中从钱包入口打开的金币充值抽屉：查看余额、选择金币包并确认支付。整页充值见 `CP1-A`。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**。底层为聊天页面：Status Bar 390 × 44、Chat Header 390 × 76（y44）、Chat Bubble 200 × 44（x24/y150、x166/y198、x24/y262）；其上为遮罩和 `Sheet / Recharge`：x0、y250、整宽 390、高度 hug，顶部圆角 24，`padding 16/14/16/34`，`gap 18`；Home Indicator 390 × 34（y810）。

### 区块与尺寸
| 区块 | 源稿尺寸 / 结构 |
| --- | --- |
| Sheet / Handle | 342 × 4（Grabber 36 × 4） |
| 关闭图标 | 24 × 24，位于 x350 / y7 |
| Segment / Wallet | 358 × 46，圆角 30；源稿 Selected=Coins |
| Balance 行 | 金币图形 39 × 39 + `0 coins available`，横向 gap 8 |
| Hint | 358 宽：`Choose a pack to keep the conversation going.` |
| Packs / Row ×2 | 每行 354 × 120，三张 110 × 120 金币包，行内 gap 12；两行间由 Sheet gap 18 分隔 |
| Primary Button | 外层 358 × 51；内层按钮/BG 354 × 51；`Got it` |
| Footnote | 358 宽：`Questions about your coins? Contact support — we're here to help.` 居中 |

源稿中的一张金币包卡为自定义内容：500+300 coins、$9.99、+10% 标签；其余卡多为 Flicker / Pack / Coin 实例。

### 对齐
抽屉整宽，内容列 358、左右 16 内边距；Segment、余额行、Hint、金币包行、主按钮与 Footnote 沿内容列对齐；余额行金币图形在左、文本在右，间距 8；金币包卡内数量/单位/价格左对齐，加赠标签位于卡片右上；主按钮水平居中，Footnote 居中。

### 间距
抽屉纵向 `gap 18`；上内边距 14、下 34、左右 16；金币包行内 gap 12；余额行 gap 8；卡片内部数量/单位/价格按 Flicker 包卡组件定位。Segment 与余额行、Hint、包行之间均按 Sheet gap 18 排列。

### 比例
抽屉内容宽 = `W − 32`（源稿 358）；Segment 358 × 46；金币包固定 110 × 120、3 列、列距 12；两行行距由 Sheet gap 18 提供；主按钮 358 × 51 外层 / 354 × 51 内层；没有确认的百分比 token。

### 安全区域
底部抽屉贴底，下内边距 34 为 Home Indicator 留出空间；处于聊天遮罩之上，聊天内容不参与抽屉布局。Status Bar / Home Indicator 为参考画布占位值，真实设备 inset 需重算；源稿未展示键盘、横屏、分屏与动态字号。

### 信息层级
handle 与关闭 → Coins/Premium 分段 → 余额行 → Hint → 两行金币包 → Got it → 支持脚注。分段与余额是情境，金币包网格是主体，加赠标签提示性价比；Got it 为底部主操作，支持脚注弱化。

## 固定规则
- 保持底部抽屉整宽、顶部圆角 24、贴底、底部 padding 34；保留 handle 与右上关闭图标。
- 保持 Coins/Premium 分段、余额行、Hint、两行金币包、Got it 与脚注的顺序。
- 金币包网格保持 3 列 × 2 行、单卡 110 × 120、列距 12；保留选中态与加赠标签。
- 视觉颜色、字体、圆角与包卡/分段外观引用 Flicker 设计规范；当前条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。余额、金币包数量、价格与 `+10%` 标签属于目标 App 业务内容。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由源节点 `548:4857` 导出。

## 随屏幕调整
- **坐标与安全区域**：抽屉以底部安全区为锚、整宽展开；实际 Status Bar / Home Indicator inset 重算；内容不进入底部安全区。
- **尺寸与间距类型**：内容宽 `W − 32`；金币包固定 110 × 120、3 列、列距 12；按钮高 51；抽屉高度 hug；没有比例 token。
- **纵向定位**：抽屉贴底，顶部随内容高度上移；源稿 y250 是该状态位置。内容超高时的滚动区域与关闭/Got it 可达性待确认。
- **固定组与弹性区**：分段、余额、金币包网格组内保持固定；区块间 gap 18 可压缩（候选）；金币包和按钮不被拉伸压缩。
- **压缩与溢出顺序**：短屏/长文案时先压缩区块间距，再滚动抽屉内容；不缩小必要文字、价格、图标与触控目标；Got it 与关闭入口保持可达（候选）。
- **边界状态**：需验证窄屏、动态字号、横屏与键盘；已选包、不可用余额、加载、支付失败与禁用状态未提供。

## Business Preservation
- 保留 Coins/Premium 分段与关闭入口、余额行 `0 coins available` 的示例。
- 保留 `Choose a pack to keep the conversation going.`、6 个金币包及加赠标签（源稿示例 +10%）。
- 保留 Got it、`Questions about your coins? Contact support — we're here to help.` 脚注与 Header 关闭。
- 金币包数值、价格与优惠比例属于业务内容，不固化为通用值。

## Exceptions
- 本抽屉金币包为 3 列 × 2 行、单卡 110 × 120；与整页 CP1-A 的网格一致，但本抽屉在主按钮处出现 358 外层 / 354 内层与 BG 354 的宽度差，需确认统一宽度。
- 源稿只明确给出部分金币包内容（500+300、$9.99、+10%），其余为实例；具体包值与顺序未完整转录。
- 抽屉高度 hug 与 CP1-A 的整页布局不同；本抽屉的聊天底层只是上下文。
- 分段 Selected=Coins 的源稿状态已记录，但切换 Premium 后的显示未提供。

## References
![金币充值底部弹窗参考图](/references/coin-purchase-recharge-variant-b/preview.png)

## Open Questions
1. 抽屉内容超高时的滚动规则、关闭与 Got it 的可达性；源稿 y250 不作为通用锚点。
2. 主按钮 358/354 与 BG 354 的宽度差；金币包网格在长文案和窄屏下的表现。
3. 6 个金币包的真实数量、价格、加赠比例与顺序；源稿只明确显示一部分内容。
4. Coins/Premium 分段切换后的状态、支付失败/加载/禁用状态未提供。
5. 目标设备安全区、横屏、键盘与动态字号未验证。
6. 作者/设计师的审核人、日期、证据与 `published` 升格；当前保持 `draft`。
