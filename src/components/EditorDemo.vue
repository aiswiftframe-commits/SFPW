<script setup>
import { ref } from "vue";
import {
  ArrowLeftToLine, ArrowRightToLine, Columns2, Download, Film, Folders, History, Layers, Link, ListChecks, Lock, MousePointer2,
  Palette, Play, Plug, Plus, Redo2, Rows3, Scissors, Settings, SlidersHorizontal, Sparkles, SquareDashed, Type, Undo2, WandSparkles,
} from "lucide-vue-next";
import { brand, editor } from "../content.js";
import { useOnScreen } from "../composables/motion.js";
import EditorChat from "./EditorChat.vue";
import MediaSlot from "./MediaSlot.vue";

/**
 * The product demo is the app itself: SwiftFrame's Editor as it is today, in its own graphite theme and Geist type, with the
 * side rail, the top bar, the preview with the floating assistant bar, the tool row and the tracks. The preview plays a real
 * cut the app made. `previewRef` is handed the preview window, so the hero can land its film on it.
 */
defineProps({ previewRef: { type: Function, default: null } });

const root = ref(null);
const onScreen = useOnScreen(root);

// The side rail, in the app's order. The Editor is the open page.
const rail = [
  { label: "Projects", icon: Folders },
  { label: "Editor", icon: SquareDashed, on: true },
  { label: "Footage", icon: Film },
  { label: "Style", icon: Palette },
  { label: "Resolve", icon: Layers },
  { label: "Assistant", icon: Sparkles },
  { label: "Make", icon: WandSparkles },
  { label: "Activity", icon: History },
  { label: "Setup", icon: Plug },
];
const tools = [
  { label: "Select", icon: MousePointer2, on: true },
  { label: "Blade", icon: Scissors },
  { label: "Linked", icon: Link, on: true },
  { label: "Split all", icon: Columns2, text: true },
  { label: "Cut left", icon: ArrowLeftToLine, text: true },
  { label: "Cut right", icon: ArrowRightToLine, text: true },
  { label: "Text", icon: Type, text: true },
];
const ticks = ["00:00", "00:04", "00:08", "00:12", "00:16", "00:20", "00:24", "00:28", "00:32"];
// The take's speech as peaks, fifty a second in the app; a seeded handful here, so every load draws the same wave.
const wave = Array.from({ length: 64 }, (_, i) => 18 + Math.round(70 * Math.abs(Math.sin(i * 1.7) * Math.sin(i * 0.37 + 1))));
</script>

