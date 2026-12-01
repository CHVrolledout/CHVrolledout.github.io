/*
 * ─────────────────────────────────────────────────────────────
 *  Hima Varshan — website content
 *  Everything you see on the site comes from this file.
 *  Lines marked TODO still need your real details.
 * ─────────────────────────────────────────────────────────────
 */

window.SITE = {
  name: "Hima Varshan",
  firstName: "Hima",
  brand: "onesectolive", // shown small under your name at the top
  photo: "assets/profile.jpg",
  email: "support@onesectolive.com",

  // The short "about me" near the bottom. Keep it simple, like you're talking.
  intro: [
    "I make these apps and videos on my own. The apps start from small problems I keep running into; the videos are me thinking out loud about life.",
    "If something here helped you, that's the whole point.",
  ],

  // ── Apps ─────────────────────────────────────────────────────
  // All your apps on Google Play
  playStore: "https://play.google.com/store/apps/developer?id=onesectolive",

  // The homepage shows apps in these groups, in this order. Each app's `type` picks its group.
  appGroups: [
    { type: "android",   title: "Android apps",       short: "Android" },
    { type: "web",       title: "Web apps",           short: "Web" },
    { type: "extension", title: "Browser extensions", short: "Extensions" },
  ],

  // type: "android" | "web" | "extension"
  // stats: optional URL of a play.json ({downloads, released, updated}) kept fresh from Google Play
  // icon: an emoji or a path like "assets/my-app.png"
  // url: the app's own page on onesectolive.com (it explains the app, then links to Google Play).
  //      Leave as "" to show the app as "Coming soon".
  // status: optional small label next to the name, e.g. "In testing"
  // hook: the one big promise people get instantly (shown first, darker)
  // features: 3–4 short tags for what makes it different (2–5 words each)
  apps: [
    {
      name: "Dial Deck",
      type: "android",
      stats: "https://onesectolive.com/dialdeck/play.json", // updated daily from Google Play
      hook: "Reach anyone without opening the Phone app.",
      features: ["Home-screen widget", "Call-back reminders", "21 widget themes", "No internet, fully private"],
      platform: "See the app",
      url: "https://onesectolive.com/dialdeck/", // the app's own page explains it, then links to Google Play
      icon: "assets/dialdeck.png",
    },
    {
      name: "Link Notes",
      type: "android",
      hook: "Never forget why you saved a reel.",
      features: ["Speak in Telugu, Hindi & more", "Search inside voice notes", "Also in your browser", "No account"],
      status: "In testing",
      platform: "Join the test", // page explains how to become a tester
      url: "https://onesectolive.com/linknotes/",
      icon: "assets/linknotes.png",
    },
    {
      name: "Pocket Files",
      type: "android",
      hook: "Find any file in seconds.",
      features: ["Spots files over 100 MB", "30-day undo on delete", "Built-in photo viewer", "No ads, no internet"],
      status: "In testing",
      platform: "Join the test", // page explains how to become a tester
      url: "https://onesectolive.com/pocketfiles/",
      icon: "assets/pocketfiles.png",
    },
    {
      name: "Teleprompter Control",
      type: "web",
      hook: "Record alone. Never touch your script.",
      features: ["Phone controls the iPad", "Live preview", "Nothing to install"],
      platform: "Open on web",
      url: "https://teleprompter.onesectolive.com/",
      icon: "📜",
      color: "#dbe7ff",
    },
    {
      name: "Link Notes for your browser",
      type: "extension",
      hook: "Save any web page with a note of why.",
      features: ["Chrome, Brave, Edge, Dia & more", "Firefox coming soon", "Syncs with the phone app", "No account"],
      platform: "Add to Chrome",
      url: "https://chromewebstore.google.com/detail/link-notes/gnkngbhdambgmppdcblfplngonnanmlf",
      icon: "assets/linknotes-chrome.png",
    },
  ],

  // ── Videos ───────────────────────────────────────────────────
  videosIntro: "Philosophy, motivation and real life — for when you feel stuck, stressed or just need a different way to look at things.",
  featured: {
    id: "7mAfPo70bcU",
    title: "ఈ Disclaimer Video చూడు 🙃",
    caption: "New here? Start with this one.",
    thumb: "assets/v-7mAfPo70bcU.jpg",
  },
  shorts: [
    { id: "JufRRz_x9I4", title: "Life లో ఏం చేసినా peaceful గా ఉండడానికే", thumb: "assets/s-JufRRz_x9I4.jpg" },
    { id: "ZwYN3rqrFuQ", title: "Loneliness, Stress, Confusion — బయటపడగలవా?", thumb: "assets/s-ZwYN3rqrFuQ.jpg" },
    { id: "vD8Myg4DizA", title: "Take the break — don't just dream about it", thumb: "assets/s-vD8Myg4DizA.jpg" },
  ],

  // ── Reach me ─────────────────────────────────────────────────
  // The buttons people pick before writing. They set the email subject.
  reasons: [
    { label: "I have an app idea", subject: "An app idea for you",  hint: "What's the problem you'd like an app to solve?" },
    { label: "Feedback on an app", subject: "Feedback on your app", hint: "Which app, and what should I fix or keep?" },
    { label: "About a video",      subject: "About your video",     hint: "Which video, and what did you think?" },
    { label: "Just saying hi",     subject: "Hi Hima",              hint: "Anything at all — I read every message." },
  ],

  socials: [
    { label: "YouTube",   url: "https://www.youtube.com/@onesectolive" },
    { label: "Instagram", url: "https://www.instagram.com/onesectolive/" },
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/onesectolive/" },
  ],

  motto: "Sometimes slow, but always positive.",
};
