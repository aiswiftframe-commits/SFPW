<script setup>
import { ref } from "vue";
import { testimonials } from "../content.js";
import { useOnScreen } from "../composables/motion.js";
import ArrowLink from "./ArrowLink.vue";
import FillHeading from "./FillHeading.vue";
import Reveal from "./Reveal.vue";

const section = ref(null);
const onScreen = useOnScreen(section);
const row = [...testimonials.cards, ...testimonials.cards];
</script>

<template>
  <section ref="section" class="section section--tall" :data-paused="!onScreen">
    <div class="wrap">
      <FillHeading :lines="testimonials.heading" class="poster title" />
      <ul class="featured">
        <li v-for="(item, index) in testimonials.featured" :key="index">
          <Reveal :delay="index * 0.08">
            <figure class="on-dark quote">
              <span class="quote__logo" aria-hidden="true">LOGO</span>
              <blockquote class="quote__text">“{{ item.quote }}”</blockquote>
              <figcaption class="quote__by">
                <span class="avatar avatar--dark" aria-hidden="true" data-placeholder />
                <span><span class="quote__name">{{ item.name }}</span><span class="quote__role">{{ item.role }}</span></span>
                <ArrowLink href="#todo-story" class="quote__link">{{ item.link }}</ArrowLink>
              </figcaption>
            </figure>
          </Reveal>
        </li>
      </ul>
    </div>
    <div class="marquee-host marquee-mask cards-host">
      <ul class="marquee cards" style="--dur: 60s">
        <li v-for="(card, index) in row" :key="index" :aria-hidden="index >= testimonials.cards.length" class="card">
          <p class="eyebrow card__tag">{{ card.tag }}</p>
          <blockquote class="card__text">“{{ card.quote }}”</blockquote>
          <p class="card__by"><span class="avatar" aria-hidden="true" data-placeholder /><span><b>{{ card.name }}</b><span class="card__role">{{ card.role }}</span></span></p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.title { margin-bottom: 40px; font-size: 40px; }
@media (min-width: 640px) { .title { font-size: 56px; } }
@media (min-width: 1024px) { .title { font-size: 72px; } }
.featured { display: grid; gap: 20px; }
@media (min-width: 768px) { .featured { grid-template-columns: repeat(2, 1fr); } }
.featured li, .featured li > div { height: 100%; }
.quote { display: flex; height: 100%; flex-direction: column; gap: 28px; padding: 28px; border-radius: 16px; background: var(--color-green-deep); color: #fff; }
@media (min-width: 640px) { .quote { padding: 40px 40px 32px; } }
.quote__logo { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 8px; background: rgb(255 255 255 / 0.1); font-family: var(--font-mono); font-size: 9px; }
.quote__text { flex: 1; font-size: 18px; line-height: 1.45; }
@media (min-width: 640px) { .quote__text { font-size: 20px; } }
.quote__by { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
.quote__name { display: block; font-weight: 700; }
.quote__role { font-size: 13px; color: rgb(255 255 255 / 0.6); }
.quote__link { margin-left: auto; color: var(--color-mint); }
.avatar { flex-shrink: 0; width: 40px; height: 40px; border-radius: 999px; border: 2px dashed var(--color-text-3); }
.avatar--dark { border-color: rgb(255 255 255 / 0.4); }

.cards-host { margin-top: 20px; }
.cards { gap: 20px; padding-right: 20px; }
.card { display: flex; flex-shrink: 0; flex-direction: column; width: 300px; padding: 20px; border-radius: var(--radius-card); background: #fff; box-shadow: var(--card-line); }
.card__tag { width: fit-content; margin-bottom: 12px; padding: 2px 6px; border-radius: 4px; background: var(--color-side); font-size: 10px; }
.card__text { flex: 1; font-size: 15px; line-height: 1.375; }
.card__by { display: flex; align-items: center; gap: 12px; margin-top: 20px; font-size: 13px; }
.card__by b { display: block; }
.card__role { color: var(--color-text-2); }
</style>
