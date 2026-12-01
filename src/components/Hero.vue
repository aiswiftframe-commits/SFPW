<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from "vue";
import { Play, X } from "lucide-vue-next";
import { hero } from "../content.js";
import { clamp, mapRange, onScrollFrame, useMediaQuery, useReducedMotion } from "../composables/motion.js";
import EditorDemo from "./EditorDemo.vue";
import HeroOverlay from "./HeroOverlay.vue";
import MediaSlot from "./MediaSlot.vue";

const reduce = useReducedMotion();
const roomy = useMediaQuery("(min-width: 1024px) and (min-height: 640px)");
const pinned = computed(() => roomy.value && !reduce.value);

/* ---------- Watch the demo: the product demo, with sound, in a dialog ---------- */
const dialog = ref(null);
const film = ref(null);
function watchFilm() {
  dialog.value?.showModal();
  film.value?.play().catch(() => {});
}
function closeFilm() {
  film.value?.pause();
  dialog.value?.close();
}

/* ---------- The pinned hero, driven by the scroll ---------- */

// Clip tiles float over the film, then drop toward the timeline as the page scrolls.
const flyers = [
  { left: "6%", top: "38%", bx: "3px", by: "5px", dx: 180, dy: 300 },
  { left: "76%", top: "32%", bx: "-4px", by: "4px", dx: -260, dy: 330 },
  { left: "82%", top: "58%", bx: "4px", by: "-4px", dx: -180, dy: 190 },
];

const root = ref(null);
const stage = ref(null);
const frame = ref(null);
const overlay = ref(null);
const panel = ref(null);
const note = ref(null);
const flyerEls = ref([]);
let slot = null;
const setSlot = (element) => (slot = element);

// Where the film has to go to cover the editor's preview, measured without transforms.
let target = { dx: 0, dy: 0, s: 0.54, ix: 0, iy: 0 };
function boxWithin(element, container) {
  let x = 0;
  let y = 0;
  for (let node = element; node && node !== container; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y, w: element.offsetWidth, h: element.offsetHeight };
}
function measure() {
  if (!stage.value || !frame.value || !slot) return;
  const f = boxWithin(frame.value, stage.value);
  const t = boxWithin(slot, stage.value);
  const s = Math.max(t.w / f.w, t.h / f.h); // cover the slot, keeping the film's shape
  target = { dx: t.x + t.w / 2 - (f.x + f.w / 2), dy: t.y + t.h / 2 - (f.y + f.h / 2), s, ix: (f.w - t.w / s) / 2, iy: (f.h - t.h / s) / 2 };
}

function paint() {
  if (!root.value) return;
  const box = root.value.getBoundingClientRect();
  const p = clamp(-box.top / Math.max(1, box.height - window.innerHeight));
  const raw = clamp((p - 0.03) / (0.55 - 0.03));
  const t = raw * raw * (3 - 2 * raw); // eased in and out
  const { dx, dy, s, ix, iy } = target;
  const scale = 1 + (s - 1) * t;
  const radius = 20 + (10 / s - 20) * t;
  const f = frame.value.style;
  f.transform = `translate(${dx * t}px, ${dy * t}px) scale(${scale})`;
  f.clipPath = `inset(${iy * t}px ${ix * t}px round ${radius}px)`;
  f.opacity = mapRange(p, [0.56, 0.62], [1, 0]);
  f.pointerEvents = p > 0.14 ? "none" : "auto";
  overlay.value.style.opacity = mapRange(p, [0, 0.14], [1, 0]);
  overlay.value.style.transform = `translateY(${mapRange(p, [0, 0.14], [0, -24])}px)`;
  panel.value.style.opacity = mapRange(p, [0.08, 0.4], [0, 1]);
  panel.value.style.transform = `translateY(${mapRange(p, [0.08, 0.45], [40, 0])}px)`;
  note.value.style.opacity = mapRange(p, [0, 0.08], [1, 0]);
  flyerEls.value.forEach((element, index) => {
    if (!element) return;
    const fly = flyers[index];
    const move = mapRange(p, [0.04, 0.5], [0, 1]);
    element.style.transform = `translate(${fly.dx * move}px, ${fly.dy * move}px) scale(${1 - 0.45 * move})`;
    element.style.opacity = mapRange(p, [0.38, 0.52], [1, 0]);
  });
}

