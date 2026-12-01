# SwiftFrame landing page

Vue 3 (single-file components, plain JavaScript), plain CSS, built with Vite. No TypeScript or Tailwind.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # writes dist/
npm run preview  # serves dist/
```

## Where to edit

| What | File |
| --- | --- |
| All copy, links and which product image or video goes where | `src/content.js` |
| Colours, fonts, buttons, animations | `src/styles/main.css` |
| Section order | `src/App.vue` |
| Each section | `src/components/*.vue` (styles are scoped inside each file) |
| Scroll, on-screen and media-query helpers | `src/composables/motion.js` |

## Product assets

`public/assets/` holds SwiftFrame's own media, copied from `~/Desktop/aieditor-landing/assets`: real captures of the app (`app-*.jpg`), frames and clips it rendered (`render-*`), the launch film and its poster, and the app's mark at several sizes.

The hero plays `product-demo-clean.mp4` behind the headline: the product demo (made in `~/Desktop/Intro/videos/ai-editor-demo`) rendered with its titles left out, so they don't clash with the page's own words. Watch the demo plays the full `product-demo.mp4` with sound. The editor demo's preview plays `esp32-cut.mp4`, a real cut the app made.

## Before you publish

The words in `src/content.js` are still the earlier draft: customer names, quotes, stats, platforms and security cards are placeholders, and every `#todo-…` link is a destination you have not supplied yet.

The previous React version's sources were moved to the macOS Trash (`landing-react-original-…`).
# SFPW
