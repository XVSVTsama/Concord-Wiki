(() => {
  "use strict";
  const motion = window.ConcordMotion;
  const showModal = (node) =>
    motion ? motion.showDialog(node) : node.showModal();
  const closeModal = (node) =>
    motion ? motion.closeDialog(node) : node.close();
  const dialog = document.getElementById("tools-dialog");
  if (!dialog) return;
  const t = JSON.parse(document.getElementById("reader-i18n").textContent),
    root = document.documentElement,
    $ = (id) => document.getElementById(id);
  const tones = ["brass", "celadon", "slate", "clay"],
    readerPresets = { standard: "comfortable", large: "comfortable", compact: "compact" };
  function read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }
  const stored = read("concord-reader", {});
  let prefs = {
      preset: readerPresets[stored.preset] ? stored.preset : "standard",
      tone: tones.includes(stored.tone) ? stored.tone : "brass",
    },
    lastTrigger;
  function apply() {
    root.dataset.readerMode = prefs.preset;
    root.dataset.density = readerPresets[prefs.preset] || "comfortable";
    root.dataset.tone = prefs.tone;
    document
      .querySelectorAll("[data-reader-preset]")
      .forEach((b) =>
        b.setAttribute(
          "aria-pressed",
          String(b.dataset.readerPreset === prefs.preset),
        ),
      );
    document
      .querySelectorAll("[data-tone-value]")
      .forEach((b) =>
        b.setAttribute(
          "aria-pressed",
          String(b.dataset.toneValue === prefs.tone),
        ),
      );
    save("concord-reader", prefs);
    document.dispatchEvent(new CustomEvent("concord:reader"));
  }
  const heroDesktop = matchMedia("(min-width: 801px)");
  const titleAnimationSelector =
    ".ht-meta,.ht-g,.ht-ring-path,.ht-sat,.ht-mini,.ht-square,.ht-label > span,.ht-tail";
  let ghostLayer,
    ghostGeneration = 0,
    activeHeroTransition,
    presetRequest = 0,
    dialogClosing,
    flipAnimations = [];
  function heroTitle() {
    return document.querySelector(".home-hero .hero-title");
  }
  function ensureGhostLayer() {
    if (typeof document.body.showPopover !== "function") return null;
    if (!ghostLayer) {
      ghostLayer = document.createElement("div");
      ghostLayer.className = "hero-ghost-layer";
      ghostLayer.setAttribute("popover", "manual");
      ghostLayer.setAttribute("aria-hidden", "true");
      ghostLayer.style.cssText =
        "position:fixed;inset:0 auto auto 0;margin:0;padding:0;border:0;background:transparent;width:0;height:0;overflow:visible;pointer-events:none;max-width:none;max-height:none";
      document.body.append(ghostLayer);
    }
    let open = false;
    try {
      open = ghostLayer.matches(":popover-open");
    } catch {}
    if (!open) {
      try {
        ghostLayer.showPopover();
      } catch {}
    }
    return ghostLayer;
  }
  function clearGhost() {
    ghostGeneration += 1;
    if (ghostLayer) ghostLayer.replaceChildren();
  }
  function clearFlipAnimations() {
    for (const animation of flipAnimations) {
      try {
        animation.cancel();
      } catch {}
    }
    flipAnimations = [];
  }
  function replayTitleIntro(title) {
    if (!title) return;
    title.querySelectorAll(titleAnimationSelector).forEach((el) => {
      el.getAnimations().forEach((animation) => {
        animation.currentTime = 0;
        animation.play();
      });
    });
  }
  function closeReaderPanel() {
    if (!dialog.open) return Promise.resolve();
    if (dialogClosing) return dialogClosing;
    dialogClosing = new Promise((resolve) => {
      dialog.addEventListener(
        "close",
        () => {
          dialogClosing = null;
          resolve();
        },
        { once: true },
      );
      closeModal(dialog);
    });
    return dialogClosing;
  }
  function heroLayoutElements(title) {
    return [
      title,
      document.querySelector(".home-hero .hero-summary"),
      document.querySelector(".home-hero .hero-art"),
    ].filter(Boolean);
  }
  function hasNativeHeroMorph() {
    return (
      typeof document.startViewTransition === "function" &&
      typeof document.body.showPopover === "function"
    );
  }
  function animateHeroFlip(elements, oldRects) {
    if (
      !heroDesktop.matches ||
      typeof Element.prototype.animate !== "function" ||
      !elements.length
    )
      return;
    const newRects = elements.map((element) => element.getBoundingClientRect());
    elements.forEach((element, index) => {
      const oldRect = oldRects[index],
        newRect = newRects[index];
      if (
        Math.abs(oldRect.left - newRect.left) < 0.5 &&
        Math.abs(oldRect.top - newRect.top) < 0.5 &&
        Math.abs(oldRect.width - newRect.width) < 0.5 &&
        Math.abs(oldRect.height - newRect.height) < 0.5
      )
        return;
      const animation = element.animate(
        [
          {
            transform: `translate(${oldRect.left - newRect.left}px,${oldRect.top - newRect.top}px) scale(${oldRect.width / newRect.width},${oldRect.height / newRect.height})`,
            transformOrigin: "top left",
          },
          { transform: "none", transformOrigin: "top left" },
        ],
        {
          duration: 560,
          easing: "cubic-bezier(.22,.8,.22,1)",
          fill: "both",
        },
      );
      flipAnimations.push(animation);
    });
  }
  function showTitleGhost(title, oldRect, newRect, generation) {
    const layer = ensureGhostLayer();
    if (!layer) return;
    const host = document.createElement("div");
    host.className = "home-hero hero-clone-host";
    host.style.left = oldRect.left + "px";
    host.style.top = oldRect.top + "px";
    host.style.width = oldRect.width + "px";
    host.style.height = oldRect.height + "px";
    const clone = title.cloneNode(true);
    clone.removeAttribute("id");
    clone.setAttribute("aria-hidden", "true");
    clone.style.margin = "0";
    clone.style.width = "100%";
    clone.style.height = "100%";
    host.append(clone);
    layer.replaceChildren(host);
    host.animate(
      [
        {
          left: oldRect.left + "px",
          top: oldRect.top + "px",
          width: oldRect.width + "px",
          height: oldRect.height + "px",
        },
        {
          left: newRect.left + "px",
          top: newRect.top + "px",
          width: newRect.width + "px",
          height: newRect.height + "px",
        },
      ],
      {
        duration: 560,
        easing: "cubic-bezier(.22,.8,.22,1)",
        fill: "both",
      },
    );
    const animations = [
      ...clone.querySelectorAll(titleAnimationSelector),
    ].flatMap((el) => el.getAnimations());
    const cleanup = () => {
      if (ghostGeneration === generation) layer.replaceChildren();
    };
    Promise.all(animations.map((animation) => animation.finished.catch(() => {}))).then(cleanup);
    setTimeout(cleanup, 2600);
  }
  async function applyPreset(next) {
    const previous = prefs.preset;
    prefs.preset = next;
    if (next === previous) {
      apply();
      return;
    }
    const title = heroTitle();
    if (!title) {
      apply();
      return;
    }
    const request = ++presetRequest;
    if (dialog.open) await closeReaderPanel();
    if (request !== presetRequest) return;
    if (activeHeroTransition) {
      try {
        activeHeroTransition.skipTransition();
      } catch {}
      activeHeroTransition = null;
    }
    clearGhost();
    clearFlipAnimations();
    root.removeAttribute("data-hero-transition");
    if (!heroTitle()) {
      apply();
      return;
    }
    if (!heroDesktop.matches || !hasNativeHeroMorph()) {
      const elements = heroLayoutElements(title);
      const oldRects = elements.map((element) =>
        element.getBoundingClientRect(),
      );
      apply();
      replayTitleIntro(title);
      animateHeroFlip(elements, oldRects);
      return;
    }
    const generation = ghostGeneration;
    root.dataset.heroTransition = "on";
    const elements = heroLayoutElements(title);
    const oldRects = elements.map((element) => element.getBoundingClientRect());
    const oldRect = oldRects[0];
    const layer = ensureGhostLayer();
    if (!layer) {
      root.removeAttribute("data-hero-transition");
      apply();
      replayTitleIntro(title);
      animateHeroFlip(elements, oldRects);
      return;
    }
    let transition;
    try {
      transition = document.startViewTransition(() => apply());
    } catch {
      root.removeAttribute("data-hero-transition");
      apply();
      replayTitleIntro(title);
      animateHeroFlip(elements, oldRects);
      return;
    }
    activeHeroTransition = transition;
    const finish = () => {
      if (activeHeroTransition === transition) activeHeroTransition = null;
      if (ghostGeneration === generation)
        root.removeAttribute("data-hero-transition");
    };
    transition.ready
      .then(() => {
        if (ghostGeneration !== generation) return;
        const newRect = title.getBoundingClientRect();
        showTitleGhost(title, oldRect, newRect, generation);
      })
      .catch(() => {});
    transition.finished.then(finish, finish);
  }
  document.querySelectorAll("[data-reader-preset]").forEach((b) =>
    b.addEventListener("click", () => {
      applyPreset(b.dataset.readerPreset);
    }),
  );
  document.querySelectorAll("[data-tone-value]").forEach((b) =>
    b.addEventListener("click", () => {
      prefs.tone = b.dataset.toneValue;
      apply();
    }),
  );
  apply();
  function open(trigger) {
    lastTrigger = trigger || document.activeElement;
    if (heroTitle() && heroDesktop.matches && hasNativeHeroMorph())
      ensureGhostLayer();
    showModal(dialog);
    const section = $("tool-" + trigger?.dataset.toolFocus);
    if (section) {
      if (motion) motion.disclose(section, true);
      else section.open = true;
      section.scrollIntoView({ block: "start" });
    }
  }
  document
    .querySelectorAll("[data-open-tools]")
    .forEach((b) => b.addEventListener("click", () => open(b)));
  document
    .querySelector("[data-tools-close]")
    .addEventListener("click", () => closeModal(dialog));
  dialog.addEventListener("close", () => lastTrigger?.focus());
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closeModal(dialog);
    }
  });
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      closeModal(dialog);
  });
  window.ConcordCode?.setup({ t, motion });
  document.querySelectorAll(".prose table").forEach((table) => {
    let wrap = table.closest(".table-wrap, .table-scroll-wrapper");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "table-wrap";
      table.before(wrap);
      wrap.append(table);
    }
    if (!wrap.hasAttribute("tabindex")) wrap.tabIndex = 0;
    if (!wrap.hasAttribute("role")) wrap.setAttribute("role", "region");
    if (!wrap.hasAttribute("aria-label")) {
      wrap.setAttribute("aria-label", table.caption?.textContent.trim() || t.tableRegion);
    }
  });
})();
