<script setup>
import { Lock, ShieldCheck, Users } from "lucide-vue-next";
import { enterprise, links } from "../content.js";
import ArrowLink from "./ArrowLink.vue";
import Btn from "./Btn.vue";
import FillHeading from "./FillHeading.vue";
import Reveal from "./Reveal.vue";

const icons = [ShieldCheck, Users, Lock];
</script>

<template>
  <section id="enterprise" class="band-host enterprise">
    <div class="aurora band">
      <div class="wrap">
        <div class="head">
          <div>
            <p class="eyebrow head__eyebrow">{{ enterprise.eyebrow }}</p>
            <FillHeading :lines="enterprise.heading" from="rgb(20 21 22 / 0.22)" class="head__title" />
          </div>
          <div class="head__actions">
            <Btn :href="links.demo" arrow>Book a demo</Btn>
            <ArrowLink :href="links.trust">Visit the Trust Center</ArrowLink>
          </div>
        </div>
        <ul class="cards">
          <li v-for="(card, index) in enterprise.cards" :key="card.title">
            <Reveal :delay="index * 0.08" class="card">
              <span class="card__icon"><component :is="icons[index % icons.length]" aria-hidden="true" /></span>
              <h3 class="card__title">{{ card.title }}</h3>
              <p class="card__body">{{ card.body }}</p>
            </Reveal>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.enterprise { scroll-margin-top: 96px; }
.head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 40px; }
.head__eyebrow { margin-bottom: 16px; }
.head__title { font-family: var(--font-display); font-size: 32px; font-weight: 700; line-height: 1.08; letter-spacing: -0.03em; }
@media (min-width: 640px) { .head__title { font-size: 44px; } }
.head__actions { display: flex; flex-wrap: wrap; align-items: center; gap: 20px; }
.cards { display: grid; gap: 16px; }
@media (min-width: 768px) { .cards { grid-template-columns: repeat(3, 1fr); } }
.cards li { height: 100%; }
.card { height: 100%; padding: 24px; border-radius: var(--radius-card); background: #fff; box-shadow: 0 0 0 1px rgb(20 21 22 / 0.06); }
.card__icon { display: grid; place-items: center; width: 48px; height: 48px; margin-bottom: 20px; border-radius: 999px; background: var(--color-mint-panel); color: var(--color-green); }
.card__icon svg { width: 20px; height: 20px; }
.card__title { font-family: var(--font-display); font-size: 20px; font-weight: 700; letter-spacing: -0.02em; }
.card__body { margin-top: 6px; font-size: 14px; line-height: 1.625; color: var(--color-text-2); }
</style>
