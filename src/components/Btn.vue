<script setup>
import { ArrowRight } from "lucide-vue-next";

/** Pill button. `arrow` adds the round arrow chip seen on primary calls to action. Styles are in main.css (.btn). */
defineProps({
  variant: { type: String, default: "primary" }, // primary, accent or secondary
  size: { type: String, default: "md" }, // sm, md or lg
  arrow: Boolean,
  href: { type: String, default: "#" },
});
</script>

<template>
  <a :href="href" class="btn" :class="[`btn--${variant}`, `btn--${size}`, { 'btn--arrow': arrow }]">
    <slot />
    <span v-if="arrow" class="btn__chip" aria-hidden="true"><ArrowRight :stroke-width="2.25" /></span>
  </a>
</template>
