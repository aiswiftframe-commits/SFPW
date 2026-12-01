/**
 * All page copy, links and asset paths live here.
 *
 * The images and videos are SwiftFrame's own: real captures of the app, frames and clips it rendered,
 * and its launch film (all in public/assets). The words are still DRAFT placeholder copy, as before:
 * replace the customer names, quotes, numbers and badges with your own (or delete the block) before
 * publishing.
 *
 * Links that start with "#todo" are placeholders for destinations you have not supplied yet.
 */

const img = (name) => `./assets/img/${name}`;
const video = (name) => `./assets/video/${name}`;

/** The app's own screens and renders, named once so every section uses the same files. */
export const media = {
  reel: { src: video("launch-reel.mp4"), poster: img("reel-poster.jpg") },
  /** The product demo: one real project, from 16 raw clips to the finished cut, with the app doing each step. */
  demo: { src: video("product-demo.mp4"), poster: img("product-demo.jpg") },
  /** The same film with its titles left out, for behind the headline, where they would clash with the page's own words. */
  demoClean: { src: video("product-demo-clean.mp4"), poster: img("product-demo-clean.jpg") },
  screens: {
    assistant: img("app-assistant.jpg"),
    footage: img("app-footage.jpg"),
    make: img("app-make.jpg"),
    review: img("app-review.jpg"),
    resolve: img("app-resolve.jpg"),
    callout: img("app-callout_empty.jpg"),
  },
  renders: {
    turn: { src: video("render-hc05-turn.mp4"), poster: img("render-hc05-turn.jpg"), name: "hc05_turntable.mp4" },
    inside: { src: video("render-hc05-inside.mp4"), poster: img("render-hc05-inside.jpg"), name: "hc05_inside.mp4" },
    wiring: { src: video("render-hc05-wiring.mp4"), poster: img("render-hc05-wiring.jpg"), name: "hc05_wiring.mp4" },
    code: { src: video("render-hc05-code.mp4"), poster: img("render-hc05-code.jpg"), name: "hc05_code.mp4" },
    signal: { src: video("render-sr04-signal.mp4"), poster: img("render-sr04-signal.jpg"), name: "sr04_signal.mp4" },
  },
};

export const brand = {
  name: "SwiftFrame",
  /** The app's mark, from the product. */
  logoSrc: img("mark-128.png"),
  /** Intrinsic size of the logo file, used to keep its proportions. */
  logoWidth: 128,
  logoHeight: 128,
  /** The mark is an icon with no lettering, so the name is set in type beside it. */
  showNameBesideLogo: true,
  tagline: "Draft tagline: one line about what your product does.",
  legal: `© ${new Date().getFullYear()} Your Company, Inc. All rights reserved.`,
};

export const links = {
  /**
   * The Mac app's DMG. Placeholder until it's hosted: build it with SHARE=1 ./scripts/package.sh in the app's repo (it needs
   * an LGPL ffmpeg, so not Homebrew's), upload the AiEditor-<version>.dmg it makes, and put that file's address here.
   */
  downloadMac: "https://github.com/HavishVivek/ai-editor-releases/releases/download/v0.1.0/AiEditor-0.1.0.dmg",
  signUp: "#/signup",
  signIn: "#/login",
  pricing: "#/pricing",
  /** Where the sign-in and sign-up forms POST { email, password, name? } as JSON. Placeholder until you have an auth backend. */
  authApi: "#todo-auth-api",
  demo: "#todo-book-demo",
  sales: "#todo-contact-sales",
  help: "#todo-help-center",
  trust: "#todo-trust-center",
};

export const nav = {
  items: [
    {
      label: "Features",
      href: "#features",
      menu: [
        { label: "Rough cuts", desc: "Describe the story, get a first cut.", href: "#features" },
        { label: "Search footage", desc: "Find moments by words or visuals.", href: "#features" },
        { label: "Captions & titles", desc: "Styled text in a click.", href: "#features" },
        { label: "Motion graphics", desc: "Animated cards from a sentence.", href: "#showcase" },
      ],
    },
    { label: "How it works", href: "#workflow" },
    { label: "Pricing", href: "#/pricing" },
    { label: "Security", href: "#enterprise" },
    { label: "FAQ", href: "#faq" },
  ],
};

