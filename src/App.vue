<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import Nav from "./components/Nav.vue";
import Hero from "./components/Hero.vue";
import Workflow from "./components/Workflow.vue";
import LogoMarquee from "./components/LogoMarquee.vue";
import Showcase from "./components/Showcase.vue";
import SignupPlatforms from "./components/SignupPlatforms.vue";
import Features from "./components/Features.vue";
import AssistantSection from "./components/AssistantSection.vue";
import VideoTypes from "./components/VideoTypes.vue";
import Enterprise from "./components/Enterprise.vue";
import Testimonials from "./components/Testimonials.vue";
import Faq from "./components/Faq.vue";
import Closing from "./components/Closing.vue";
import SiteFooter from "./components/SiteFooter.vue";
import PricingPage from "./components/PricingPage.vue";
import CheckoutPage from "./components/CheckoutPage.vue";
import AuthPage from "./components/AuthPage.vue";

// Pages are hash routes ("#/pricing"), so dist/ still works from any folder; any other hash is a section of the home page.
const hash = ref(location.hash);
const onHash = () => (hash.value = location.hash);
onMounted(() => window.addEventListener("hashchange", onHash));
onBeforeUnmount(() => window.removeEventListener("hashchange", onHash));

const path = computed(() => (hash.value.startsWith("#/") ? hash.value.slice(1).split("?")[0] : "/"));
const query = computed(() => new URLSearchParams(hash.value.split("?")[1] ?? ""));

// The browser can't scroll to a home section that isn't rendered yet, so do it once the home page is back.
watch(path, async (now) => {
  await nextTick();
  const section = now === "/" && hash.value.length > 1 && document.getElementById(hash.value.slice(1));
  section ? section.scrollIntoView() : window.scrollTo(0, 0);
});
</script>

<!-- Section order. Reorder or remove sections here. -->
<template>
  <Nav />
  <main id="main">
    <PricingPage v-if="path === '/pricing'" />
    <CheckoutPage v-else-if="path === '/checkout'" :plan-id="query.get('plan')" />
    <AuthPage v-else-if="path === '/login' || path === '/signup'" :mode="path.slice(1)" />
    <template v-else>
      <Hero />
      <Workflow />
      <LogoMarquee />
      <Showcase />
      <SignupPlatforms />
      <Features />
      <AssistantSection />
      <VideoTypes />
      <Enterprise />
      <Testimonials />
      <Faq />
      <Closing />
    </template>
  </main>
  <SiteFooter />
</template>
