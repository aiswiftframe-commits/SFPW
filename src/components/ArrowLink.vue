<script setup>
import { ArrowRight } from "lucide-vue-next";

defineProps({ href: { type: String, default: "#" } });
</script>

<template>
  <a :href="href" class="arrow-link">
    <span><slot /></span>
    <ArrowRight aria-hidden="true" />
  </a>
</template>
