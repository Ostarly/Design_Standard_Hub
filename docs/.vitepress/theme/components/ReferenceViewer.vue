<script setup lang="ts">
import { ref } from 'vue';
defineProps<{ src: string; alt: string }>();
const dialog = ref<HTMLDialogElement>();
</script>

<template>
  <figure class="reference-viewer"><button class="reference-open" @click="dialog?.showModal()" :aria-label="`放大：${alt}`"><img :src="src" :alt="alt" width="360" height="476" /><span>放大查看参考图</span></button><figcaption>Draft 示意图只表达布局；配色和尺寸不构成正式规范。</figcaption></figure>
  <dialog ref="dialog" class="reference-dialog" @click="e => { if (e.target === dialog) dialog?.close() }"><form method="dialog"><button autofocus>关闭预览</button></form><img :src="src" :alt="alt" /></dialog>
</template>
