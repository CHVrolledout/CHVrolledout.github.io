(function () {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isImg = (v) => /\.(png|jpe?g|svg|webp|gif)$/i.test(v || "");

  /* Hello */
  $("#sig").innerHTML = `<span class="sig-name">${esc(S.name)}</span><span class="sig-brand">${esc(S.brand)}</span>`;
  $("#first").textContent = S.firstName;
  $("#intro").innerHTML = S.intro.map((p) => `<p>${esc(p)}</p>`).join("");
  const ph = $("#photo");
  ph.src = S.photo;
  ph.alt = `Photo of ${S.name}`;
  ph.loading = "lazy";

  /* Apps */
  const appCard = (a) => {
      const live = !!a.url;
      const tag = live ? "a" : "div";
      // pages on this site open in the same tab; other sites open in a new one
      const own = /^https:\/\/onesectolive\.com\//.test(a.url) || a.url.startsWith("/");
      const attrs = live ? ` href="${esc(a.url)}"${own ? "" : ' target="_blank" rel="noopener"'}` : "";
      return `
      <${tag} class="app reveal${live ? "" : " soon"}"${attrs}>
        <span class="app-icon" style="--c:${esc(a.color || "#dbe7ff")}">
          ${isImg(a.icon) ? `<img src="${esc(a.icon)}" alt="" />` : esc(a.icon || a.name[0])}
        </span>
        <span class="app-text">
          <strong>${esc(a.name)}${a.stats ? `<span class="app-stats" data-stats="${esc(a.stats)}" hidden></span>` : ""}${a.status ? ` <em class="app-status">${esc(a.status)}</em>` : ""}</strong>
          ${a.hook ? `<span class="app-hook">${esc(a.hook)}</span>` : ""}
          ${a.text ? `<span>${esc(a.text)}</span>` : ""}
          ${a.features?.length ? `<span class="feats">${a.features.map((f) => `<span class="feat">${esc(f)}</span>`).join("")}</span>` : ""}
        </span>
        <span class="app-get">${live ? `${esc(a.platform)} <span aria-hidden="true">${own ? "→" : "↗"}</span>` : "Coming soon"}</span>
      </${tag}>`;
  };
  const groups = (S.appGroups || []).filter((g) => S.apps.some((a) => a.type === g.type));
  if (groups.length > 1) {
    // Tabs: one group visible at a time, so people switch instead of scrolling
    $("#app-list").innerHTML = `
      <div class="tabs reveal" role="tablist" aria-label="Kinds of apps">
        ${groups
          .map(
            (g, i) => `<button role="tab" id="tab-${g.type}" aria-controls="panel-${g.type}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
              <em class="t-long">${esc(g.title)}</em><em class="t-short">${esc(g.short || g.title)}</em>
              <span>${S.apps.filter((a) => a.type === g.type).length}</span></button>`
          )
          .join("")}
      </div>
      <div class="tab-stage">
      ${groups
        .map(
          (g, i) => `<div class="apps tab-panel${i === 0 ? " shown" : ""}" role="tabpanel" id="panel-${g.type}" aria-labelledby="tab-${g.type}"${i === 0 ? "" : " hidden"}>
            ${S.apps.filter((a) => a.type === g.type).map(appCard).join("")}
          </div>`
        )
        .join("")}
      </div>`;
    const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
    const stage = document.querySelector(".tab-stage");
    let busy = null;
    const select = (t, focus) => {
      if (t.getAttribute("aria-selected") === "true") { if (focus) t.focus(); return; }
      const next = document.getElementById(t.getAttribute("aria-controls"));
      const prev = stage.querySelector(".tab-panel:not([hidden])");
      tabs.forEach((x) => {
        const on = x === t;
        x.setAttribute("aria-selected", on);
        x.tabIndex = on ? 0 : -1;
      });
      if (focus) t.focus();
      next.querySelectorAll(".reveal").forEach((r) => r.classList.add("in"));
      if (reduce) { prev.hidden = true; prev.classList.remove("shown"); next.hidden = false; next.classList.add("shown"); return; }

      // Glide the height from the old panel to the new one while the cards crossfade,
      // so the content below moves smoothly instead of jumping.
      clearTimeout(busy);
      const from = stage.offsetHeight;
      stage.style.height = from + "px";
      stage.classList.add("moving");
      prev.classList.remove("shown");
      busy = setTimeout(() => {
        prev.hidden = true;
        next.hidden = false;
        const to = next.offsetHeight;
        stage.style.height = from + "px";
        void stage.offsetHeight; // start the height animation from the old size
        stage.style.height = to + "px";
        requestAnimationFrame(() => next.classList.add("shown"));
        busy = setTimeout(() => { stage.style.height = ""; stage.classList.remove("moving"); }, 420);
      }, 160);
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(t));
      t.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
  } else {
    $("#app-list").innerHTML = `<div class="apps">${S.apps.map(appCard).join("")}</div>`;
  }

  // Download count, read from each app's play.json (kept fresh from Google Play)
  document.querySelectorAll(".app-stats[data-stats]").forEach(async (el) => {
    try {
      const r = await fetch(el.dataset.stats, { cache: "no-cache" });
      if (!r.ok) return;
      const d = await r.json();
      if (!d.downloads) return;
      // quiet info, not a promotion: just the download count next to the name
      el.innerHTML = `<span aria-hidden="true">·</span> <b>${esc(d.downloads)}</b> downloads`;
      el.hidden = false;
    } catch (_) { /* no stats yet: keep the line hidden */ }
  });

  /* Videos — play right here */
  $("#videos-intro").textContent = S.videosIntro;
  const play = '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg></span>';
  const f = S.featured;
  $("#featured").innerHTML = `
    <button class="video wide" data-id="${esc(f.id)}" aria-label="Play: ${esc(f.title)}">
      <img src="${esc(f.thumb)}" alt="" loading="lazy" />${play}
    </button>
    <p class="v-title">${esc(f.title)}</p>
    <p class="v-cap">${esc(f.caption)}</p>`;
  $("#shorts").innerHTML = S.shorts
    .map(
      (s) => `
      <div class="short reveal">
        <button class="video tall" data-id="${esc(s.id)}" aria-label="Play: ${esc(s.title)}">
          <img src="${esc(s.thumb)}" alt="" loading="lazy" />${play}
        </button>
        <p class="v-cap">${esc(s.title)}</p>
      </div>`
    )
    .join("");
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".video[data-id]");
    if (!b || b.classList.contains("playing")) return;
    const ifr = document.createElement("iframe");
    ifr.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.id)}?autoplay=1&rel=0`;
    ifr.title = b.getAttribute("aria-label");
    ifr.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    ifr.allowFullscreen = true;
    b.classList.add("playing");
    b.replaceChildren(ifr);
  });
  const yt = S.socials.find((s) => s.label === "YouTube");
  if (yt) $("#yt-link").href = yt.url;

  /* Talk to me */
  let reason = 0;
  const msg = $("#msg");
  const rWrap = $("#reasons");
  rWrap.innerHTML = S.reasons
    .map((r, i) => `<button type="button" role="radio" data-i="${i}">${esc(r.label)}</button>`)
    .join("");
  function pick(i) {
    reason = i;
    rWrap.querySelectorAll("button").forEach((b, j) => b.setAttribute("aria-checked", j === i));
    msg.placeholder = S.reasons[i].hint;
  }
  rWrap.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) pick(+b.dataset.i);
  });
  // "Tell me what to improve" links jump down with a reason already picked
  document.querySelectorAll("[data-reason]").forEach((a) =>
    a.addEventListener("click", () => pick(+a.dataset.reason))
  );
  pick(0);

  $("#note").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = e.target.name.value.trim();
    const body = msg.value.trim() + (name ? `\n\n— ${name}` : "");
    location.href = `mailto:${S.email}?subject=${encodeURIComponent(S.reasons[reason].subject)}&body=${encodeURIComponent(body)}`;
  });
  const em = $("#email");
  em.textContent = S.email;
  em.href = `mailto:${S.email}`;
  const ICONS = {
    YouTube:
      '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>',
    Instagram:
      '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/>',
    LinkedIn:
      '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>',
  };
  const socialIcons = S.socials
    .map(
      (s) => `<a class="social" href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}" title="${esc(s.label)}" data-net="${esc(s.label)}">
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">${ICONS[s.label] || ""}</svg></a>`
    )
    .join("");
  $("#footer-socials").innerHTML = socialIcons;

  /* Footer */
  $("#motto").textContent = S.motto;
  $("#year").textContent = new Date().getFullYear();

  /* Gentle reveal */
  const els = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach((e) => e.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (en) => en.forEach((x) => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))),
      { rootMargin: "0px 0px -10% 0px" }
    );
    els.forEach((e) => {
      const sibs = [...e.parentElement.children].filter((c) => c.classList.contains("reveal"));
      e.style.transitionDelay = `${Math.min(sibs.indexOf(e), 4) * 90}ms`;
      if (e.getBoundingClientRect().top < innerHeight) {
        requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add("in")));
      } else io.observe(e);
    });
  }

  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
