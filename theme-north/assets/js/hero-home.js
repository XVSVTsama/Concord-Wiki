(function () {
  "use strict";
  var frames = document.querySelectorAll(".home-hero .hero-art[data-version]");
  if (!frames.length) return;
  var versions = [
    { id: "m1-re3", tag: "m1-re3 / orrery" },
    { id: "m2-re3", tag: "m2-re3 / quark" },
    { id: "m3-re3", tag: "m3-re3 / plate" },
    { id: "m4-re3", tag: "m4-re3 / hybrid" }
  ];
  var storeKey = "northHeroVersion";
  var forced = null;
  try {
    forced = new URLSearchParams(window.location.search).get("hero");
  } catch (err) {}
  var chosen = null;
  for (var i = 0; i < versions.length; i++) {
    if (versions[i].id === forced) chosen = versions[i];
  }
  if (!chosen) {
    var last = null;
    try { last = window.sessionStorage.getItem(storeKey); } catch (err) {}
    var pool = versions.filter(function (item) { return item.id !== last; });
    if (!pool.length) pool = versions;
    chosen = pool[Math.floor(Math.random() * pool.length)];
  }
  try { window.sessionStorage.setItem(storeKey, chosen.id); } catch (err) {}
  frames.forEach(function (frame) {
    frame.dataset.version = chosen.id;
  });
})();