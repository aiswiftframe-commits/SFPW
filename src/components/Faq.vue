<script setup>
import { ref } from "vue";
import { faq, links } from "../content.js";
import ArrowLink from "./ArrowLink.vue";
import FillHeading from "./FillHeading.vue";

const open = ref(null);
</script>

<template>
  <section id="faq" class="section section--tall">
    <div class="wrap layout">
      <div>
        <FillHeading :lines="faq.heading" class="poster title" />
        <ArrowLink :href="links.help" class="help">Visit the help center</ArrowLink>
      </div>
      <ul class="list">
        <li v-for="(item, index) in faq.items" :key="item.q" class="item" :class="{ 'item--open': open === index }">
          <h3>
            <button
              :id="`faq-q-${index}`"
              type="button"
              class="question"
              :aria-expanded="open === index"
              :aria-controls="`faq-${index}`"
              @click="open = open === index ? null : index"
            >
              {{ item.q }}
              <span class="plus" aria-hidden="true"><span /><span class="plus__turn" /></span>
            </button>
          </h3>
          <div :id="`faq-${index}`" class="answer" role="region" :aria-labelledby="`faq-q-${index}`" :inert="open !== index">
            <div><p>{{ item.a }}</p></div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; gap: 40px; }
@media (min-width: 1024px) { .layout { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 80px; } }
.title { font-size: 40px; }
@media (min-width: 640px) { .title { font-size: 56px; } }
@media (min-width: 1024px) { .title { font-size: 72px; } }
.help { margin-top: 24px; }
.list { border-top: 1px solid var(--color-line); }
.item { border-bottom: 1px solid var(--color-line); }
.question { display: flex; width: 100%; align-items: center; justify-content: space-between; gap: 24px; padding: 24px 0; text-align: left; font-size: 17px; font-weight: 700; }
.plus { position: relative; display: grid; flex-shrink: 0; place-items: center; width: 36px; height: 36px; border-radius: 999px; box-shadow: var(--chip-ring); transition: box-shadow 0.15s, background-color 0.15s; }
.question:hover .plus { background: #fff; box-shadow: var(--chip-ring-on); }
.plus span { position: absolute; width: 14px; height: 2px; border-radius: 2px; background: var(--color-ink); }
.plus__turn { transform: rotate(90deg); transition: transform 0.3s ease-out; }
.item--open .plus__turn { transform: rotate(0deg); }
/* Opens and closes smoothly by animating the grid row */
.answer { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.3s ease; }
.item--open .answer { grid-template-rows: 1fr; }
.answer > div { overflow: hidden; }
.answer p { max-width: 60ch; padding-bottom: 24px; line-height: 1.625; color: var(--color-text-2); opacity: 0; transition: opacity 0.3s; }
.item--open .answer p { opacity: 1; }
</style>
