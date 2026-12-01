<script setup>
import { Check } from "lucide-vue-next";
import { links, signup } from "../content.js";
import Btn from "./Btn.vue";
import FillHeading from "./FillHeading.vue";
import MediaSlot from "./MediaSlot.vue";
import Reveal from "./Reveal.vue";
</script>

<template>
  <section id="platforms" class="section">
    <div class="wrap layout">
      <Reveal class="on-dark signup">
        <MediaSlot :poster="signup.image" label="Signup image" position="left top" class="signup__image" />
        <div class="signup__text">
          <span class="signup__eyebrow">{{ signup.eyebrow }}</span>
          <h2 class="poster signup__title">{{ signup.heading[0] }}<span class="signup__mint">{{ signup.heading[1] }}</span></h2>
          <ul class="signup__checks">
            <li v-for="check in signup.checks" :key="check"><span class="signup__tick"><Check :stroke-width="3" aria-hidden="true" /></span>{{ check }}</li>
          </ul>
          <Btn :href="links.signUp" variant="accent" arrow class="signup__cta">Sign up free</Btn>
        </div>
      </Reveal>
      <div>
        <FillHeading :lines="signup.platformsHeading" class="poster platforms__title" />
        <ul class="platforms">
          <li v-for="(platform, index) in signup.platforms" :key="platform.name">
            <Reveal :delay="(index % 3) * 0.05">
              <a href="#todo-platform" class="platform lift">
                <span class="platform__icon" aria-hidden="true" data-placeholder />
                <span v-if="platform.badge" class="platform__badge">{{ platform.badge }}</span>
                <span class="platform__name">{{ platform.name }} <span aria-hidden="true">→</span></span>
                <span class="platform__desc">{{ platform.desc }}</span>
              </a>
            </Reveal>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; gap: 24px; }
@media (min-width: 1024px) { .layout { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 32px; } }

.signup { position: relative; display: flex; min-height: 420px; flex-direction: column; justify-content: flex-end; overflow: hidden; padding: 28px; border-radius: var(--radius-card); background: var(--color-green-deep); color: #fff; }
@media (min-width: 1024px) { .signup { padding: 36px; } }
.signup__image { position: absolute; left: 0; right: 0; top: 0; height: 55%; opacity: 0.75; -webkit-mask-image: linear-gradient(#000, transparent); mask-image: linear-gradient(#000, transparent); }
.signup__text { position: relative; }
.signup__eyebrow { display: inline-block; padding: 4px 8px; border-radius: 4px; background: rgb(255 255 255 / 0.1); font-family: var(--font-mono); font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; }
.signup__title { margin-top: 16px; font-size: 36px; }
@media (min-width: 640px) { .signup__title { font-size: 44px; } }
.signup__mint { display: block; color: var(--color-mint); }
.signup__checks { display: grid; gap: 8px; margin-top: 20px; font-size: 15px; font-weight: 700; }
.signup__checks li { display: flex; align-items: center; gap: 10px; }
.signup__tick { display: grid; place-items: center; width: 20px; height: 20px; border-radius: 999px; background: var(--color-mint); color: var(--color-on-mint); }
.signup__tick svg { width: 14px; height: 14px; }
.signup__cta { margin-top: 28px; }

.platforms__title { margin-bottom: 24px; font-size: 32px; }
@media (min-width: 640px) { .platforms__title { font-size: 40px; } }
@media (min-width: 1024px) { .platforms__title { font-size: 44px; } }
.platforms { display: grid; gap: 12px; }
@media (min-width: 640px) { .platforms { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1280px) { .platforms { grid-template-columns: repeat(3, 1fr); } }
.platforms li, .platforms li > div { height: 100%; }
.platform { position: relative; display: block; height: 100%; padding: 16px; border-radius: 16px; background: #fff; box-shadow: var(--card-line); }
.platform:hover { box-shadow: 0 0 0 1.5px var(--color-on-mint); }
.platform__icon { display: block; width: 24px; height: 24px; margin-bottom: 12px; border-radius: 6px; border: 2px dashed var(--color-text-3); }
.platform__badge { position: absolute; top: 12px; right: 12px; padding: 2px 8px; border-radius: 999px; background: var(--color-on-mint); font-family: var(--font-mono); font-size: 10px; text-transform: uppercase; color: #fff; }
.platform__name { display: block; font-family: var(--font-display); font-size: 16px; font-weight: 700; }
.platform__desc { display: block; margin-top: 4px; font-size: 13px; line-height: 1.375; color: var(--color-text-2); }
</style>
