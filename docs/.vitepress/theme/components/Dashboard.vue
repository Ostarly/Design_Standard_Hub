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
      <aside class="principle-note"><span class="eyebrow">THE WORKING PRINCIPLE</span><div><b>Enforce</b><span>统一布局、对齐与比例</span></div><div><b>Inherit</b><span>沿用 App 配色与字体</span></div><div><b>Adaptive</b><span>适应内容，保留业务功能</span></div><a href="/guides/ui-agent">App 截图 → 规范匹配 → Figma 设计稿</a></aside>
    </section>
    <div class="draft-notice"><strong>PoC 规范库</strong><span>{{ topLevelCount }} 个顶级模块 · {{ catalog.modules.length - topLevelCount }} 个子模块 · {{ catalog.variants.length }} 个 Variant。当前条目均为待审阅草稿。</span><a href="/guides/contribution">如何贡献正式规范</a></div>
    <VariantGallery />
    <section class="resource-strip" aria-label="规范工具"><a href="/templates/variant-template"><b>Variant Template</b><span>用同一结构描述设计知识</span></a><a href="/guides/extractor"><b>System Extractor</b><span>从设计师参考图提取草稿</span></a><a href="/guides/import-instructions"><b>规范导入 Instructions</b><span>让 Agent 整理和导入设计规范</span></a></section>
    <footer class="hub-footer"><span>CONTENT {{ catalog.contentRevision.slice(0, 12) }}</span><span v-if="release.commit && !release.dirty">版本 {{ release.commit.slice(0, 12) }}</span><a href="/release.json">版本清单</a></footer>
  </main>
</template>
