<script setup>
import FillHeading from "./FillHeading.vue";

defineProps({ eyebrow: { type: String, default: "" }, lines: { type: Array, required: true } });
</script>

<template>
  <div class="section-head">
    <div>
      <p v-if="eyebrow" class="eyebrow section-head__eyebrow">{{ eyebrow }}</p>
      <FillHeading :lines="lines" class="poster section-head__title" />
    </div>
    <slot name="right" />
  </div>
</template>

<style scoped>
.section-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 32px; margin-bottom: 32px; }
.section-head__eyebrow { margin-bottom: 12px; }
.section-head__title { font-size: 32px; }
@media (min-width: 640px) { .section-head__title { font-size: 40px; } }
@media (min-width: 768px) { .section-head { margin-bottom: 40px; } }
@media (min-width: 1024px) { .section-head__title { font-size: 52px; } }
</style>
