<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { clamp, onScrollFrame, useReducedMotion } from "../composables/motion.js";

/**
 * A big heading whose letters fill from grey to ink, left to right, as it scrolls up the
 * viewport, one line after another. With reduced motion it is simply solid.
 */
const props = defineProps({
  lines: { type: Array, required: true },
  as: { type: String, default: "h2" },
  from: { type: String, default: "var(--color-ghost)" },
  to: { type: String, default: "var(--color-ink)" },
});

const heading = ref(null);
const progress = ref(0);
const reduce = useReducedMotion();
let stop;

onMounted(() => {
  stop = onScrollFrame(() => {
    if (!heading.value) return;
    // From when its top is 92% down the viewport to when it's halfway up.
    const top = heading.value.getBoundingClientRect().top;
    const height = window.innerHeight;
    const next = clamp((0.92 * height - top) / (0.42 * height));
    if (Math.abs(next - progress.value) > 0.001) progress.value = next;
  });
});
onBeforeUnmount(() => stop?.());

function fill(index) {
  const share = 1 / props.lines.length;
  const done = clamp((progress.value - index * share) / share);
  const at = -3 + 106 * done;
  return { backgroundImage: `linear-gradient(90deg, ${props.to} ${at}%, ${props.from} ${at}%)` };
}
</script>

<template>
  <component :is="as" ref="heading" :aria-label="reduce ? undefined : lines.join(' ')" :style="reduce ? { color: to } : undefined">
    <template v-if="reduce">
      <span v-for="line in lines" :key="line" class="fill-solid">{{ line }}</span>
    </template>
    <template v-else>
      <span v-for="(line, index) in lines" :key="line" class="fill-line" :style="fill(index)" aria-hidden="true">{{ line }}</span>
    </template>
  </component>
</template>
