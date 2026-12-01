<script setup>
import { computed, ref } from "vue";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-vue-next";
import { workflow } from "../content.js";
import { useOnScreen, useReducedMotion } from "../composables/motion.js";
import SectionHead from "./SectionHead.vue";
import StepArt from "./StepArt.vue";

/** Five steps that advance every 7 seconds, with a progress underline. Tabs, arrows, arrow keys and pause all work. */
const STEP_MS = 7000;
const active = ref(0);
const paused = ref(false);
const section = ref(null);
const onScreen = useOnScreen(section);
// With reduced motion the underline doesn't run, so steps only change when a person chooses one.
const reduce = useReducedMotion();
const count = workflow.steps.length;
const go = (index) => (active.value = (index + count) % count);
const step = computed(() => workflow.steps[active.value]);
const number = (index) => String(index + 1).padStart(2, "0");

function onKeys(event) {
  if (event.key === "ArrowRight") go(active.value + 1);
  if (event.key === "ArrowLeft") go(active.value - 1);
}
</script>

<template>
  <section id="workflow" ref="section" class="section section--tall" :data-paused="!onScreen || paused">
    <div class="wrap">
      <SectionHead :eyebrow="workflow.eyebrow" :lines="workflow.heading" />

      <div role="tablist" aria-label="Workflow steps" class="tabs" @keydown="onKeys">
        <button
          v-for="(item, index) in workflow.steps"
          :id="`step-tab-${index}`"
          :key="item.title"
          role="tab"
          type="button"
          class="tab"
          :class="{ 'tab--on': index === active }"
          :aria-selected="index === active"
          aria-controls="step-panel"
          :tabindex="index === active ? 0 : -1"
          @click="go(index)"
        >
          <span class="tab__number">{{ number(index) }}</span>
          {{ item.title }}
          <span class="tab__track" aria-hidden="true">
            <span v-if="index === active" :key="active" class="tab__progress" :style="{ animationDuration: STEP_MS + 'ms' }" @animationend="!reduce && go(active + 1)" />
          </span>
        </button>
      </div>

      <div id="step-panel" role="tabpanel" :aria-labelledby="`step-tab-${active}`" class="panel">
        <div :key="active" class="panel__text">
          <p class="poster panel__number" aria-hidden="true">{{ number(active) }}</p>
          <h3 class="panel__title">{{ step.title }}</h3>
          <p class="panel__body">{{ step.body }}</p>
          <div class="panel__controls">
            <button type="button" class="round" aria-label="Previous step" @click="go(active - 1)"><ArrowLeft /></button>
            <button type="button" class="round" aria-label="Next step" @click="go(active + 1)"><ArrowRight /></button>
            <button type="button" class="round" :aria-label="paused ? 'Play steps' : 'Pause steps'" @click="paused = !paused">
              <Play v-if="paused" class="small" /><Pause v-else class="small" />
            </button>
          </div>
        </div>
        <div class="aurora panel__art">
          <div :key="active" class="panel__art-in"><StepArt :step="active" /></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tabs { display: flex; gap: 24px; margin: 0 -20px 40px; padding: 0 20px; overflow-x: auto; scrollbar-width: none; }
@media (min-width: 1024px) { .tabs { margin-bottom: 56px; } }
.tab { position: relative; display: flex; flex-shrink: 0; align-items: center; gap: 8px; height: 58px; white-space: nowrap; font-size: 15px; color: var(--color-text-3); transition: color 0.15s; }
.tab:hover { color: var(--color-ink); }
.tab--on { font-weight: 700; color: var(--color-ink); }
.tab__number { font-family: var(--font-mono); font-size: 11px; }
.tab__track { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--color-line); }
.tab__progress { display: block; height: 100%; transform-origin: left; background: var(--color-ink); animation: flow-progress linear both; }

.panel { display: grid; align-items: center; gap: 40px; }
@media (min-width: 1024px) { .panel { grid-template-columns: 1fr 540px; gap: 64px; } }
.panel__text { animation: panel-in 0.26s ease-out; }
.panel__number { font-size: 64px; color: var(--color-ink); }
@media (min-width: 1024px) { .panel__number { font-size: 96px; } }
.panel__title { margin-top: 12px; font-family: var(--font-display); font-size: 28px; font-weight: 700; line-height: 1.1; letter-spacing: -0.04em; }
@media (min-width: 1024px) { .panel__title { font-size: 35px; } }
.panel__body { margin-top: 12px; max-width: 28rem; font-size: 17px; line-height: 1.625; color: var(--color-text-2); }
.panel__controls { display: flex; gap: 8px; margin-top: 24px; }
.round { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 999px; background: #fff; box-shadow: var(--chip-ring); transition: box-shadow 0.15s, transform 0.15s; }
.round:hover { box-shadow: var(--chip-ring-on); }
.round:active { transform: scale(0.95); }
.round svg { width: 16px; height: 16px; }
.round svg.small { width: 14px; height: 14px; }
.panel__art { display: grid; place-items: center; width: 100%; max-width: 540px; aspect-ratio: 1; margin: 0 auto; border-radius: 7%; }
.panel__art-in { display: grid; place-items: center; width: 100%; animation: panel-in 0.26s ease-out; }
</style>
