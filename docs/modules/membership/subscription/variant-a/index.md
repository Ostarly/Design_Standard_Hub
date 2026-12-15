---
kind: variant
id: membership-subscription-variant-a
module: membership-subscription
variant: A
name: "订阅套餐 A · 整宽套餐行"
summary: 会员订阅整页：5 行权益列表与 Weekly/Monthly/6 Months 三档整宽纵向套餐行；主按钮、法务与恢复购买位于底部区域。
version: 0.1.0
status: draft
example: false
tags: [membership, subscription, paywall]
modes: [Enforce, Inherit, Adaptive]
preview: /references/membership-subscription-variant-a/preview.png
---

# M1-A · 订阅套餐 · Variant A

来源为 Ardot 文件 `756907891796515` 节点 `548:4486` 的「会员订阅」整页（2026-12-15），参考画布 390 × 844 设计单位。当前为待审阅草稿；数值取自源稿图层，未经作者复核。

<ReferenceViewer src="/references/membership-subscription-variant-a/preview.png" alt="会员订阅整页参考图：权益列表、三档纵向套餐行和底部主按钮" />

## Applicable Scenarios
适用于整页选择会员订阅套餐：查看已包含权益、选择 Weekly / Monthly / 6 Months、查看折扣与法务说明并进入支付。适用于整宽纵向套餐行布局；聊天内订阅抽屉见 `M1-B`。来源为 Flicker「权益」切片内部交付稿，参考图与数值可在团队内共享。

## Page Structure
参考画布 **390 × 844 设计单位**；Status Bar 390 × 44（y 0），Header / Modal 390 × 52（y 44，Type=Close），Home Indicator 390 × 34（y 810）。Content 从 x16、y96 开始，宽 358。

### 区块与位置
| 区块 | 绝对位置 / 尺寸（源稿） | 与上一块的间距 |
| --- | --- | ---: |
| Eyebrow `PREMIUM PASS` | y96，94 × 13 | — |
| Title `Make every chat count.` | y125，358 × 36 | 16 |
| Row / All Included | y177，358 × 14 | 16 |
| Benefits / Grid | y199，358 宽，5 行 × 26 + 4 × 4 | 8 |
| Section / CHOOSE YOUR PASS | y361，128 × 13 | 16 |
| Weekly 套餐行 | y390，358 × 80 | 16 |
| Monthly 套餐行 | y486，358 × 80 | 16 |
| 6 Months 套餐行 | y582，357 × 80 | 16 |
| Legal | y670，356 × 28 | 8 |
| Price & coin value details | y706，145 × 18 | 8 |
| Primary Button | x18 y732，354 × 51 | 8 |
| Footer `Restore purchase · Terms · Privacy` | y797，358 × 12 | 14 |

### 对齐
内容主列左边缘 x16；标题、权益列表和分区标签左对齐。权益网格左列 171 宽、列间距 56，右列宽度随文案。套餐行整宽，套餐名在左（x12）、价格和折扣在右（价格 y27、折扣 y55）右对齐；`BEST VALUE` 徽标叠在 6 Months 行左上。底部主按钮 x18、宽 354；Footer 水平居中。

### 间距
主列纵向边界与间距见上表，依次为 16 / 16 / 8 / 16 / 16 / 16 / 16 / 16 / 8 / 8 / 8 / 14。权益网格行间距 4；套餐行高 80、行间距 16；套餐名距上 27、价格距上 27、折扣距上 55。主按钮底边到 Footer 顶边的源稿间距为 14。源稿 Content 标注高度 569，但 Legal / Link 实际位于 y670–724，超出该容器，见 Open Questions。

### 比例
主内容列宽 = `W − 32`（源稿 358）；套餐行宽 358（6 Months 行源稿 357），高 80；主按钮宽 354 = `W − 36`，高 51。没有源稿确认的比例 token；权益网格列宽按源稿固定，不按屏宽等分。价格、折扣与套餐内容随业务值变化，不参与比例缩放。

### 安全区域
Status Bar 44 与 Home Indicator 34 是参考画板的系统组件占位，不是设备固定 inset。Content 从 Header 下方开始，主按钮与 Footer 位于底部区域；目标设备需以实际安全区重新定位底部组，按钮和可点击链接应留在安全区内。源稿未展示刘海、灵动岛、键盘和横屏。

### 信息层级
Eyebrow → 标题 → ALL INCLUDED 权益 → CHOOSE YOUR PASS → 三档套餐行 → Legal → Price & coin value details → 底部 Get Premium → Footer。主操作是底部实心主按钮；套餐行为可选择组，BEST VALUE 徽标和选中态定位推荐套餐；法务与价格明细链接弱于套餐选择，但仍须可读可点。

