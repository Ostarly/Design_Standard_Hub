<script setup lang="ts">
import { computed, ref } from 'vue';
import catalog from '../../../catalog.json';
const props = defineProps<{ module?: string }>();
const selected = ref('all');
const query = ref('');
const status = ref('all');
const topLevelModules = catalog.modules.filter(m => m.parent === null);
const filtered = computed(() => catalog.variants.filter(v =>
  (props.module ? v.module === props.module : v.parentVariant === null) &&
  (selected.value === 'all' || v.module === selected.value) &&
  (status.value === 'all' || v.status === status.value) &&
  `${v.name} ${v.module} ${v.summary} ${v.tags.join(' ')}`.toLocaleLowerCase().includes(query.value.trim().toLocaleLowerCase())
));
</script>

<template>
  <section class="library" aria-label="Variant 规范库">
    <div v-if="!module" class="module-grid">
      <a v-for="m in topLevelModules" :key="m.id" :href="m.url" class="module-card">
        <span class="module-icon" aria-hidden="true">{{ m.id === 'chat' ? '◫' : '◉' }}</span>
        <div><strong>{{ m.name }}</strong><p>{{ m.summary }}</p></div>
        <span class="module-count">{{ catalog.variants.filter(v => v.module === m.id).length }} Variants<span v-if="catalog.modules.some(child => child.parent === m.id)"> · {{ catalog.modules.filter(child => child.parent === m.id).length }} 个子模块</span></span>
      </a>
    </div>
    <div class="gallery-heading"><div><span class="eyebrow">VARIANT LIBRARY</span><h2>从合适的结构开始</h2></div><span class="muted">全部示例 · 未批准</span></div>
    <div class="gallery-toolbar">
      <div v-if="!module" class="filter-tabs" role="group" aria-label="模块筛选">
        <button :aria-pressed="selected === 'all'" @click="selected = 'all'">全部模块</button>
        <button v-for="m in topLevelModules" :key="m.id" :aria-pressed="selected === m.id" @click="selected = m.id">{{ m.name }}</button>
      </div>
      <div class="search-controls">
        <label class="gallery-search"><span class="sr-only">搜索 Variant 名称、模块或标签</span><svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8" cy="8" r="5.5"/><path d="m12 12 5 5"/></svg><input v-model="query" type="search" placeholder="搜索名称、模块、标签…" /></label>
        <label><span class="sr-only">规范状态</span><select v-model="status"><option value="all">全部状态</option><option value="draft">Draft</option><option value="published">Published</option><option value="deprecated">Deprecated</option></select></label>
      </div>
    </div>
    <p class="results-count" role="status">{{ filtered.length }} 个 Variant</p>
    <div v-if="filtered.length" class="variant-grid">
      <a v-for="v in filtered" :key="v.id" :href="v.url" class="variant-card">
        <div class="variant-image"><img :src="v.preview.url" :alt="`${v.name} ${v.status} 布局示意图`" loading="lazy" width="360" height="476" /><span class="variant-letter">{{ v.variant }}</span></div>
        <div class="variant-info"><div class="card-kicker"><span>{{ v.module.toUpperCase() }}</span><span :class="['status-label', v.status]">{{ v.status }}</span></div><h3>{{ v.name }}</h3><p>{{ v.summary }}</p><div class="card-footer"><span>v{{ v.version }}</span><span>{{ v.example ? '示意图 · 未批准' : '查看规范' }}</span></div></div>
      </a>
    </div>
    <div v-else class="empty-state"><h3>没有匹配的 Variant</h3><p>试试其他关键词或模块；当前库没有已发布规范。</p><button @click="query = ''; selected = 'all'; status = 'all'">清除筛选</button></div>
  </section>
</template>
