(() => {
  "use strict";
  const root = document.documentElement;
  const system = matchMedia("(prefers-reduced-motion: reduce)");
  const running = new Map(),
    disclosures = new WeakMap(),
    dialogs = new WeakSet();
  const ease = "cubic-bezier(.22,.8,.22,1)";
  let revealObserver;
  function baseDuration() {
    const value = getComputedStyle(root).getPropertyValue("--duration").trim();
    const number = parseFloat(value);
    return Number.isFinite(number)
      ? Math.max(0, number * (value.endsWith("ms") ? 1 : 1000))
      : 225;
  }
  function enabled() {
    return (
      !system.matches &&
      root.dataset.motion !== "reduced" &&
      baseDuration() > 0 &&
      typeof Element.prototype.animate === "function"
    );
  }
  function duration(ms) {
    return enabled() ? (ms * baseDuration()) / 225 : 0;
  }
  function animate(node, frames, ms = 380, options = {}, complete = () => {}) {
    running.get(node)?.settle(false);
    if (!enabled()) {
      complete();
      return Promise.resolve(true);
    }
    const animation = node.animate(frames, {
      duration: duration(ms),
      easing: ease,
      fill: "both",
      ...options,
    });
    let resolve,
      done = false;
    const promise = new Promise((r) => {
      resolve = r;
    });
    const record = {
      animation,
      settle(finished) {
        if (done) return;
        done = true;
        if (running.get(node) === record) running.delete(node);
        if (finished) complete();
        animation.cancel();
        resolve(finished);
      },
    };
    running.set(node, record);
    animation.finished.then(
      () => record.settle(true),
      () => record.settle(false),
    );
    return promise;
  }
  function finishAll() {
    for (const record of [...running.values()]) record.settle(true);
  }
  function modalLock() {
    root.classList.toggle(
      "modal-open",
      !!document.querySelector("dialog[open]"),
    );
  }
  function registerDialog(dialog) {
    if (dialogs.has(dialog)) return;
    dialogs.add(dialog);
    dialog.addEventListener("cancel", (e) => {
      e.preventDefault();
      closeDialog(dialog, "cancel");
    });
    dialog.addEventListener("submit", (e) => {
      if (e.target.method === "dialog") {
        e.preventDefault();
        closeDialog(dialog, e.submitter?.value || "");
      }
    });
    dialog.addEventListener("close", () => {
      if (dialog.open) return;
      running.get(dialog)?.settle(false);
      dialog.dataset.motionState = "closed";
      modalLock();
    });
  }
  function isDrawer(dialog) {
    return (
      dialog.classList.contains("tools-dialog") ||
      dialog.classList.contains("nav-dialog")
    );
  }
  function dialogOffset(dialog) {
    if (isDrawer(dialog)) {
      const width = dialog.getBoundingClientRect().width || innerWidth;
      return `${width}px 0`;
    }
    return "0 16px";
  }
  function showDialog(dialog) {
    registerDialog(dialog);
    if (dialog.open && dialog.dataset.motionState !== "closing")
      return Promise.resolve(true);
    for (const [node, record] of [...running]) {
      if (node.closest("main")) record.settle(true);
    }
    const interrupted = dialog.open,
      drawer = isDrawer(dialog),
      enterMs = drawer ? 320 : 420;
    if (!dialog.open) dialog.showModal();
    const style = interrupted ? getComputedStyle(dialog) : null;
    if (drawer) {
      dialog.style.setProperty(
        "--backdrop-duration",
        duration(enterMs) + "ms",
      );
    } else {
      dialog.style.removeProperty("--backdrop-duration");
    }
    dialog.style.setProperty(
      "--backdrop-from",
      interrupted ? getComputedStyle(dialog, "::backdrop").opacity : "0",
    );
    const from = interrupted
      ? {
          opacity: style.opacity,
          translate: style.translate,
          scale: style.scale,
        }
      : {
          opacity: drawer ? 1 : 0,
          translate: dialogOffset(dialog),
          scale: dialog.classList.contains("search-dialog") ? ".975" : "1",
        };
    dialog.dataset.motionState = "entering";
    modalLock();
    return animate(
      dialog,
      [from, { opacity: 1, translate: "0 0", scale: "1" }],
      enterMs,
      {},
      () => {
        dialog.dataset.motionState = "open";
      },
    );
  }
  function closeDialog(dialog, value = "", immediate = false) {
    if (
      !dialog.open ||
      (dialog.dataset.motionState === "closing" && !immediate)
    )
      return;
    const style = getComputedStyle(dialog);
    const drawer = isDrawer(dialog),
      exitMs = drawer ? 240 : 280;
    if (drawer) {
      dialog.style.setProperty("--backdrop-duration", duration(exitMs) + "ms");
    } else {
      dialog.style.removeProperty("--backdrop-duration");
    }
    dialog.style.setProperty(
      "--backdrop-from",
      getComputedStyle(dialog, "::backdrop").opacity,
    );
    const from = {
      opacity: style.opacity,
      translate: style.translate,
      scale: style.scale,
    };
    const close = () => {
      dialog.close(value);
      modalLock();
    };
    dialog.dataset.motionState = "closing";
    if (immediate) {
      running.get(dialog)?.settle(false);
      close();
      return;
    }
    animate(
      dialog,
      [
        from,
        {
          opacity: drawer ? 1 : 0,
          translate: dialogOffset(dialog),
          scale: "1",
        },
      ],
      exitMs,
      {},
      close,
    );
  }
  function disclose(details, expanded) {
    const summary = details.querySelector(":scope > summary");
    if (!summary) return;
    const previous = disclosures.get(details);
    if (previous?.expanded === expanded && previous.busy) return;
    if (!previous?.busy && details.open === expanded) {
      summary.setAttribute("aria-expanded", String(expanded));
      return;
    }
    const start = details.getBoundingClientRect().height;
    running.get(details)?.settle(false);
    const floating =
      details.classList.contains("language-picker") ||
      (details.classList.contains("nav-root") &&
        !details.closest(".nav-dialog"));
    const body = summary.nextElementSibling;
    const currentOpacity = body ? getComputedStyle(body).opacity : "1";
    const currentTranslate = body ? getComputedStyle(body).translate : "none";
    const state = { expanded, busy: true };
    disclosures.set(details, state);
    summary.setAttribute("aria-expanded", String(expanded));
    if (
      !expanded &&
      details.contains(document.activeElement) &&
      document.activeElement !== summary
    )
      summary.focus({ preventScroll: true });
    for (const child of details.children)
      if (child !== summary) child.inert = !expanded;
    details.open = true;
    details.dataset.disclosureState = expanded ? "opening" : "closing";
    const finish = () => {
      if (disclosures.get(details) !== state) return;
      details.open = expanded;
      state.busy = false;
      details.dataset.disclosureState = expanded ? "open" : "closed";
      details.classList.remove("motion-collapsing");
    };
    if (floating && body) {
      animate(
        body,
        [
          {
            opacity: expanded && !previous?.busy ? 0 : currentOpacity,
            translate: previous?.busy
              ? currentTranslate
              : expanded
                ? "0 -8px"
                : "0 0",
          },
          { opacity: expanded ? 1 : 0, translate: expanded ? "0 0" : "0 -6px" },
        ],
        expanded ? 360 : 240,
        {},
        finish,
      );
    } else {
      const style = getComputedStyle(details);
      const shut =
        summary.getBoundingClientRect().height +
        parseFloat(style.paddingTop) +
        parseFloat(style.paddingBottom) +
        parseFloat(style.borderTopWidth) +
        parseFloat(style.borderBottomWidth);
      const end = expanded ? details.getBoundingClientRect().height : shut;
      details.classList.add("motion-collapsing");
      animate(
        details,
        [{ height: start + "px" }, { height: end + "px" }],
        360,
        {},
        finish,
      );
      if (body)
        animate(
          body,
          [
            { opacity: expanded && !previous?.busy ? 0 : currentOpacity },
            { opacity: expanded ? 1 : 0 },
          ],
          280,
        );
    }
  }
  function visibility(node, visible, { collapse = false } = {}) {
    const wasHidden = node.hidden,
      style = getComputedStyle(node);
    const from = {
      opacity: wasHidden ? 0 : style.opacity,
      translate: wasHidden ? "0 8px" : style.translate,
    };
    const height = wasHidden ? 0 : node.getBoundingClientRect().height;
    running.get(node)?.settle(false);
    node.hidden = false;
    node.inert = !visible;
    node.dataset.visibilityState = visible ? "entering" : "closing";
    const to = {
      opacity: visible ? 1 : 0,
      translate: visible ? "0 0" : "0 6px",
    };
    if (collapse) {
      const natural = node.getBoundingClientRect().height;
      const padding = getComputedStyle(node);
      Object.assign(from, {
        height: height + "px",
        paddingTop: wasHidden ? "0px" : padding.paddingTop,
        paddingBottom: wasHidden ? "0px" : padding.paddingBottom,
        marginTop: wasHidden ? "0px" : padding.marginTop,
        marginBottom: wasHidden ? "0px" : padding.marginBottom,
      });
      Object.assign(to, {
        height: (visible ? natural : 0) + "px",
        paddingTop: visible ? padding.paddingTop : "0px",
        paddingBottom: visible ? padding.paddingBottom : "0px",
        marginTop: visible ? padding.marginTop : "0px",
        marginBottom: visible ? padding.marginBottom : "0px",
      });
      node.classList.add("motion-collapsing");
    }
    return animate(node, [from, to], collapse ? 360 : 280, {}, () => {
      node.hidden = !visible;
      node.dataset.visibilityState = visible ? "visible" : "hidden";
      node.classList.remove("motion-collapsing");
    });
  }
  function pulse(node, ms = 380) {
    if (node)
      animate(
        node,
        [
          { opacity: 0.45, translate: "0 5px" },
          { opacity: 1, translate: "0 0" },
        ],
        ms,
      );
  }
  function reveal(node, delay = 0) {
    revealObserver?.unobserve(node);
    const pending = node.classList.contains("motion-pending");
    node.classList.remove("motion-pending");
    node.dataset.revealed = "true";
    if (pending)
      animate(
        node,
        [
          { opacity: 0, translate: "0 18px" },
          { opacity: 1, translate: "0 0" },
        ],
        650,
        { delay: duration(delay) },
      );
  }
  function revealAll() {
    document.querySelectorAll(".motion-pending").forEach((node) => {
      revealObserver?.unobserve(node);
      node.classList.remove("motion-pending");
      node.dataset.revealed = "true";
    });
  }
  function revealTarget(target) {
    if (!(target instanceof Element)) return;
    for (const node of document.querySelectorAll(".motion-pending"))
      if (node.contains(target) || target.contains(node)) reveal(node);
  }
  function syncPreferences() {
    root.dataset.motionEffective = enabled() ? "on" : "off";
    if (!enabled()) {
      finishAll();
      revealAll();
    }
  }
  window.ConcordMotion = {
    enabled,
    duration,
    animate,
    showDialog,
    closeDialog,
    disclose,
    visibility,
    pulse,
    revealAll,
  };
  syncPreferences();
  system.addEventListener("change", syncPreferences);
  new MutationObserver(syncPreferences).observe(root, {
    attributes: true,
    attributeFilter: ["data-motion", "style"],
  });
  document.addEventListener("concord:reader", syncPreferences);
  document.addEventListener("focusin", (e) => revealTarget(e.target));
  document.addEventListener("beforematch", (e) => revealTarget(e.target));
  addEventListener("beforeprint", () => {
    finishAll();
    revealAll();
  });
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      finishAll();
      revealAll();
    }
  });
  addEventListener("hashchange", () => {
    try {
      revealTarget(
        document.getElementById(decodeURIComponent(location.hash.slice(1))),
      );
    } catch {}
  });
  document.addEventListener("visibilitychange", () => {
    root.dataset.pageHidden = String(document.hidden);
    if (document.hidden) {
      finishAll();
      revealAll();
    }
  });
  document.addEventListener("click", (e) => {
    if (!enabled() || !e.detail || !(e.target instanceof Element)) return;
    const control = e.target.closest(
      "button:not(:disabled),summary,.button-link",
    );
    if (!control) return;
    const ring = document.createElement("span");
    ring.className = "motion-ripple";
    ring.setAttribute("aria-hidden", "true");
    ring.style.left = e.clientX + "px";
    ring.style.top = e.clientY + "px";
    (control.closest("dialog[open]") || document.body).append(ring);
    animate(
      ring,
      [
        { opacity: 0.65, transform: "translate(-50%,-50%) scale(.4)" },
        { opacity: 0, transform: "translate(-50%,-50%) scale(3.4)" },
      ],
      520,
    ).then(() => ring.remove());
  });
  function initialize() {
    document.querySelectorAll("details").forEach((details) => {
      const summary = details.querySelector(":scope > summary");
      if (!summary) return;
      summary.setAttribute("aria-expanded", String(details.open));
      details.dataset.disclosureState = details.open ? "open" : "closed";
      summary.addEventListener("click", (e) => {
        e.preventDefault();
        disclose(
          details,
          !(disclosures.get(details)?.expanded ?? details.open),
        );
      });
    });
    const entries = [
      ...document.querySelectorAll(
        ".home-hero .hero-title, .home-hero .hero-lead, .hero-art, .article-head > *",
      ),
    ];
    entries.forEach((node, index) => {
      if (node.getBoundingClientRect().top < innerHeight) {
        node.dataset.motionEntry = String(index);
        animate(
          node,
          [
            { opacity: 0, translate: "0 18px" },
            { opacity: 1, translate: "0 0" },
          ],
          650,
          { delay: duration(Math.min(index, 5) * 70) },
        );
      }
    });
    if (enabled() && "IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const siblings = [
                ...(entry.target.parentElement?.children || []),
              ];
              reveal(
                entry.target,
                entry.target.matches(".index-card")
                  ? siblings.indexOf(entry.target) * 70
                  : 0,
              );
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
      );
      document
        .querySelectorAll(
          ".home-notice, .section-heading, .index-card, .feature-row, .downloads, .page-pagination, .prose > :is(h2,h3,.callout,.codebox,.table-wrap), .prose > section > :is(h2,h3)",
        )
        .forEach((node) => {
          if (node.closest(".home-hero")) return;
          if (
            node.getBoundingClientRect().top >= innerHeight &&
            node.getBoundingClientRect().height < innerHeight * 2
          ) {
            node.classList.add("motion-pending");
            revealObserver.observe(node);
          } else node.dataset.revealed = "true";
        });
    }
    try {
      if (location.hash)
        revealTarget(
          document.getElementById(decodeURIComponent(location.hash.slice(1))),
        );
    } catch {}
    const art = document.querySelector(".hero-art");
    if (art && "IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        art.dataset.artActive = String(entries[0].isIntersecting);
      }).observe(art);
    }
  }
  if (document.readyState !== "complete")
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
})();
