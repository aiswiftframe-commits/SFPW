<script setup>
import { ref } from "vue";
import { logos } from "../content.js";
import { useOnScreen } from "../composables/motion.js";

const section = ref(null);
const onScreen = useOnScreen(section);
const row = [...logos.items, ...logos.items];
</script>

<template>
  <section ref="section" aria-label="Customers" class="logos" :data-paused="!onScreen">
    <p class="logos__line">{{ logos.line }}</p>
    <div class="marquee-host marquee-mask">
      <ul class="marquee logos__row" style="--dur: 54s">
        <li v-for="(name, index) in row" :key="index" :aria-hidden="index >= logos.items.length" class="logos__item" data-placeholder>
          <span class="logos__mark" aria-hidden="true" />{{ name }}
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.logos { padding-block: 40px; }
.logos__line { margin-bottom: 24px; padding: 0 20px; text-align: center; font-size: 14px; color: var(--color-text-2); }
.logos__row { align-items: center; gap: 56px; padding-right: 56px; }
.logos__item { display: flex; align-items: center; gap: 8px; height: 32px; font-family: var(--font-display); font-size: 18px; font-weight: 700; color: var(--color-text-3); white-space: nowrap; }
.logos__mark { width: 20px; height: 20px; border-radius: 4px; border: 2px dashed currentColor; }
</style>
