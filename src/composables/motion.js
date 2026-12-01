import { onBeforeUnmount, onMounted, ref } from "vue";

/** A media query as a reactive true or false that follows the window. */
export function useMediaQuery(query) {
  const match = ref(typeof window !== "undefined" ? window.matchMedia(query).matches : false);
  let list;
  const update = () => (match.value = list.matches);
  onMounted(() => {
    list = window.matchMedia(query);
    update();
    list.addEventListener("change", update);
  });
  onBeforeUnmount(() => list?.removeEventListener("change", update));
  return match;
}

/** True when the person asked their system for less motion. */
export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/** Whether an element is on screen (with a margin), so loops can pause when it isn't. */
export function useOnScreen(target, margin = "100px 0px") {
  const visible = ref(false);
  let observer;
  onMounted(() => {
    observer = new IntersectionObserver(([entry]) => (visible.value = entry.isIntersecting), { rootMargin: margin });
    if (target.value) observer.observe(target.value);
  });
  onBeforeUnmount(() => observer?.disconnect());
  return visible;
}

/* ---------- One scroll loop for everything that follows the scroll ---------- */

const listeners = new Set();
let queued = false;
const runAll = () => {
  queued = false;
  listeners.forEach((listener) => listener());
};
const queue = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(runAll);
  }
};

/** Calls `listener` once now and then at most once a frame while the page scrolls or resizes. Returns a stop function. */
export function onScrollFrame(listener) {
  if (listeners.size === 0) {
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
  }
  listeners.add(listener);
  listener();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    }
  };
}

export const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));

/** Maps `value` from [a, b] onto [c, d], held at the ends. */
export const mapRange = (value, [a, b], [c, d]) => c + (d - c) * clamp((value - a) / (b - a));
