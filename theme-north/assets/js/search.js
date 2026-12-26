(() => {
  "use strict";
  const dialog = document.getElementById("search-dialog");
  if (!dialog) return;
  const motion = window.ConcordMotion;
  const close = () => (motion ? motion.closeDialog(dialog) : dialog.close());
  const ui = JSON.parse(document.getElementById("shell-i18n").textContent);
  const input = document.getElementById("search-input");
  const all = document.getElementById("search-all");
  const results = document.getElementById("search-results");
  const status = document.getElementById("search-status");
  input.setAttribute("role", "combobox");
  input.setAttribute("aria-autocomplete", "list");
  input.setAttribute("aria-expanded", "false");
  results.setAttribute("role", "listbox");
  const lang = document.body.dataset.lang;
  const indexURL = new URL(document.body.dataset.searchIndex, location.href);
  let index;
  let pending;
  let active = -1;
  let links = [];
  let returnTo;
  let generation = 0;
  let dialogReady = Promise.resolve();
  async function loadIndex() {
    if (index) return index;
    if (!pending)
      pending = fetch(indexURL)
        .then((r) => {
          if (!r.ok) throw Error("index");
          return r.json();
        })
        .then((data) => {
          const docs = Array.isArray(data) ? data : data.docs;
          if (!Array.isArray(docs)) throw Error("format");
          index = docs.map((d) => ({
            ...d,
            title: String(d.title || ""),
            text: String(d.text || ""),
            haystack: (
              String(d.title || "") +
              " " +
              String(d.text || "") +
              " " +
              (d.terms || []).join(" ")
            ).toLocaleLowerCase(),
          }));
          return index;
        })
        .finally(() => (pending = null));
    return pending;
  }
  function markText(target, text, terms) {
    const lower = text.toLocaleLowerCase();
    const needles = terms.filter(Boolean);
    let cursor = 0;
    while (cursor < text.length) {
      let position = -1;
      let length = 0;
      for (const term of needles) {
        const at = lower.indexOf(term, cursor);
        if (at >= 0 && (position < 0 || at < position)) {
          position = at;
          length = term.length;
        }
      }
      if (position < 0) {
        target.append(document.createTextNode(text.slice(cursor)));
        break;
      }
      if (position > cursor)
        target.append(document.createTextNode(text.slice(cursor, position)));
      const mark = document.createElement("mark");
      mark.textContent = text.slice(position, position + length);
      target.append(mark);
      cursor = position + length;
    }
  }
  function choose(i, focus = false) {
    active = i;
    links.forEach((a, n) => {
      a.setAttribute("aria-selected", String(n === i));
      if (n === i) a.dataset.active = "true";
      else delete a.dataset.active;
    });
    if (links[i]) input.setAttribute("aria-activedescendant", links[i].id);
    else input.removeAttribute("aria-activedescendant");
    if (links[i]) {
      links[i].scrollIntoView({ block: "nearest" });
      if (focus) links[i].focus();
    }
  }
  function rank(doc, terms, query) {
    const title = doc.title.toLocaleLowerCase();
    if (!terms.every((t) => doc.haystack.includes(t))) return -1;
    let score = doc.lang === lang ? 15 : 0;
    if (title === query) score += 150;
    else if (title.includes(query)) score += 90;
    for (const term of terms) {
      if (title.includes(term)) score += 30;
      if ((doc.terms || []).includes(term)) score += 8;
    }
    if (doc.location?.includes("#")) score -= 2;
    return score;
  }
  async function render() {
    const stamp = ++generation;
    const query = input.value.trim().toLocaleLowerCase();
    results.replaceChildren();
    links = [];
    active = -1;
    input.removeAttribute("aria-activedescendant");
    status.textContent = ui.search_loading;
    try {
      await dialogReady;
      if (
        stamp !== generation ||
        !dialog.open ||
        dialog.dataset.motionState === "closing"
      )
        return;
      const docs = await loadIndex();
      if (stamp !== generation) return;
      const terms = query.split(" ").filter(Boolean);
      let found = docs.filter((d) => all.checked || d.lang === lang);
      if (query)
        found = found
          .map((d) => ({ doc: d, score: rank(d, terms, query) }))
          .filter((x) => x.score >= 0)
          .sort((a, b) => b.score - a.score)
          .map((x) => x.doc);
      else
        found = found
          .filter((d) => {
            if (d.location.includes("#")) return false;
            const path = d.location.split("/").filter(Boolean);
            if (["en", "ru"].includes(path[0])) path.shift();
            return [
              "",
              "index.html",
              "config/general",
              "config/general/index.html",
              "config/mitm/modules/surge/script",
              "config/mitm/modules/surge/script/index.html",
            ].includes(path.join("/"));
          })
          .slice(0, 6);
      // One location per result; first-party index remains static and safe.
      found = [...new Map(found.map((d) => [d.location, d])).values()];
      status.textContent = query
        ? found.length
          ? found.length + " " + ui.search_count
          : ui.search_empty
        : ui.search_start;
      for (const doc of found.slice(0, 24)) {
        let href;
        try {
          href = new URL(doc.location, indexURL);
          if (
            href.origin !== location.origin ||
            !["http:", "https:", "file:"].includes(href.protocol)
          )
            continue;
        } catch {
          continue;
        }
        const item = document.createElement("li");
        item.setAttribute("role", "presentation");
        const a = document.createElement("a");
        a.href = href.href;
        a.id = "search-result-" + links.length;
        a.setAttribute("role", "option");
        a.setAttribute("aria-selected", "false");
        a.tabIndex = -1;
        const title = document.createElement("h3");
        markText(title, doc.title, terms);
        const path = document.createElement("small");
        path.textContent =
          String(doc.lang || "").toUpperCase() +
          " / " +
          decodeURI(doc.location);
        const excerpt = document.createElement("p");
        let start = 0;
        const at = query ? doc.text.toLocaleLowerCase().indexOf(terms[0]) : -1;
        if (at > 50) start = at - 40;
        const text =
          (start ? "…" : "") +
          doc.text.slice(start, start + 170) +
          (doc.text.length > start + 170 ? "…" : "");
        markText(excerpt, text, terms);
        a.append(title, path, excerpt);
        a.addEventListener("mouseenter", () => choose(links.indexOf(a)));
        item.append(a);
        results.append(item);
        links.push(a);
      }
      motion?.pulse(results, 380);
    } catch {
      if (stamp === generation) status.textContent = ui.search_error;
    }
  }
  function open() {
    returnTo = document.activeElement;
    if (motion) dialogReady = motion.showDialog(dialog);
    else if (!dialog.open) dialog.showModal();
    input.setAttribute("aria-expanded", "true");
    render();
    input.focus();
  }
  document
    .querySelectorAll("[data-open-search]")
    .forEach((b) => b.addEventListener("click", open));
  dialog.addEventListener("close", () => {
    generation++;
    input.value = "";
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    returnTo?.focus();
  });
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        close();
    }
  });
  input.addEventListener("input", render);
  all.addEventListener("change", render);
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      close();
      return;
    }
    if (e.key === "ArrowDown" && links.length) {
      e.preventDefault();
      choose((active + 1) % links.length);
      input.focus();
    }
    if (e.key === "ArrowUp" && links.length) {
      e.preventDefault();
      choose((active - 1 + links.length) % links.length);
      input.focus();
    }
    if (e.key === "Enter" && active >= 0 && document.activeElement === input) {
      e.preventDefault();
      links[active].click();
    }
  });
  document.addEventListener("keydown", (e) => {
    const editing = e.target.matches(
      "input,textarea,select,[contenteditable=true]",
    );
    if (
      (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) ||
      (e.key === "/" && !editing && !e.ctrlKey && !e.metaKey && !e.altKey)
    ) {
      if (document.querySelector("dialog[open]") && !dialog.open) return;
      e.preventDefault();
      open();
    }
  });
})();
