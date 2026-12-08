<script setup lang="ts">
import { ref } from 'vue';
import config from '../../../../hub.config.json';

const url = new URL('/guides/import-instructions', config.publicOrigin).href;
const status = ref('');
const fallback = ref('');

async function copyLink() {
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
    <button type="button" @click="copyLink">复制规范导入链接</button>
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
