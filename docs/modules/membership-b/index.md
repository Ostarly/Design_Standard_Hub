---
kind: module
code: MB
id: membership-b
parent: null
name: 会员订阅B
summary: 会员订阅B 的 11 个界面样本：会员订阅、已订阅会员、挽留弹窗、金币充值、会员订阅/已订阅/金币充值底部弹窗、会员权益、每日金币弹窗与金币价值详情（6 Months / Weekly）。
---

# 会员订阅B

本组收录用户提供的 Figma 文件「Flicker」（key `hu0dB6Yfsu9gXsoYa9unVx`）Section `leno·会员/金币订阅权益`（节点 `548:2958`）内的 11 个 `390 × 844` 页面。按源 Section 的帧顺序标注为 MB1 至 MB11：

- [MB1 · 会员订阅](/modules/membership-b/subscription/) — 整页会员订阅
- [MB2 · 已订阅的会员界面](/modules/membership-b/active/) — 已订阅会员状态页
- [MB3 · 挽留弹窗](/modules/membership-b/retention/) — Weekly 挽留弹窗
- [MB4 · 金币充值](/modules/membership-b/recharge/) — Refill 金币充值整页
- [MB5 · 会员订阅底部弹窗](/modules/membership-b/subscription-sheet/) — 聊天页上的 Premium 套餐弹窗
- [MB6 · 会员权益](/modules/membership-b/benefits/) — Your Premium 权益说明弹窗
- [MB7 · 已订阅会员底部弹窗](/modules/membership-b/active-sheet/) — 聊天页上的已订阅状态弹窗
- [MB8 · 金币充值底部弹窗](/modules/membership-b/recharge-sheet/) — 聊天页上的 Coins 金币包弹窗
- [MB9 · 每日金币弹窗](/modules/membership-b/daily/) — +100 每日金币奖励弹窗
- [MB10 · 金币价值详情](/modules/membership-b/coin-details/) — 6 Months 价格与金币价值明细弹窗
- [MB11 · 金币价值详情-2](/modules/membership-b/coin-details-2/) — Weekly 价格与金币价值明细弹窗

每个二级模块下收录一个 Variant A（编号 MB1-A 至 MB11-A），与 Feed/Profile 已确认的“顶级组 → 子模块 → 每个子模块一个 Variant A”层级一致。预览图由源帧按 2x 导出为 780 × 1688 px，存放在 `/references/membership-b-<slug>-variant-a/preview.png`；页面结构、截图测量、随屏幕调整、业务保留与待确认项见对应 Variant 页面。

## 来源与版本

- 文件：Figma「Flicker」，key `hu0dB6Yfsu9gXsoYa9unVx`。
- 切片：Section `leno·会员/金币订阅权益`（节点 `548:2958`），包含上方 11 个源帧；用户于 2026-12-25 提供。
- 本组为「会员订阅B」：画面以深黑 / 深绿底、荧光黄绿（`#C3FE2A`、`#D9FF78`）与金色（`#FFD53D`）为强调色，信息结构也重排为 B 版；与仓库已有「会员订阅」（M，Ardot「权益」切片的暗色 / 橙色版本）和「金币购买」（CP）分组是不同来源、不同视觉变体，不能互相套用数值、组件或价格内容。
- 各 Variant 的颜色、字体、圆角与尺寸均先按源稿观察记录，未声明绑定某套设计规范；仓库现有 Flicker 设计规范（`docs/designs/flicker/index.md`，draft）是另一套暖色深色语言，使用本组时需另行确认视觉规范绑定。
- 源稿只提供静态画面：套餐切换后的状态、支付 / 恢复购买结果、弹层关闭与滚动、真实设备安全区、动态字号、横屏与键盘均未给出，逐项见各 Variant 的 Open Questions。所有条目保持 `draft`，未经作者复核。

<VariantGallery module="membership-b" />
