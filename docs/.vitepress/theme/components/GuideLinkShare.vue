<script setup lang="ts">
import { computed, ref } from 'vue';
import config from '../../../../hub.config.json';

const props = defineProps<{ file: string; action: string }>();
const url = computed(() => `${config.repository}/blob/demo/${props.file}`);
const status = ref('');
const fallback = ref(false);

async function copyLink() {
  try {
    await navigator.clipboard.writeText(url.value);
    fallback.value = false;
    status.value = '链接已复制';
  } catch {
    fallback.value = true;
    status.value = '请手动复制下方链接';
  }
}
</script>

<template>
  <div class="guide-link-share">
    <button type="button" @click="copyLink">
      <span class="copy-icon" aria-hidden="true" />复制{{ action }}链接给 Agent
    </button>
    <span role="status">{{ status }}</span>
    <textarea v-if="fallback" :aria-label="`GitHub ${action}链接`" readonly :value="url" rows="3"
      @focus="($event.target as HTMLTextAreaElement).select()" />
  </div>
</template>

<style scoped>
.guide-link-share {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  margin: 20px 0;
}

button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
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

.copy-icon {
  width: 16px;
  height: 16px;
  background: currentColor;
  mask: var(--vp-icon-copy) no-repeat center / contain;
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
