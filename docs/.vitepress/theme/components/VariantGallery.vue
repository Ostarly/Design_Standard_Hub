<script setup lang="ts">
import { computed, ref } from 'vue';
import catalog from '../../../catalog.json';
const props = defineProps<{ module?: string }>();
const query = ref('');
const status = ref('all');
const topLevelModules = catalog.modules.filter(m => m.parent === null);
const moduleVariants = (moduleId: string) => catalog.variants.filter(variant =>
  variant.module === moduleId || catalog.modules.some(child => child.id === variant.module && child.parent === moduleId)
);
const requestedModule = computed(() => props.module ? catalog.modules.find(module => module.id === props.module) : undefined);
const isSubpage = computed(() => Boolean(requestedModule.value?.parent));
const filtered = computed(() => catalog.variants.filter(v =>
  (!props.module || moduleVariants(props.module).includes(v)) &&
  (status.value === 'all' || v.status === status.value) &&
  `${v.code} ${v.name} ${v.module} ${v.summary} ${v.tags.join(' ')}`.toLocaleLowerCase().includes(query.value.trim().toLocaleLowerCase())
));
const groups = computed(() => (props.module ? catalog.modules.filter(m => m.id === props.module) : topLevelModules).map(module => ({ module, variants: filtered.value.filter(v => moduleVariants(module.id).includes(v)) })).filter(group => group.variants.length));
</script>

<template>
  <section class="library" aria-label="Variant 规范库">
    <div class="gallery-heading"><div><span class="eyebrow">VARIANT LIBRARY</span><h2>选择页面结构</h2></div></div>
    <div class="gallery-toolbar">
      <div class="search-controls">
        <label class="gallery-search"><span class="sr-only">搜索规范编号、名称、模块或标签</span><svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8" cy="8" r="5.5"/><path d="m12 12 5 5"/></svg><input v-model="query" type="search" placeholder="搜索编号、名称、模块…" /></label>
        <label><span class="sr-only">规范状态</span><select v-model="status"><option value="all">全部状态</option><option value="draft">Draft</option><option value="published">Published</option><option value="deprecated">Deprecated</option></select></label>
      </div>
    </div>
    <p class="results-count" role="status">{{ filtered.length }} 个 Variant</p>
    <div v-if="isSubpage" class="variant-grid">
      <a v-for="v in filtered" :key="v.id" :href="v.url" class="variant-card">
        <div class="variant-image"><img :src="v.preview.url" :alt="`${v.name} 参考图`" loading="lazy" width="360" height="476" /><span class="variant-letter">{{ v.code }}</span></div>
        <div class="variant-info"><div class="card-kicker"><span>{{ catalog.modules.find(m => m.id === v.module)?.name }}</span><span :class="['status-label', v.status]">{{ v.status }}</span></div><h3>{{ v.name }}</h3><p>{{ v.summary }}</p><div class="card-footer"><span>v{{ v.version }}</span><span>{{ v.example ? '示意图 · 未批准' : '查看规范' }}</span></div></div>
      </a>
    </div>
    <template v-else>
      <details v-for="group in groups" :key="group.module.id" class="module-disclosure" open>
        <summary><span><strong>{{ group.module.code }} · {{ group.module.name }}</strong><small>{{ group.module.summary }}</small></span><span class="disclosure-count">{{ group.variants.length }} 个 Variant <span class="disclosure-arrow" aria-hidden="true">⌄</span></span></summary>
        <div class="module-overview"><a :href="group.module.url">查看模块概览 →</a></div>
        <div class="variant-grid">
        <a v-for="v in group.variants" :key="v.id" :href="v.url" class="variant-card">
          <div class="variant-image"><img :src="v.preview.url" :alt="`${v.name} 参考图`" loading="lazy" width="360" height="476" /><span class="variant-letter">{{ v.code }}</span></div>
          <div class="variant-info"><div class="card-kicker"><span>{{ catalog.modules.find(m => m.id === v.module)?.name }}</span><span :class="['status-label', v.status]">{{ v.status }}</span></div><h3>{{ v.name }}</h3><p>{{ v.summary }}</p><div class="card-footer"><span>v{{ v.version }}</span><span>{{ v.example ? '示意图 · 未批准' : '查看规范' }}</span></div></div>
        </a>
        </div>
      </details>
    </template>
    <div v-if="!filtered.length" class="empty-state"><h3>没有匹配的 Variant</h3><p>试试其他关键词、模块或状态。</p><button @click="query = ''; status = 'all'">清除筛选</button></div>
  </section>
</template>
