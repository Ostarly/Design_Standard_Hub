---
kind: module
code: P
id: profile
name: Profile页面
summary: Profile / Me 的 6 个界面样本：xuanyu/Me、Me · 个人中心、我的、我的-未签到、Me、34 · Me 个人中心。
---

# Profile页面

本组收录用户提供的 Figma 文件「ellie」Page `02 · Screens` 中 Section `Section 3`（节点 `233:2014`）内的 6 个 Profile / Me 页面。按用户确认的切片阅读顺序标注为 profile-1 至 profile-6：

- [profile-1 · xuanyu/Me](/modules/profile/profile-1/) — 375 × 1065，个人资料总览
- [profile-2 · Me · 个人中心](/modules/profile/profile-2/) — 390 × 986，暖暗色个人中心
- [profile-3 · 我的](/modules/profile/profile-3/) — 390 × 948，深色 Profile 与 Your Feed
- [profile-4 · 我的-未签到](/modules/profile/profile-4/) — 390 × 844，浅色 Profile 与奖励卡
- [profile-5 · Me](/modules/profile/profile-5/) — 390 × 849，圆环头像与余额卡
- [profile-6 · 34 · Me 个人中心](/modules/profile/profile-6/) — 390 × 844，Me 统计与 Romate Plus

每个二级模块下收录一个 Variant A；页面结构、截图测量、随屏幕调整、业务保留与待确认项均见对应的 Variant 页面。

## 命名与编号

仓库当前规则要求：

- 顶级模块 `code` 只能使用 1–4 位大写字母，因此本组顶级模块 `code` 为 **P**，显示名称为 **Profile页面**。
- 二级模块目录为 `docs/modules/profile/profile-1` 至 `profile-6`（URL `/modules/profile/profile-1/` 至 `/modules/profile/profile-6/`），站点模块 id 为 `profile-profile-1` 至 `profile-profile-6`，`code` 为 `P1`–`P6`，显示名为用户指定的 **profile-1**–**profile-6**。
- 站点每个二级模块当前只允许 A/B/C 三个 Variant；本组每个二级模块各收录一个 Variant A，生成的 Variant 编号为 `P1-A`–`P6-A`。

这六个界面使用不同的视觉系统（SF Pro、Pontano Sans / Poppins / Inter、Poppins / Euclid、Gilmer / Euclid、Neue Reman GT / Euclid、DM Sans 等），并且参考帧高度并不统一（844、849、948、986、1065）。本组按**页面结构**导入，未将其中的视觉合并成一套全库共用的设计规范；各 Variant 中的字体、颜色与圆角只作为来源画面观察记录，使用时仍需确认视觉规范绑定。较高参考帧是否表示整页截图、以及底部导航在目标设备上是否固定，见各 Variant 的待确认项。

来源为 Figma 文件「ellie」的 Page `02 · Screens` / Section `Section 3`（节点 `233:2014`），用户于 2026-12-25 提供。6 屏的交互状态、真实设备安全区与完整流程未在切片中给出。

<VariantGallery module="profile" />
