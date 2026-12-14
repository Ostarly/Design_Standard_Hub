<script setup lang="ts">
import catalog from '../../../catalog.json';
import release from '../../release.json';
const topLevelCount = catalog.modules.filter(module => module.parent === null).length;
</script>

<template>
  <main class="hub-dashboard">
    <header class="dashboard-heading"><span class="eyebrow">DESIGN STANDARD HUB / PoC</span><span class="environment-label">v{{ catalog.libraryVersion }}</span></header>
    <section class="hub-intro">
      <div><p class="intro-overline">Design Standard Hub</p><h1>一种视觉语言，<br />多种页面表达。</h1><p class="intro-description">选择设计规范，搭配模块变体。<br class="desktop-break" />跨包复用设计语言，把组合落到可编辑的 Figma。</p><a class="intro-link" href="/guides/access-control">了解如何组合使用</a></div>
      <aside class="principle-note"><span class="eyebrow">组合方式</span><div><b>设计规范</b><span>颜色、字体、组件与视觉氛围</span></div><div><b>模块变体</b><span>区块、对齐、比例与自适应布局</span></div><div><b>目标 App</b><span>保留业务功能与必要信息</span></div><a href="/guides/access-control">设计规范 + 模块变体 → 可编辑 Figma 稿</a></aside>
    </section>
    <div class="draft-notice"><strong>PoC 规范库</strong><span>{{ catalog.designStandards.length }} 套设计规范 · {{ topLevelCount }} 个大模块 · {{ catalog.variants.length }} 个 Variant。审核状态以各条目为准。</span></div>
    <section class="entry-grid" aria-label="规范库入口"><a class="entry-card" href="/designs/"><span class="eyebrow">01 / DESIGN LANGUAGE</span><h2>设计规范 <span aria-hidden="true">↗</span></h2><p>查看主题、色彩、排版、组件等全部九类参数。按来源命名，跨包复用。</p><span class="entry-count">{{ catalog.designStandards.length }} 套规范 · 查看全部参数</span></a><a class="entry-card" href="/modules/"><span class="eyebrow">02 / MODULE & VARIANT</span><h2>模块 & 模块变体 <span aria-hidden="true">↗</span></h2><p>按业务模块选择页面结构。大模块默认收起，展开后查看变体。</p><span class="entry-count">{{ catalog.modules.length - topLevelCount }} 个子模块 · {{ catalog.variants.length }} 个 Variant</span></a></section>
    <section class="resource-strip" aria-label="规范工具"><a href="/guides/access-control"><b>MCP 接入与使用</b><span>一次接入，按意图导入、应用或查阅规范</span></a><a href="/guides/test-results"><b>验证记录</b><span>查看验证范围与待确认项</span></a><a href="/changelog"><b>更新记录</b><span>了解规范库的最新变化</span></a></section>
    <footer class="hub-footer"><span>CONTENT {{ catalog.contentRevision.slice(0, 12) }}</span><span v-if="release.commit && !release.dirty">版本 {{ release.commit.slice(0, 12) }}</span><a href="/release.json">版本清单</a></footer>
  </main>
</template>
