<script setup>
import { computed } from "vue";
import { Check, Lock } from "lucide-vue-next";
import { links, pricing } from "../content.js";
import Btn from "./Btn.vue";
import ArrowLink from "./ArrowLink.vue";

const props = defineProps({ planId: { type: String, default: null } });

// Only paid plans have a payment link; anything else in the URL falls back to the first paid plan.
const plan = computed(() => {
  const paid = pricing.plans.filter((p) => pricing.paymentLinks[p.id]);
  return paid.find((p) => p.id === props.planId) ?? paid[0];
});
const payHref = computed(() => pricing.paymentLinks[plan.value.id]);
const ready = computed(() => !payHref.value.startsWith("#todo"));
</script>

<template>
  <section class="section page">
    <div class="wrap card">
      <p class="eyebrow">Checkout</p>
      <h1 class="poster title">{{ plan.name }}</h1>
      <p class="price"><span class="poster">{{ plan.price }}</span> {{ plan.per }}</p>
      <ul class="features">
        <li v-for="feature in plan.features" :key="feature"><Check aria-hidden="true" />{{ feature }}</li>
      </ul>
      <Btn v-if="ready" :href="payHref" variant="accent" size="lg" arrow class="btn--center">Continue to secure payment</Btn>
      <p v-else class="notice" role="status">Payments aren't connected yet. Add this plan's payment link to <code>pricing.paymentLinks</code> in content.js.</p>
      <p class="secure"><Lock aria-hidden="true" />You'll pay on our payment provider's secure page. Card details never touch this site.</p>
      <ArrowLink :href="links.pricing">Compare plans</ArrowLink>
    </div>
  </section>
</template>

<style scoped>
.page { padding-top: 140px; }
.card { display: grid; gap: 20px; max-width: 520px; padding: 32px; border-radius: var(--radius-card); background: #fff; box-shadow: var(--card-line); }
.title { font-size: 56px; }
.price { color: var(--color-text-2); font-size: 14px; }
.price .poster { font-size: 40px; color: var(--color-ink); }
.features { display: grid; gap: 8px; }
.features li { display: flex; align-items: center; gap: 8px; }
.features svg, .secure svg { width: 16px; height: 16px; flex-shrink: 0; color: var(--color-green); }
.notice { padding: 12px 16px; border-radius: 12px; background: var(--color-side); font-size: 14px; }
.secure { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--color-text-2); }
</style>