<template>
  <div ref="root" class="app" role="group" :aria-label="`${brand.name}'s Editor, with a real cut playing`" :data-paused="!onScreen">
    <!-- Side rail -->
    <nav class="rail" aria-label="Pages">
      <img :src="brand.logoSrc" alt="" class="rail__mark" />
      <span v-for="item in rail" :key="item.label" class="rail__item" :class="{ 'rail__item--on': item.on }" :title="item.label">
        <component :is="item.icon" aria-hidden="true" />
      </span>
      <span class="rail__item rail__item--end" title="Settings"><Settings aria-hidden="true" /></span>
    </nav>

    <!-- Top bar -->
    <header class="top">
      <b class="top__stem">{{ editor.project }}</b>
      <span class="top__timeline"><Rows3 aria-hidden="true" />{{ editor.timeline }}</span>
      <span class="top__icon top__plus" aria-hidden="true"><Plus /></span>
      <span class="top__sep" aria-hidden="true">›</span>
      <span class="revs" aria-label="Revisions">
        <span v-for="(rev, index) in editor.revisions" :key="rev" class="rev" :class="{ 'rev--on': index === editor.revisions.length - 1 }">{{ rev }}</span>
      </span>
      <span class="top__clock">{{ editor.length }}</span>
      <span class="top__end">
        <span class="top__icon top__undo" aria-hidden="true"><Undo2 /></span>
        <span class="top__icon top__undo" aria-hidden="true"><Redo2 /></span>
        <span class="tool-btn top__media"><Film aria-hidden="true" /><span>Media · {{ editor.clipCount }} clips</span></span>
        <span class="tool-btn top__wide"><SlidersHorizontal aria-hidden="true" /><span>Inspect</span></span>
        <span class="tool-btn top__wide"><ListChecks aria-hidden="true" /><span>Review</span></span>
        <span class="btn btn--line top__resolve"><Layers aria-hidden="true" /><span>Build in Resolve</span></span>
        <span class="btn btn--mint"><Download aria-hidden="true" /><span>Export MP4</span></span>
      </span>
    </header>

    <!-- Preview, with the assistant bar floating under the video -->
    <div class="stage">
      <div :ref="previewRef" class="player">
        <MediaSlot :src="editor.preview.src" :poster="editor.preview.poster" label="The cut" class="player__media" />
      </div>
      <EditorChat :playing="onScreen" class="stage__bar" />
    </div>

    <!-- Transport and tools, then the tracks -->
    <section class="timeline" aria-label="Timeline">
      <div class="transport">
        <span class="transport__play" aria-hidden="true"><Play /></span>
        <span class="transport__time">00:00:08:12 <span class="faint">/ 00:00:33:33</span></span>
        <span class="tools" aria-hidden="true">
          <span v-for="tool in tools" :key="tool.label" class="tool" :class="{ 'tool--on': tool.on, 'tool--text': tool.text }">
            <component :is="tool.icon" /><span v-if="tool.text">{{ tool.label }}</span>
          </span>
        </span>
      </div>
      <div class="ruler" aria-hidden="true"><span v-for="tick in ticks" :key="tick">{{ tick }}</span></div>
      <div class="tracks">
        <div class="row row--t"><span class="row__name">T</span><span class="lane">
          <span class="chip chip--title" :style="{ width: editor.title.share + '%' }">{{ editor.title.text }}</span>
        </span></div>
        <div class="row row--c"><span class="row__name">C</span><span class="lane"><span class="lane__note">Captions off</span></span></div>
        <div class="row row--b"><span class="row__name">B</span><span class="lane" /></div>
        <div class="row row--v2"><span class="row__name">V2 <Lock aria-hidden="true" /></span><span class="lane" /></div>
        <div class="row row--v1"><span class="row__name">V1 <Lock aria-hidden="true" /></span><span class="lane">
          <span v-for="(piece, index) in editor.pieces" :key="piece.name" class="piece" :class="{ 'piece--picked': index === 1 }" :style="{ width: piece.share + '%' }">
            <span class="piece__name">{{ piece.name }} · {{ piece.length }}</span>
            <span class="piece__time">00:00:00:00</span>
          </span>
        </span></div>
        <div class="row row--a1"><span class="row__name">A1 <Lock aria-hidden="true" /></span><span class="lane">
          <span class="audio" :style="{ width: editor.pieces[0].share + '%' }">
            <span v-for="(peak, index) in wave" :key="index" class="audio__peak" :style="{ height: peak + '%' }" />
          </span>
          <span class="audio audio--quiet" :style="{ width: editor.pieces[1].share + '%' }" />
        </span></div>
        <div class="playhead" aria-hidden="true"><span /></div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* The app's own type: Geist for words, Geist Mono for anything exact (app/lib/theme.dart). */
@font-face { font-family: "Geist"; src: url("../assets/fonts/Geist-Regular.ttf") format("truetype"); font-weight: 400; font-display: swap; }
@font-face { font-family: "Geist"; src: url("../assets/fonts/Geist-Medium.ttf") format("truetype"); font-weight: 500; font-display: swap; }
@font-face { font-family: "Geist"; src: url("../assets/fonts/Geist-SemiBold.ttf") format("truetype"); font-weight: 600; font-display: swap; }
@font-face { font-family: "Geist Mono"; src: url("../assets/fonts/GeistMono-Regular.ttf") format("truetype"); font-weight: 400; font-display: swap; }

