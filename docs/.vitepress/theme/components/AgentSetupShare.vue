<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';

const path = withBase('/agent-setup.md');
const url = ref(path);
const status = ref('');
const fallback = ref(false);
const instruction = computed(() => `请阅读 ${url.value}，按照指引帮我在本地接入 Design Standard Hub，并验证 O1-A 的规范正文和参考图是否可读。`);
onMounted(() => { url.value = new URL(path, window.location.origin).href; });
async function copy() {
  try {
    await navigator.clipboard.writeText(instruction.value);
    fallback.value = false;
    status.value = '已复制，粘贴给你的 Agent 即可开始。';
  } catch {
    fallback.value = true;
    status.value = '请复制下方完整说明，发给 Agent。';
  }
}
</script>

<template>
  <section class="agent-setup-share" aria-label="Agent 本地接入">
    <span class="eyebrow">COPY TO YOUR AGENT</span>
    <p class="setup-prompt">请阅读接入指引，帮我完成本地配置。</p>
    <a :href="url" class="setup-url">{{ url }}</a>
    <button type="button" @click="copy">复制接入说明</button>
    <p class="setup-status" role="status">{{ status }}</p>
    <textarea v-if="fallback" aria-label="手动复制接入说明" readonly :value="instruction" rows="4" @focus="($event.target as HTMLTextAreaElement).select()" />
  </section>
</template>

<style scoped>
.agent-setup-share { margin: 28px 0 40px; padding: 24px; border: 1px solid var(--vp-c-divider); border-top: 3px solid var(--vp-c-brand-1); border-radius: 8px; background: var(--vp-c-bg-soft); }
.setup-prompt { margin: 12px 0 6px; font-size: 19px; font-weight: 600; line-height: 1.5; }
.setup-url { display: block; margin-bottom: 20px; overflow-wrap: anywhere; font: 13px/1.7 var(--vp-font-family-mono); }
button { min-height: 44px; padding: 10px 18px; border-radius: 6px; background: var(--vp-c-brand-1); color: var(--vp-c-bg); font-weight: 600; }
button:hover { background: var(--vp-c-brand-2); }
.setup-status { margin: 10px 0 0; color: var(--vp-c-text-2); font-size: 13px; }
.setup-status:empty { display: none; }
textarea { display: block; width: 100%; margin-top: 12px; padding: 12px; border: 1px solid var(--vp-c-divider); border-radius: 4px; background: var(--vp-c-bg); color: var(--vp-c-text-1); font: inherit; resize: vertical; }
</style>
