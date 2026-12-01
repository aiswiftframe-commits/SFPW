<script setup>
import { Check, Download } from "lucide-vue-next";
import { closing, hero, links } from "../content.js";
import Btn from "./Btn.vue";
import Reveal from "./Reveal.vue";
</script>

<template>
  <section class="closing-host">
    <div class="on-dark closing">
      <img :src="closing.image" alt="" class="closing__mark" loading="lazy" aria-hidden="true" />
      <div class="closing__text">
        <h2 class="poster closing__title">
          <span v-for="line in closing.heading" :key="line">{{ line }}</span>
        </h2>
        <Reveal class="closing__ctas">
          <Btn :href="links.downloadMac" variant="accent" size="lg"><Download class="cta-icon" aria-hidden="true" />{{ hero.primaryCta }}</Btn>
          <Btn :href="links.demo" variant="secondary" size="lg">{{ hero.secondaryCta }}</Btn>
        </Reveal>
        <ul class="closing__notes">
          <li v-for="note in hero.notes" :key="note"><Check aria-hidden="true" />{{ note }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.closing-host { padding: 0 12px; }
@media (min-width: 640px) { .closing-host { padding-inline: 24px; } }
.closing { position: relative; overflow: hidden; padding: 80px 20px; border-radius: 28px; background: var(--color-green-deep); text-align: center; color: #fff; }
@media (min-width: 1024px) { .closing { border-radius: var(--radius-band); } }
/* The app's mark, glowing faintly behind the heading. */
.closing__mark {
  position: absolute; top: 50%; left: 50%; width: min(520px, 70%); translate: -50% -50%; opacity: 0.35;
  -webkit-mask-image: radial-gradient(closest-side, #000, transparent); mask-image: radial-gradient(closest-side, #000, transparent);
}
.closing__text { position: relative; }
.closing__title { font-size: 48px; }
@media (min-width: 640px) { .closing__title { font-size: 72px; } }
@media (min-width: 1024px) { .closing__title { font-size: 96px; } }
.closing__title span { display: block; }
.closing__ctas { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 16px; margin-top: 32px; }
.closing__notes { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 24px; margin-top: 20px; font-size: 13px; }
.closing__notes li { display: flex; align-items: center; gap: 6px; }
.closing__notes svg { width: 14px; height: 14px; color: var(--color-mint); }
</style>
