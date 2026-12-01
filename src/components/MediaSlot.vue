<script setup>
/**
 * A picture or a silent looping video. `contain` shows it whole (for upright renders in a wide frame).
 * With neither a video nor a picture, a labelled placeholder shows, so a missing file is easy to spot.
 */
defineProps({
  src: { type: String, default: null },
  poster: { type: String, default: null },
  label: { type: String, default: "Media" },
  contain: Boolean,
  position: { type: String, default: "center" },
});
</script>

<template>
  <div class="media-ph media-slot" :class="{ 'media-slot--contain': contain }">
    <video
      v-if="src"
      :src="src"
      :poster="poster || undefined"
      :style="{ objectPosition: position }"
      muted
      loop
      playsinline
      autoplay
      preload="metadata"
      aria-hidden="true"
    />
    <img v-else-if="poster" :src="poster" :style="{ objectPosition: position }" alt="" loading="lazy" decoding="async" />
    <span v-else class="media-slot__label" data-placeholder>{{ label }}</span>
    <slot />
  </div>
</template>

<style scoped>
.media-slot { position: relative; overflow: hidden; }
.media-slot > video, .media-slot > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.media-slot--contain > video, .media-slot--contain > img { object-fit: contain; }
.media-slot__label {
  position: absolute; left: 12px; top: 12px; border-radius: 4px; background: rgb(255 255 255 / 0.1); padding: 2px 6px;
  font-family: var(--font-mono); font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: rgb(255 255 255 / 0.6);
}
</style>