/* The app's colours (Tone in app/lib/theme.dart). Mint marks only what's active or primary. */
.app {
  --page: #0e0f11; --card: #17181b; --preview: #131417; --well: #101113; --line: rgb(255 255 255 / 0.07);
  --bright: #e8e9eb; --soft: #c9cbd0; --quiet: #9a9ca3; --faint: #868991; --mint: #4cd8b4; --on-mint: #0b2620; --amber: #f2c040;
  --piece: #252a31;
  display: grid; width: 100%; height: 100%; min-height: 0; overflow: hidden; border-radius: 16px;
  grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr) auto;
  background: var(--page); color: var(--bright); font-family: "Geist", system-ui, sans-serif; font-size: 12px;
  box-shadow: 0 0 0 1px rgb(255 255 255 / 0.06);
}
@media (min-width: 1024px) { .app { grid-template-columns: 56px minmax(0, 1fr); } }
svg { flex-shrink: 0; width: 15px; height: 15px; }
.faint { color: var(--faint); }

/* Side rail */
.rail { display: none; grid-row: 1 / span 3; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0; border-right: 1px solid var(--line); background: #0b0c0e; }
@media (min-width: 1024px) { .rail { display: flex; } }
.rail__mark { width: 28px; height: 28px; margin-bottom: 10px; border-radius: 7px; }
.rail__item { display: grid; place-items: center; width: 38px; height: 34px; border-radius: 9px; color: var(--quiet); }
.rail__item svg { width: 17px; height: 17px; }
.rail__item--on { background: rgb(76 216 180 / 0.13); color: var(--mint); box-shadow: inset 0 0 0 1px rgb(76 216 180 / 0.3); }
.rail__item--end { margin-top: auto; }

/* Top bar */
.top { display: flex; align-items: center; gap: 8px; min-width: 0; padding: 10px 12px; white-space: nowrap; }
.top__stem { overflow: hidden; text-overflow: ellipsis; font-size: 13px; font-weight: 600; }
.top__timeline { display: none; align-items: center; gap: 6px; color: var(--soft); font-weight: 500; }
.top__sep { display: none; color: var(--faint); }
.top__icon { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 7px; color: var(--quiet); }
.top__plus { display: none; }
.revs { display: none; gap: 2px; padding: 3px; border-radius: 9px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); }
.rev { padding: 3px 12px; border-radius: 7px; font-family: "Geist Mono", monospace; font-size: 11px; color: var(--faint); }
.rev--on { background: #212328; color: var(--bright); box-shadow: inset 0 0 0 1px var(--line); }
.top__clock { display: none; font-family: "Geist Mono", monospace; font-size: 11px; color: var(--quiet); }
.top__end { margin-left: auto; display: flex; align-items: center; gap: 4px; }
.top__end .top__undo, .top__end .top__media, .top__end .top__wide, .top__end .top__resolve { display: none; }
@media (min-width: 640px) {
  .top__timeline, .top__sep, .top__plus, .revs { display: flex; }
  .top__end .top__media { display: inline-flex; }
}
@media (min-width: 1024px) { .top__clock { display: inline; } .top__end .top__undo { display: grid; } }
@media (min-width: 1280px) { .top__end .top__wide, .top__end .top__resolve { display: inline-flex; } }
.tool-btn { align-items: center; gap: 6px; height: 28px; padding: 0 9px; border-radius: 8px; color: var(--soft); font-weight: 500; }
.btn { display: inline-flex; align-items: center; gap: 7px; height: 30px; padding: 0 12px; border-radius: 9px; font-weight: 600; }
.btn svg { width: 14px; height: 14px; }
.btn--line { box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.14); color: var(--bright); }
.btn--mint { background: var(--mint); color: var(--on-mint); }

/* Preview */
.stage { position: relative; display: flex; min-height: 0; flex-direction: column; align-items: center; gap: 10px; margin: 0 12px 10px; padding: 12px 12px 14px;
  border-radius: 14px; background: var(--preview); box-shadow: inset 0 0 0 1px var(--line); }
