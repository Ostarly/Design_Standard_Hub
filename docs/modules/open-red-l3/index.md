---
kind: module
code: L
id: open-red-l3
name: L3开红界面
summary: L3 全量模式下 Setting 抽屉的三个状态，以及 People · Discover 的两种界面变体（红面）。
---

# L3开红界面

帮助用户在 L3（Full）模式下控制「看到多少」：People 页的设置抽屉包含性别筛选、可见项开关、卡片模式和动态预览三个状态。三个状态来自同一张 Setting 抽屉，属于同一组页面，不是完整流程。

当前有两个二级模块：

- [设置页](/modules/open-red-l3/settings/)：Figma 文件 `intro-buzzme` 的切片节点 `5114-232`（Section 1）中的 Setting 抽屉，按当前激活的 tab 分为 Variant A（People）、Variant B（Perspectives）与 Variant C（Discovery）；三张源帧同名 `05 · People · Discover (card)`。
- [红面](/modules/open-red-l3/red-face/)：用户提供的两张 People · Discover 完整屏幕参考图，分别是 Variant A（青柠卡片）和 Variant B（紫罗兰）；它们不是 Setting 抽屉的一个 tab，不替代上面的三个状态。

命名说明：仓库要求顶级模块 `code` 只能使用 1–4 位大写字母，因此本模块的 `code` 为 **L**，显示名称保留用户给定的 **L3开红界面**；设置子模块 `code` 为 **L3**（Variant 编号 **L3-A / L3-B / L3-C**），红面子模块 `code` 为 **L4**（Variant 编号 **L4-A / L4-B**）。来源页面、目标 App 的完整设置范围与两套视觉的关系仍待确认。

<VariantGallery module="open-red-l3" />
