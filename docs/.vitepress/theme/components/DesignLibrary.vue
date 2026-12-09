<script setup lang="ts">
import catalogData from '../../../catalog.json';
import type { DesignStandard } from '../../design-standard';
const catalog = catalogData as { designStandards: DesignStandard[] };
const standards: DesignStandard[] = catalog.designStandards;
</script>

<template>
  <section class="design-library" aria-label="设计规范列表">
    <div v-if="standards.length" class="design-grid">
      <a v-for="standard in standards" :key="standard.id" :href="standard.url" class="design-card">
        <div class="design-card-cover"><img :src="standard.preview.url" :alt="`${standard.name} 设计规范参考图`" loading="lazy" /></div>
        <div class="design-card-content">
        <div class="card-kicker"><span>DESIGN LANGUAGE</span><span :class="['status-label', standard.status]">{{ standard.status }}</span></div>
        <h3>{{ standard.name }}</h3><p>{{ standard.summary }}</p>
        <div class="card-footer"><span>v{{ standard.version }}</span><span>查看全部参数 →</span></div>
        </div>
      </a>
    </div>
    <div v-else class="empty-state design-empty"><span class="eyebrow">DESIGN LANGUAGE</span><h3>还没有设计规范</h3><p>先导入一套完整视觉规范，再与模块变体组合使用。</p><a class="intro-link" href="/templates/design-standard-template">查看参数模板</a></div>
  </section>
</template>