.player { position: relative; width: min(100%, calc((100% - 0px) * 1)); flex: 1; min-height: 160px; max-width: 760px; aspect-ratio: 16 / 9; overflow: hidden; border-radius: 12px; background: #000; }
.player__media { position: absolute; inset: 0; }
.stage__bar { width: min(100%, 640px); }

/* Transport, tools and tracks */
.timeline { margin: 0 12px 12px; padding: 8px 10px 10px; border-radius: 14px; background: var(--card); box-shadow: inset 0 0 0 1px var(--line); }
.transport { display: flex; align-items: center; gap: 12px; min-width: 0; margin-bottom: 8px; }
.transport__play { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 999px; background: var(--bright); color: var(--page); }
.transport__play svg { width: 13px; height: 13px; fill: currentColor; margin-left: 2px; }
.transport__time { font-family: "Geist Mono", monospace; font-size: 11px; white-space: nowrap; }
.tools { display: none; align-items: center; gap: 2px; min-width: 0; overflow: hidden; padding: 3px; border-radius: 10px; background: var(--well); box-shadow: inset 0 0 0 1px var(--line); }
@media (min-width: 768px) { .tools { display: flex; } }
.tool { display: inline-flex; align-items: center; gap: 6px; height: 26px; padding: 0 8px; border-radius: 7px; color: var(--soft); white-space: nowrap; }
.tool svg { width: 14px; height: 14px; }
.tool--on { background: rgb(76 216 180 / 0.13); color: var(--mint); }
.ruler { display: flex; margin: 0 0 4px 38px; font-family: "Geist Mono", monospace; font-size: 9.5px; color: var(--faint); }
.ruler span { flex: 1; }
@media (max-width: 767px) { .ruler span:nth-child(even) { display: none; } }
.tracks { position: relative; display: grid; gap: 3px; }
.row { display: grid; grid-template-columns: 34px minmax(0, 1fr); align-items: stretch; gap: 4px; }
.row__name { display: flex; align-items: center; gap: 3px; font-family: "Geist Mono", monospace; font-size: 9.5px; color: var(--faint); }
.row__name svg { width: 9px; height: 9px; }
.lane { position: relative; display: flex; gap: 2px; min-width: 0; border-radius: 6px; background: rgb(255 255 255 / 0.024); }
.row--t .lane, .row--b .lane, .row--v2 .lane { height: 18px; }
.row--c .lane { height: 13px; }
.row--v1 .lane { height: 38px; }
.row--a1 .lane { height: 22px; }
.row--b, .row--v2 { display: none; }
@media (min-width: 768px) { .row--b, .row--v2 { display: grid; } }
.lane__note { align-self: center; padding-left: 6px; font-size: 9.5px; color: var(--faint); }
.chip--title { display: flex; align-items: center; padding: 0 7px; border-radius: 5px; background: rgb(242 192 64 / 0.14); box-shadow: inset 0 0 0 1px rgb(242 192 64 / 0.75);
  font-size: 10px; font-weight: 600; color: var(--amber); white-space: nowrap; overflow: hidden; }
.piece { display: flex; min-width: 0; flex-direction: column; justify-content: space-between; padding: 4px 7px 3px; border-radius: 6px; background: var(--piece);
  box-shadow: inset 0 0 0 1px var(--line); }
.piece--picked { box-shadow: inset 0 0 0 1.5px var(--mint); }
.piece__name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 10px; font-weight: 600; color: var(--bright); }
.piece__time { font-family: "Geist Mono", monospace; font-size: 9px; color: var(--faint); }
.audio { display: flex; align-items: center; gap: 1px; padding: 0 3px; border-radius: 6px; background: rgb(76 216 180 / 0.11); box-shadow: inset 0 0 0 1px var(--line); overflow: hidden; }
.audio__peak { flex: 1; min-width: 1px; border-radius: 1px; background: rgb(76 216 180 / 0.8); }
.audio--quiet { background: rgb(76 216 180 / 0.07); }
.playhead { pointer-events: none; position: absolute; top: -6px; bottom: 0; left: 38px; right: 0; }
.playhead span { position: absolute; top: 0; bottom: 0; width: 1.5px; background: var(--mint); animation: app-play 34s linear infinite; }
.app[data-paused="true"] .playhead span { animation-play-state: paused; }
@keyframes app-play { from { left: 0; } to { left: 100%; } }
@media (prefers-reduced-motion: reduce) { .playhead span { animation: none; left: 24%; } }
</style>
