<script setup lang="ts">
import catalog from '../../../catalog.json';
import release from '../../release.json';
const topLevelCount = catalog.modules.filter(module => module.parent === null).length;
</script>

<template>
  <main class="hub-dashboard">
    <header class="dashboard-heading"><span class="eyebrow">DESIGN STANDARD HUB / PoC</span><span class="environment-label">v{{ catalog.libraryVersion }}</span></header>
    <section class="hub-intro">
      <div><p class="intro-overline">Design Standard Hub</p><h1>统一结构，<br />保留产品的个性。</h1><p class="intro-description">一套跨 App 的设计知识。从布局与比例出发，<br class="desktop-break" />让规范可阅读、可复用，最终落到可编辑的 Figma。</p><a class="intro-link" href="/standard/">阅读 Design Standard</a></div>
      <aside class="principle-note"><span class="eyebrow">规范如何应用</span><div><b>固定规则</b><span>遵循对齐关系与指定间距</span></div><div><b>沿用原 App</b><span>保留配色、字体与业务功能</span></div><div><b>随屏幕调整</b><span>按比例定宽，留白随可用空间变化</span></div><a href="/guides/ui-agent">App 截图 → 规范匹配 → Figma 设计稿</a></aside>
    </section>
    <div class="draft-notice"><strong>PoC 规范库</strong><span>{{ topLevelCount }} 个顶级模块 · {{ catalog.modules.length - topLevelCount }} 个子模块 · {{ catalog.variants.length }} 个 Variant。当前条目均为待审阅草稿。</span><a href="/guides/contribution">如何贡献正式规范</a></div>
    <VariantGallery />
    <section class="resource-strip" aria-label="规范工具"><a href="/templates/variant-template"><b>Variant Template</b><span>用同一结构描述设计知识</span></a><a href="/guides/import-instructions"><b>规范导入 / Skill</b><span>从参考图提取规则并导入草稿</span></a><a href="/guides/ui-agent"><b>应用规范</b><span>把已有规范用于可编辑 Figma 设计</span></a><a href="/guides/access-control"><b>MCP 接入与权限</b><span>连接官方 MCP，了解读取与写入边界</span></a></section>
    <footer class="hub-footer"><span>CONTENT {{ catalog.contentRevision.slice(0, 12) }}</span><span v-if="release.commit && !release.dirty">版本 {{ release.commit.slice(0, 12) }}</span><a href="/release.json">版本清单</a></footer>
  </main>
</template>
