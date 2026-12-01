<script setup>
import { computed } from "vue";
import { brand } from "../content.js";

const props = defineProps({ height: { type: Number, default: 28 } });
// The mark has built-in padding and shadow, so it's drawn a little larger than the text height.
const size = computed(() => {
  const h = Math.round(props.height * 1.3);
  return { h, w: Math.round((brand.logoWidth / brand.logoHeight) * h) };
});
</script>

<template>
  <span class="logo">
    <img
      :src="brand.logoSrc"
      :alt="brand.showNameBesideLogo ? '' : brand.name"
      :width="size.w"
      :height="size.h"
      :style="{ width: size.w + 'px', height: size.h + 'px' }"
      decoding="async"
    />
    <span v-if="brand.showNameBesideLogo" class="logo__name">{{ brand.name }}</span>
  </span>
</template>

<style scoped>
.logo { display: inline-flex; align-items: center; gap: 8px; }
.logo img { flex-shrink: 0; }
.logo__name { font-family: var(--font-display); font-size: 19px; font-weight: 700; letter-spacing: -0.025em; }
</style>
