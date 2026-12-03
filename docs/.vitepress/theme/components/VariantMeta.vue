<script setup lang="ts">
import { useData } from 'vitepress';
import release from '../../release.json';
import catalog from '../../../catalog.json';
const { frontmatter } = useData();
</script>

<template>
  <div class="variant-meta"><span :class="['status-label', frontmatter.status]">{{ frontmatter.status }}</span><span>v{{ frontmatter.version }}</span><span>Enforce / Inherit / Adaptive</span><span v-if="frontmatter.example">非敏感示例</span></div>
  <p class="source-version">内容指纹 {{ catalog.contentRevision.slice(0, 12) }} · <a v-if="release.commit && !release.dirty" :href="`${catalog.repository}/tree/${release.commit}`">Git {{ release.commit.slice(0, 12) }}</a><span v-else>本地未提交预览；不可用作已发布版本</span></p>
</template>
