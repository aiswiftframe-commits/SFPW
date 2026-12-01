<script setup>
import { Check, FileVideo, Search, Upload } from "lucide-vue-next";
import { workflow } from "../content.js";

defineProps({ step: { type: Number, required: true } });
const stagger = (n) => ({ animation: `rise 0.38s var(--ease-out-soft) ${0.15 + n * 0.14}s both` });
</script>

<!-- The picture for each workflow step. Steps 2 to 4 show real screens of the app. -->
<template>
  <div v-if="step === 0" class="win">
    <p class="win__label"><Upload aria-hidden="true" />Drop footage</p>
    <p v-for="(file, n) in ['card_A001.mov', 'interview_take2.mp4', 'drone_ridge.mp4']" :key="file" class="file" :style="stagger(n)">
      <FileVideo class="mint" aria-hidden="true" />{{ file }}<Check class="mint file__done" aria-hidden="true" />
    </p>
  </div>

  <div v-else-if="step === 1" class="win win--split">
    <div>
      <p class="search"><Search aria-hidden="true" />“first office”</p>
      <p v-for="n in 5" :key="n" class="line" :class="{ 'line--hit': n === 3 }" :style="stagger(n - 1)">Transcript line {{ n }}</p>
    </div>
    <div class="shot-box"><img :src="workflow.art.find" alt="SwiftFrame's Footage page" class="shot" /></div>
  </div>

  <div v-else-if="step === 2" class="win">
    <div class="shot-box shot-box--wide"><img :src="workflow.art.cut" alt="SwiftFrame's Review page" class="shot" /></div>
    <div class="cuts">
      <span v-for="(width, n) in [22, 16, 28, 14, 20]" :key="n" :style="{ width: width + '%', animation: `flow-progress 0.4s var(--ease-out-soft) ${0.2 + n * 0.12}s both` }" />
    </div>
    <p class="ask">Tighten the intro and add captions<span class="caret" /></p>
  </div>

  <div v-else-if="step === 3" class="win">
    <div class="shot-box shot-box--video">
      <img :src="workflow.art.polish" alt="SwiftFrame's Make page" class="shot" />
      <span class="caption">Caption goes here</span>
    </div>
    <p v-for="(name, n) in ['Captions', 'Music', 'B-roll']" :key="name" class="toggle" :style="stagger(n + 1)">
      {{ name }}<span class="toggle__track"><span /></span>
    </p>
  </div>

  <div v-else class="win">
    <p class="win__label">Export</p>
    <div class="bar"><span /></div>
    <div class="formats">
      <span v-for="(format, n) in ['MP4', 'XML', 'Vertical 9:16', 'Captions .srt']" :key="format" :style="stagger(n)">{{ format }}</span>
    </div>
  </div>
</template>

<style scoped>
.win { width: 72%; padding: 16px; border-radius: 16px; background: var(--color-window); color: #fff; box-shadow: 0 30px 60px -30px rgb(6 11 10 / 0.8); }
.win--split { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.win__label { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; font-family: var(--font-mono); font-size: 11px; color: rgb(255 255 255 / 0.6); }
.win__label svg { width: 14px; height: 14px; }
.mint { color: var(--color-mint); }
.file { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; padding: 8px 10px; border-radius: 8px; background: rgb(255 255 255 / 0.06); font-size: 12px; }
.file svg { width: 14px; height: 14px; }
.file__done { margin-left: auto; }
.search { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; padding: 6px 8px; border-radius: 6px; background: rgb(255 255 255 / 0.08); font-family: var(--font-mono); font-size: 10px; color: rgb(255 255 255 / 0.6); }
.search svg { width: 12px; height: 12px; }
.line { margin-bottom: 4px; padding: 6px 8px; border-radius: 4px; background: rgb(255 255 255 / 0.05); font-size: 10px; color: rgb(255 255 255 / 0.5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.line--hit { background: rgb(76 216 180 / 0.2); color: var(--color-mint); box-shadow: inset 0 0 0 1px var(--color-mint); }
.shot-box { overflow: hidden; border-radius: 8px; background: var(--color-screen); }
.shot-box--wide { aspect-ratio: 16 / 7; margin-bottom: 12px; }
.shot-box--video { position: relative; aspect-ratio: 16 / 9; margin-bottom: 12px; }
.cuts { display: flex; gap: 4px; height: 28px; margin-bottom: 12px; }
.cuts span { transform-origin: left; border-radius: 4px; background: var(--color-app-clip); }
.ask { padding: 8px 12px; border-radius: 8px; background: rgb(255 255 255 / 0.08); font-size: 11px; color: rgb(255 255 255 / 0.7); }
.caret { display: inline-block; width: 1px; height: 12px; margin-left: 2px; vertical-align: middle; background: var(--color-mint); animation: caret 1s infinite; }
.caption { position: absolute; left: 0; right: 0; bottom: 12px; width: fit-content; margin: 0 auto; padding: 4px 8px; border-radius: 4px; background: #fff; font-size: 11px; font-weight: 700; color: var(--color-ink); animation: pop 0.38s var(--ease-out-soft) 0.3s both; }
.toggle { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; font-size: 12px; }
.toggle__track { display: flex; align-items: center; justify-content: flex-end; width: 28px; height: 16px; padding: 2px; border-radius: 999px; background: var(--color-mint); }
.toggle__track span { width: 12px; height: 12px; border-radius: 999px; background: var(--color-on-mint); }
.bar { height: 8px; margin-bottom: 12px; overflow: hidden; border-radius: 999px; background: rgb(255 255 255 / 0.1); }
.bar span { display: block; height: 100%; transform-origin: left; border-radius: 999px; background: var(--color-mint); animation: flow-progress 2.4s var(--ease-demo) 0.2s both; }
.formats { display: flex; flex-wrap: wrap; gap: 6px; }
.formats span { padding: 4px 10px; border-radius: 999px; background: rgb(255 255 255 / 0.08); font-size: 11px; }
</style>
