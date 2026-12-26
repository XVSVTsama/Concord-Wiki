(() => {
  const root = document.documentElement;
  const tones = ["brass", "celadon", "slate", "clay"],
    readerPresets = { standard: "comfortable", large: "comfortable", compact: "compact" };
  root.classList.add("js");
  root.dataset.tone = "brass";
  root.dataset.readerMode = "standard";
  root.dataset.density = "comfortable";
  try {
    root.dataset.theme =
      localStorage.getItem("concord-theme") === "light" ? "light" : "dark";
    const p = JSON.parse(localStorage.getItem("concord-reader") || "{}");
    if (tones.includes(p.tone)) root.dataset.tone = p.tone;
    if (readerPresets[p.preset]) root.dataset.readerMode = p.preset;
    root.dataset.density = readerPresets[root.dataset.readerMode] || "comfortable";
  } catch {}
  document
    .querySelector("meta[name=theme-color]")
    ?.setAttribute(
      "content",
      root.dataset.theme === "light" ? "#eeebe3" : "#171815",
    );
})();