export const hero = {
  headline: ["Edit at the", "speed of your", "imagination."], // draft: replace with your headline
  primaryCta: "Download for Mac",
  secondaryCta: "Book a demo",
  badge: "Free credits", // small tilted badge on the primary CTA; set to "" to hide
  /** The release build is for Macs with Apple silicon only, because its Python and ffmpeg are. */
  notes: ["Free to try", "For Macs with Apple silicon"],
  watchLabel: "Watch the demo",
  /** What the app really hands work to: a Resolve timeline, EffectCraft projects, FCPXML, and MP4 for posting. */
  worksWith: ["DaVinci Resolve", "EffectCraft", "FCPXML", "MP4"],
  /** Behind the headline, the product demo without its titles; Watch the demo plays the whole demo with sound. */
  videoSrc: media.demoClean.src,
  posterSrc: media.demoClean.poster,
  filmSrc: media.demo.src,
  filmPoster: media.demo.poster,
  floatingClips: [media.renders.turn, media.renders.wiring, media.renders.signal],
};

export const editor = {
  /**
   * The demo is the app's own Editor, as it is today, showing a real project: the person's ESP32 WhatsApp video, cut by
   * the real engine. Every label below is the app's own, and the reply is the engine's own words for this edit.
   */
  project: "esp32-whatsapp",
  timeline: "Timeline 1",
  revisions: ["r001", "r002"],
  length: "00:34",
  clipCount: 17,
  /** The cut: the CallMeBot take, then the keynote animation the app made about it. */
  preview: { src: video("esp32-cut.mp4"), poster: img("esp32-cut.jpg") },
  pieces: [
    { name: "2025-05-28 09-49-13.mp4", length: "0:18.6", share: 55 },
    { name: "video-1.mp4", length: "0:15.0", share: 45 },
  ],
  title: { text: "CallMeBot", share: 12 },
  ask: "Add a title that says CallMeBot at the start",
  reply: "Preview r002: I added the text “CallMeBot” on the upper left at 0:00. Nothing has gone to Resolve, and r001 is still there.",
  /** What the bar offers in an empty conversation, in the app's words. */
  suggestions: ["Edit this for me", "Add text on the left that says Hello", "Summarise this video"],
  inputPlaceholder: "Ask a question, or say what to change",
};

export const workflow = {
  eyebrow: "How it works",
  heading: ["Upload. Ask. Export."],
  steps: [
    { title: "Bring it in", body: "Drop in footage from your drive, your camera card or cloud storage." },
    { title: "Find the moments", body: "Search by what was said and what was filmed." },
    { title: "Cut", body: "Describe the story in plain words and get a first cut back." },
    { title: "Polish", body: "Add captions, music and b-roll, then tighten with follow-up notes." },
    { title: "Deliver", body: "Export a finished file or hand the timeline to your editing software." },
  ],
  /** Screens of the app shown in the steps that have a picture. */
  art: { find: media.screens.footage, cut: media.screens.review, polish: media.screens.make },
};

export const logos = {
  // Draft line. Do not publish a customer count you cannot back up.
  line: "Trusted by teams at Company One, Company Two and more.",
  items: ["Company One", "Company Two", "Company Three", "Company Four", "Company Five", "Company Six", "Company Seven", "Company Eight"],
};

