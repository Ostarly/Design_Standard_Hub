<script setup lang="ts">
import { ref } from 'vue';
import config from '../../../../hub.config.json';

const url = `${config.repository}/blob/demo/IMPORT_INSTRUCTIONS.md`;
const status = ref('');
const fallback = ref(false);

async function copyLink() {
  try {
    await navigator.clipboard.writeText(url);
    fallback.value = false;
    status.value = '链接已复制';
  } catch {
    fallback.value = true;
    status.value = '请手动复制下方链接';
  }
}
</script>

<template>
  <div class="import-instructions-share">
    <button type="button" @click="copyLink">复制导入链接给 Agent</button>
    <span role="status">{{ status }}</span>
    <textarea v-if="fallback" aria-label="GitHub 规范导入链接" readonly :value="url" rows="3"
      @focus="($event.target as HTMLTextAreaElement).select()" />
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

textarea {
  width: 100%;
  min-width: 0;
  padding: 10px 12px;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font: 14px/1.5 var(--vp-font-family-mono);
  resize: vertical;
  overflow-wrap: anywhere;
}
</style>