let stop = null;
let resizer = null;
function startPinned() {
  measure();
  resizer = new ResizeObserver(() => {
    measure();
    paint();
  });
  resizer.observe(stage.value);
  if (slot) resizer.observe(slot);
  stop = onScrollFrame(paint);
}
function stopPinned() {
  stop?.();
  resizer?.disconnect();
  stop = resizer = null;
}
watch(
  pinned,
  async (on) => {
    stopPinned();
    if (on) {
      await nextTick();
      startPinned();
    }
  },
  { immediate: true, flush: "post" },
);
onBeforeUnmount(stopPinned);
</script>

<template>
  <!-- Desktop: pinned while the film lands on the editor's preview. Native scrolling throughout. -->
  <section v-if="pinned" id="top" ref="root" class="pinned">
    <div ref="stage" class="pinned__stage">
      <div ref="panel" class="aurora pinned__panel" style="opacity: 0">
        <EditorDemo :preview-ref="setSlot" class="pinned__editor" />
      </div>

      <div ref="frame" class="pinned__frame">
        <MediaSlot :src="hero.videoSrc" :poster="hero.posterSrc" label="Hero video" class="fill" />
        <div ref="overlay" class="fill">
          <div class="dim" aria-hidden="true" />
          <HeroOverlay />
          <button type="button" class="watch" @click="watchFilm">
            <span class="watch__icon"><Play aria-hidden="true" /></span>{{ hero.watchLabel }}
          </button>
        </div>
      </div>

      <div v-for="(fly, index) in flyers" :key="index" :ref="(element) => (flyerEls[index] = element)" class="flyer" :style="{ left: fly.left, top: fly.top }" aria-hidden="true">
        <div class="flyer__in" :style="{ animationDelay: 0.9 + index * 0.12 + 's' }">
          <div class="flyer__bob" :style="{ animationDuration: 3.2 + index * 0.5 + 's', '--bx': fly.bx, '--by': fly.by }">
            <img :src="hero.floatingClips[index].poster" alt="" class="flyer__tile" />
            <p class="flyer__name">↳ {{ hero.floatingClips[index].name }}</p>
          </div>
        </div>
      </div>

      <div ref="note" class="pinned__note"><p class="works">
        <span class="eyebrow works__label">Works with</span>
        <span v-for="item in hero.worksWith" :key="item" class="works__chip">{{ item }}</span>
      </p></div>
    </div>
  </section>

  <!-- Phones, tablets and reduced motion: no pinning, the editor simply follows the hero. -->
  <section v-else id="top" class="static">
    <div class="static__frame">
      <MediaSlot :src="hero.videoSrc" :poster="hero.posterSrc" label="Hero video" class="fill" />
      <div class="dim" aria-hidden="true" />
      <HeroOverlay />
      <button type="button" class="watch" @click="watchFilm">
        <span class="watch__icon"><Play aria-hidden="true" /></span>{{ hero.watchLabel }}
      </button>
    </div>
    <p class="works works--static">
      <span class="eyebrow works__label">Works with</span>
      <span v-for="item in hero.worksWith" :key="item" class="works__chip">{{ item }}</span>
    </p>
    <div class="aurora static__panel"><EditorDemo /></div>
  </section>

  <dialog ref="dialog" class="film" aria-label="The product demo" @close="film?.pause()" @click.self="closeFilm">
    <video ref="film" :src="hero.filmSrc" :poster="hero.filmPoster" controls playsinline preload="none" />
    <button type="button" class="film__close" aria-label="Close the film" @click="closeFilm"><X /></button>
  </dialog>