export const showcase = {
  eyebrow: "Made with " + brand.name,
  heading: ["Real output, straight from the app"],
  link: { label: "See the gallery", href: "#todo-gallery" },
  /** Every one of these was rendered by SwiftFrame. Upright ones are shown whole, centred. */
  items: [
    { tag: "Launch film", title: "Footage in. Finished edit out.", sub: "The app's own launch film", ...media.reel, upright: false },
    { tag: "3D inside view", title: "Inside the HC-05", sub: "Its parts come apart and are named", ...media.renders.inside, upright: true },
    { tag: "3D turntable", title: "Bluetooth for your Arduino", sub: "The module turns in real 3D", ...media.renders.turn, upright: true },
    { tag: "Wiring", title: "Wiring to Arduino", sub: "Wires drawn from the pins you name", ...media.renders.wiring, upright: true },
    { tag: "Code card", title: "Send 1 for on, 0 for off", sub: "Your own sketch, set line by line", ...media.renders.code, upright: true },
    { tag: "Signal", title: "Ping, echo, distance", sub: "The HC-SR04's pulse, shown working", ...media.renders.signal, upright: true },
  ],
};

export const signup = {
  eyebrow: "Free to start",
  heading: ["Sign up and get", "free credits"], // second line is tinted mint
  checks: ["Draft benefit one", "No card required"],
  image: media.screens.make,
  platformsHeading: ["One editor. Everywhere you work."],
  platforms: [
    { name: "Web app", desc: "Edit in your browser.", badge: "" },
    { name: "Mac & Windows", desc: "Fast desktop apps.", badge: "" },
    { name: "Mobile", desc: "The same projects on your phone.", badge: "" },
    { name: "AI assistants", desc: "Connect your assistant and ask for the cut.", badge: "" },
    { name: "API", desc: "Every edit is a call your code can make.", badge: "" },
    { name: "Messaging", desc: "Send a clip, get a cut back.", badge: "New" },
    { name: "Editing software A", desc: "Your timeline, with the original clips relinked.", badge: "" },
    { name: "Editing software B", desc: "Round-trip your project.", badge: "New" },
    { name: "Editing software C", desc: "Hand-offs to other tools.", badge: "" },
  ],
};

export const features = {
  heading: ["Everything the edit needs."],
  link: { label: "All features", href: "#todo-features" },
  cards: ["Rough cuts", "Multicam", "Captions & titles", "Social clips", "B-roll", "Music"],
  /** Each card shows real screens of the app, taken in turn from this list. */
  screens: [media.screens.assistant, media.screens.footage, media.screens.make, media.screens.review, media.screens.resolve, media.screens.callout],
  categories: ["Long-form video", "Social clips", "Captions & titles", "Rough cuts", "Multicam"],
};

export const assistant = {
  pill: "Try free",
  heading: ["Edit video inside", "your AI assistant."],
  link: { label: "How to connect", href: "#todo-connect" },
  tabs: ["Assistant A", "Assistant B", "Code tool", "IDE"],
  prompt: "Cut a 60-second teaser from my interview footage",
  calls: ["list_sources", "find_transcript_segments", "create_edit", "add_captions", "export_edit"],
  result: { title: "Interview teaser", meta: "1:00 · 16:9 · captions", poster: media.reel.poster },
  endpoint: "https://example.com/api/mcp",
};

export const videoTypes = {
  heading: ["Every kind of video."],
  link: { label: "All video types", href: "#todo-video-types" },
  items: [
    { name: "Documentaries", poster: media.renders.inside.poster },
    { name: "YouTube", poster: media.renders.turn.poster },
    { name: "Podcasts", poster: media.renders.signal.poster },
    { name: "Corporate", poster: media.renders.code.poster },
    { name: "Weddings", poster: media.renders.wiring.poster },
    { name: "Events", poster: media.reel.poster },
  ],
};

export const enterprise = {
  eyebrow: brand.name + " for business",
  heading: ["Enterprise-grade", "security, brand controls", "and collaboration."],
  // Draft cards. Only list certifications and controls you actually have.
  cards: [
    { title: "Security review", body: "Describe your security posture and audits here." },
    { title: "Access controls", body: "Describe SSO, roles and permissions here." },
    { title: "Data handling", body: "Describe where data lives and how it is used here." },
  ],
};

