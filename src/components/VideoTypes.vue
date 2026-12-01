<script setup>
import { ArrowRight } from "lucide-vue-next";
import { videoTypes } from "../content.js";
import ArrowLink from "./ArrowLink.vue";
import MediaSlot from "./MediaSlot.vue";
import Reveal from "./Reveal.vue";
import SectionHead from "./SectionHead.vue";
</script>

<template>
  <section class="section">
    <div class="wrap">
      <SectionHead :lines="videoTypes.heading">
        <template #right><ArrowLink :href="videoTypes.link.href">{{ videoTypes.link.label }}</ArrowLink></template>
      </SectionHead>
      <ul class="grid">
        <li v-for="(item, index) in videoTypes.items" :key="item.name">
          <Reveal :delay="index * 0.05">
            <a href="#todo-video-type" class="type">
              <div class="type__frame"><MediaSlot :poster="item.poster" :label="item.name" class="type__media" /></div>
              <p class="type__name">{{ item.name }}<ArrowRight aria-hidden="true" /></p>
            </a>
          </Reveal>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
@media (min-width: 640px) { .grid { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1024px) { .grid { grid-template-columns: repeat(6, 1fr); } }
.type { display: block; }
.type__frame { overflow: hidden; border-radius: 12px; }
.type__media { aspect-ratio: 4 / 5; transition: transform 0.3s ease-out; }
.type:hover .type__media { transform: scale(1.04); }
.type__name { display: flex; align-items: center; justify-content: space-between; margin-top: 12px; font-family: var(--font-display); font-size: 16px; font-weight: 700; }
.type__name svg { width: 16px; height: 16px; transition: transform 0.2s; }
.type:hover .type__name svg { transform: translateX(4px); }
</style>