## 固定规则
- Header 为 Close 形态；Content 从 y96 开始；保留标题、权益网格、CHOOSE YOUR PASS、三个整宽套餐行、Legal、价格明细链接、主按钮和 Footer 的顺序。
- 套餐行为 Weekly / Monthly / 6 Months 的纵向排列，行高 80、间距 16；保留套餐名、价格、折扣与 BEST VALUE 徽标。
- 主按钮使用底部位置（源稿 x18 y732、354 × 51）；Footer 保持 Restore purchase · Terms · Privacy。
- 视觉颜色、字体、字重、圆角和组件内部样式引用 Flicker 设计规范；本条目保持 `draft`。

## 视觉与业务来源
视觉采用 Flicker 设计规范（`docs/designs/flicker/index.md`，catalog 当前版本 1.0.0，draft）；页面布局采用本 Variant。价格、套餐周期、折扣比例与权益文案是目标 App 的业务内容，源稿中的值仅作示例。来源为用户 2026-12-15 提供的 Ardot 内部交付稿，参考图由源节点 `548:4486` 导出。旧版合并条目的副标题与 GET NOW 价值卡在当前源稿中没有出现。

## 随屏幕调整
- **坐标与安全区域**：以实际安全区的 `W`/`H` 为基准；Header 高度和系统栏占位按真实设备重算，背景可延伸；主按钮与 Footer 需留在安全区。
- **尺寸与间距类型**：主列宽 `W − 32`，套餐行宽随主列、固定高 80；主按钮固定高 51；权益网格固定行高与间距；长文案换行导致文字增高时，不拉伸字号。
- **纵向定位**：内容从 Header 下方开始按固定顺序流动；主按钮和 Footer 是否固定在视口底部未在源稿体现，待确认。若内容增长，候选方案是先压缩可压缩间距，再内容滚动并保持主按钮可达。
- **固定组与弹性区**：标题/权益/套餐/法务保持顺序；套餐行内部左右列、行间距 16、行高 80 保持固定；区块间的部分空白可作为弹性区，但不得压缩必要文字和主按钮。
- **压缩与溢出顺序**：短屏、大字号或长文案时，候选顺序为先压缩区块间距 → 正文换行 → 主按钮保持或上移 → 内容滚动；不能缩小必要文字与触控目标。
- **边界状态**：需验证窄屏、长文案、动态字号、横屏与键盘；加载、支付失败、已订阅/续费、禁用与选中切换等状态未在源稿中提供，待确认。

## Business Preservation
- 保留 PREMIUM PASS 标题、ALL INCLUDED 与 No extra cost、权益清单（含源稿强调项）、View all benefits/价格明细相关入口。
- 保留 Weekly、Monthly、6 Months 三档、价格与折扣、BEST VALUE、套餐选中态。
- 保留 Get Premium、Legal、Restore purchase · Terms · Privacy 与关闭入口。
- 源稿文字 `Get now 1,000 conis`、`Add daily 100 conis` 中的 `conis` 拼写、折扣数字与示例价格需业务确认，不擅自统一。

## Exceptions
- 本页套餐行是 358 × 80 的整宽纵向行；M1-B、M5 背景中的套餐卡为 110 × 126 三列卡片，不能直接套用。
- 本页主按钮 x18、宽 354；CP1-A 金币充值页主按钮 x16、宽 354，右侧留白不同。
- 本页当前没有副标题和 GET NOW 价值卡；旧条目中的这两项不属于当前源稿。
- 源稿 Content 高度 569 与 Legal/Link 的实际位置不一致，按子项坐标记录，不静默修正。

## References
![会员订阅整页参考图](/references/membership-subscription-variant-a/preview.png)

## Open Questions
1. Content 容器高度 569 与子项 Legal/Link 超出容器（绝对 y670–724）不一致，是否需要重设容器高度或自动布局。
2. 主按钮是固定在视口底部还是随内容滚动；短屏与长文案的溢出顺序需确认。
3. 套餐行宽 358 与 6 Months 行 357 的 1 单位差、权益网格行宽 348–358 的不同值是否为取整误差。
4. 套餐价格、折扣比例、权益文案和 `conis` 拼写是否为最终业务内容。
5. 目标设备安全区、横屏、动态字号、键盘以及加载/失败等状态未提供。
6. 作者/设计师的审核人、日期、证据与升格 `published` 的记录；当前保持 `draft`。
