<script setup>
import { ArrowRight } from "lucide-vue-next";
import { showcase } from "../content.js";
import ArrowLink from "./ArrowLink.vue";
import MediaSlot from "./MediaSlot.vue";
import Reveal from "./Reveal.vue";
import SectionHead from "./SectionHead.vue";
</script>

<!-- Real renders from SwiftFrame, each looping silently. Upright ones are shown whole, centred on the dark card. -->
<template>
  <section id="showcase" class="section">
    <div class="wrap">
      <SectionHead :eyebrow="showcase.eyebrow" :lines="showcase.heading">
        <template #right><ArrowLink :href="showcase.link.href">{{ showcase.link.label }}</ArrowLink></template>
      </SectionHead>
      <ul class="grid">
        <li v-for="(item, index) in showcase.items" :key="item.title">
          <Reveal :delay="(index % 3) * 0.07">
            <a href="#todo-example" class="card lift">
              <MediaSlot :src="item.src" :poster="item.poster" :label="item.title" :contain="item.upright" class="card__media" />
              <div class="card__text">
                <p class="eyebrow card__tag">{{ item.tag }}</p>
                <h3 class="card__title">{{ item.title }}</h3>
                <p class="card__sub">{{ item.sub }}</p>
                <p class="card__more">See how<ArrowRight aria-hidden="true" /></p>
              </div>
            </a>
          </Reveal>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; gap: 20px; }
@media (min-width: 640px) { .grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .grid { grid-template-columns: repeat(3, 1fr); } }
.card { display: block; overflow: hidden; border-radius: var(--radius-card); background: #fff; box-shadow: var(--card-line); }
.card:hover { box-shadow: var(--card-line), 0 18px 36px -22px rgb(20 21 22 / 0.35); }
.card__media { aspect-ratio: 16 / 9; background: #0b0d0e; }
.card__text { padding: 20px; }
.card__tag { font-size: 11px; }
.card__title { margin-top: 6px; font-family: var(--font-display); font-size: 19px; font-weight: 700; line-height: 1.25; letter-spacing: -0.02em; }
.card__sub { margin-top: 4px; font-size: 14px; color: var(--color-text-2); }
.card__more { display: flex; align-items: center; gap: 6px; margin-top: 12px; font-size: 14px; font-weight: 700; color: var(--color-green); }
.card__more svg { width: 16px; height: 16px; transition: transform 0.2s; }
.card:hover .card__more svg { transform: translateX(4px); }
</style>
