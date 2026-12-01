<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";

/** A small rise and fade the first time it enters the viewport. Styles are in main.css (.reveal). */
const props = defineProps({ delay: { type: Number, default: 0 }, as: { type: String, default: "div" } });
const box = ref(null);
const seen = ref(false);
let observer;

onMounted(() => {
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        seen.value = true;
        observer.disconnect();
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  observer.observe(box.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <component :is="as" ref="box" class="reveal" :class="{ 'is-in': seen }" :style="{ transitionDelay: props.delay + 's' }">
    <slot />
  </component>
</template>
