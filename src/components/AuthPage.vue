<script setup>
import { computed, ref, watch } from "vue";
import { brand, links } from "../content.js";

const props = defineProps({ mode: { type: String, default: "login" } }); // login or signup
const isSignup = computed(() => props.mode === "signup");

const name = ref("");
const email = ref("");
const password = ref("");
const busy = ref(false);
const message = ref("");
watch(() => props.mode, () => (message.value = ""));

// The browser checks the fields (required, type=email, minlength) before this runs; the server must check them again.
async function submit() {
  if (links.authApi.startsWith("#todo")) {
    message.value = "Accounts aren't connected yet. Set links.authApi in content.js.";
    return;
  }
  busy.value = true;
  message.value = "";
  try {
    const res = await fetch(`${links.authApi}/${props.mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email: email.value, password: password.value, ...(isSignup.value && { name: name.value }) }),
    });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message ?? "That didn't work. Check your details and try again.");
    location.hash = "#/pricing";
  } catch (err) {
    message.value = err.message;
  } finally {
    busy.value = false;
  }
}
</script>

<template>
  <section class="section page">
    <form class="wrap card" @submit.prevent="submit">
      <h1 class="poster title">{{ isSignup ? "Create your account" : "Sign in" }}</h1>
      <p class="sub">{{ isSignup ? `Start editing with ${brand.name}. No card required.` : "Welcome back." }}</p>
      <label v-if="isSignup" class="field">Name<input v-model="name" type="text" autocomplete="name" required /></label>
      <label class="field">Email<input v-model="email" type="email" autocomplete="email" required /></label>
      <label class="field">
        Password
        <input v-model="password" type="password" :autocomplete="isSignup ? 'new-password' : 'current-password'" minlength="8" required />
      </label>
      <button type="submit" class="btn btn--primary btn--md btn--center" :disabled="busy">{{ busy ? "Please wait…" : isSignup ? "Sign up" : "Sign in" }}</button>
      <p v-if="message" class="notice" role="alert">{{ message }}</p>
      <p class="switch">
        <template v-if="isSignup">Already have an account? <a :href="links.signIn">Sign in</a></template>
        <template v-else>New here? <a :href="links.signUp">Create an account</a></template>
      </p>
    </form>
  </section>
</template>

<style scoped>
.page { padding-top: 140px; }
.card { display: grid; gap: 16px; max-width: 440px; padding: 32px; border-radius: var(--radius-card); background: #fff; box-shadow: var(--card-line); }
.title { font-size: 40px; }
.sub { color: var(--color-text-2); }
.field { display: grid; gap: 6px; font-size: 14px; font-weight: 500; }
.field input { height: 48px; padding: 0 14px; border-radius: 12px; box-shadow: var(--chip-ring); font-weight: 400; }
.field input:focus { box-shadow: var(--chip-ring-on); }
.btn:disabled { opacity: 0.6; cursor: wait; }
.notice { padding: 12px 16px; border-radius: 12px; background: var(--color-side); font-size: 14px; }
.switch { font-size: 14px; color: var(--color-text-2); }
.switch a { color: var(--color-green); text-decoration: underline; text-underline-offset: 3px; }
</style>
