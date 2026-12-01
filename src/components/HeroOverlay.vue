<script setup>
import { Check, Download, Pointer } from "lucide-vue-next";
import { hero, links } from "../content.js";
import Btn from "./Btn.vue";
</script>

<!-- Headline, calls to action and notes over the hero's film. Each part arrives in turn as the page loads. -->
<template>
  <div class="on-dark overlay">
    <h1 class="poster overlay__title">
      <span v-for="(line, index) in hero.headline" :key="line" class="overlay__line">
        <span :style="{ animationDelay: 0.1 + index * 0.09 + 's' }">{{ line }}</span>
      </span>
    </h1>
    <div class="overlay__ctas">
      <span class="overlay__primary">
        <Pointer class="overlay__hand" aria-hidden="true" />
        <Btn :href="links.downloadMac" variant="accent" size="lg"><Download class="cta-icon" aria-hidden="true" />{{ hero.primaryCta }}</Btn>
        <span v-if="hero.badge" class="overlay__badge">{{ hero.badge }}</span>
      </span>
      <Btn :href="links.demo" variant="secondary" size="lg" class="overlay__secondary">{{ hero.secondaryCta }}</Btn>
    </div>
    <ul class="overlay__notes">
      <li v-for="(note, index) in hero.notes" :key="note">
        <span v-if="index === 0" class="overlay__check"><Check :stroke-width="3" aria-hidden="true" /></span>
        <span v-else aria-hidden="true">·</span>
        {{ note }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.overlay {
  position: relative; z-index: 10; display: flex; height: 100%; flex-direction: column; align-items: center; justify-content: center;
  padding: 0 20px 24px; text-align: center; color: #fff;
}
.overlay__title { font-size: 39px; }
@media (min-width: 640px) { .overlay__title { font-size: 64px; } }
@media (min-width: 1024px) { .overlay__title { font-size: 86px; } }
@media (min-width: 1280px) { .overlay__title { font-size: clamp(86px, 7.4vw, 112px); } }
.overlay__line { display: block; overflow: hidden; padding-bottom: 0.04em; }
.overlay__line > span { display: block; animation: unmask 0.7s var(--ease-out-soft) both; }
@keyframes unmask { from { transform: translateY(105%); } }

.overlay__ctas { margin-top: 28px; display: flex; flex-direction: column; align-items: center; gap: 16px; animation: cta-in 0.5s var(--ease-out-soft) 0.5s both; }
@media (min-width: 640px) { .overlay__ctas { flex-direction: row; } }
@keyframes cta-in { from { opacity: 0; transform: translateY(18px) scale(0.94); } }
.overlay__primary { position: relative; }
.overlay__hand {
  display: none; position: absolute; left: -44px; top: 50%; width: 28px; height: 28px;
  translate: 0 -50%; rotate: 90deg; animation: hand-nudge 1.2s ease-in-out 0.8s 1;
}
@media (min-width: 640px) { .overlay__hand { display: block; } }
.overlay__badge {
  position: absolute; top: -16px; right: 24px; border-radius: 6px; background: var(--color-gold); padding: 4px 8px;
  font-family: var(--font-mono); font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-gold-ink);
  animation: badge-bob 3.6s ease-in-out infinite;
}
/* On a phone the second call to action is a plain underlined link. */
@media (max-width: 639px) {
  .overlay__secondary { height: auto; padding: 0; background: transparent; box-shadow: none; font-size: 15px; color: #fff; text-decoration: underline; text-underline-offset: 4px; }
  .overlay__secondary:hover { box-shadow: none; }
}
.overlay__notes {
  margin-top: 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 4px 16px; font-size: 13px;
  animation: fade-in 0.4s 0.75s both;
}
.overlay__notes li { display: flex; align-items: center; gap: 6px; }
.overlay__check { display: grid; place-items: center; width: 16px; height: 16px; border-radius: 999px; background: var(--color-mint); color: var(--color-on-mint); }
.overlay__check svg { width: 12px; height: 12px; }
</style>
