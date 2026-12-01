<script setup>
import { Check } from "lucide-vue-next";
import { links, pricing } from "../content.js";
import Btn from "./Btn.vue";
import FillHeading from "./FillHeading.vue";

const hrefFor = (plan) => (plan.id === "free" ? links.downloadMac : `#/checkout?plan=${plan.id}`);
</script>

<template>
  <section class="section page">
    <div class="wrap">
      <FillHeading :lines="pricing.heading" class="poster title" />
      <ul class="plans">
        <li v-for="plan in pricing.plans" :key="plan.id" class="plan" :class="{ 'plan--featured': plan.featured }">
          <h2 class="display plan__name">{{ plan.name }}</h2>
          <p class="plan__desc">{{ plan.desc }}</p>
          <p class="plan__price"><span class="poster">{{ plan.price }}</span> {{ plan.per }}</p>
          <ul class="plan__features">
            <li v-for="feature in plan.features" :key="feature"><Check aria-hidden="true" />{{ feature }}</li>
          </ul>
          <Btn :href="hrefFor(plan)" :variant="plan.featured ? 'accent' : 'primary'" class="btn--center">{{ plan.cta }}</Btn>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.page { padding-top: 140px; }
.title { font-size: 48px; margin-bottom: 40px; }
@media (min-width: 1024px) { .title { font-size: 80px; } }
.plans { display: grid; gap: 16px; }
@media (min-width: 900px) { .plans { grid-template-columns: repeat(3, 1fr); } }
.plan { display: flex; flex-direction: column; gap: 16px; padding: 28px; border-radius: var(--radius-card); background: #fff; box-shadow: var(--card-line); }
.plan--featured { background: var(--color-mint-panel); box-shadow: inset 0 0 0 2px var(--color-mint); }
.plan__name { font-size: 24px; }
.plan__desc { color: var(--color-text-2); }
.plan__price { color: var(--color-text-2); font-size: 14px; }
.plan__price .poster { font-size: 48px; color: var(--color-ink); }
.plan__features { display: grid; gap: 8px; flex: 1; font-size: 15px; }
.plan__features li { display: flex; align-items: center; gap: 8px; }
.plan__features svg { width: 16px; height: 16px; flex-shrink: 0; color: var(--color-green); }
</style>