</template>

<style scoped>
.fill { position: absolute; inset: 0; }
/* Dims the film behind the headline, and fades with it as the film lands on the editor. */
.dim { position: absolute; inset: 0; background: radial-gradient(80% 70% at 50% 45%, rgb(10 16 20 / 0.45), rgb(10 16 20 / 0.72)); }

.pinned { position: relative; height: 250svh; }
.pinned__stage { position: sticky; top: 0; height: 100svh; overflow: hidden; }
.pinned__panel { position: absolute; left: 24px; right: 24px; bottom: 16px; top: calc(var(--nav-h) + 4px); padding: 20px; border-radius: 28px; }
@media (min-width: 1280px) { .pinned__panel { padding: 28px; } }
.pinned__editor { box-shadow: 0 30px 80px -40px rgb(14 58 49 / 0.55); }
.pinned__frame { position: absolute; left: 24px; right: 24px; bottom: 150px; top: var(--nav-h); background: var(--color-screen-2); will-change: transform; border-radius: 20px; overflow: hidden; }
.pinned__note { position: absolute; left: 24px; right: 24px; bottom: 104px; }

.flyer { position: absolute; z-index: 20; display: none; }
@media (min-width: 1024px) { .flyer { display: block; } }
.flyer__in { animation: fly-in 0.5s var(--ease-out-soft) both; }
@keyframes fly-in { from { opacity: 0; transform: rotate(-4deg) translateX(12px); } }
.flyer__bob { animation: bob 3.2s ease-in-out infinite alternate; }
.flyer__tile { width: 164px; height: 92px; border-radius: 8px; object-fit: cover; background: var(--color-screen); box-shadow: 0 0 0 1px rgb(255 255 255 / 0.18), 0 18px 40px -18px #000; }
.flyer__name { margin-top: 6px; font-family: var(--font-mono); font-size: 10px; color: rgb(255 255 255 / 0.7); }

.works { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px 12px; }
.works--static { margin-top: 20px; }
.works__label { color: var(--color-text-2); }
.works__chip { border-radius: 6px; background: #fff; padding: 2px 6px; font-family: var(--font-mono); font-size: 10px; color: var(--color-text-2); box-shadow: var(--card-line); }

.static { padding: calc(var(--nav-h) - 6px) 12px 0; }
@media (min-width: 640px) { .static { padding-inline: 24px; } }
.static__frame { position: relative; height: min(748px, calc(100svh - 120px)); min-height: 560px; overflow: hidden; border-radius: 20px; background: var(--color-screen-2); }
.static__panel { margin-top: 32px; padding: 12px; border-radius: 24px; }
@media (min-width: 640px) { .static__panel { padding: 20px; } }

.watch {
  position: absolute; right: 16px; bottom: 16px; z-index: 10; display: flex; align-items: center; gap: 10px; height: 44px; padding: 0 18px 0 8px;
  border-radius: 999px; background: rgb(255 255 255 / 0.15); font-size: 14px; font-weight: 700; color: #fff;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.35); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); transition: background-color 0.15s;
}
.watch:hover { background: rgb(255 255 255 / 0.25); }
.watch__icon { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 999px; background: #fff; color: var(--color-ink); }
.watch__icon svg { width: 12px; height: 12px; fill: currentColor; }

.film { margin: auto; width: min(1100px, 92vw); padding: 0; border: 0; border-radius: 16px; overflow: hidden; background: #000; box-shadow: 0 40px 100px -30px #000; }
.film::backdrop { background: rgb(6 11 10 / 0.8); backdrop-filter: blur(4px); }
.film video { width: 100%; aspect-ratio: 16 / 9; background: #000; }
.film__close { position: absolute; top: 12px; right: 12px; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 999px; background: rgb(255 255 255 / 0.15); color: #fff; }
.film__close svg { width: 18px; height: 18px; }
</style>
