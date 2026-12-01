<script setup>
import { ArrowRight } from "lucide-vue-next";
import { brand, footer, links } from "../content.js";
import ArrowLink from "./ArrowLink.vue";
import Logo from "./Logo.vue";
</script>

<template>
  <footer class="footer">
    <div class="wrap">
      <div class="top">
        <div>
          <Logo />
          <p class="tagline">{{ brand.tagline }}</p>
          <ul class="socials">
            <li v-for="name in footer.socials" :key="name"><a :href="`#todo-${name.toLowerCase()}`" class="social">{{ name }}</a></li>
          </ul>
        </div>
        <nav aria-label="Footer" class="columns">
          <div v-for="column in footer.columns" :key="column.title">
            <h2 class="eyebrow column__title">{{ column.title }}</h2>
            <ul class="column__links">
              <li v-for="name in column.links" :key="name"><a :href="name === 'Pricing' ? links.pricing : '#todo-footer-link'">{{ name }}</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div class="guides">
        <div class="guides__head">
          <h2 class="eyebrow column__title">Guides</h2>
          <ArrowLink href="#todo-guides" class="guides__all">All guides</ArrowLink>
        </div>
        <ul class="guides__list">
          <li v-for="guide in footer.guides" :key="guide">
            <a href="#todo-guide" class="guide">{{ guide }}<ArrowRight aria-hidden="true" /></a>
          </li>
        </ul>
      </div>
      <p class="legal">{{ brand.legal }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer { padding: 64px 0 32px; }
.top { display: grid; gap: 40px; }
@media (min-width: 1024px) { .top { grid-template-columns: minmax(0, 2fr) minmax(0, 5fr); } }
.tagline { max-width: 26ch; margin-top: 16px; font-size: 14px; line-height: 1.625; color: var(--color-text-2); }
.socials { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.social { display: inline-block; padding: 6px 12px; border-radius: 999px; font-size: 12px; box-shadow: var(--chip-ring); transition: box-shadow 0.15s; }
.social:hover { box-shadow: var(--chip-ring-on); }
.columns { display: grid; grid-template-columns: repeat(2, 1fr); gap: 32px; }
@media (min-width: 640px) { .columns { grid-template-columns: repeat(4, 1fr); } }
.column__title { margin-bottom: 16px; font-size: 11px; }
.column__links { display: grid; gap: 10px; font-size: 14px; }
.column__links a { transition: color 0.15s; }
.column__links a:hover { color: var(--color-green); }
.guides { margin-top: 48px; padding: 20px; border-radius: var(--radius-card); background: #fff; box-shadow: var(--card-line); }
.guides__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.guides__head .column__title { margin-bottom: 0; }
.guides__all { font-size: 13px; }
.guides__list { display: grid; gap: 12px; }
@media (min-width: 640px) { .guides__list { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 1024px) { .guides__list { grid-template-columns: repeat(4, 1fr); } }
.guide { display: flex; height: 100%; align-items: center; justify-content: space-between; gap: 12px; padding: 16px; border-radius: 12px; background: var(--color-paper); font-size: 14px; font-weight: 700; transition: background-color 0.15s; }
.guide:hover { background: var(--color-side); }
.guide svg { flex-shrink: 0; width: 16px; height: 16px; transition: transform 0.2s; }
.guide:hover svg { transform: translateX(4px); }
.legal { margin-top: 32px; font-size: 12px; color: var(--color-text-3); }
</style>
