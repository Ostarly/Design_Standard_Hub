<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';
import release from '../../release.json';
import catalog from '../../../catalog.json';
const { frontmatter } = useData();
const variant = computed(() => catalog.variants.find(v => v.id === frontmatter.value.id));
const parent = computed(() => {
  const parentId = variant.value?.parentVariant;
  return parentId ? catalog.variants.find(v => v.id === parentId) : undefined;
});
const children = computed(() => (variant.value?.childVariants ?? []).map(id => catalog.variants.find(v => v.id === id)!));
const module = computed(() => catalog.modules.find(item => item.id === variant.value?.module));
</script>

<template>
  <div class="variant-meta"><code class="standard-code">{{ variant?.code }}</code><span :class="['status-label', frontmatter.status]">{{ frontmatter.status }}</span><span>v{{ frontmatter.version }}</span><span v-if="frontmatter.example">非敏感示例</span></div>
  <p class="source-version">内容指纹 {{ catalog.contentRevision.slice(0, 12) }} · <span v-if="release.commit && !release.dirty">版本 {{ release.commit.slice(0, 12) }}</span><span v-else>本地未提交预览</span></p>
  <p v-if="parent">继承自 <a :href="parent.url">{{ parent.name }}</a></p>
  <p v-else-if="module?.parent"><a :href="module.url">返回{{ module.name }}</a> · 整组流程待补充</p>
  <section v-if="children.length" class="variant-family" aria-label="配套子模块">
    <h2>配套子模块 · Variant {{ variant?.variant }}</h2>
    <p>这组页面跟随当前顶级 Variant。</p>
    <ul>
      <li v-for="child in children" :key="child.id">
        <a :href="child.url">{{ child.name }}</a>
        <span :class="['status-label', child.status]">{{ child.status }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.variant-family {
  margin: 20px 0;
  padding: 16px 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}

.variant-family h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 1.1rem;
}

.variant-family li span {
  margin-inline-start: 8px;
}
</style>
