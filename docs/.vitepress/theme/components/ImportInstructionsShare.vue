<script setup lang="ts">
import { ref } from 'vue';
import { withBase } from 'vitepress';

const path = withBase('/guides/import-instructions');
const status = ref('');
const fallback = ref('');

async function copyLink() {
  const url = new URL(path, window.location.origin).href;
  try {
    await navigator.clipboard.writeText(url);
    fallback.value = '';
    status.value = '链接已复制，可以发给 Agent。';
  } catch {
    fallback.value = url;
    status.value = '请手动复制下方链接。';
  }
}
</script>

<template>
  <div class="import-instructions-share">
    <button type="button" @click="copyLink">复制 Instructions 链接</button>
    <span role="status">{{ status }}</span>
    <a v-if="fallback" :href="fallback">{{ fallback }}</a>
  </div>
</template>

<style scoped>
.import-instructions-share {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  margin: 20px 0;
}

button {
  min-height: 44px;
  padding: 0 16px;
  border-radius: 6px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  font-weight: 600;
}

button:hover {
  background: var(--vp-c-brand-2);
}

a {
  flex-basis: 100%;
  overflow-wrap: anywhere;
}
</style>
