(() => {
  "use strict";
  const ui = JSON.parse(
    document.getElementById("shell-i18n")?.textContent || "{}",
  );
  const root = document.documentElement;
  const motion = window.ConcordMotion;
  const themeButton = document.querySelector("[data-theme-toggle]");
  themeButton?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("concord-theme", root.dataset.theme);
    } catch {}
    document
      .querySelector("meta[name=theme-color]")
      ?.setAttribute(
        "content",
        root.dataset.theme === "light" ? "#eeebe3" : "#171815",
      );
    document.dispatchEvent(new CustomEvent("concord:theme"));
  });
  const nav = document.getElementById("site-navigation");
  const menuButton = document.querySelector("[data-menu-toggle]");
  const navHome = nav?.parentNode;
  const navNext = nav?.nextSibling;
  let mobileDialog;
  function closeMenu(immediate = false) {
    if (mobileDialog?.open) {
      if (motion) motion.closeDialog(mobileDialog, "", immediate === true);
      else mobileDialog.close();
    }
  }
  menuButton?.addEventListener("click", () => {
    if (!mobileDialog) {
      mobileDialog = document.createElement("dialog");
      mobileDialog.className = "nav-dialog";
      mobileDialog.setAttribute("aria-label", ui.navigation);
      const heading = document.createElement("div");
      heading.className = "nav-dialog-heading";
      const headingCopy = document.createElement("div");
      const eyebrow = document.createElement("p");
      eyebrow.className = "eyebrow";
      eyebrow.textContent = "CONCORD / INDEX";
      const label = document.createElement("h2");
      label.textContent = ui.navigation;
      headingCopy.append(eyebrow, label);
      const close = document.createElement("button");
      close.className = "icon-button";
      close.textContent = "×";
      close.setAttribute("aria-label", ui.close);
      close.addEventListener("click", closeMenu);
      heading.append(headingCopy, close);
      mobileDialog.append(heading);
      document.body.append(mobileDialog);
      mobileDialog.addEventListener("close", () => {
        navHome.insertBefore(nav, navNext);
        menuButton.setAttribute("aria-expanded", "false");
        (menuButton.getClientRects().length
          ? menuButton
          : document.querySelector(".brand")
        )?.focus();
      });
      mobileDialog.addEventListener("click", (event) => {
        if (event.target !== mobileDialog) return;
        const r = mobileDialog.getBoundingClientRect();
        if (
          event.clientX < r.left ||
          event.clientX > r.right ||
          event.clientY < r.top ||
          event.clientY > r.bottom
        )
          closeMenu();
      });
    }
    mobileDialog.append(nav);
    if (!mobileDialog.dataset.initialized) {
      const currentRoot = nav.querySelector("[aria-current=page]")?.closest(".nav-root");
      if (currentRoot) {
        currentRoot.open = true;
        currentRoot.dataset.disclosureState = "open";
        currentRoot.querySelector(":scope > summary").setAttribute("aria-expanded", "true");
      }
      mobileDialog.dataset.initialized = "true";
    }
    menuButton.setAttribute("aria-expanded", "true");
    if (motion) motion.showDialog(mobileDialog);
    else mobileDialog.showModal();
    requestAnimationFrame(() => {
      if (mobileDialog.open) nav.querySelector("[aria-current=page]")?.scrollIntoView({block: "nearest", behavior: "instant"});
    });
  });
  matchMedia("(min-width:1051px)").addEventListener("change", (e) => {
    if (e.matches) closeMenu(true);
  });
  nav?.addEventListener("click", (e) => {
    if (e.target.closest("a")) closeMenu();
  });
  document.querySelectorAll(".nav-root").forEach((details) => {
    details.querySelector(":scope > summary").addEventListener("click", () => {
      document.querySelectorAll(".nav-root[open]").forEach((other) => {
        if (other !== details) {
          if (motion) motion.disclose(other, false);
          else other.open = false;
        }
      });
    });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-root") && !mobileDialog?.open)
      document.querySelectorAll(".nav-root[open]").forEach((d) => {
        if (motion) motion.disclose(d, false);
        else d.open = false;
      });
    if (!e.target.closest(".language-picker"))
      document.querySelectorAll(".language-picker[open]").forEach((d) => {
        if (motion) motion.disclose(d, false);
        else d.open = false;
      });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (document.querySelector("dialog[open]")) return;
    const opened = document.querySelector(".nav-root[open]");
    if (opened && !mobileDialog?.open) {
      if (motion) motion.disclose(opened, false);
      else opened.open = false;
      opened.querySelector("summary").focus();
    }
    document.querySelectorAll(".language-picker[open]").forEach((d) => {
      if (motion) motion.disclose(d, false);
      else d.open = false;
      d.querySelector("summary").focus();
    });
  });
  const progress = document.querySelector(".reading-progress");
  let frame = false;
  function updateProgress() {
    frame = false;
    const total = document.documentElement.scrollHeight - innerHeight;
    if (progress)
      progress.style.transform =
        "scaleX(" + (total > 0 ? Math.min(1, scrollY / total) : 0) + ")";
    document
      .querySelector(".masthead")
      ?.classList.toggle("is-scrolled", scrollY > 24);
    updateContents();
  }
  addEventListener(
    "scroll",
    () => {
      if (!frame) {
        frame = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true },
  );
  const tocLinks = [...document.querySelectorAll(".toc-link")];
  const headingLinks = new Map();
  for (const link of tocLinks) {
    let id;
    try { id = decodeURIComponent(link.hash.slice(1)); } catch { continue; }
    if (!headingLinks.has(id)) headingLinks.set(id, []);
    headingLinks.get(id).push(link);
  }
  const headings = [...headingLinks.keys()]
    .map((id) => ({id, node: document.getElementById(id)}))
    .filter((heading) => heading.node);
  let currentHeading;
  function updateContents() {
    if (!headings.length) return;
    const readingLine = (document.querySelector(".masthead")?.getBoundingClientRect().height || 80) + 40;
    let active = headings[0];
    for (const heading of headings) {
      if (heading.node.getBoundingClientRect().top <= readingLine) active = heading;
      else break;
    }
    if (scrollY > 32 && Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 4) active = headings.at(-1);
    if (active.id === currentHeading) return;
    currentHeading = active.id;
    for (const [id, links] of headingLinks) {
      for (const link of links) {
        if (id === active.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
  }
  for (const link of tocLinks) {
    link.addEventListener("click", () => {
      const target = headings.find((heading) => headingLinks.get(heading.id).includes(link))?.node;
      if (!target) return;
      requestAnimationFrame(() => {
        target.tabIndex = -1;
        target.focus({preventScroll: true});
      });
    });
  }
  addEventListener("resize", () => requestAnimationFrame(updateProgress));
  addEventListener("hashchange", () => requestAnimationFrame(updateProgress));
  const prose = document.querySelector(".prose");
  if ("ResizeObserver" in window && prose) new ResizeObserver(() => {
    updateProgress();
    updateReadingTerms();
  }).observe(prose);
  updateProgress();
  const readingTerms = [...document.querySelectorAll(".reading-term, .prose :not(pre) > code")].filter(node => !node.closest("pre"));
  function updateReadingTerms() {
    for (const term of readingTerms) {
      if (term.scrollWidth > term.clientWidth + 1) {
        term.tabIndex = 0;
        term.dataset.readingOverflow = "true";
        term.setAttribute("role", "region");
        term.setAttribute("aria-label", term.textContent.trim());
      } else if (term.dataset.readingOverflow) {
        term.removeAttribute("tabindex");
        term.removeAttribute("role");
        term.removeAttribute("aria-label");
        delete term.dataset.readingOverflow;
      }
    }
  }
  document.fonts.ready.then(updateReadingTerms);
  addEventListener("resize", () => requestAnimationFrame(updateReadingTerms));
  document.addEventListener("concord:reader", () => requestAnimationFrame(updateReadingTerms));
  // Preserve native tab inputs and expose a keyboard-operable tab list.
  document.querySelectorAll(".tabbed-set").forEach((set) => {
    const inputs = [...set.querySelectorAll(":scope > input[type=radio]")];
    const labels = [...set.querySelectorAll(":scope > .tabbed-labels > label")];
    const panels = [
      ...set.querySelectorAll(":scope > .tabbed-content > .tabbed-block"),
    ];
    set.querySelector(".tabbed-labels")?.setAttribute("role", "tablist");
    function activate(i) {
      inputs.forEach((input, n) => {
        input.checked = n === i;
      });
      labels.forEach((label, n) => {
        label.setAttribute("role", "tab");
        label.tabIndex = n === i ? 0 : -1;
        label.setAttribute("aria-selected", String(n === i));
      });
      panels.forEach((panel, n) => {
        panel.setAttribute("role", "tabpanel");
        panel.hidden = n !== i;
        panel.style.display = n === i ? "block" : "none";
        if (n === i) motion?.pulse(panel);
      });
    }
    labels.forEach((label, i) => {
      label.addEventListener("click", () => {
        activate(i);
        label.scrollIntoView({block: "nearest", inline: "nearest", behavior: "instant"});
      });
      label.addEventListener("keydown", (e) => {
        let n = i;
        if (e.key === "ArrowRight") n = (i + 1) % labels.length;
        else if (e.key === "ArrowLeft")
          n = (i + labels.length - 1) % labels.length;
        else if (e.key === "Home") n = 0;
        else if (e.key === "End") n = labels.length - 1;
        else if (e.key === " " || e.key === "Enter") n = i;
        else return;
        e.preventDefault();
        activate(n);
        labels[n].focus();
        labels[n].scrollIntoView({block: "nearest", inline: "nearest", behavior: "instant"});
      });
    });
    activate(
      Math.max(
        0,
        inputs.findIndex((i) => i.checked),
      ),
    );
  });
  function safeGithubURL(value) {
    try {
      const u = new URL(value);
      return u.protocol === "https:" && u.hostname === "github.com"
        ? u.href
        : null;
    } catch {
      return null;
    }
  }
  const statsNodes = document.querySelectorAll(
    "[data-github-stars],[data-github-forks]",
  );
  if (statsNodes.length) {
    function paint(data) {
      if (!Number.isFinite(data.stars) || !Number.isFinite(data.forks)) return;
      document
        .querySelectorAll("[data-github-stars]")
        .forEach((n) => (n.textContent = data.stars.toLocaleString()));
      document
        .querySelectorAll("[data-github-forks]")
        .forEach((n) => (n.textContent = data.forks.toLocaleString()));
    }
    try {
      const cached = JSON.parse(
        localStorage.getItem("concord-north-stats") || "null",
      );
      if (cached) paint(cached);
    } catch {}
    fetch("https://api.github.com/repos/concord-net/concord", {
      signal: AbortSignal.timeout(4500),
    })
      .then((r) => {
        if (!r.ok) throw Error("stats");
        return r.json();
      })
      .then((data) => {
        const s = { stars: data.stargazers_count, forks: data.forks_count };
        paint(s);
        try {
          localStorage.setItem("concord-north-stats", JSON.stringify(s));
        } catch {}
      })
      .catch(() => {});
  }
  const releases =
    document.getElementById("concord-downloads") ||
    document.querySelector("[data-release-assets]");
  if (releases) {
    fetch("https://api.github.com/repos/concord-net/concord/releases/latest", {
      signal: AbortSignal.timeout(4500),
    })
      .then((r) => {
        if (!r.ok) throw Error("release");
        return r.json();
      })
      .then((data) => {
        if (!Array.isArray(data.assets)) return;
        const version = releases.querySelector("[data-release-version]");
        if (version) version.textContent = String(data.tag_name || "");
        const list = document.createElement("ul");
        list.className = "download-list";
        data.assets
          .filter((a) => safeGithubURL(a.browser_download_url))
          .forEach((asset) => {
            const item = document.createElement("li");
            const link = document.createElement("a");
            link.href = safeGithubURL(asset.browser_download_url);
            link.textContent = String(asset.name);
            const size = document.createElement("span");
            size.textContent = Number.isFinite(asset.size)
              ? (asset.size / 1048576).toFixed(1) + " MiB"
              : "";
            item.append(link, size);
            list.append(item);
          });
        if (list.childElementCount) releases.append(list);
      })
      .catch(() => {});
  }
})();
