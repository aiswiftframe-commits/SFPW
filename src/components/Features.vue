<script setup>
import { ref } from "vue";
import { ArrowRight } from "lucide-vue-next";
import { features } from "../content.js";
import { useOnScreen } from "../composables/motion.js";
import ArrowLink from "./ArrowLink.vue";
import SectionHead from "./SectionHead.vue";

const section = ref(null);
const onScreen = useOnScreen(section);
const cards = [...features.cards, ...features.cards];
// Each card shows real screens of the app, taken in turn.
const screen = (card, n) => features.screens[(card * 2 + n) % features.screens.length];
</script>

<template>
  <section id="features" ref="section" class="section" :data-paused="!onScreen">
    <div class="wrap">
      <SectionHead :lines="features.heading">
        <template #right><ArrowLink :href="features.link.href">{{ features.link.label }}</ArrowLink></template>
      </SectionHead>
    </div>
    <div class="marquee-host" aria-label="Feature previews">
      <div class="marquee row" style="--dur: 70s">
        <div v-for="(title, index) in cards" :key="index" :aria-hidden="index >= features.cards.length" class="aurora card">
          <span class="card__title">{{ title }}</span>
          <div class="card__shots">
            <template v-if="index % 3 === 0">
              <div class="shot-tile shot-tile--grow"><img :src="screen(index, 0)" alt="" class="shot" loading="lazy" /></div>
              <div class="shot-tile shot-tile--third"><img :src="screen(index, 1)" alt="" class="shot" loading="lazy" /></div>
            </template>
            <template v-else-if="index % 3 === 1">
              <div v-for="n in 3" :key="n" class="shot-tile shot-tile--grow"><img :src="screen(index, n)" alt="" class="shot" loading="lazy" /></div>
            </template>
            <div v-else class="shot-tile shot-tile--grow shot-tile--caption">
              <img :src="screen(index, 0)" alt="" class="shot" loading="lazy" />
              <span class="card__caption">Sample caption</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="wrap">
      <ul class="categories">
        <li v-for="category in features.categories" :key="category">
          <a href="#todo-feature" class="category">{{ category }}<ArrowRight aria-hidden="true" /></a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.row { gap: 16px; padding-right: 16px; }
.card { position: relative; flex-shrink: 0; width: 320px; height: 230px; overflow: hidden; padding: 16px; border-radius: var(--radius-card); }
.card__title { display: inline-block; padding: 4px 10px; border-radius: 999px; background: rgb(255 255 255 / 0.8); font-size: 12px; font-weight: 700; backdrop-filter: blur(8px); }
.card__shots { position: absolute; left: 16px; right: 16px; bottom: 16px; display: flex; gap: 8px; height: 130px; }
.shot-tile { overflow: hidden; border-radius: 12px; background: var(--color-screen); box-shadow: 0 10px 24px -14px rgb(6 11 10 / 0.6); }
.shot-tile--grow { flex: 1; min-width: 0; }
.shot-tile--third { width: 33%; }
.shot-tile--caption { position: relative; }
.card__caption { position: absolute; left: 0; right: 0; bottom: 12px; width: fit-content; margin: 0 auto; padding: 2px 8px; border-radius: 4px; background: #fff; font-size: 11px; font-weight: 700; }

.categories { display: grid; grid-template-columns: repeat(2, 1fr); column-gap: 24px; margin-top: 24px; }
@media (min-width: 640px) { .categories { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 1024px) { .categories { grid-template-columns: repeat(5, 1fr); } }
.category { display: flex; align-items: center; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid var(--color-line); font-family: var(--font-display); font-size: 17px; font-weight: 700; transition: border-color 0.15s; }
.category:hover { border-color: var(--color-ink); }
.category svg { width: 16px; height: 16px; transition: transform 0.2s; }
.category:hover svg { transform: translateX(4px); }
</style>
