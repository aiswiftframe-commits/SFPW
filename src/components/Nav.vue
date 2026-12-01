<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { ChevronDown, Menu, X } from "lucide-vue-next";
import { links, nav } from "../content.js";
import { onScrollFrame } from "../composables/motion.js";
import Btn from "./Btn.vue";
import Logo from "./Logo.vue";

const scrolled = ref(false);
const open = ref(false); // the mobile menu
const menu = ref(null); // the desktop dropdown that's open

const mobileItems = nav.items.flatMap((item) => [item, ...(item.menu ?? []).map((sub) => ({ ...sub, sub: true }))]);

const onKey = (event) => {
  if (event.key === "Escape") {
    open.value = false;
    menu.value = null;
  }
};
let stop;
onMounted(() => {
  window.addEventListener("keydown", onKey);
  stop = onScrollFrame(() => (scrolled.value = window.scrollY > 12));
});
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
  stop?.();
  document.body.style.overflow = "";
});
// The page doesn't scroll behind the open mobile menu.
watch(open, (isOpen) => (document.body.style.overflow = isOpen ? "hidden" : ""));
</script>

<template>
  <header class="site-header">
    <a href="#main" class="skip">Skip to content</a>
    <nav aria-label="Main" class="bar" :class="{ 'bar--raised': scrolled || open }">
      <a href="#top" aria-label="Home" class="bar__home"><Logo /></a>

      <ul class="bar__items">
        <li v-for="item in nav.items" :key="item.label" class="bar__item" @mouseenter="menu = item.menu ? item.label : null" @mouseleave="menu = null">
          <button
            v-if="item.menu"
            type="button"
            class="bar__link"
            :aria-expanded="menu === item.label"
            aria-haspopup="true"
            @click="menu = menu === item.label ? null : item.label"
          >
            {{ item.label }}
            <ChevronDown class="bar__chevron" :class="{ 'bar__chevron--open': menu === item.label }" aria-hidden="true" />
          </button>
          <a v-else :href="item.href" class="bar__link">{{ item.label }}</a>
          <div v-if="item.menu && menu === item.label" class="dropdown">
            <ul class="dropdown__list">
              <li v-for="sub in item.menu" :key="sub.label">
                <a :href="sub.href" class="dropdown__link" @click="menu = null">
                  <span class="dropdown__title">{{ sub.label }}</span>
                  <span class="dropdown__desc">{{ sub.desc }}</span>
                </a>
              </li>
            </ul>
          </div>
        </li>
      </ul>

      <div class="bar__end">
        <a :href="links.sales" class="bar__link bar__link--lg">Contact sales</a>
        <a :href="links.signIn" class="bar__link bar__link--sm">Sign in</a>
        <Btn :href="links.downloadMac" size="sm" arrow>Download</Btn>
        <button
          type="button"
          class="bar__toggle"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          @click="open = !open"
        >
          <X v-if="open" /><Menu v-else />
        </button>
      </div>
    </nav>

    <Transition name="menu">
      <div v-if="open" id="mobile-menu" class="mobile">
        <ul>
          <li v-for="item in mobileItems" :key="item.label">
            <a :href="item.href" class="mobile__link" :class="{ 'mobile__link--sub': item.sub }" @click="open = false">{{ item.label }}</a>
          </li>
        </ul>
        <div class="mobile__end">
          <Btn :href="links.downloadMac" variant="accent" class="btn--center" @click="open = false">Download for Mac</Btn>
          <Btn :href="links.signIn" variant="secondary" class="btn--center" @click="open = false">Sign in</Btn>
          <Btn :href="links.demo" variant="secondary" class="btn--center" @click="open = false">Book a demo</Btn>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.site-header { position: fixed; inset: 0 0 auto; z-index: 50; padding: 10px 12px; }
@media (min-width: 640px) { .site-header { padding-inline: 24px; } }
.skip { position: absolute; left: -9999px; }
.skip:focus { left: 24px; top: 12px; z-index: 10; border-radius: 999px; background: var(--color-on-mint); padding: 8px 16px; color: #fff; }

.bar {
  display: flex; align-items: center; gap: 8px; height: 62px; max-width: 1392px; margin-inline: auto;
  border-radius: 16px; padding: 0 10px 0 16px; background: #fff;
  transition: background-color 0.3s, box-shadow 0.3s, backdrop-filter 0.3s;
}
.bar--raised {
  background: rgb(255 255 255 / 0.85);
  box-shadow: 0 1px 0 rgb(20 21 22 / 0.06), 0 8px 24px -16px rgb(20 21 22 / 0.25);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
.bar__home { margin-right: 16px; flex-shrink: 0; }
.bar__items { display: none; align-items: center; gap: 4px; }
@media (min-width: 1024px) { .bar__items { display: flex; } }
.bar__item { position: relative; }
.bar__link { display: flex; align-items: center; gap: 4px; height: 40px; padding: 0 12px; border-radius: 999px; font-size: 14px; transition: background-color 0.15s; }
.bar__link:hover { background: var(--color-side); }
.bar__chevron { width: 14px; height: 14px; transition: transform 0.2s; }
.bar__chevron--open { transform: rotate(180deg); }
.bar__end { margin-left: auto; display: flex; align-items: center; gap: 4px; }
.bar__link--lg, .bar__link--sm { display: none; }
@media (min-width: 640px) { .bar__link--sm { display: flex; } }
@media (min-width: 1024px) { .bar__link--lg { display: flex; } }
.bar__toggle { display: grid; place-items: center; width: 44px; height: 44px; margin-left: 4px; border-radius: 12px; box-shadow: var(--chip-ring); }
.bar__toggle svg { width: 20px; height: 20px; }
@media (min-width: 1024px) { .bar__toggle { display: none; } }

.dropdown { position: absolute; left: 0; top: 100%; padding-top: 12px; animation: drop-in 0.18s ease-out; }
.dropdown__list {
  display: grid; grid-template-columns: 1fr 1fr; gap: 4px; width: 460px; padding: 8px; border-radius: 16px; background: #fff;
  box-shadow: 0 0 0 1px var(--color-line), 0 24px 48px -24px rgb(20 21 22 / 0.35);
}
.dropdown__link { display: block; padding: 12px; border-radius: 12px; transition: background-color 0.15s; }
.dropdown__link:hover { background: var(--color-side); }
.dropdown__title { display: block; font-family: var(--font-display); font-size: 16px; font-weight: 700; }
.dropdown__desc { font-size: 13px; color: var(--color-text-2); }

.mobile {
  max-width: 1392px; max-height: calc(100svh - 96px); margin: 8px auto 0; overflow-y: auto; padding: 12px;
  border-radius: 16px; background: #fff; box-shadow: 0 0 0 1px var(--color-line), 0 24px 48px -24px rgb(20 21 22 / 0.35);
}
@media (min-width: 1024px) { .mobile { display: none; } }
.mobile__link { display: block; padding: 12px; border-radius: 12px; font-family: var(--font-display); font-size: 20px; font-weight: 700; }
.mobile__link:hover { background: var(--color-side); }
.mobile__link--sub { padding-left: 24px; font-family: var(--font-sans); font-size: 15px; font-weight: 400; color: var(--color-text-2); }
.mobile__end { display: grid; gap: 8px; margin-top: 8px; padding-top: 12px; border-top: 1px solid var(--color-line); }

.menu-enter-active, .menu-leave-active { transition: opacity 0.2s ease-out, transform 0.2s ease-out; }
.menu-enter-from, .menu-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
