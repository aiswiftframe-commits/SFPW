<script setup>
import { onBeforeUnmount, ref, watch } from "vue";
import { ArrowUp, Sparkles } from "lucide-vue-next";
import { editor } from "../content.js";

/**
 * The app's assistant bar, as it floats under the Editor's video: its ideas in an empty conversation, then the person's
 * request, the three rising dots while it works, and the engine's own reply for that edit. Loops only while on screen.
 */
const props = defineProps({ playing: Boolean });
const step = ref(0); // 0 ideas, 1 typed, 2 sent, 3 thinking, 4 reply
const waits = [2600, 1300, 900, 1500, 6200];
let timer;

function next() {
  clearTimeout(timer);
  if (!props.playing) return;
  timer = setTimeout(() => {
    step.value = (step.value + 1) % 5;
    next();
  }, waits[step.value]);
}
watch(() => props.playing, next, { immediate: true });
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <section aria-label="The assistant bar" class="bar">
    <div class="talk" aria-live="off">
      <!-- The ideas leave before the conversation arrives, so the two never overlap. -->
      <Transition name="rise" mode="out-in">
        <ul v-if="step <= 1" key="ideas" class="ideas">
          <li v-for="idea in editor.suggestions" :key="idea">{{ idea }}</li>
        </ul>
        <div v-else key="talk" class="thread">
          <p class="mine">{{ editor.ask }}</p>
          <Transition name="rise" mode="out-in">
            <p v-if="step === 3" key="dots" class="dots" aria-label="The assistant is working">
              <span v-for="i in 3" :key="i" :style="{ animationDelay: (i - 1) * 0.14 + 's' }" />
            </p>
            <p v-else-if="step === 4" key="reply" class="reply">{{ editor.reply }}</p>
          </Transition>
        </div>
      </Transition>
    </div>
    <label class="box">
      <Sparkles class="box__spark" aria-hidden="true" />
      <span class="sr-only">Message</span>
      <input :value="step === 1 ? editor.ask : ''" :placeholder="editor.inputPlaceholder" readonly tabindex="-1" />
      <span class="box__send" aria-hidden="true"><ArrowUp /></span>
    </label>
  </section>
</template>

<style scoped>
.bar { display: flex; flex-direction: column; gap: 8px; font-family: "Geist", system-ui, sans-serif; }
.talk { display: flex; height: 100px; flex-direction: column; justify-content: flex-end; gap: 6px; overflow: hidden; }
/* A narrow bar wraps the reply onto more lines, so the conversation gets more room there. */
@media (max-width: 639px) { .talk { height: 168px; } }
.thread { display: flex; flex-direction: column; gap: 6px; }
.ideas { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.ideas li { padding: 5px 11px; border-radius: 999px; background: #17181b; box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.1); font-size: 11.5px; color: #c9cbd0; }
.mine { align-self: flex-end; max-width: 80%; padding: 7px 11px; border-radius: 12px 12px 3px 12px; background: #212328; font-size: 12px; color: #e8e9eb; box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.07); }
.reply { align-self: flex-start; max-width: 92%; padding: 8px 12px; border-radius: 12px 12px 12px 3px; background: #17181b; font-size: 12px; line-height: 1.4; color: #e8e9eb; box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.07); }
/* Three rising dots in a tailed bubble, never the word Thinking (the app's own rule). */
.dots { align-self: flex-start; display: flex; gap: 4px; padding: 10px 12px; border-radius: 12px 12px 12px 3px; background: #17181b; box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.07); }
.dots span { width: 6px; height: 6px; border-radius: 999px; background: #9a9ca3; animation: rise-dot 0.9s ease-in-out infinite; }
@keyframes rise-dot { 0%, 100% { transform: translateY(0); opacity: 0.5; } 40% { transform: translateY(-4px); opacity: 1; } }
.box { display: flex; align-items: center; gap: 10px; height: 46px; padding: 0 6px 0 12px; border-radius: 14px; background: #17181b;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.08), 0 18px 40px -22px #000; }
.box__spark { width: 17px; height: 17px; color: #4cd8b4; flex-shrink: 0; }
.box input { flex: 1; min-width: 0; height: 34px; padding: 0 10px; border-radius: 10px; background: #101113; font: inherit; font-size: 12.5px; color: #e8e9eb; outline: none; }
.box input::placeholder { color: #868991; }
.box__send { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 9px; background: #212328; color: #e8e9eb; flex-shrink: 0; }
.box__send svg { width: 15px; height: 15px; }

.rise-enter-active { transition: opacity 0.22s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.22s cubic-bezier(0.2, 0.8, 0.2, 1); }
.rise-leave-active { transition: opacity 0.16s; }
.rise-enter-from { opacity: 0; transform: translateY(8px); }
.rise-leave-to { opacity: 0; }
@media (prefers-reduced-motion: reduce) { .dots span { animation: none; } .rise-enter-active { transition: opacity 0.16s; } .rise-enter-from { transform: none; } }
</style>
