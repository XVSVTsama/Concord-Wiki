(() => {
  "use strict";
  const newline = String.fromCharCode(10), states = new Map();
  const tokenPattern = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|(^|[ \t])#[^\n]*|\b(?:true|false|null|undefined)\b|\b[0-9]+(?:[.][0-9]+)?\b|[A-Za-z_$][A-Za-z0-9_$.-]*(?=[ \t]*[:=])/g;
  function paint(text) {
    const fragment = document.createDocumentFragment();
    let cursor = 0;
    for (const match of text.matchAll(tokenPattern)) {
      fragment.append(document.createTextNode(text.slice(cursor, match.index)));
      const span = document.createElement("span"), value = match[0];
      span.className = "tok-" + (value.trimStart().startsWith("#") ? "com" : value[0] === String.fromCharCode(34) || value[0] === String.fromCharCode(39) ? "str" : /^[0-9]/.test(value) ? "num" : ["true","false","null","undefined"].includes(value) ? "val" : "key");
      span.textContent = value; fragment.append(span); cursor = match.index + value.length;
    }
    fragment.append(document.createTextNode(text.slice(cursor)));
    return fragment;
  }
  function decorate(code, raw) {
    const anchors = new Map(), walker = document.createTreeWalker(code, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let offset = 0, node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === Node.TEXT_NODE) offset += node.textContent.length;
      else if (node.id) {
        const line = raw.slice(0, offset).split(newline).length - 1;
        anchors.set(line, [...(anchors.get(line) || []), node.id]);
      }
    }
    const originalLines = raw.split(newline);
    let firstLine = 0, lastLine = originalLines.length;
    while (firstLine < lastLine - 1 && originalLines[firstLine].trim() === "") firstLine++;
    while (lastLine > firstLine + 1 && originalLines[lastLine - 1].trim() === "") lastLine--;
    const lines = originalLines.slice(firstLine, lastLine);
    const content = document.createDocumentFragment();
    lines.forEach((text, index) => {
      if (index) content.append(document.createTextNode(newline));
      const line = document.createElement("span"), number = document.createElement("span"), body = document.createElement("span"), source = document.createElement("span");
      line.className = "code-line"; number.className = "code-ln"; number.dataset.line = String(index + 1); number.setAttribute("aria-hidden", "true"); body.className = "code-txt"; source.className = "code-text";
      for (const id of anchors.get(index + firstLine) || []) { const anchor = document.createElement("span"); anchor.id = id; source.append(anchor); }
      source.append(paint(text)); body.append(source); line.append(number, body); content.append(line);
    });
    code.replaceChildren(content); code.classList.add("code-source");
    code.addEventListener("copy", event => {
      const selection = getSelection();
      if (!selection?.rangeCount || !event.clipboardData) return;
      const range = selection.getRangeAt(0);
      if (code.contains(range.commonAncestorContainer)) { event.clipboardData.setData("text/plain", range.toString()); event.preventDefault(); }
    });
  }
  function heading(box) {
    const section = box.closest(".field-block,section");
    const title = section?.querySelector("h2,h3,h4")?.textContent.trim();
    return title || document.querySelector(".article-head h1,h1")?.textContent.trim() || "Concord";
  }
  function tailOnly(box) {
    const prose = box.closest(".prose");
    if (!prose) return false;
    const walker = document.createTreeWalker(prose, NodeFilter.SHOW_ELEMENT);
    let past = false, node;
    while ((node = walker.nextNode())) {
      if (node === box) { past = true; continue; }
      if (!past || box.contains(node) || node.closest(".codebox")) continue;
      if (node.matches("p,h1,h2,h3,h4,h5,h6,ul,ol,table,blockquote,figure,img,hr,pre") && (node.textContent.trim() || node.matches("img,hr"))) return false;
    }
    return true;
  }
  function setup({ t, motion }) {
    const preIds = new Map([...document.querySelectorAll(".prose pre")].map((pre, index) => [pre, index]));
    for (const pre of preIds.keys()) {
      if (pre.classList.contains("mermaid")) continue;
      if (!pre.querySelector("code")) continue;
      if (!pre.closest(".codebox")) {
        const table = pre.closest("table.highlighttable"), wrapper = table ? (table.closest(".highlight") || table) : null;
        const box = document.createElement("div"); box.className = "codebox";
        if (wrapper?.parentNode) wrapper.replaceWith(box); else pre.before(box);
        box.append(pre);
      }
    }
    document.querySelectorAll(".prose .codebox").forEach((box, index) => {
      if (states.has(box)) return;
      box.querySelectorAll(":scope > .codehead").forEach(node => node.remove());
      const panels = [...box.querySelectorAll("pre")].filter(pre => pre.querySelector("code")).map(pre => {
        const code = pre.querySelector("code"), raw = code.textContent;
        pre.id ||= "reader-code-" + preIds.get(pre);
        pre.classList.add("code", "reader-code-numbered");
        pre.tabIndex = 0; decorate(code, raw);
        return { pre, code, raw, label: pre.dataset.codeLabel || "YAML", lines: raw.split(newline).length - (raw.endsWith(newline) ? 1 : 0) };
      });
      if (!panels.length) return;
      const title = heading(box);
      const language = box.dataset.codeFormat || (panels[0].code.className.split(" ").find(name => name.startsWith("language-")) || "language-code").slice(9).toUpperCase();
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", title + " / " + language);
      let drawer = box.querySelector(":scope > .code-drawer"), inner = drawer?.firstElementChild;
      if (!drawer) { drawer = document.createElement("div"); drawer.className = "code-drawer"; inner = document.createElement("div"); inner.className = "code-drawer-inner"; drawer.append(inner); box.append(drawer); }
      drawer.id ||= "code-drawer-" + index;
      panels.forEach(panel => { inner.append(panel.pre); panel.pre.setAttribute("aria-label", title + " / " + language); });
      let foldButton = box.querySelector(":scope > .codefold"), foldLabel = foldButton?.querySelector(".codefold-lang");
      if (!foldButton) {
        foldButton = document.createElement("button");
        foldButton.type = "button"; foldButton.className = "codefold";
        const foldInner = document.createElement("span"); foldInner.className = "codefold-inner";
        foldLabel = document.createElement("span"); foldLabel.className = "codefold-lang";
        const chevron = document.createElement("span"); chevron.className = "codefold-chevron"; chevron.setAttribute("aria-hidden", "true");
        foldInner.append(foldLabel, chevron); foldButton.append(foldInner); box.prepend(foldButton);
      }
      foldButton.setAttribute("aria-controls", drawer.id);
      foldButton.setAttribute("aria-expanded", "true");
      foldButton.setAttribute("aria-label", t.collapse);
      foldButton.setAttribute("aria-hidden", "true");
      foldButton.tabIndex = -1;
      foldButton.inert = true;
      const labelFor = panel => panels.length > 1 ? panel.label : language;
      const state = { box, drawer, panels, active: 0, expanded: true, sequence: 0, tabs: [], foldButton, foldLabel, labelFor, suppressClick: false, revealPending: false, collapsible: !tailOnly(box) };
      states.set(box, state);
      function foldLimit() {
        const header = document.querySelector(".masthead");
        const bottom = header ? header.getBoundingClientRect().bottom : 0;
        return Math.max(0, bottom) + 12;
      }
      function jumpBy(delta) {
        if (!delta) return;
        const root = document.documentElement;
        const previous = root.style.scrollBehavior;
        root.style.scrollBehavior = "auto";
        window.scrollBy(0, delta);
        root.style.scrollBehavior = previous;
      }
      function revealFold() {
        const limit = foldLimit();
        const rect = foldButton.getBoundingClientRect();
        if (rect.top < limit) jumpBy(rect.top - limit);
        else if (rect.bottom > window.innerHeight - 12) jumpBy(rect.bottom - (window.innerHeight - 12));
      }
      function anchorFoldTop() {
        const limit = foldLimit();
        const top = box.getBoundingClientRect().top;
        if (top < limit) jumpBy(top - limit);
      }
      function settle(open, sequence) {
        if (state.sequence !== sequence) return;
        panels.forEach((panel, n) => { panel.pre.hidden = !open || n !== state.active; panel.pre.dataset.visibilityState = open && n === state.active ? "visible" : "hidden"; });
        drawer.dataset.visibilityState = open ? "visible" : "hidden"; box.dataset.codeExpanded = String(open);
        if (!open && state.revealPending) { state.revealPending = false; revealFold(); }
      }
      function expand(open, immediate = false) {
        const sequence = ++state.sequence; state.expanded = open;
        state.revealPending = !open && !immediate;
        if (!open && !immediate) anchorFoldTop();
        if (open) panels[state.active].pre.hidden = false;
        drawer.getBoundingClientRect(); foldButton.getBoundingClientRect();
        drawer.inert = !open; box.classList.toggle("collapsed", !open);
        foldButton.setAttribute("aria-expanded", String(open)); foldButton.setAttribute("aria-label", open ? t.collapse : t.expand);
        foldButton.setAttribute("aria-hidden", String(open)); foldButton.tabIndex = open ? -1 : 0; foldButton.inert = open;
        drawer.dataset.visibilityState = open ? "entering" : "closing"; panels[state.active].pre.dataset.visibilityState = drawer.dataset.visibilityState;
        const animations = [...drawer.getAnimations(), ...foldButton.getAnimations()];
        if (immediate || !motion?.enabled()) { animations.forEach(animation => animation.finish()); settle(open, sequence); }
        else Promise.all(animations.map(animation => animation.finished.catch(() => {}))).then(() => settle(open, sequence));
      }
      function activate(n, animate = true) {
        state.active = n; ++state.sequence;
        drawer.getAnimations().forEach(animation => animation.finish());
        panels.forEach((panel, index) => { panel.pre.hidden = index !== n || !state.expanded; });
        state.tabs.forEach((tab, index) => { tab.tabIndex = index === n ? 0 : -1; tab.setAttribute("aria-selected", String(index === n)); tab.classList.toggle("active", index === n); });
        foldLabel.textContent = labelFor(panels[n]);
        if (animate && state.expanded) motion?.pulse(panels[n].pre);
        settle(state.expanded, state.sequence);
      }
      state.expand = expand; state.activate = activate;
      foldButton.addEventListener("click", event => { if (state.suppressClick) { event.preventDefault(); return; } if (!state.expanded) expand(true); });
      if (panels.length > 1) {
        const tabs = document.createElement("div"); tabs.className = "code-tabs"; tabs.setAttribute("role", "tablist"); tabs.setAttribute("aria-label", title);
        panels.forEach((panel, n) => {
          const tab = document.createElement("button"); tab.type = "button"; tab.className = "code-tab"; tab.id = "code-tab-" + index + "-" + n; tab.textContent = panel.label; tab.setAttribute("role", "tab"); tab.setAttribute("aria-controls", panel.pre.id); panel.pre.setAttribute("role", "tabpanel"); panel.pre.setAttribute("aria-labelledby", tab.id);
          tab.addEventListener("click", () => activate(n));
          tab.addEventListener("keydown", event => { let next; if (event.key === "ArrowRight") next = (n + 1) % panels.length; else if (event.key === "ArrowLeft") next = (n + panels.length - 1) % panels.length; else if (event.key === "Home") next = 0; else if (event.key === "End") next = panels.length - 1; else return; event.preventDefault(); activate(next); state.tabs[next].focus(); });
          state.tabs.push(tab); tabs.append(tab);
        });
        inner.prepend(tabs);
      }
      function onBlank(target) {
        if (!(target instanceof Element) || !box.contains(target)) return false;
        return !target.closest("a, button, .code-tabs, .code-tab, .code-text, .code-ln, .codefold");
      }
      function onScrollbar(target, x, y) {
        const pre = target instanceof Element ? target.closest("pre") : null;
        if (!pre) return false;
        const rect = pre.getBoundingClientRect();
        return x > rect.left + pre.clientWidth || y > rect.top + pre.clientHeight;
      }
      function foldableNow() {
        if (!state.collapsible || panels[state.active].lines <= 4) return false;
        const rect = box.getBoundingClientRect();
        const visible = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
        return visible / innerHeight > 2 / 3;
      }
      function blankPoint(event) {
        return foldableNow() && state.expanded && onBlank(event.target) && !onScrollbar(event.target, event.clientX, event.clientY);
      }
      function suppressNextClick() {
        state.suppressClick = true;
        const clear = () => setTimeout(() => { state.suppressClick = false; }, 0);
        addEventListener("pointerup", clear, { once: true, capture: true });
        addEventListener("pointercancel", clear, { once: true, capture: true });
      }
      box.addEventListener("pointerdown", event => {
        if (!event.isPrimary || !blankPoint(event)) return;
        if (event.pointerType === "mouse" && event.button !== 0) return;
        if (event.pointerType === "touch") {
          const pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
          let done = false;
          const cleanup = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", cancel); removeEventListener("pointercancel", cancel); clearTimeout(timer); };
          const cancel = () => { if (done) return; done = true; cleanup(); };
          const move = e => { if (e.pointerId !== pointer.id) return; if (Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) > 8) cancel(); };
          const timer = setTimeout(() => {
            if (done || !state.expanded) return;
            done = true; cleanup(); suppressNextClick(); expand(false);
          }, 500);
          addEventListener("pointermove", move, { passive: true });
          addEventListener("pointerup", cancel, { passive: true });
          addEventListener("pointercancel", cancel, { passive: true });
        } else {
          const pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
          let done = false;
          const cleanup = () => { removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", cancel); };
          const cancel = () => { if (done) return; done = true; cleanup(); };
          const move = e => { if (e.pointerId !== pointer.id) return; if (Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) > 4) cancel(); };
          const up = e => {
            if (e.pointerId !== pointer.id) return;
            const fire = !done && state.expanded && box.contains(e.target);
            cleanup();
            if (fire) expand(false);
          };
          addEventListener("pointermove", move, { passive: true });
          addEventListener("pointerup", up, { passive: true });
          addEventListener("pointercancel", cancel, { passive: true });
        }
      });
      box.addEventListener("contextmenu", event => { if (foldableNow() && onBlank(event.target)) event.preventDefault(); });
      activate(0, false);
    });
    revealHash();
  }
  function revealHash() {
    let anchor; try { anchor = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { return; }
    const box = anchor?.closest(".codebox"), state = states.get(box);
    if (!state) return;
    const index = state.panels.findIndex(panel => panel.pre.contains(anchor) || panel.pre === anchor);
    if (index >= 0) { state.activate(index, false); state.expand(true, true); anchor.scrollIntoView({ block: "center", behavior: "instant" }); }
  }
  addEventListener("hashchange", revealHash);
  addEventListener("beforeprint", () => { for (const state of states.values()) { state.box.classList.remove("collapsed"); state.drawer.inert = false; state.foldButton.inert = true; state.foldButton.tabIndex = -1; state.foldButton.setAttribute("aria-hidden", "true"); state.panels.forEach(panel => { panel.pre.hidden = false; }); } });
  addEventListener("afterprint", () => { for (const state of states.values()) state.expand(state.expanded, true); });
  window.ConcordCode = { setup };
})();