export const testimonials = {
  heading: ["Don't just take", "our word for it."],
  // Placeholder quotes. Replace with real, attributable quotes or remove the section.
  featured: [
    { quote: "Placeholder quote. Replace with a real customer or partner quote before you publish.", name: "Full Name", role: "Title, Company", link: "Read the story" },
    { quote: "Placeholder quote. Two or three sentences about a concrete result work best here.", name: "Full Name", role: "Title, Company", link: "Read the story" },
  ],
  cards: [
    { tag: "Workflow", quote: "Placeholder quote one.", name: "Name One", role: "Role" },
    { tag: "Logging", quote: "Placeholder quote two.", name: "Name Two", role: "Role" },
    { tag: "Rough cuts", quote: "Placeholder quote three.", name: "Name Three", role: "Role" },
    { tag: "Captions", quote: "Placeholder quote four.", name: "Name Four", role: "Role" },
    { tag: "Delivery", quote: "Placeholder quote five.", name: "Name Five", role: "Role" },
  ],
};

export const faq = {
  heading: ["Questions,", "answered."],
  items: [
    { q: `What is ${brand.name}?`, a: "Draft answer. Explain in two or three sentences what the product does and who it is for." },
    { q: "How much does it cost, and is there a free version?", a: "Draft answer. Describe your plans here, or link to your pricing page." },
    { q: "Does it only make rough cuts?", a: "Draft answer. Describe how far the product takes an edit." },
    { q: "Do you train on my data?", a: "Draft answer. State your actual data policy." },
    { q: "Which editing software does it work with?", a: "Draft answer. List the tools you support." },
    { q: "Is my footage safe?", a: "Draft answer. Summarise how you store and protect uploads." },
    { q: "Do I need to be technical to use it?", a: "Draft answer. Describe the learning curve." },
    {
      q: "macOS says it can't check the app when I first open it. What do I do?",
      a: `The free download is signed without a paid Apple Developer ID, so macOS asks once. Open ${brand.name} from Applications, then go to System Settings → Privacy & Security and click Open Anyway. You only do this the first time. The DMG's "Open me first" note says the same.`,
    },
    { q: "How much time does it save?", a: "Draft answer. Use numbers only if you can back them up." },
  ],
};

export const pricing = {
  heading: ["Simple", "pricing."],
  // Draft plans and prices. Replace with your real ones before publishing.
  plans: [
    { id: "free", name: "Free", price: "$0", per: "forever", desc: "Try it on your own footage.", features: ["Free credits to start", "Rough cuts and captions", "MP4 export"], cta: "Download for Mac" },
    { id: "pro", name: "Pro", price: "$20", per: "per month", desc: "For people who edit every week. 7-day free trial.", features: ["Everything in Free", "More credits each month", "Resolve and FCPXML hand-off", "Motion graphics"], cta: "Start free trial", featured: true },
    { id: "team", name: "Team", price: "$50", per: "per seat / month", desc: "For teams that share projects.", features: ["Everything in Pro", "Shared projects", "Priority support"], cta: "Get Team" },
  ],
  /**
   * Paid plans pay on a hosted checkout page (a Stripe Payment Link or similar), so card details never touch this site.
   * Create one link per paid plan in your payment provider's dashboard and put its address here.
   */
  paymentLinks: { pro: "https://whop.com/checkout/plan_RIuXb0q3MKIWX", team: "#todo-payment-team" },
};

export const closing = {
  heading: ["Try it on", "your footage."],
  /** The app's mark, glowing faintly behind the heading. */
  image: img("logo-512.png"),
};

export const footer = {
  socials: ["LinkedIn", "YouTube", "X", "Instagram"],
  columns: [
    { title: "Product", links: ["Features", "Pricing", "Export formats", "Download"] },
    { title: "Solutions", links: ["Enterprise", "Teams", "Video types", "Workflows"] },
    { title: "Resources", links: ["Guides", "Blog", "Help center", "API"] },
    { title: "Company", links: ["Our story", "Contact sales", "Privacy", "Terms"] },
  ],
  guides: ["Guide title one", "Guide title two", "Guide title three", "Guide title four"],
};
