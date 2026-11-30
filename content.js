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

  // icon: an emoji or a path like "assets/my-app.png"
  // url: leave as "" to show the app as "Coming soon"
  // status: optional small label next to the name, e.g. "In testing"
  // hook: the one big promise people get instantly (shown first, darker)
  // text: a short supporting line (keep it under ~8 words)
  apps: [
    {
      name: "Dial Deck",
      hook: "Call anyone without opening an app.",
      text: "Your people, right on your home screen.",
      platform: "Google Play",
      url: "https://play.google.com/store/apps/details?id=com.himavarshan.dialdeck",
      icon: "assets/dialdeck.png",
    },
    {
      name: "Link Notes",
      hook: "Never forget why you saved a reel.",
      text: "Save it with a quick voice note.",
      status: "In testing",
      platform: "Join the test", // page explains how to become a tester
      url: "https://onesectolive.com/linknotes/", // later: https://play.google.com/store/apps/details?id=com.onesectolive.linknotes
      icon: "assets/linknotes.png",
    },
    {
      name: "Pocket Files",
      hook: "Find any file in seconds.",
      text: "And free up space without fear.",
      status: "In testing",
      platform: "See the app", // change to "Join the test" once its page has tester sign-up
      url: "https://onesectolive.com/pocketfiles/", // later: https://play.google.com/store/apps/details?id=com.onesectolive.pocketfiles
      icon: "assets/pocketfiles.png",
    },
    {
      name: "Teleprompter Control",
      hook: "Record alone. Never touch your script.",
      text: "Control it live from your phone.",
      platform: "Open on web",
      url: "https://teleprompter.onesectolive.com/",
      icon: "📜",
      color: "#dbe7ff",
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
