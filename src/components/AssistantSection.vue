<script setup>
import { onBeforeUnmount, ref, watch } from "vue";
import { Check, Play } from "lucide-vue-next";
import { assistant } from "../content.js";
import { useOnScreen } from "../composables/motion.js";
import ArrowLink from "./ArrowLink.vue";
import FillHeading from "./FillHeading.vue";
import Reveal from "./Reveal.vue";

const section = ref(null);
const onScreen = useOnScreen(section);
const tab = ref(0);
const done = ref(0); // how many tool calls have finished
const total = assistant.calls.length;
let timer;

// While on screen, one call resolves every 420ms, the result holds a while, then it starts again.
function tick() {
  clearTimeout(timer);
  if (!onScreen.value) return;
  timer = setTimeout(() => {
    done.value = done.value > total + 8 ? 0 : done.value + 1;
    tick();
  }, done.value === 0 ? 900 : 420);
}
watch(onScreen, tick);
onBeforeUnmount(() => clearTimeout(timer));

function pick(index) {
  tab.value = index;
  done.value = 0;
  tick();
}
const state = (index) => (done.value > index ? "done" : done.value === index ? "working" : "waiting");
</script>

<template>
  <section ref="section" class="band-host">
    <div class="aurora band">
      <div class="wrap layout">
        <div>
          <span class="pill">{{ assistant.pill }}</span>
          <FillHeading :lines="assistant.heading" from="rgb(14 58 49 / 0.25)" to="var(--color-green-deep)" class="poster title" />
          <ArrowLink :href="assistant.link.href" class="link">{{ assistant.link.label }}</ArrowLink>
        </div>
        <Reveal class="on-dark window">
          <div class="window__chrome" aria-hidden="true">
            <span style="background: #ff5f57" /><span style="background: #febc2e" /><span style="background: #28c840" />
            <span class="window__name">assistant</span>
          </div>
          <div role="tablist" aria-label="Assistant" class="window__tabs">
            <button v-for="(name, index) in assistant.tabs" :key="name" role="tab" type="button" class="window__tab" :class="{ 'window__tab--on': index === tab }" :aria-selected="index === tab" @click="pick(index)">
              {{ name }}
            </button>
          </div>
          <div class="window__body">
            <p :key="tab" class="window__prompt">{{ assistant.prompt }}</p>
            <ul class="calls">
              <li v-for="(call, index) in assistant.calls" :key="call" class="call" :class="`call--${state(index)}`">
                <span class="call__tag">TOOL</span>
                {{ call }}
                <Check v-if="state(index) === 'done'" class="call__done" aria-label="done" />
                <span v-else class="call__spin" aria-hidden="true" />
              </li>
            </ul>
            <div v-if="done > total" class="result">
              <div class="result__thumb">
                <img :src="assistant.result.poster" alt="" />
                <Play aria-hidden="true" />
              </div>
              <p><span class="result__title">{{ assistant.result.title }}</span><span class="result__meta">{{ assistant.result.meta }}</span></p>
            </div>
          </div>
          <p class="window__foot">{{ assistant.endpoint }}</p>
        </Reveal>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; align-items: center; gap: 40px; }
@media (min-width: 1024px) { .layout { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); } }
.pill { display: inline-block; padding: 4px 12px; border-radius: 999px; background: var(--color-on-mint); font-size: 13px; font-weight: 700; color: #fff; }
.title { margin-top: 16px; font-size: 34px; }
@media (min-width: 640px) { .title { font-size: 45px; } }
@media (min-width: 1024px) { .title { font-size: 52px; } }
.link { margin-top: 24px; }

.window { overflow: hidden; border-radius: 16px; background: var(--color-window); color: #fff; box-shadow: 0 40px 80px -40px rgb(6 11 10 / 0.9); }
.window__chrome { display: flex; align-items: center; gap: 6px; padding: 10px 16px; background: var(--color-window-chrome); }
.window__chrome > span:not(.window__name) { width: 10px; height: 10px; border-radius: 999px; }
.window__name { margin-left: 12px; font-family: var(--font-mono); font-size: 11px; color: rgb(255 255 255 / 0.5); }
.window__tabs { display: flex; gap: 4px; padding: 8px 12px; overflow-x: auto; border-bottom: 1px solid rgb(255 255 255 / 0.1); scrollbar-width: none; }
.window__tab { flex-shrink: 0; padding: 6px 12px; border-radius: 8px; font-size: 13px; color: rgb(255 255 255 / 0.55); transition: color 0.15s, background-color 0.15s; }
.window__tab:hover { color: #fff; }
.window__tab--on { background: rgb(255 255 255 / 0.1); font-weight: 700; color: #fff; }
.window__body { min-height: 330px; padding: 20px; }
.window__prompt { width: fit-content; max-width: 85%; margin: 0 0 16px auto; padding: 8px 14px; border-radius: 12px; background: rgb(255 255 255 / 0.1); font-size: 14px; animation: rise 0.42s var(--ease-out-soft) both; }
.calls { display: grid; gap: 6px; font-family: var(--font-mono); font-size: 12px; }
.call { display: flex; align-items: center; gap: 12px; transition: opacity 0.3s; }
.call--done { opacity: 1; }
.call--working { opacity: 0.6; }
.call--waiting { opacity: 0; }
.call__tag { padding: 2px 6px; border-radius: 4px; background: rgb(76 216 180 / 0.15); font-size: 10px; color: var(--color-mint); }
.call__done { width: 14px; height: 14px; margin-left: auto; color: var(--color-mint); animation: pop 0.38s cubic-bezier(0.2, 0.8, 0.3, 1.2); }
.call__spin { width: 12px; height: 12px; margin-left: auto; border-radius: 999px; border: 2px solid rgb(255 255 255 / 0.2); border-top-color: var(--color-mint); animation: spin 0.7s linear infinite; }
.result { display: flex; align-items: center; gap: 12px; margin-top: 16px; padding: 12px; border-radius: 12px; background: rgb(255 255 255 / 0.06); animation: rise 0.38s ease both; }
.result__thumb { position: relative; display: grid; place-items: center; width: 96px; aspect-ratio: 16 / 9; overflow: hidden; border-radius: 8px; background: var(--color-screen); }
.result__thumb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.result__thumb svg { position: relative; width: 16px; height: 16px; fill: #fff; }
.result__title { display: block; font-weight: 700; }
.result__meta { font-family: var(--font-mono); font-size: 11px; color: rgb(255 255 255 / 0.5); }
.window__foot { padding: 10px 20px; border-top: 1px solid rgb(255 255 255 / 0.1); font-family: var(--font-mono); font-size: 11px; color: rgb(255 255 255 / 0.4); }
</style>
