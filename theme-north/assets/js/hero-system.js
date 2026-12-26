(function () {
  "use strict";
  var canvas = document.getElementById("scene");
  if (!canvas) return;
  var frame = canvas.closest(".hero-art");
  var ctx = canvas.getContext("2d");
  if (!frame || !ctx) return;
  var root = document.documentElement;
  var liveEl = frame.querySelector(".art-live");
  var TAU = Math.PI * 2;
  var reducedQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  // ---------- math ----------
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function zoomView(z) { return z <= 1.2 ? z : 1.2 + (z - 1.2) * 2.4; }
  function mix(a, b, t) { return a + (b - a) * t; }
  function vadd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function vsub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function vscale(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function vlen(a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]); }
  function vnorm(a) { var l = vlen(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function vcross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function vlerp(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function rx(p, a) { var c = Math.cos(a), s = Math.sin(a); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; }
  function rz(p, a) { var c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]]; }
  function ry(p, a) { var c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; }
  function plane(p, tx, tz, node) { return ry(rz(rx(p, tx), tz), node); }
  function randomDir() {
    var z = rand(-1, 1), a = rand(0, TAU), r = Math.sqrt(Math.max(0, 1 - z * z));
    return [Math.cos(a) * r, z, Math.sin(a) * r];
  }
  function randTangent(n) {
    var v = randomDir(), d = vadd(v, vscale(n, -v[0] * n[0] - v[1] * n[1] - v[2] * n[2]));
    if (vlen(d) < 0.05) d = vcross(n, [1, 0, 0]);
    if (vlen(d) < 0.05) d = vcross(n, [0, 0, 1]);
    return vnorm(d);
  }
  function basis(tx, tz, node) {
    var u = plane([1, 0, 0], tx, tz, node), v = plane([0, 1, 0], tx, tz, node), w = plane([0, 0, 1], tx, tz, node);
    return { u: u, v: v, w: w, pt: function (x, y, z) { return [u[0] * x + v[0] * y + w[0] * z, u[1] * x + v[1] * y + w[1] * z, u[2] * x + v[2] * y + w[2] * z]; } };
  }
  function bez(a, b, c, t) {
    var q = 1 - t;
    return [q * q * a[0] + 2 * q * t * b[0] + t * t * c[0], q * q * a[1] + 2 * q * t * b[1] + t * t * c[1], q * q * a[2] + 2 * q * t * b[2] + t * t * c[2]];
  }
  function bez3(a, b, c, d, t) {
    var q = 1 - t;
    return [q * q * q * a[0] + 3 * q * q * t * b[0] + 3 * q * t * t * c[0] + t * t * t * d[0],
      q * q * q * a[1] + 3 * q * q * t * b[1] + 3 * q * t * t * c[1] + t * t * t * d[1],
      q * q * q * a[2] + 3 * q * q * t * b[2] + 3 * q * t * t * c[2] + t * t * t * d[2]];
  }

  // ---------- versions ----------
  var VERSIONS = {
    "m1-re3": { name: "Orrery", tag: "m1-re3 / orrery", labelShift: 0, zoom0: 1.0, yaw0: -0.55, pitch0: 0.36, solid: 1, particles: 0.22, coreSolid: 1, coreQuark: 0.38, flareParticles: 0, flareThin: 0.15, ticks: 0.35, orbitAlpha: 1, triPattern: 0, triName: "network jitter", autoOrigin: false },
    "m2-re3": { name: "Quark Corona", tag: "m2-re3 / quark", labelShift: 0.02, zoom0: 1.0, yaw0: -0.82, pitch0: 0.3, solid: 0.18, particles: 1, coreSolid: 0.35, coreQuark: 1, flareParticles: 1, flareThin: 0, ticks: 0, orbitAlpha: 0.45, triPattern: 1, triName: "user travel", autoOrigin: true },
    "m3-re3": { name: "Astral Plate", tag: "m3-re3 / plate", labelShift: -0.08, zoom0: 0.98, yaw0: -0.3, pitch0: 0.42, solid: 1, particles: 0.08, coreSolid: 1, coreQuark: 0.2, flareParticles: 0, flareThin: 1, ticks: 1, orbitAlpha: 1, triPattern: 2, triName: "three-body drift", autoOrigin: false },
    "m4-re3": { name: "Hybrid", tag: "m4-re3 / hybrid", labelShift: 0, zoom0: 1.0, yaw0: -0.62, pitch0: 0.34, solid: 0.85, particles: 0.7, coreSolid: 0.9, coreQuark: 0.8, flareParticles: 0.65, flareThin: 0.35, ticks: 0.65, orbitAlpha: 0.9, triPattern: 3, triName: "latency waves", autoOrigin: false }
  };
  var VER = frame.dataset.version || "m1-re3";
  var mode = VERSIONS[VER] || VERSIONS["m1-re3"];

  var SUN_R = 0.19;
  var SYSTEMS = [
    { key: "dns", name: "DNS", sub: "resolve", r: 0.4, tx: 0.36, tz: -0.18, node: 0.25, pre: 0.015, speed: 0.56, phase: 0.4 },
    { key: "sniff", name: "SNIFF", sub: "inspect", r: 0.55, tx: 0.43, tz: -0.12, node: 1.15, pre: -0.012, speed: 0.42, phase: 2.1 },
    { key: "mitm", name: "MITM", sub: "intercept", r: 0.7, tx: 0.39, tz: -0.22, node: 2.0, pre: 0.018, speed: 0.33, phase: 3.0 },
    { key: "rules", name: "RULES", sub: "dispatch", r: 0.86, tx: 0.44, tz: -0.15, node: -0.65, pre: 0.01, speed: 0.27, phase: 4.2 },
    { key: "script", name: "SCRIPT", sub: "execute", r: 1.02, tx: 0.37, tz: -0.25, node: 0.95, pre: -0.008, speed: 0.22, phase: 5.1 }
  ];
  var INBOUND = [
    { key: "listener", name: "LISTENER", tone: "ivory", sub: "protocol servers" },
    { key: "port", name: "PORT", tone: "bright", sub: "proxy port" },
    { key: "tun", name: "TUN", tone: "gold", sub: "virtual interface" },
    { key: "mesh", name: "MESH", tone: "ivory", sub: "tailnet" }
  ];
  var FLARES = [
    { key: "hysteria2", name: "HYSTERIA2", sub: "eruption", life: 3.7, tone: "bright" },
    { key: "naive", name: "NAIVE", sub: "corona", life: 5.8, tone: "gold" },
    { key: "wireguard", name: "WIREGUARD", sub: "prominence", life: 6.6, tone: "gold" },
    { key: "direct", name: "DIRECT", sub: "needle", life: 2.9, tone: "bright" },
    { key: "vless", name: "VLESS", sub: "coaxial jet", life: 4.7, tone: "ivory" },
    { key: "reject", name: "REJECT", sub: "coronal hole", life: 4.9, tone: "gold" }
  ];
  var ORIGINS = [
    { name: "CONCORD", sub: "kernel core", deep: [] },
    { name: "DNS", sub: "resolve", deep: [["QUERY", "lookup"], ["NAMESERVER", "upstream"], ["ANSWER", "resolved"]] },
    { name: "SNIFF", sub: "inspect", deep: [["PROTOCOL", "identify"], ["HOST", "extract"], ["TLS", "metadata"]] },
    { name: "MITM", sub: "intercept", deep: [["TLS", "certificate"], ["HTTP", "plaintext"], ["REWRITE", "rules"], ["TLS", "re-encrypt"]] },
    { name: "RULES", sub: "dispatch", deep: [["MATCH", "rules"], ["PROXY", "upstream"], ["DIRECT", "local"], ["REJECT", "drop"]] },
    { name: "SCRIPT", sub: "execute", deep: [["LOAD", "scripts"], ["REQUEST", "hook"], ["RESPONSE", "hook"]] },
    { name: "CLIENT", sub: "hotspot / device", deep: [["HOTSPOT", "shared link"], ["DEVICES", "tethered"], ["INBOUND", "captured"]] }
  ];
  var ORIGIN_KEYS = ["sun", "dns", "sniff", "mitm", "rules", "script", "client"];
  var ALPHA_MUL = 1;
  var MOD_LABELS = [];
  var MITM_T = [1.2, 2.0, 2.8, 3.8], MITM_END = 5.5;

  // ---------- palette ----------
  function parseColor(str) {
    str = (str || "").trim();
    if (str.charAt(0) === "#") {
      if (str.length === 4) return [parseInt(str[1] + str[1], 16), parseInt(str[2] + str[2], 16), parseInt(str[3] + str[3], 16)];
      if (str.length >= 7) return [parseInt(str.slice(1, 3), 16), parseInt(str.slice(3, 5), 16), parseInt(str.slice(5, 7), 16)];
    }
    var m = str.match(/rgba?\(([^)]+)\)/);
    if (m) { var parts = m[1].split(","); return [parseFloat(parts[0]), parseFloat(parts[1]), parseFloat(parts[2])]; }
    return [166, 131, 80];
  }
  function rgba(rgb, a) { return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + clamp(a * ALPHA_MUL, 0, 1) + ")"; }
  function makeGlow(rgb, light) {
    var c = document.createElement("canvas"); c.width = c.height = 64;
    var g = c.getContext("2d");
    var grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    var col = function (a) { return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + a + ")"; };
    if (light) { grd.addColorStop(0, col(0.55)); grd.addColorStop(0.3, col(0.28)); grd.addColorStop(0.65, col(0.07)); grd.addColorStop(1, col(0)); }
    else { grd.addColorStop(0, col(0.95)); grd.addColorStop(0.22, col(0.52)); grd.addColorStop(0.58, col(0.13)); grd.addColorStop(1, col(0)); }
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    return c;
  }
  var palette = null;
  function readPalette() {
    var cs = getComputedStyle(root);
    var light = root.dataset.theme === "light";
    var bright = parseColor(cs.getPropertyValue("--gold-bright") || "#c6a56e");
    var gold = parseColor(cs.getPropertyValue("--gold") || "#a38350");
    var muted = parseColor(cs.getPropertyValue("--muted") || "#9b9588");
    var fg = parseColor(cs.getPropertyValue("--fg") || "#f1eee7");
    var bg = parseColor(cs.getPropertyValue("--bg-elevated") || (light ? "#f6f3eb" : "#1e1f1b"));
    return {
      light: light, gold: gold, bright: bright, muted: muted, fg: fg, bg: bg,
      ivory: light ? [82, 63, 40] : [246, 236, 216],
      sprites: { bright: makeGlow(bright, light), ivory: makeGlow(light ? [82, 63, 40] : [246, 236, 216], light), gold: makeGlow(gold, light) }
    };
  }
  function toneRGB(tone) { return palette[tone] || palette.bright; }
  function sprite(tone, x, y, size, alpha) {
    if (alpha <= 0.004 || size <= 0) return;
    var capSize = Math.max(28, Math.min(W, H) * 0.14);
    if (size > capSize) size = capSize;
    var damp = 1 / (1 + 0.35 * Math.max(0, view.zoom - 2));
    var spr = palette.sprites[tone] || palette.sprites.bright;
    ctx.globalAlpha = clamp(alpha * ALPHA_MUL * damp, 0, 1);
    ctx.drawImage(spr, x - size, y - size, size * 2, size * 2);
    ctx.globalAlpha = 1;
  }

  // ---------- viewport / projection ----------
  var W = 0, H = 0, DPR = 1, CX = 0, CY = 0, S = 1, TOP_IN = 70, BOT_IN = 36, sm = false;
  var FOCAL = 3.6;
  var view = { yaw: 0, pitch: 0, zoom: 1, focus: [0, 0, 0] };
  var ST = 1, LAB = 1, FINE = 0, LOWQ = 0, K = 1, TRI = 0, L0 = 0, L1 = 0, L2 = 0, L3 = 0, focusMix = 0, STRI = 1;
  function project(p) {
    var px = p[0] - view.focus[0], py = p[1] - view.focus[1], pz = p[2] - view.focus[2];
    var cy = Math.cos(view.yaw), sy = Math.sin(view.yaw);
    var x1 = px * cy + pz * sy;
    var z1 = -px * sy + pz * cy;
    var cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
    var y2 = py * cp - z1 * sp;
    var z2 = py * sp + z1 * cp;
    var sc = FOCAL / (FOCAL - z2);
    var u = S * view.zoom * sc;
    return { x: CX + x1 * u, y: CY - y2 * u, z: z2, scale: sc, u: u, near: clamp((z2 + 1.5) / 3, 0, 1) };
  }
  function triProject(p) {
    var cy = Math.cos(view.yaw), sy = Math.sin(view.yaw);
    var x1 = p[0] * cy + p[2] * sy;
    var z1 = -p[0] * sy + p[2] * cy;
    var cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
    var y2 = p[1] * cp - z1 * sp;
    var z2 = p[1] * sp + z1 * cp;
    var sc = FOCAL / (FOCAL - z2);
    var u = STRI * sc;
    return { x: CX + x1 * u, y: CY - y2 * u, z: z2, scale: sc, u: u, near: clamp((z2 + 1.5) / 3, 0, 1) };
  }
  function resize() {
    var rect = frame.getBoundingClientRect();
    W = Math.max(1, rect.width); H = Math.max(1, rect.height);
    DPR = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
    canvas.style.width = W + "px"; canvas.style.height = H + "px";
    var head = frame.querySelector(".art-head"), foot = frame.querySelector(".art-foot");
    var top = 18, bot = 18;
    if (head) top = head.getBoundingClientRect().bottom - rect.top + 10;
    if (foot) bot = rect.bottom - foot.getBoundingClientRect().top + 8;
    TOP_IN = top; BOT_IN = bot;
    CX = W * 0.5;
    var usable = Math.max(140, H - top - bot);
    CY = top + usable * 0.5;
    S = Math.min(W * 0.4, usable * 0.5);
    if (window.matchMedia("(min-width: 801px)").matches) {
      var readerMode = document.documentElement.dataset.readerMode;
      if (readerMode === "standard" || readerMode === "large") S = W * 0.45;
    }
    STRI = S * 1.12;
    sm = W < 500;
  }

  // ---------- world ----------
  var cam = { yaw: mode.yaw0, pitch: mode.pitch0, velYaw: 0, velPitch: 0, zoom: mode.zoom0, zoomTarget: mode.zoom0, last: -10 };
  var state = {
    t: 0, frames: 0, inbounds: [], flares: [], events: [], pairs: [], clusters: [], dust: [],
    inTimer: 0.5, inType: 0, captured: [0, 0, 0, 0], corePulse: 0,
    flareTimer: 0.5, flareTypes: [0, 1], flareCursor: 0, eventTimer: 1.0, lastEventTap: -10,
    origin: 0, originBias: 1, clientPulse: 0, focus: [0, 0, 0], flows: [], flowTimer: 0.1, flowCursor: 0, nextOriginAt: 3.0, triBase: null, triWas: false,
    modEvents: { dns: [], sniff: [], rules: [], script: [] }, modTimers: { dns: 0.3, sniff: 0.7, rules: 1.1, script: 1.5 }
  };
  function sysFrame(s, t) {
    var b = basis(s.tx, s.tz, s.node + s.pre * t);
    var a = s.phase + s.speed * t;
    var rr = s.r * (1 + 0.014 * Math.sin(t * 0.33 + s.phase * 2));
    return { b: b, c: b.pt(Math.cos(a) * rr, 0, Math.sin(a) * rr), rr: rr };
  }
  function mitmFrame(t) { return sysFrame(SYSTEMS[2], t); }
  function clientPos(t) {
    return [1.02 + 0.05 * Math.sin(t * 0.11 + 0.3), 0.38 + 0.06 * Math.sin(t * 0.13 + 1.1), 0.58 + 0.05 * Math.cos(t * 0.09)];
  }
  function originWorld(idx, t) {
    if (idx === 0) return [0, 0, 0];
    if (idx >= 1 && idx <= 5) return sysFrame(SYSTEMS[idx - 1], t).c;
    return clientPos(t);
  }
  function triAmount(z) { return 1 - smooth((z - 0.36) / 0.16); }
  function randomizeTriBase() {
    for (var tries = 0; tries < 60; tries++) {
      var pts = [];
      var tx = rand(-0.8, 0.8), tz = rand(-0.8, 0.8), node = rand(0, TAU), baseAng = rand(0, TAU);
      for (var i = 0; i < 3; i++) {
        var a = baseAng + i * TAU / 3 + rand(-0.35, 0.35);
        var rr = rand(0.62, 0.95);
        pts.push(plane([Math.cos(a) * rr, rand(-0.16, 0.16), Math.sin(a) * rr], tx, tz, node));
      }
      for (var sh = 2; sh > 0; sh--) { var j = Math.floor(Math.random() * (sh + 1)); var tmp = pts[sh]; pts[sh] = pts[j]; pts[j] = tmp; }
      var cx = (pts[0][0] + pts[1][0] + pts[2][0]) / 3, cy = (pts[0][1] + pts[1][1] + pts[2][1]) / 3, cz = (pts[0][2] + pts[1][2] + pts[2][2]) / 3;
      var minD = 1e9, minC = 1e9;
      for (var k = 0; k < 3; k++) {
        var dc = Math.hypot(pts[k][0] - cx, pts[k][1] - cy, pts[k][2] - cz);
        if (dc < minC) minC = dc;
        for (var m = k + 1; m < 3; m++) {
          var dd = Math.hypot(pts[k][0] - pts[m][0], pts[k][1] - pts[m][1], pts[k][2] - pts[m][2]);
          if (dd < minD) minD = dd;
        }
      }
      if (minD > 0.68 && minC > 0.36) { state.triBase = pts; return; }
    }
    state.triBase = [[-0.82, 0.12, 0.22], [0.18, -0.22, -0.32], [0.78, 0.28, 0.16]];
  }
  function triNodes(t) {
    var base = state.triBase || [[-0.82, 0.12, 0.22], [0.18, -0.22, -0.32], [0.78, 0.28, 0.16]];
    var c = [base[0][0], base[0][1], base[0][2]];
    var n = [base[1][0], base[1][1], base[1][2]];
    var tg = [base[2][0], base[2][1], base[2][2]];
    if (mode.triPattern === 0) {
      c = vadd(c, [0.04 * Math.sin(t * 0.7) + 0.02 * Math.sin(t * 1.9 + 1), 0.035 * Math.sin(t * 0.9), 0.04 * Math.sin(t * 0.5 + 2)]);
      n = vadd(n, [0.035 * Math.sin(t * 1.3 + 2), 0.035 * Math.sin(t * 1.1 + 1), 0.03 * Math.sin(t * 0.8 + 0.4)]);
      tg = vadd(tg, [0.04 * Math.sin(t * 0.8 + 3), 0.035 * Math.sin(t * 0.6 + 2), 0.035 * Math.sin(t * 0.7)]);
    } else if (mode.triPattern === 1) {
      var cen = [(c[0] + n[0] + tg[0]) / 3, (c[1] + n[1] + tg[1]) / 3, (c[2] + n[2] + tg[2]) / 3];
      var rel = vsub(c, cen);
      var ang = t * 0.16 + 0.4;
      var ry1 = ry(rel, ang);
      var sc = 1 + 0.12 * Math.sin(t * 0.13 + 0.5);
      c = vadd(cen, vadd(vscale(ry1, sc), [0.04 * Math.sin(t * 0.21), 0.03 * Math.sin(t * 0.17 + 1), 0]));
      n = vadd(n, [0.02 * Math.sin(t * 0.23), 0.025 * Math.sin(t * 0.19 + 2), 0]);
    } else if (mode.triPattern === 2) {
      c = vadd(c, [0.11 * Math.cos(t * 0.17 + 0.2), 0.1 * Math.sin(t * 0.23 + 1), 0.09 * Math.sin(t * 0.19)]);
      n = vadd(n, [0.09 * Math.cos(t * 0.13 + 2.1), 0.09 * Math.sin(t * 0.15 + 0.7), 0.075 * Math.sin(t * 0.21 + 1.7)]);
      tg = vadd(tg, [0.1 * Math.cos(t * 0.11 + 4), 0.1 * Math.sin(t * 0.14 + 2.2), 0.09 * Math.sin(t * 0.12 + 0.4)]);
    } else {
      var cen2 = [(c[0] + n[0] + tg[0]) / 3, (c[1] + n[1] + tg[1]) / 3, (c[2] + n[2] + tg[2]) / 3];
      var e1 = 1 + 0.08 * Math.sin(t * 0.5) + 0.04 * Math.sin(t * 1.1 + 1);
      var e2 = 1 + 0.07 * Math.sin(t * 0.37 + 2) + 0.03 * Math.sin(t * 0.93);
      c = vadd(cen2, vscale(vsub(c, cen2), e1));
      n = vadd(cen2, vscale(vsub(n, cen2), e2));
      tg = vadd(cen2, vscale(vsub(tg, cen2), e1 * 0.96 + e2 * 0.04));
    }
    var cx = (c[0] + n[0] + tg[0]) / 3, cy = (c[1] + n[1] + tg[1]) / 3, cz = (c[2] + n[2] + tg[2]) / 3;
    return { client: vsub(c, [cx, cy, cz]), node: vsub(n, [cx, cy, cz]), target: vsub(tg, [cx, cy, cz]) };
  }
  function triPoint(nodes, dir, p, t, seed) {
    var a = dir === 0 ? nodes.client : nodes.target;
    var b = nodes.node;
    var c = dir === 0 ? nodes.target : nodes.client;
    var wob = 0.12 * Math.sin(t * 0.6 + seed * 4.1);
    if (p < 0.5) {
      var u = p * 2;
      var ap = vnorm(vcross(vsub(b, a), [0.2, 1, 0.3]));
      var mid = vadd(vlerp(a, b, 0.5), vadd(vscale(ap, wob * u * (1 - u) * 2), [0, 0.08 * Math.sin(t * 0.5 + seed), 0]));
      return bez(a, mid, b, u);
    }
    var u2 = (p - 0.5) * 2;
    var ap2 = vnorm(vcross(vsub(c, b), [0.2, 1, 0.3]));
    var mid2 = vadd(vlerp(b, c, 0.5), vscale(ap2, wob * u2 * (1 - u2) * 2));
    return bez(b, mid2, c, u2);
  }
  function spawnTriFlow(dir, p0, speed) {
    if (state.flows.length > 40) return;
    state.flows.push({ dir: dir, p: p0 == null ? 0 : p0, speed: speed || rand(0.11, 0.2), seed: rand(0, TAU), tag: false });
  }
  function newPair(init) {
    var p = {
      r: rand(0.3, 1.15), angle: rand(0, TAU), speed: rand(-0.2, 0.2),
      tx: rand(-1.05, 1.05), tz: rand(-1.05, 1.05), node: rand(0, TAU), pre: rand(-0.04, 0.04),
      sep: rand(0.016, 0.028), sepRate: rand(0.6, 1.3), sepPhase: rand(0, TAU),
      orient: rand(0, TAU), orientRate: rand(-0.5, 0.5), life: rand(5, 10), age: 0
    };
    if (init) p.age = rand(0, p.life * 0.8);
    return p;
  }
  function buildWorld() {
    var pairCount = sm ? 15 : 22;
    for (var i = 0; i < pairCount; i++) state.pairs.push(newPair(true));
    var cl = 6;
    for (var j = 0; j < cl; j++) {
      state.clusters.push({
        r: rand(0.1, 0.24), tx: rand(-1.2, 1.2), tz: rand(-1.2, 1.2), node: rand(0, TAU), pre: rand(-0.05, 0.05),
        speed: rand(0.35, 0.7) * (Math.random() < 0.5 ? -1 : 1), phase: rand(0, TAU),
        members: [0, 1, 2].map(function () { return { p1: rand(0, TAU), p2: rand(0, TAU), rate: rand(1.3, 2.3) }; })
      });
    }
    var dustCount = sm ? 42 : 58;
    for (var k = 0; k < dustCount; k++) {
      var d = randomDir(), rad = 0.35 + Math.pow(Math.random(), 0.62) * 1.15;
      state.dust.push({ x: d[0] * rad, y: d[1] * rad, z: d[2] * rad, phase: rand(0, TAU), rate: rand(0.35, 1.1), size: rand(0.45, 1.2), tone: Math.random() < 0.3 ? "ivory" : "bright" });
    }
    state.sea = [];
    var seaCount = sm ? 24 : 32;
    for (var ti = 0; ti < seaCount; ti++) {
      state.sea.push({
        rad: Math.sqrt(rand(0.03, 1.0)), ang: rand(0, TAU), speed: rand(0.05, 0.28) * (Math.random() < 0.5 ? -1 : 1),
        squash: rand(0.4, 0.85), rot: rand(0, TAU), ph: rand(0, TAU), rate: rand(0.7, 1.5),
        size: rand(0.018, 0.032), tone: Math.random() < 0.5 ? "bright" : "ivory"
      });
    }
    state.seaDots = [];
    var sdCount = sm ? 46 : 72;
    for (var sd = 0; sd < sdCount; sd++) {
      state.seaDots.push({
        rad: Math.sqrt(rand(0.02, 1.05)), ang: rand(0, TAU), speed: rand(0.03, 0.22) * (Math.random() < 0.5 ? -1 : 1),
        squash: rand(0.3, 0.95), rot: rand(0, TAU), size: rand(0.5, 1.3),
        tone: Math.random() < 0.35 ? "ivory" : "gold", tw: rand(0.4, 1)
      });
    }
  }
  function spawnInbound(type, r0, forceClient) {
    if (state.inbounds.length >= (sm ? 4 : 6)) return;
    var fromClient = forceClient === true || (forceClient !== false && Math.random() < 0.42);
    var p, dir, tan, v;
    if (fromClient) {
      var cp = clientPos(state.t);
      p = vadd(cp, vscale(randomDir(), rand(0.01, 0.05)));
      dir = vnorm(p);
      tan = vnorm(vcross([0, 1, 0], dir));
      if (vlen(tan) < 0.1) tan = randTangent(dir);
      v = vadd(vscale(tan, rand(0.06, 0.12)), vscale(dir, -rand(0.1, 0.17)));
      state.clientPulse = 1;
    } else {
      dir = randomDir();
      var rr = r0 || rand(1.28, 1.55);
      p = vscale(dir, rr);
      tan = vnorm(vcross([0, 1, 0], dir));
      if (vlen(tan) < 0.1) tan = randTangent(dir);
      v = vadd(vscale(tan, rand(0.08, 0.15)), vscale(dir, -rand(0.03, 0.08)));
    }
    state.inbounds.push({ p: p, v: v, type: type, age: 0, trail: [p.slice()], seed: rand(0, TAU), fromClient: fromClient });
  }
  function spawnFlare(type) {
    var n = randomDir();
    var tang = randTangent(n);
    var bin = vcross(n, tang);
    state.flares.push({
      type: type, age: 0, life: FLARES[type].life, n: n, tang: tang, bin: bin,
      anchor: vscale(n, SUN_R * 0.95), seed: rand(0, TAU), spin: rand(0.5, 1.2) * (Math.random() < 0.5 ? -1 : 1)
    });
  }
  function spawnEvent(age) {
    state.events.push({ age: typeof age === "number" ? age : 0, seed: rand(0, TAU), side: Math.random() < 0.5 ? 1 : -1 });
    if (state.events.length > 4) state.events.shift();
  }
  function inTriView() { return triAmount(cam.zoom) > 0.5; }
  function triggerMitm() {
    if (state.t - state.lastEventTap < 0.18) return;
    state.lastEventTap = state.t;
    cam.last = state.t;
    if (inTriView()) {
      for (var i = 0; i < 3; i++) {
        spawnTriFlow(0, isReduced() ? rand(0.08, 0.82) : 0, rand(0.14, 0.22));
        spawnTriFlow(1, isReduced() ? rand(0.08, 0.82) : 0, rand(0.14, 0.22));
      }
      return;
    }
    if (isReduced()) spawnEvent(MITM_T[1] + 0.35);
    else spawnEvent(0);
  }
  function pairCenter(p, t) { return plane([Math.cos(p.angle + p.speed * t) * p.r, 0, Math.sin(p.angle + p.speed * t) * p.r], p.tx, p.tz, p.node + p.pre * t); }
  function clusterQuarks(c, t) {
    var center = plane([Math.cos(c.phase + c.speed * t) * c.r, 0, Math.sin(c.phase + c.speed * t) * c.r], c.tx, c.tz, c.node + c.pre * t);
    var out = [];
    for (var j = 0; j < 3; j++) {
      var m = c.members[j], w1 = t * m.rate + m.p1, w2 = t * m.rate * 1.37 + m.p2;
      out.push([center[0] + Math.sin(w1) * 0.032 + Math.sin(w2 * 1.7) * 0.011,
        center[1] + Math.cos(w1 * 1.13 + m.p2) * 0.028 + Math.sin(w2) * 0.01,
        center[2] + Math.sin(w1 * 0.87 + m.p1) * 0.027 + Math.cos(w2 * 1.4) * 0.011, center]);
    }
    return out;
  }
  function step(dt) {
    state.t += dt;
    var t = state.t;
    if (!isReduced()) {
      if (t - cam.last > 1.3) cam.yaw += dt * 0.042;
      cam.yaw += cam.velYaw * dt;
      cam.pitch = clamp(cam.pitch + cam.velPitch * dt, -0.35, 1.1);
      var damp = Math.exp(-dt * 4.2);
      cam.velYaw *= damp; cam.velPitch *= damp;
    }
    cam.zoom += (cam.zoomTarget - cam.zoom) * (1 - Math.exp(-dt * 13));
    state.corePulse *= Math.exp(-dt * 3.2);
    state.clientPulse *= Math.exp(-dt * 2.3);

    // camera focus follows the selected origin once zoom enters layer 2
    var fm = smooth((cam.zoom - 1.24) / 0.2);
    var tf = vscale(originWorld(state.origin, t), fm);
    var kf = 1 - Math.exp(-dt * 9);
    state.focus[0] += (tf[0] - state.focus[0]) * kf;
    state.focus[1] += (tf[1] - state.focus[1]) * kf;
    state.focus[2] += (tf[2] - state.focus[2]) * kf;
    var tb = (state.origin === 0 || state.origin === 6) ? 1.0 : 1.18;
    state.originBias += (tb - state.originBias) * (1 - Math.exp(-dt * 5));

    // auto origin tour (m2) when idle
    if (mode.autoOrigin && !isReduced() && cam.zoom < 1.08 && t - cam.last > 4.2 && t > state.nextOriginAt) {
      var next = state.origin, guard = 0;
      while (next === state.origin && guard++ < 10) next = Math.floor(Math.random() * ORIGINS.length);
      state.origin = next;
      updateOriginBar();
      state.nextOriginAt = t + rand(6.0, 10.0);
    }

    // inbound gravity streams: only the single randomly selected type
    state.inTimer -= dt;
    if (state.inTimer <= 0 && state.inbounds.length < (sm ? 4 : 6)) {
      spawnInbound(state.inType);
      state.inTimer = rand(0.95, 1.65);
    }
    for (var i = state.inbounds.length - 1; i >= 0; i--) {
      var ib = state.inbounds[i];
      var rr = vlen(ib.p) || 0.001;
      var mu = 0.22;
      var a = vscale(ib.p, -mu / (rr * rr * rr));
      ib.v = vadd(ib.v, vscale(a, dt));
      ib.p = vadd(ib.p, vscale(ib.v, dt));
      ib.age += dt;
      ib.trail.push(ib.p.slice());
      if (ib.trail.length > 18) ib.trail.shift();
      if (rr < SUN_R * 0.9) {
        state.captured[ib.type] += 1;
        state.corePulse = Math.min(1.4, state.corePulse + 0.45);
        state.inbounds.splice(i, 1);
      }
    }

    // outbound flares: only the two randomly selected activities
    state.flareTimer -= dt;
    if (state.flareTimer <= 0 && state.flares.length < 4) {
      spawnFlare(state.flareTypes[(state.flareCursor++) % state.flareTypes.length]);
      state.flareTimer = rand(1.1, 1.9);
    }
    for (var fi = state.flares.length - 1; fi >= 0; fi--) {
      state.flares[fi].age += dt;
      if (state.flares[fi].age >= state.flares[fi].life) state.flares.splice(fi, 1);
    }

    // MITM events
    state.eventTimer -= dt;
    if (state.eventTimer <= 0) {
      spawnEvent(0);
      state.eventTimer = rand(3.8, 6.4);
    }
    for (var ei = state.events.length - 1; ei >= 0; ei--) {
      state.events[ei].age += dt;
      if (state.events[ei].age >= MITM_END) state.events.splice(ei, 1);
    }

    // mid-field quark pairs
    for (var pi = state.pairs.length - 1; pi >= 0; pi--) {
      var pr = state.pairs[pi];
      pr.age += dt; pr.angle += pr.speed * dt; pr.orient += pr.orientRate * dt;
      if (pr.age >= pr.life) state.pairs[pi] = newPair(false);
    }

    // module process particles: approach -> process -> emit
    var modKeys = ["dns", "sniff", "rules", "script"];
    for (var mk = 0; mk < modKeys.length; mk++) {
      var key = modKeys[mk];
      state.modTimers[key] -= dt;
      if (state.modTimers[key] <= 0) {
        var mdur = key === "script" ? 5.6 : key === "rules" ? 5.0 : key === "dns" ? 4.6 : 4.4;
        state.modEvents[key].push({ age: 0, dur: mdur, seed: rand(0, TAU), pick: Math.floor(Math.random() * 3) });
        state.modTimers[key] = rand(6.5, 11.0);
      }
      var evs = state.modEvents[key];
      for (var me = evs.length - 1; me >= 0; me--) {
        evs[me].age += dt;
        if (evs[me].age >= evs[me].dur) evs.splice(me, 1);
      }
    }

    // tri-solar-system traffic (upstream / downstream), no connecting lines
    state.flowTimer -= dt;
    if (state.flowTimer <= 0) {
      spawnTriFlow(state.flowCursor++ % 2);
      state.flowTimer = rand(0.16, 0.34);
    }
    for (var fq = state.flows.length - 1; fq >= 0; fq--) {
      var fl = state.flows[fq];
      fl.p += fl.speed * dt;
      if (fl.p >= 1) state.flows.splice(fq, 1);
    }
    // keep one labelled exemplar per direction so REQUEST / RESPONSE ride stable particles
    for (var td = 0; td < 2; td++) {
      var hasTag = false, cand = null;
      for (var fi2 = 0; fi2 < state.flows.length; fi2++) {
        var fl2 = state.flows[fi2];
        if (fl2.dir !== td) continue;
        if (fl2.tag) hasTag = true;
        if (!cand && fl2.p < 0.35) cand = fl2;
      }
      if (!hasTag) {
        if (cand) cand.tag = true;
        else { spawnTriFlow(td, 0.0); if (state.flows.length) state.flows[state.flows.length - 1].tag = true; }
      }
    }
  }
  // ---------- drawing helpers ----------
  function worldLine(points, tone, alpha, width, dash) {
    if (alpha <= 0.004 || points.length < 2) return;
    ctx.beginPath();
    for (var i = 0; i < points.length; i++) {
      var q = project(points[i]);
      if (i === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
    }
    ctx.strokeStyle = rgba(toneRGB(tone), alpha);
    ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    ctx.stroke();
    if (dash) ctx.setLineDash([]);
  }
  function localLine(c, b, pts, tone, alpha, width, dash) {
    var w = [];
    for (var i = 0; i < pts.length; i++) { var q = b.pt(pts[i][0], pts[i][1], pts[i][2]); w.push([c[0] + q[0], c[1] + q[1], c[2] + q[2]]); }
    worldLine(w, tone, alpha, width, dash);
  }
  function label(str, x, y, tone, alpha, size, opts) {
    if (alpha <= 0.025) return;
    opts = opts || {};
    ctx.font = opts.font || ("500 " + Math.round(size) + "px \"DM Mono\", ui-monospace, monospace");
    ctx.textAlign = opts.align || "left";
    ctx.textBaseline = opts.base || "middle";
    if ("letterSpacing" in ctx) ctx.letterSpacing = (opts.ls == null ? 1.3 : opts.ls) + "px";
    ctx.lineJoin = "round";
    ctx.lineWidth = opts.halo == null ? 3 : opts.halo;
    ctx.fillStyle = rgba(toneRGB(tone), alpha);
    ctx.strokeStyle = rgba(palette.bg, Math.min(0.86, alpha * 0.9));
    ctx.strokeText(str, x, y);
    ctx.fillText(str, x, y);
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  }
  function inSafe(x, y, pad) { pad = pad || 12; return x > pad && x < W - pad && y > TOP_IN + 4 && y < H - BOT_IN - 4; }
  function safePos(x, y) { return { x: clamp(x, 14, W - 14), y: clamp(y, TOP_IN + 14, H - BOT_IN - 14) }; }

  function pushModLabel(text, sub, wpos, tone, alpha) {
    if (alpha <= 0.04) return;
    MOD_LABELS.push({ text: text, sub: sub || "", p: wpos, tone: tone || "ivory", alpha: alpha });
  }
  function drawParticleLabel(text, sub, p, tone, alpha) {
    if (alpha <= 0.03 || !inSafe(p.x, p.y, 24)) return;
    var fsL = sm ? 8.2 : 10.2, ssL = sm ? 7.1 : 9.2;
    var w = Math.max(measureText(text, labelFont(fsL), 1.2), sub ? measureText(sub, serifFont(ssL), 0.2) : 0);
    var align = p.x < W * 0.7 ? "left" : "right";
    var lx = align === "left" ? p.x + 12 : p.x - 12;
    if (align === "left" && lx + w > W - 10) { align = "right"; lx = p.x - 12; }
    else if (align === "right" && lx - w < 10) { align = "left"; lx = p.x + 12; }
    var ly = clamp(p.y - 12, TOP_IN + 14, H - BOT_IN - 28);
    ctx.strokeStyle = rgba(toneRGB("gold"), 0.45 * alpha); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(p.x + (align === "left" ? 5 : -5), p.y - 5); ctx.lineTo(lx - (align === "left" ? 4 : -4), ly + 3); ctx.stroke();
    label(text, lx, ly, tone, alpha, fsL + 0.5, { align: align });
    if (sub) label(sub, lx, ly + fsL * 0.9 + 3, "muted", alpha * 0.9, ssL, { align: align, font: serifFont(ssL), ls: 0.2 });
  }

  // ---------- zoom detail ----------
  function updateDetail() {
    var z = cam.zoom;
    TRI = 1 - smooth((z - 0.36) / 0.16);
    L0 = smooth((z - 0.46) / 0.12) * (1 - smooth((z - 0.82) / 0.12));
    L1 = smooth((z - 0.82) / 0.12) * (1 - smooth((z - 1.28) / 0.16));
    L2 = smooth((z - 1.24) / 0.16);
    L3 = smooth((z - 1.66) / 0.2);
    ST = smooth((z - 0.66) / 0.2);
    FINE = smooth((z - (1.1 + mode.labelShift)) / 0.3);
    LOWQ = 1 - smooth((z - 0.62) / 0.28);
    focusMix = smooth((z - 1.24) / 0.2);
    K = S * zoomView(z) * (1 + (state.originBias - 1) * focusMix) / 265;
  }

  // ---------- orbit rings ----------
  function drawOrbits(nearPass) {
    if (ST <= 0.02) return;
    var orbitFade = 1 - 0.9 * focusMix * (state.origin !== 0 ? 1 : 0);
    if (orbitFade <= 0.02) return;
    var N = 64;
    for (var si = 0; si < SYSTEMS.length; si++) {
      var s = SYSTEMS[si];
      var b = basis(s.tx, s.tz, s.node + s.pre * state.t);
      var pts = [];
      for (var k = 0; k <= N; k++) {
        var th = (k / N) * TAU;
        var w = b.pt(Math.cos(th) * s.r, 0, Math.sin(th) * s.r);
        pts.push(project(w));
      }
      // split path by camera depth, keep both closed halves connected
      ctx.beginPath();
      var pen = false;
      for (var k2 = 0; k2 < N; k2++) {
        var p1 = pts[k2], p2 = pts[k2 + 1];
        if (((p1.z + p2.z) * 0.5 >= 0) !== nearPass) { pen = false; continue; }
        if (!pen) { ctx.moveTo(p1.x, p1.y); pen = true; }
        ctx.lineTo(p2.x, p2.y);
      }
      var dash = (VER === "m2") ? [1, 5] : null;
      if (dash) ctx.setLineDash(dash);
      ctx.strokeStyle = rgba(palette.gold, orbitFade * mode.orbitAlpha * ST * (nearPass ? 0.34 : 0.16));
      ctx.lineWidth = nearPass ? 1 : 0.7;
      ctx.stroke();
      if (dash) ctx.setLineDash([]);
      // plate ticks
      if (mode.ticks > 0.1 && FINE > 0.12) {
        var steps = 24;
        ctx.beginPath();
        for (var ti = 0; ti < steps; ti++) {
          var ta = (ti / steps) * TAU;
          var long = ti % 4 === 0;
          var r2 = s.r + (long ? 0.022 : 0.011);
          var a1 = b.pt(Math.cos(ta) * s.r, 0, Math.sin(ta) * s.r);
          var a2 = b.pt(Math.cos(ta) * r2, 0, Math.sin(ta) * r2);
          var q1 = project(a1), q2 = project(a2);
          if (((q1.z + q2.z) * 0.5 >= 0) !== nearPass) continue;
          ctx.moveTo(q1.x, q1.y); ctx.lineTo(q2.x, q2.y);
        }
        ctx.strokeStyle = rgba(palette.gold, orbitFade * 0.32 * FINE * mode.ticks * (nearPass ? 1 : 0.55));
        ctx.lineWidth = 0.8; ctx.stroke();
      }
    }
  }

  // ---------- systems ----------
  function ringLocal(b, r, planeKind, steps, spin) {
    var out = [], cs = Math.cos(spin || 0), sn = Math.sin(spin || 0);
    for (var i = 0; i <= steps; i++) {
      var a = (i / steps) * TAU, co = Math.cos(a) * r, si = Math.sin(a) * r;
      var x = co, y = 0, z = si;
      if (planeKind === 1) { y = si; z = 0; }
      else if (planeKind === 2) { x = 0; y = si; z = co; }
      else { var xr = x * cs - z * sn; z = x * sn + z * cs; x = xr; }
      out.push([x, y, z]);
    }
    return out;
  }
  function drawSystems(nearPass, t) {
    var mitmPulse = 0;
    for (var e = 0; e < state.events.length; e++) {
      var ea = state.events[e].age;
      if (ea > MITM_T[0] - 0.15 && ea < MITM_T[3] + 0.2) mitmPulse = Math.max(mitmPulse, 0.7 + 0.3 * Math.sin(t * 8));
    }
    for (var i = 0; i < SYSTEMS.length; i++) {
      var s = SYSTEMS[i], f = sysFrame(s, t), cp = project(f.c);
      if (((cp.z >= 0) !== nearPass)) continue;
      var nearA = 0.55 + 0.45 * cp.near;
      var c = f.c, b = f.b;
      // planet body glow + quarks
      sprite("bright", cp.x, cp.y, Math.max(4.5, 0.04 * cp.u * 1.5), 0.5 * nearA);
      var cr = Math.max(1.3, 0.013 * cp.u);
      ctx.fillStyle = rgba(toneRGB(s.key === "mitm" ? "bright" : "ivory"), 0.92 * nearA);
      ctx.beginPath(); ctx.arc(cp.x, cp.y, cr, 0, TAU); ctx.fill();
      for (var qd = 0; qd < 3; qd++) {
        var qa = t * (1.3 + qd * 0.37) + qd * 2.1 + s.phase;
        var qx = cp.x + Math.cos(qa) * cr * 3.4, qy = cp.y + Math.sin(qa * 1.21) * cr * 2.8;
        ctx.fillStyle = rgba(toneRGB(qd === 1 ? "gold" : "ivory"), (0.22 + 0.5 * LOWQ) * nearA);
        ctx.beginPath(); ctx.arc(qx, qy, Math.max(0.7, cr * 0.52), 0, TAU); ctx.fill();
      }
      if (ST <= 0.02) continue;
      var sa = ST * nearA;
      var lineK = 0.22 + 0.78 * mode.solid;
      var beadK = 0.16 + 0.84 * mode.particles;
      var lw = (mode.solid > 0.5 ? 1 : 0.72);
      var fa = FINE * nearA;
      if (s.key === "dns") {
        var rA = 0.088, rB = 0.07, rC = 0.058;
        localLine(c, b, ringLocal(b, rA, 0, 26, 0), "gold", 0.55 * sa * lineK, lw);
        localLine(c, b, ringLocal(b, rB, 1, 22, 0), "gold", 0.42 * sa * lineK, lw * 0.9);
        localLine(c, b, ringLocal(b, rC, 2, 20, 0), "ivory", 0.5 * sa * lineK, lw * 0.9);
        var aA = t * 1.25 + 0.4, aB = -t * 1.7 + 1.2, aC = t * 0.95 + 2.7;
        var sA = [Math.cos(aA) * rA, 0, Math.sin(aA) * rA];
        var sB = [Math.cos(aB) * rB, Math.sin(aB) * rB, 0];
        var sC = [0, Math.cos(aC) * rC, Math.sin(aC) * rC];
        localLine(c, b, [sA, sB], "bright", 0.2 * sa + 0.35 * sa * (0.5 + 0.5 * Math.sin(t * 1.9 + Math.sin(t * 0.43) * 2)), 0.9);
        localLine(c, b, [sB, sC], "ivory", 0.24 * sa, 0.8);
        var spPts = [sA, sB, sC];
        for (var dpi = 0; dpi < 3; dpi++) {
          var dw = b.pt(spPts[dpi][0], spPts[dpi][1], spPts[dpi][2]);
          var dp = project([c[0] + dw[0], c[1] + dw[1], c[2] + dw[2]]);
          var dsz = Math.max(3.5, 0.014 * dp.u * 1.6);
          if (beadK > 0.15) sprite("ivory", dp.x, dp.y, dsz * (0.8 + 0.5 * beadK), 0.5 * sa * nearA);
          ctx.fillStyle = rgba(toneRGB("ivory"), 0.9 * sa * (0.55 + 0.45 * beadK));
          ctx.beginPath(); ctx.arc(dp.x, dp.y, Math.max(1, 0.008 * dp.u), 0, TAU); ctx.fill();
        }
        if (fa > 0.1 && mode.ticks > 0.2) {
          for (var ti = 0; ti < 8; ti++) {
            var ta = (ti / 8) * TAU;
            localLine(c, b, [[Math.cos(ta) * rA, 0, Math.sin(ta) * rA], [Math.cos(ta) * (rA + 0.012), 0, Math.sin(ta) * (rA + 0.012)]], "gold", 0.45 * fa * mode.ticks, 0.8);
          }
        }
        var modA = Math.max(L2, L3) * (0.62 + 0.38 * nearA);
        var dnsEvs = state.modEvents.dns;
        for (var dvi = 0; dvi < dnsEvs.length; dvi++) {
          var dev = dnsEvs[dvi], dp = dev.age / dev.dur;
          if (dp < 0.42) {
            var du = smooth(dp / 0.42);
            var dStart = [Math.cos(dev.seed) * 0.27, 0.03, Math.sin(dev.seed) * 0.27];
            var dpos = vlerp(dStart, [0, 0, 0], du);
            dpos[1] += Math.sin(du * Math.PI) * 0.04;
            var dwp = b.pt(dpos[0], dpos[1], dpos[2]);
            var dwg = [c[0] + dwp[0], c[1] + dwp[1], c[2] + dwp[2]];
            var dpp = project(dwg);
            sprite("ivory", dpp.x, dpp.y, Math.max(3.4, 0.013 * dpp.u), 0.75 * sa);
            ctx.fillStyle = rgba(toneRGB("bright"), 0.95 * sa);
            ctx.beginPath(); ctx.arc(dpp.x, dpp.y, Math.max(1, 0.008 * dpp.u), 0, TAU); ctx.fill();
            if (du > 0.08 && du < 0.92) pushModLabel("QUERY", "lookup", dwg, "bright", modA);
          } else if (dp < 0.56) {
            var dsp = (dp - 0.42) / 0.14;
            var dcore = b.pt(0, 0, 0);
            var dcwg = [c[0] + dcore[0], c[1] + dcore[1], c[2] + dcore[2]];
            var dcpp = project(dcwg);
            ctx.strokeStyle = rgba(toneRGB("bright"), (1 - dsp) * 0.7 * sa); ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(dcpp.x, dcpp.y, Math.max(2, 0.015 * dcpp.u) * (0.6 + dsp * 1.1), 0, TAU); ctx.stroke();
            pushModLabel("NAMESERVER", "upstream", dcwg, "ivory", modA * (1 - dsp * 0.85));
          } else {
            var dau = smooth((dp - 0.56) / 0.44);
            var dEnd = [Math.cos(dev.seed + 2.3) * 0.26, -0.04, Math.sin(dev.seed + 2.3) * 0.26];
            var dapos = vlerp([0, 0, 0], dEnd, dau);
            var dawp = b.pt(dapos[0], dapos[1], dapos[2]);
            var dawg = [c[0] + dawp[0], c[1] + dawp[1], c[2] + dawp[2]];
            var dapp = project(dawg);
            sprite("bright", dapp.x, dapp.y, Math.max(3.2, 0.012 * dapp.u), (1 - dau * 0.6) * 0.8 * sa);
            ctx.fillStyle = rgba(toneRGB("bright"), 0.9 * sa * (1 - dau * 0.4));
            ctx.beginPath(); ctx.arc(dapp.x, dapp.y, Math.max(0.9, 0.007 * dapp.u), 0, TAU); ctx.fill();
            if (dau < 0.9) pushModLabel("ANSWER", "resolved", dawg, "bright", modA * (1 - dau * 0.35));
          }
        }
      } else if (s.key === "sniff") {
        var R = 0.072;
        var vtx = [[R, 0, 0], [-R, 0, 0], [0, R, 0], [0, -R, 0], [0, 0, R], [0, 0, -R]];
        var edges = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [2, 5], [3, 4], [3, 5]];
        for (var ed = 0; ed < edges.length; ed++) localLine(c, b, [vtx[edges[ed][0]], vtx[edges[ed][1]]], ed % 2 ? "gold" : "ivory", 0.42 * sa * lineK, 0.9 * lw);
        for (var vv = 0; vv < 6; vv++) {
          if (beadK < 0.1) break;
          var vw = b.pt(vtx[vv][0], vtx[vv][1], vtx[vv][2]);
          var vp = project([c[0] + vw[0], c[1] + vw[1], c[2] + vw[2]]);
          sprite(vv % 2 ? "gold" : "ivory", vp.x, vp.y, Math.max(3, 0.011 * vp.u), 0.42 * sa * beadK);
          ctx.fillStyle = rgba(toneRGB(vv % 2 ? "gold" : "ivory"), 0.7 * sa * (0.4 + 0.6 * beadK));
          ctx.beginPath(); ctx.arc(vp.x, vp.y, Math.max(0.8, 0.006 * vp.u), 0, TAU); ctx.fill();
        }
        var ba = t * 0.72 + 0.3;
        var len = 0.19;
        var b1 = [Math.cos(ba) * len, 0.035 + Math.sin(t * 0.7) * 0.015, Math.sin(ba) * len];
        var b2 = [Math.cos(ba + 0.2) * len, -0.03 + Math.sin(t * 0.9 + 1) * 0.015, Math.sin(ba + 0.2) * len];
        localLine(c, b, [[0, 0, 0], b1], "bright", 0.55 * sa, 1.05);
        localLine(c, b, [[0, 0, 0], b2], "ivory", 0.45 * sa, 0.95);
        var sw1 = b.pt(b1[0], b1[1], b1[2]), sw2 = b.pt(b2[0], b2[1], b2[2]);
        var rp1 = project([c[0] + sw1[0], c[1] + sw1[1], c[2] + sw1[2]]);
        var rp2 = project([c[0] + sw2[0], c[1] + sw2[1], c[2] + sw2[2]]);
        sprite("bright", rp1.x, rp1.y, Math.max(3.5, 0.013 * rp1.u), 0.55 * sa);
        sprite("ivory", rp2.x, rp2.y, Math.max(3.2, 0.011 * rp2.u), 0.45 * sa);
        if (fa > 0.12) localLine(c, b, [[Math.cos(ba + 0.1) * R, 0, Math.sin(ba + 0.1) * R], [Math.cos(ba + 0.1) * (R + 0.05), 0, Math.sin(ba + 0.1) * (R + 0.05)]], "gold", 0.4 * fa, 0.8);
        var modA2 = Math.max(L2, L3) * (0.62 + 0.38 * nearA);
        var snEvs = state.modEvents.sniff;
        for (var svi = 0; svi < snEvs.length; svi++) {
          var sev = snEvs[svi], sp = sev.age / sev.dur;
          if (sp < 0.4) {
            var su2 = smooth(sp / 0.4);
            var sInA = ba + Math.PI;
            var sIn0 = [Math.cos(sInA) * 0.24, 0.02, Math.sin(sInA) * 0.24];
            var sInL = vlerp(sIn0, [0, 0, 0], su2);
            var sInW = b.pt(sInL[0], sInL[1], sInL[2]);
            var sInWg = [c[0] + sInW[0], c[1] + sInW[1], c[2] + sInW[2]];
            var sInP = project(sInWg);
            sprite("ivory", sInP.x, sInP.y, Math.max(3.4, 0.013 * sInP.u), 0.75 * sa);
            ctx.fillStyle = rgba(toneRGB("ivory"), 0.95 * sa);
            ctx.beginPath(); ctx.arc(sInP.x, sInP.y, Math.max(1, 0.008 * sInP.u), 0, TAU); ctx.fill();
            if (su2 > 0.08 && su2 < 0.92) pushModLabel("PROTOCOL", "identify", sInWg, "bright", modA2);
          } else {
            var sou = smooth((sp - 0.4) / 0.6);
            for (var sdi = 0; sdi < 2; sdi++) {
              var sbeam = sdi === 0 ? b1 : b2;
              var soL = [sbeam[0] * (0.25 + 0.75 * sou), sbeam[1] * (0.25 + 0.75 * sou), sbeam[2] * (0.25 + 0.75 * sou)];
              var soW = b.pt(soL[0], soL[1], soL[2]);
              var soWg = [c[0] + soW[0], c[1] + soW[1], c[2] + soW[2]];
              var soP = project(soWg);
              sprite(sdi ? "ivory" : "bright", soP.x, soP.y, Math.max(3.2, 0.012 * soP.u), (1 - sou * 0.6) * 0.75 * sa);
              ctx.fillStyle = rgba(toneRGB(sdi ? "ivory" : "bright"), 0.9 * sa * (1 - sou * 0.4));
              ctx.beginPath(); ctx.arc(soP.x, soP.y, Math.max(0.9, 0.007 * soP.u), 0, TAU); ctx.fill();
              if (sou > 0.08 && sou < 0.9) pushModLabel(sdi ? "TLS" : "HOST", sdi ? "metadata" : "extract", soWg, sdi ? "ivory" : "bright", modA2 * (1 - sou * 0.35));
            }
          }
        }
      } else if (s.key === "mitm") {
        var pulse = mitmPulse;
        var spin = t * 0.18;
        var gap = 0.2;
        for (var rr2 = 0; rr2 < 2; rr2++) {
          var rad = rr2 === 0 ? 0.125 : 0.102;
          var arc1 = [], arc2 = [];
          for (var ak = 0; ak <= 20; ak++) {
            var aa = gap + (Math.PI - 2 * gap) * (ak / 20);
            var aa2 = Math.PI + gap + (Math.PI - 2 * gap) * (ak / 20);
            arc1.push([Math.cos(aa + spin) * rad, 0, Math.sin(aa + spin) * rad]);
            arc2.push([Math.cos(aa2 + spin) * rad, 0, Math.sin(aa2 + spin) * rad]);
          }
          var ringA = 0.62 * sa * lineK * (rr2 === 0 ? 1 : 0.6) * (0.8 + 0.4 * pulse);
          localLine(c, b, arc1, rr2 === 0 ? "bright" : "gold", ringA, (rr2 === 0 ? 1.25 : 0.9) * lw);
          localLine(c, b, arc2, rr2 === 0 ? "bright" : "gold", ringA, (rr2 === 0 ? 1.25 : 0.9) * lw);
          if (beadK > 0.15) {
            for (var bj = 0; bj < 4; bj++) {
              var baa = spin + (bj / 4) * TAU + (rr2 ? 0.4 : 0);
              var bw = b.pt(Math.cos(baa) * rad, 0, Math.sin(baa) * rad);
              var bp = project([c[0] + bw[0], c[1] + bw[1], c[2] + bw[2]]);
              sprite(bj % 2 ? "gold" : "bright", bp.x, bp.y, Math.max(2.8, 0.01 * bp.u), 0.4 * sa * beadK);
            }
          }
        }
        // certificate seal (diamond + keyhole)
        var seal = [[0, 0.062, 0], [0.048, 0, 0], [0, -0.062, 0], [-0.048, 0, 0]];
        localLine(c, b, [seal[0], seal[1], seal[2], seal[3], seal[0]], "ivory", (0.55 + 0.3 * pulse) * sa * lineK, 1.0 * lw);
        var spw = b.pt(0, 0, 0);
        ctx.strokeStyle = rgba(toneRGB("bright"), (0.55 + 0.35 * pulse) * sa); ctx.lineWidth = 1.1;
        var kq = project([c[0] + spw[0], c[1] + spw[1], c[2] + spw[2]]);
        ctx.beginPath(); ctx.arc(kq.x, kq.y - 0.01 * kq.u, Math.max(1, 0.01 * kq.u), 0, TAU); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(kq.x, kq.y); ctx.lineTo(kq.x, kq.y + 0.022 * kq.u); ctx.stroke();
        if (pulse > 0.25) {
          var pr2 = project([c[0], c[1], c[2]]);
          sprite("bright", pr2.x, pr2.y, Math.max(6, 0.085 * pr2.u), 0.32 * pulse);
        }
        if (fa > 0.1 && mode.ticks > 0.25) {
          for (var mt = 0; mt < 10; mt++) {
            var ma = (mt / 10) * TAU + spin;
            localLine(c, b, [[Math.cos(ma) * 0.125, 0, Math.sin(ma) * 0.125], [Math.cos(ma) * 0.142, 0, Math.sin(ma) * 0.142]], "gold", 0.4 * fa * mode.ticks, 0.8);
          }
        }
      } else if (s.key === "rules") {
        var rr3 = 0.1, segs = 12;
        var na = t * 1.05 + 0.5;
        for (var sg = 0; sg < segs; sg++) {
          var a0 = (sg / segs) * TAU + 0.035, a1 = ((sg + 1) / segs) * TAU - 0.035;
          var segMid = (a0 + a1) / 2;
          var hot = Math.abs(Math.atan2(Math.sin(segMid - na), Math.cos(segMid - na))) < 0.42;
          localLine(c, b, [[Math.cos(a0) * rr3, 0, Math.sin(a0) * rr3], [Math.cos(segMid) * rr3, 0, Math.sin(segMid) * rr3], [Math.cos(a1) * rr3, 0, Math.sin(a1) * rr3]], (sg % 3 === 0 || hot) ? "bright" : "gold", (0.42 + (sg % 3 === 0 ? 0.2 : 0) + (hot ? 0.28 : 0)) * sa * lineK, lw);
        }
        localLine(c, b, [[0, 0, 0], [Math.cos(na) * 0.086, 0, Math.sin(na) * 0.086]], "bright", 0.7 * sa * lineK, 1.2 * lw);
        var nw = b.pt(Math.cos(na) * 0.086, 0, Math.sin(na) * 0.086);
        var np = project([c[0] + nw[0], c[1] + nw[1], c[2] + nw[2]]);
        sprite("bright", np.x, np.y, Math.max(3.5, 0.013 * np.u), 0.55 * sa);
        for (var br = -1; br <= 1; br++) {
          var bAng = na + br * 0.52, ptsB = [];
          for (var bk = 0; bk <= 7; bk++) {
            var bs = bk / 7, brr = 0.11 + bs * 0.085;
            var ba2 = bAng + Math.sin(bs * Math.PI) * 0.12 * br;
            ptsB.push([Math.cos(ba2) * brr, 0, Math.sin(ba2) * brr]);
          }
          localLine(c, b, ptsB, "gold", 0.38 * sa * lineK, 0.8 * lw);
          var endp = ptsB[7], ew = b.pt(endp[0], endp[1], endp[2]);
          var ep = project([c[0] + ew[0], c[1] + ew[1], c[2] + ew[2]]);
          if (beadK > 0.15) sprite(br === 0 ? "bright" : "gold", ep.x, ep.y, Math.max(3, 0.011 * ep.u), 0.42 * sa * beadK);
          var gh = Math.max(2.6, 0.017 * ep.u);
          ctx.strokeStyle = rgba(toneRGB(br === 0 ? "bright" : "gold"), 0.65 * sa * (0.5 + 0.5 * lineK)); ctx.lineWidth = 1;
          if (br === -1) { ctx.beginPath(); ctx.arc(ep.x, ep.y, gh * 0.65, 0, TAU); ctx.stroke(); }
          else if (br === 0) { ctx.beginPath(); ctx.moveTo(ep.x, ep.y - gh); ctx.lineTo(ep.x + gh, ep.y + gh); ctx.lineTo(ep.x - gh, ep.y + gh); ctx.closePath(); ctx.stroke(); }
          else { ctx.beginPath(); ctx.moveTo(ep.x - gh, ep.y - gh); ctx.lineTo(ep.x + gh, ep.y + gh); ctx.moveTo(ep.x + gh, ep.y - gh); ctx.lineTo(ep.x - gh, ep.y + gh); ctx.stroke(); }
        }
        if (fa > 0.1 && mode.ticks > 0.25) {
          for (var rt = 0; rt < 16; rt++) {
            var ra = (rt / 16) * TAU;
            localLine(c, b, [[Math.cos(ra) * 0.1, 0, Math.sin(ra) * 0.1], [Math.cos(ra) * 0.115, 0, Math.sin(ra) * 0.115]], "gold", 0.4 * fa * mode.ticks, 0.8);
          }
        }
        var modA3 = Math.max(L2, L3) * (0.62 + 0.38 * nearA);
        var ruleEvs = state.modEvents.rules;
        for (var rvi = 0; rvi < ruleEvs.length; rvi++) {
          var rev = ruleEvs[rvi], rpr = rev.age / rev.dur;
          if (rpr < 0.34) {
            var ru2 = smooth(rpr / 0.34);
            var rIn0 = [Math.cos(rev.seed) * 0.24, 0.02, Math.sin(rev.seed) * 0.24];
            var rInL = vlerp(rIn0, [0, 0, 0], ru2);
            var rInW = b.pt(rInL[0], rInL[1], rInL[2]);
            var rInWg = [c[0] + rInW[0], c[1] + rInW[1], c[2] + rInW[2]];
            var rInP = project(rInWg);
            sprite("ivory", rInP.x, rInP.y, Math.max(3.4, 0.013 * rInP.u), 0.75 * sa);
            ctx.fillStyle = rgba(toneRGB("ivory"), 0.95 * sa);
            ctx.beginPath(); ctx.arc(rInP.x, rInP.y, Math.max(1, 0.008 * rInP.u), 0, TAU); ctx.fill();
            if (ru2 > 0.08 && ru2 < 0.92) pushModLabel("MATCH", "rules", rInWg, "bright", modA3);
          } else if (rpr > 0.46) {
            var rou = smooth((rpr - 0.46) / 0.54);
            var outKey = rev.pick;
            var obr = outKey - 1;
            var oAng = na + obr * 0.52;
            var oRr = 0.11 + rou * 0.085;
            var oBa = oAng + Math.sin(rou * Math.PI) * 0.12 * obr;
            var oL = [Math.cos(oBa) * oRr, 0, Math.sin(oBa) * oRr];
            var oW = b.pt(oL[0], oL[1], oL[2]);
            var oWg = [c[0] + oW[0], c[1] + oW[1], c[2] + oW[2]];
            var oP = project(oWg);
            var oTone = obr === 0 ? "bright" : "gold";
            sprite(oTone, oP.x, oP.y, Math.max(3.2, 0.012 * oP.u), (1 - rou * 0.6) * 0.75 * sa);
            ctx.fillStyle = rgba(toneRGB(oTone), 0.9 * sa * (1 - rou * 0.4));
            ctx.beginPath(); ctx.arc(oP.x, oP.y, Math.max(0.9, 0.007 * oP.u), 0, TAU); ctx.fill();
            if (rou > 0.08 && rou < 0.9) pushModLabel(["PROXY", "DIRECT", "REJECT"][outKey], ["upstream", "local", "drop"][outKey], oWg, oTone, modA3 * (1 - rou * 0.35));
          }
        }
      } else if (s.key === "script") {
        var len2 = 0.11, hrad = 0.046, turns = 1.45;
        var strandA = [], strandB = [], rungs = [];
        for (var hk = 0; hk <= 22; hk++) {
          var hs = hk / 22, hy = (hs - 0.5) * 2 * len2;
          var ha = hs * TAU * turns + t * 0.95;
          strandA.push([Math.cos(ha) * hrad, hy, Math.sin(ha) * hrad]);
          strandB.push([-Math.cos(ha) * hrad, hy, -Math.sin(ha) * hrad]);
          if (hk % 3 === 0) rungs.push([[Math.cos(ha) * hrad, hy, Math.sin(ha) * hrad], [-Math.cos(ha) * hrad, hy, -Math.sin(ha) * hrad]]);
        }
        localLine(c, b, strandA, "bright", 0.55 * sa * lineK, 1.0 * lw);
        localLine(c, b, strandB, "gold", 0.5 * sa * lineK, 0.95 * lw);
        var brA = [], brB = [];
        for (var bq = 0; bq <= 10; bq++) {
          var bqa = -Math.PI * 0.66 + (Math.PI * 0.3) * (bq / 10) + t * 0.22;
          var bqb = Math.PI * 0.34 + (Math.PI * 0.3) * (bq / 10) + t * 0.22;
          brA.push([Math.cos(bqa) * 0.138, -0.015 * Math.sin(bq / 10 * Math.PI), Math.sin(bqa) * 0.138]);
          brB.push([Math.cos(bqb) * 0.138, -0.015 * Math.sin(bq / 10 * Math.PI), Math.sin(bqb) * 0.138]);
        }
        localLine(c, b, brA, "ivory", 0.42 * sa * lineK, 0.9);
        localLine(c, b, brB, "ivory", 0.42 * sa * lineK, 0.9);
        for (var rg = 0; rg < rungs.length; rg++) localLine(c, b, rungs[rg], "ivory", 0.25 * sa * (0.4 + 0.6 * beadK), 0.75 * lw);
        var tokA = 0.5 + 0.42 * Math.sin(t * 0.8 + 0.5), tokB = 0.5 + 0.42 * Math.sin(t * 0.63 + 2.1);
        var tpts = [strandA[Math.round(tokA * 22)], strandA[Math.round(tokB * 22)]];
        for (var tk = 0; tk < 2; tk++) {
          var tw = b.pt(tpts[tk][0], tpts[tk][1], tpts[tk][2]);
          var tp = project([c[0] + tw[0], c[1] + tw[1], c[2] + tw[2]]);
          sprite(tk ? "ivory" : "bright", tp.x, tp.y, Math.max(3.5, 0.013 * tp.u), 0.55 * sa);
          ctx.fillStyle = rgba(toneRGB(tk ? "ivory" : "bright"), 0.9 * sa);
          ctx.beginPath(); ctx.arc(tp.x, tp.y, Math.max(0.9, 0.007 * tp.u), 0, TAU); ctx.fill();
        }
        var modA4 = Math.max(L2, L3) * (0.62 + 0.38 * nearA);
        var scrEvs = state.modEvents.script;
        for (var sci = 0; sci < scrEvs.length; sci++) {
          var scv = scrEvs[sci], scp = scv.age / scv.dur;
          if (scp < 0.22) {
            var su3 = smooth(scp / 0.22);
            var scInL = vlerp([0.16, len2 + 0.12, 0.09], [0, len2 + 0.01, 0], su3);
            var scInW = b.pt(scInL[0], scInL[1], scInL[2]);
            var scInWg = [c[0] + scInW[0], c[1] + scInW[1], c[2] + scInW[2]];
            var scInP = project(scInWg);
            sprite("ivory", scInP.x, scInP.y, Math.max(3.2, 0.012 * scInP.u), 0.7 * sa);
            ctx.fillStyle = rgba(toneRGB("ivory"), 0.92 * sa);
            ctx.beginPath(); ctx.arc(scInP.x, scInP.y, Math.max(0.9, 0.007 * scInP.u), 0, TAU); ctx.fill();
            if (su3 > 0.06 && su3 < 0.94) pushModLabel("LOAD", "scripts", scInWg, "bright", modA4);
          } else if (scp < 0.62) {
            var sMid = smooth((scp - 0.22) / 0.4);
            var shs = 1 - sMid;
            var shy = (shs - 0.5) * 2 * len2;
            var sha = shs * TAU * turns + t * 0.95;
            var scMidL = [Math.cos(sha) * hrad, shy, Math.sin(sha) * hrad];
            var scMidW = b.pt(scMidL[0], scMidL[1], scMidL[2]);
            var scMidWg = [c[0] + scMidW[0], c[1] + scMidW[1], c[2] + scMidW[2]];
            var scMidP = project(scMidWg);
            sprite("bright", scMidP.x, scMidP.y, Math.max(3.4, 0.013 * scMidP.u), 0.8 * sa);
            ctx.fillStyle = rgba(toneRGB("bright"), 0.95 * sa);
            ctx.beginPath(); ctx.arc(scMidP.x, scMidP.y, Math.max(1, 0.008 * scMidP.u), 0, TAU); ctx.fill();
            if (sMid > 0.05 && sMid < 0.95) pushModLabel("REQUEST", "hook", scMidWg, "bright", modA4);
          } else {
            var sOut = smooth((scp - 0.62) / 0.38);
            var scOutL = vlerp([0, -len2 - 0.01, 0], [0.16, -len2 - 0.12, 0.09], sOut);
            var scOutW = b.pt(scOutL[0], scOutL[1], scOutL[2]);
            var scOutWg = [c[0] + scOutW[0], c[1] + scOutW[1], c[2] + scOutW[2]];
            var scOutP = project(scOutWg);
            sprite("ivory", scOutP.x, scOutP.y, Math.max(3.2, 0.012 * scOutP.u), (1 - sOut * 0.6) * 0.75 * sa);
            ctx.fillStyle = rgba(toneRGB("ivory"), 0.92 * sa * (1 - sOut * 0.4));
            ctx.beginPath(); ctx.arc(scOutP.x, scOutP.y, Math.max(0.9, 0.007 * scOutP.u), 0, TAU); ctx.fill();
            if (sOut > 0.06 && sOut < 0.94) pushModLabel("RESPONSE", "hook", scOutWg, "ivory", modA4 * (1 - sOut * 0.35));
          }
        }
      }
    }
  }

  // ---------- quark field ----------
  function drawPairs(nearPass, t) {
    var boost = 0.5 + 0.55 * LOWQ + 0.35 * mode.coreQuark;
    for (var i = 0; i < state.pairs.length; i++) {
      var p = state.pairs[i];
      var pc = pairCenter(p, t), pp = project(pc);
      if ((pp.z >= 0) !== nearPass) continue;
      var fade = clamp(Math.min(p.age * 1.5, (p.life - p.age) * 1.5), 0, 1);
      if (fade <= 0.02) continue;
      var sep = p.sep * (0.62 + 0.38 * Math.sin(t * p.sepRate + p.sepPhase));
      var oo = p.orient + t * p.orientRate;
      var dir = vnorm([Math.cos(oo), Math.sin(oo * 1.1), Math.sin(oo * 0.7)]);
      var pa = project(vadd(pc, vscale(dir, sep))), pb = project(vsub(pc, vscale(dir, sep)));
      var a = 0.3 * fade * (0.35 + 0.65 * pp.near) * boost;
      var mx = (pa.x + pb.x) * 0.5, my = (pa.y + pb.y) * 0.5;
      var dx = pb.x - pa.x, dy = pb.y - pa.y, ll = Math.sqrt(dx * dx + dy * dy) || 1;
      var bend = 4.5 * Math.sin(t * 2.3 + p.sepPhase) * K;
      ctx.strokeStyle = rgba(toneRGB("gold"), a); ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.quadraticCurveTo(mx - (dy / ll) * bend, my + (dx / ll) * bend, pb.x, pb.y); ctx.stroke();
      sprite("bright", pa.x, pa.y, Math.max(3.3, 6.2 * K * pa.scale), 0.46 * fade * boost);
      sprite("ivory", pb.x, pb.y, Math.max(3.3, 6.2 * K * pb.scale), 0.42 * fade * boost);
      ctx.fillStyle = rgba(toneRGB("bright"), Math.min(1, a * 1.7));
      ctx.beginPath(); ctx.arc(pa.x, pa.y, Math.max(0.8, 1.05 * K * pa.scale), 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(pb.x, pb.y, Math.max(0.8, 1.05 * K * pb.scale), 0, TAU); ctx.fill();
    }
  }
  function drawClusters(t) {
    var boost = clamp(0.35 + 0.55 * LOWQ + 0.45 * mode.coreQuark, 0, 1.25);
    for (var i = 0; i < state.clusters.length; i++) {
      var c = state.clusters[i], qs = clusterQuarks(c, t), center = qs[0][3];
      var cp = project(center);
      var qp = [project(qs[0]), project(qs[1]), project(qs[2])];
      var a = (0.38 + 0.62 * cp.near) * boost;
      ctx.strokeStyle = rgba(toneRGB("gold"), 0.3 * a);
      ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(qp[0].x, qp[0].y); ctx.lineTo(qp[1].x, qp[1].y); ctx.lineTo(qp[2].x, qp[2].y); ctx.closePath(); ctx.stroke();
      for (var q = 0; q < 3; q++) {
        var tone = q === 0 ? "ivory" : q === 1 ? "bright" : "gold";
        var size = Math.max(3.8, (0.014 + 0.006 * LOWQ) * qp[q].u);
        sprite(tone, qp[q].x, qp[q].y, size * 1.5, 0.65 * a);
        ctx.fillStyle = rgba(toneRGB(tone), Math.min(1, 0.85 * a + 0.1));
        ctx.beginPath(); ctx.arc(qp[q].x, qp[q].y, Math.max(0.9, 0.0065 * qp[q].u), 0, TAU); ctx.fill();
      }
    }
  }
  function drawQuarkSea(t) {
    if (LOWQ <= 0.04) return;
    var a0 = clamp((LOWQ - 0.1) / 0.55, 0, 1);
    var R = Math.min(W, H) * 0.43;
    var yawOff = cam.yaw * 0.4;
    for (var i = 0; i < state.seaDots.length; i++) {
      var d = state.seaDots[i];
      var a = d.ang + t * d.speed + yawOff * 0.7;
      var x = Math.cos(a) * d.rad * R, y = Math.sin(a) * d.rad * R * d.squash;
      var rx = x * Math.cos(d.rot) - y * Math.sin(d.rot), ry = x * Math.sin(d.rot) + y * Math.cos(d.rot);
      var tw = 0.55 + 0.45 * Math.sin(t * d.tw + d.ang);
      ctx.fillStyle = rgba(toneRGB(d.tone), a0 * (0.14 + 0.3 * d.rad) * tw);
      ctx.beginPath(); ctx.arc(CX + rx, CY + ry, Math.max(0.5, d.size * 0.9 * K), 0, TAU); ctx.fill();
    }
    for (var k = 0; k < state.sea.length; k++) {
      var tr = state.sea[k];
      var ang = tr.ang + t * tr.speed + yawOff;
      var bx = Math.cos(ang) * tr.rad * R, by = Math.sin(ang) * tr.rad * R * tr.squash;
      var cx2 = CX + bx * Math.cos(tr.rot) - by * Math.sin(tr.rot);
      var cy2 = CY + bx * Math.sin(tr.rot) + by * Math.cos(tr.rot);
      var sep = tr.size * R * (0.85 + 0.25 * Math.sin(t * 0.7 + tr.ph));
      var pts = [], al = a0 * (0.35 + 0.5 * tr.rad) * (0.75 + 0.25 * Math.sin(t * tr.rate + tr.ph));
      for (var j = 0; j < 3; j++) {
        var ma = t * tr.rate + j * TAU / 3 + tr.ph;
        pts.push([cx2 + Math.cos(ma) * sep, cy2 + Math.sin(ma * 1.08) * sep * 0.82]);
      }
      ctx.strokeStyle = rgba(toneRGB("gold"), 0.3 * al); ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.closePath(); ctx.stroke();
      for (var q = 0; q < 3; q++) {
        var tone = q === 0 ? "ivory" : q === 1 ? "bright" : "gold";
        sprite(tone, pts[q][0], pts[q][1], Math.max(2.6, sep * 0.85), 0.55 * al);
        ctx.fillStyle = rgba(toneRGB(tone), Math.min(1, al * 1.2));
        ctx.beginPath(); ctx.arc(pts[q][0], pts[q][1], Math.max(0.8, sep * 0.2), 0, TAU); ctx.fill();
      }
    }
  }
  function drawClient(t, nearPass) {
    var pos = clientPos(t), cp = project(pos);
    if ((cp.z >= 0) !== nearPass) return;
    var nearA = 0.55 + 0.45 * cp.near;
    var pulse = state.clientPulse;
    var cr = Math.max(1.6, 0.018 * cp.u);
    if (ST <= 0.02) {
      sprite("ivory", cp.x, cp.y, Math.max(4, 0.03 * cp.u), 0.5 * nearA);
      return;
    }
    var sa = ST * nearA;
    var af = ALPHA_MUL;
    sprite("ivory", cp.x, cp.y, Math.max(5, 0.04 * cp.u * 1.5), (0.42 + 0.18 * pulse) * nearA);
    var g = ctx.createRadialGradient(cp.x - cr * 0.3, cp.y - cr * 0.35, cr * 0.1, cp.x, cp.y, cr * 1.3);
    if (palette.light) {
      g.addColorStop(0, "rgba(255,250,238," + (0.9 * sa * af) + ")");
      g.addColorStop(0.55, "rgba(160,128,82," + (0.78 * sa * af) + ")");
      g.addColorStop(1, "rgba(137,106,59,0)");
    } else {
      g.addColorStop(0, "rgba(250,242,224," + (0.95 * sa * af) + ")");
      g.addColorStop(0.52, "rgba(200,180,145," + (0.8 * sa * af) + ")");
      g.addColorStop(1, "rgba(130,110,80,0)");
    }
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cp.x, cp.y, cr * 1.3, 0, TAU); ctx.fill();
    var b = basis(0.35, -0.15, t * 0.12);
    var ring = [];
    for (var i = 0; i <= 30; i++) {
      var a = (i / 30) * TAU;
      var l = b.pt(Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12);
      ring.push([pos[0] + l[0], pos[1] + l[1], pos[2] + l[2]]);
    }
    ctx.beginPath();
    for (var k = 0; k < ring.length; k++) { var q = project(ring[k]); if (k === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y); }
    ctx.strokeStyle = rgba(toneRGB("gold"), 0.42 * sa); ctx.lineWidth = 0.9; ctx.stroke();
    for (var m = 0; m < 3; m++) {
      var ma = t * 0.85 + m * TAU / 3 + 0.4;
      var l2 = b.pt(Math.cos(ma) * 0.12, 0, Math.sin(ma) * 0.12);
      var mp = project([pos[0] + l2[0], pos[1] + l2[1], pos[2] + l2[2]]);
      sprite(m === 0 ? "bright" : "ivory", mp.x, mp.y, Math.max(3, 0.011 * mp.u), 0.5 * sa);
      ctx.fillStyle = rgba(toneRGB(m === 0 ? "bright" : "ivory"), 0.85 * sa);
      ctx.beginPath(); ctx.arc(mp.x, mp.y, Math.max(0.8, 0.006 * mp.u), 0, TAU); ctx.fill();
      if (state.origin === 6 && L3 > 0.02) {
        var cdeep = ORIGINS[6].deep[m];
        pushModLabel(cdeep[0], cdeep[1], [pos[0] + l2[0], pos[1] + l2[1], pos[2] + l2[2]], m === 0 ? "bright" : "ivory", L3 * (0.75 + 0.25 * cp.near) * af);
      }
    }
    if (pulse > 0.04) {
      ctx.strokeStyle = rgba(toneRGB("bright"), 0.4 * pulse * sa); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cp.x, cp.y, cr * (1.9 + (1 - pulse) * 2.2), 0, TAU); ctx.stroke();
    }
  }
  function drawTriFlow(fl, nodes, t) {
    var pr = triPoint(nodes, fl.dir, fl.p, t, fl.seed);
    var p = triProject(pr);
    var fade = smooth(clamp(fl.p / 0.06, 0, 1)) * smooth(clamp((1 - fl.p) / 0.08, 0, 1));
    if (fade <= 0.02) return;
    var tone = fl.dir === 0 ? "bright" : "ivory";
    for (var k = 1; k <= 2; k++) {
      var pp = Math.max(0, fl.p - k * 0.012);
      var tp = triProject(triPoint(nodes, fl.dir, pp, t, fl.seed));
      var ta = (1 - k / 3) * 0.34 * fade;
      ctx.fillStyle = rgba(toneRGB(tone), ta);
      ctx.beginPath(); ctx.arc(tp.x, tp.y, Math.max(0.6, (0.0045 - k * 0.0008) * tp.u), 0, TAU); ctx.fill();
    }
    var sz = Math.max(2.2, 0.012 * p.u);
    sprite(tone, p.x, p.y, sz * 1.8, 0.65 * fade);
    ctx.fillStyle = rgba(toneRGB(tone), 0.92 * fade);
    ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.9, 0.0055 * p.u), 0, TAU); ctx.fill();
  }
  function drawMiniSystem(pos, sunR, tone, t) {
    var p = triProject(pos);
    if (p.x < -80 || p.x > W + 80 || p.y < -80 || p.y > H + 80) return;
    var R = Math.max(5, sunR * p.u);
    for (var r = 0; r < 2; r++) {
      var b = basis(r === 0 ? 0.72 : -0.34, r === 0 ? -0.2 : 0.62, t * 0.08 + r * 1.3 + pos[0]);
      var rad = sunR * (1.9 + r * 0.9);
      var pts = [];
      for (var q = 0; q <= 30; q++) {
        var a = (q / 30) * TAU;
        var l = b.pt(Math.cos(a) * rad, 0, Math.sin(a) * rad);
        pts.push(triProject([pos[0] + l[0], pos[1] + l[1], pos[2] + l[2]]));
      }
      ctx.beginPath();
      for (var k = 0; k < pts.length; k++) { if (k === 0) ctx.moveTo(pts[k].x, pts[k].y); else ctx.lineTo(pts[k].x, pts[k].y); }
      ctx.strokeStyle = rgba(toneRGB("gold"), 0.4 * (r === 0 ? 0.9 : 0.6)); ctx.lineWidth = 0.9; ctx.stroke();
      var ma = t * (r === 0 ? 0.95 : -0.6) + r * 2.1 + pos[2];
      var ml = b.pt(Math.cos(ma) * rad, 0, Math.sin(ma) * rad);
      var mp = triProject([pos[0] + ml[0], pos[1] + ml[1], pos[2] + ml[2]]);
      sprite(r === 0 ? "bright" : "ivory", mp.x, mp.y, Math.max(2.8, 0.016 * mp.u), 0.6);
      ctx.fillStyle = rgba(toneRGB(r === 0 ? "bright" : "ivory"), 0.9);
      ctx.beginPath(); ctx.arc(mp.x, mp.y, Math.max(0.8, 0.0055 * mp.u), 0, TAU); ctx.fill();
    }
    for (var qd = 0; qd < 3; qd++) {
      var qa = t * (0.9 + qd * 0.23) + qd * 2.1 + pos[0];
      var qx = p.x + Math.cos(qa) * R * 1.9, qy = p.y + Math.sin(qa * 1.3) * R * 1.5;
      ctx.fillStyle = rgba(toneRGB(qd === 1 ? "gold" : "ivory"), 0.55);
      ctx.beginPath(); ctx.arc(qx, qy, Math.max(0.8, R * 0.09), 0, TAU); ctx.fill();
    }
    ctx.globalCompositeOperation = palette.light ? "source-over" : "lighter";
    sprite(tone, p.x, p.y, Math.max(10, R * 5.2), 0.3);
    sprite("bright", p.x, p.y, Math.max(6, R * 3), 0.35);
    ctx.globalCompositeOperation = "source-over";
    var af = ALPHA_MUL;
    var g = ctx.createRadialGradient(p.x - R * 0.3, p.y - R * 0.34, R * 0.06, p.x, p.y, R * 1.15);
    if (palette.light) {
      g.addColorStop(0, "rgba(255,250,238," + (0.92 * af) + ")");
      g.addColorStop(0.4, "rgba(186,148,90," + (0.82 * af) + ")");
      g.addColorStop(1, "rgba(137,106,59,0)");
    } else {
      g.addColorStop(0, "rgba(252,246,232," + (0.97 * af) + ")");
      g.addColorStop(0.3, "rgba(226,194,139," + (0.95 * af) + ")");
      g.addColorStop(0.68, "rgba(163,131,80," + (0.6 * af) + ")");
      g.addColorStop(1, "rgba(163,131,80,0)");
    }
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, R * 1.15, 0, TAU); ctx.fill();
  }
  function measureText(text, font, ls) {
    ctx.font = font;
    if ("letterSpacing" in ctx) ctx.letterSpacing = (ls == null ? 1.2 : ls) + "px";
    var w = ctx.measureText(text).width;
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    return w;
  }
  function labelFont(sz) { return "500 " + Math.round(sz) + "px \"DM Mono\", ui-monospace, monospace"; }
  function serifFont(sz) { return "italic " + Math.round(sz) + "px \"Playfair Display\", Georgia, serif"; }
  function drawPanel(align, x, yBottom, lines, alpha) {
    if (alpha <= 0.02 || !lines.length) return;
    var pad = 9, total = pad * 2, widths = [];
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      widths.push(measureText(ln.text, ln.font || labelFont(ln.size), ln.ls == null ? 1.1 : ln.ls));
      total += ln.size + (ln.gap == null ? 3 : ln.gap);
    }
    var wMax = 0;
    for (var j = 0; j < widths.length; j++) if (widths[j] > wMax) wMax = widths[j];
    var pw = wMax + pad * 2, ph = total;
    var x0 = align === "right" ? x - pw : align === "center" ? x - pw / 2 : x;
    var y0 = yBottom - ph;
    ctx.fillStyle = rgba(palette.bg, 0.62 * alpha);
    ctx.strokeStyle = rgba(toneRGB("gold"), 0.38 * alpha);
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.rect(x0, y0, pw, ph); ctx.fill(); ctx.stroke();
    var cy = y0 + pad;
    for (var k = 0; k < lines.length; k++) {
      var l2 = lines[k];
      var tx = align === "right" ? x - pad : align === "center" ? x : x0 + pad;
      ctx.textBaseline = "middle";
      ctx.textAlign = align === "right" ? "right" : align === "center" ? "center" : "left";
      ctx.font = l2.font || labelFont(l2.size);
      if ("letterSpacing" in ctx) ctx.letterSpacing = (l2.ls == null ? 1.1 : l2.ls) + "px";
      ctx.lineJoin = "round"; ctx.lineWidth = 2.6;
      ctx.strokeStyle = rgba(palette.bg, 0.8 * alpha);
      ctx.fillStyle = rgba(toneRGB(l2.tone || "ivory"), 0.95 * alpha);
      ctx.strokeText(l2.text, tx, cy + l2.size * 0.56);
      ctx.fillText(l2.text, tx, cy + l2.size * 0.56);
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
      cy += l2.size + (l2.gap == null ? 3 : l2.gap);
    }
  }
  function drawTriView(t) {
    STRI = S * 0.72 * (0.9 + 0.1 * smooth((cam.zoom - 0.3) / 0.22));
    var nodes = triNodes(t);
    ctx.globalCompositeOperation = palette.light ? "source-over" : "lighter";
    for (var i = 0; i < state.flows.length; i++) drawTriFlow(state.flows[i], nodes, t);
    ctx.globalCompositeOperation = "source-over";
    drawMiniSystem(nodes.client, 0.16, "ivory", t);
    drawMiniSystem(nodes.node, 0.2, "bright", t);
    drawMiniSystem(nodes.target, 0.17, "gold", t);
    var keys = [["client", "CLIENT", "device"], ["node", "NODE", "server"], ["target", "TARGET", "service"]];
    for (var n = 0; n < 3; n++) {
      var k = keys[n];
      var p = triProject(nodes[k[0]]);
      var nameSize = sm ? 9.6 : 11.2, subSize = sm ? 7.6 : 8.8;
      var yy = clamp(p.y + 0.17 * p.u + 26, TOP_IN + 20, H - BOT_IN - 34);
      label(k[1], p.x, yy, k[0] === "node" ? "bright" : "ivory", 1, nameSize, { align: "center" });
      label(k[2], p.x, yy + nameSize + 4, "muted", 0.9, subSize, { align: "center", font: serifFont(subSize), ls: 0.2 });
    }
    // traffic labels ride on actual particle streams
    for (var fl = 0; fl < state.flows.length; fl++) {
      var f = state.flows[fl];
      if (!f.tag || f.p < 0.05 || f.p > 0.95) continue;
      var fp = triProject(triPoint(nodes, f.dir, f.p, t, f.seed));
      if (fp.x < 16 || fp.x > W - 16 || fp.y < TOP_IN + 14 || fp.y > H - BOT_IN - 14) continue;
      var lab = f.dir === 0 ? "REQUEST" : "RESPONSE";
      var lfs = sm ? 8 : 9.4;
      var lw = measureText(lab, labelFont(lfs), 1.2);
      var lx = fp.x + 10, al = "left";
      if (lx + lw > W - 10) { lx = fp.x - 10; al = "right"; }
      var ly = clamp(fp.y - 11, TOP_IN + 12, H - BOT_IN - 12);
      ctx.strokeStyle = rgba(toneRGB(f.dir === 0 ? "bright" : "ivory"), 0.45); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(fp.x + (al === "left" ? 4 : -4), fp.y - 4); ctx.lineTo(lx - (al === "left" ? 3 : -3), ly + 3); ctx.stroke();
      label(lab, lx, ly, f.dir === 0 ? "bright" : "ivory", 0.92, lfs, { align: al });
    }
  }
  function drawCore(t) {
    var c = project([0, 0, 0]);
    var R = SUN_R * c.u;
    var pulse = state.corePulse;
    ctx.globalCompositeOperation = palette.light ? "source-over" : "lighter";
    sprite("bright", c.x, c.y, Math.max(12, R * 6.2), 0.16 + 0.06 * pulse + 0.05 * LOWQ);
    sprite("gold", c.x, c.y, Math.max(20, R * 10.5), 0.09 + 0.03 * LOWQ);
    ctx.globalCompositeOperation = "source-over";
    var solid = clamp(mode.coreSolid * (1 - 0.72 * LOWQ) * (1 - TRI), 0, 1);
    if (solid > 0.02) {
      var g = ctx.createRadialGradient(c.x - R * 0.32, c.y - R * 0.36, R * 0.04, c.x, c.y, R * 1.25);
      if (palette.light) {
        g.addColorStop(0, "rgba(255,250,238," + (0.9 * solid) + ")");
        g.addColorStop(0.32, "rgba(190,152,93," + (0.82 * solid) + ")");
        g.addColorStop(0.68, "rgba(137,106,59," + (0.5 * solid) + ")");
        g.addColorStop(1, "rgba(137,106,59,0)");
      } else {
        g.addColorStop(0, "rgba(252,245,229," + (0.98 * solid) + ")");
        g.addColorStop(0.28, "rgba(226,194,139," + (0.95 * solid) + ")");
        g.addColorStop(0.62, "rgba(163,131,80," + (0.72 * solid) + ")");
        g.addColorStop(1, "rgba(163,131,80,0)");
      }
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(c.x, c.y, R * 1.25, 0, TAU); ctx.fill();
    }
    // plate core rings + ticks
    if (mode.ticks > 0.2 && FINE > 0.05) {
      var ra = FINE * mode.ticks * 0.6;
      for (var i = 0; i < 3; i++) {
        var rr = R * (1.35 + i * 0.18);
        ctx.strokeStyle = rgba(toneRGB(i === 0 ? "bright" : "gold"), ra * (i === 0 ? 0.55 : 0.3));
        ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.arc(c.x, c.y, rr, 0, TAU); ctx.stroke();
      }
      for (var k = 0; k < 24; k++) {
        var a = (k / 24) * TAU + t * 0.06;
        var r1 = R * 1.35, r2 = R * (k % 4 === 0 ? 1.52 : 1.44);
        ctx.strokeStyle = rgba(toneRGB("gold"), ra * 0.45); ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.moveTo(c.x + Math.cos(a) * r1, c.y + Math.sin(a) * r1); ctx.lineTo(c.x + Math.cos(a) * r2, c.y + Math.sin(a) * r2); ctx.stroke();
      }
    }
    drawClusters(t);
  }

  // ---------- inbound ----------
  function drawInboundGlyph(ib, hp, pp, t) {
    var ang = Math.atan2(hp.y - pp.y, hp.x - pp.x);
    var g = Math.max(4.5, 0.042 * hp.u);
    var tone = INBOUND[ib.type].tone;
    sprite(tone, hp.x, hp.y, g * 2.4, 0.55);
    ctx.strokeStyle = rgba(toneRGB(tone), 0.88); ctx.lineWidth = 1.1;
    ctx.fillStyle = rgba(toneRGB("bright"), 0.95);
    ctx.save();
    ctx.translate(hp.x, hp.y);
    if (ib.type === 0) {
      // LISTENER: fan of three listening sensors
      for (var i = -1; i <= 1; i++) {
        var a = ang + i * 0.55;
        var x = Math.cos(a) * g * 0.8, y = Math.sin(a) * g * 0.8;
        ctx.beginPath(); ctx.arc(x, y, Math.max(1, g * 0.22), 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * g * 0.25, Math.sin(a) * g * 0.25); ctx.lineTo(x, y); ctx.stroke();
      }
      ctx.beginPath(); ctx.arc(0, 0, g * 0.36, 0, TAU); ctx.stroke();
    } else if (ib.type === 1) {
      // PORT: square aperture
      ctx.rotate(ang + Math.PI / 4);
      var s2 = g * 0.62;
      ctx.beginPath(); ctx.rect(-s2, -s2, s2 * 2, s2 * 2); ctx.stroke();
      ctx.rotate(-(ang + Math.PI / 4));
      ctx.beginPath(); ctx.arc(0, 0, g * 0.24, 0, TAU); ctx.fill();
    } else if (ib.type === 2) {
      // TUN: capsule
      ctx.rotate(ang);
      ctx.beginPath(); ctx.ellipse(0, 0, g * 1.05, g * 0.46, 0, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-g * 0.55, 0); ctx.lineTo(g * 0.55, 0); ctx.stroke();
      ctx.rotate(-ang);
      ctx.beginPath(); ctx.arc(0, 0, g * 0.2, 0, TAU); ctx.fill();
    } else {
      // MESH: tiny tetrahedron
      ctx.rotate(ang);
      var pts = [[g * 0.7, 0], [-g * 0.5, g * 0.55], [-g * 0.5, -g * 0.55], [0, 0]];
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.closePath(); ctx.stroke();
      for (var j = 0; j < 3; j++) { ctx.beginPath(); ctx.arc(pts[j][0], pts[j][1], Math.max(0.9, g * 0.17), 0, TAU); ctx.fill(); }
      ctx.beginPath(); ctx.moveTo(pts[3][0], pts[3][1]); ctx.lineTo(pts[0][0], pts[0][1]); ctx.moveTo(pts[3][0], pts[3][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.stroke();
    }
    ctx.restore();
  }
  function drawInbounds(nearPass, t) {
    for (var i = 0; i < state.inbounds.length; i++) {
      var ib = state.inbounds[i];
      var hp = project(ib.p);
      if ((hp.z >= 0) !== nearPass) continue;
      var tone = INBOUND[ib.type].tone;
      // trail
      var tr = ib.trail;
      if (tr.length > 1) {
        ctx.beginPath();
        for (var k = 0; k < tr.length; k++) {
          var q = project(tr[k]);
          if (k === 0) ctx.moveTo(q.x, q.y); else ctx.lineTo(q.x, q.y);
        }
        ctx.strokeStyle = rgba(toneRGB(tone), 0.26 * (0.4 + 0.6 * hp.near));
        ctx.lineWidth = 1.1; ctx.stroke();
        for (var d = Math.max(0, tr.length - 6); d < tr.length; d++) {
          var q2 = project(tr[d]);
          ctx.fillStyle = rgba(toneRGB(tone), 0.18 * ((d - tr.length + 6) / 6) * (0.4 + 0.6 * hp.near));
          ctx.beginPath(); ctx.arc(q2.x, q2.y, Math.max(0.7, 1.15 * K * q2.scale), 0, TAU); ctx.fill();
        }
      }
      var back = project(vsub(ib.p, vscale(vnorm(ib.v), 0.06)));
      drawInboundGlyph(ib, hp, back, t);
    }
  }

  // ---------- flares ----------
  function drawFlareCurve(pts, tone, alpha, width) {
    if (alpha <= 0.004) return;
    var lineK = (1 - 0.55 * mode.flareParticles) * (0.12 + 0.88 * ST);
    var partK = Math.max(mode.flareParticles, (1 - ST) * 0.95);
    var lineW = width * (mode.flareThin > 0.5 ? 0.72 : 1.25);
    if (lineK > 0.08) {
      ctx.beginPath();
      var last = null;
      for (var i = 0; i < pts.length; i++) {
        last = project(pts[i]);
        if (i === 0) ctx.moveTo(last.x, last.y); else ctx.lineTo(last.x, last.y);
      }
      ctx.strokeStyle = rgba(toneRGB(tone), alpha * lineK);
      ctx.lineWidth = lineW;
      ctx.stroke();
      if (mode.flareThin > 0.5 && FINE > 0.2) {
        ctx.strokeStyle = rgba(toneRGB("ivory"), alpha * 0.3 * FINE);
        ctx.lineWidth = 0.7; ctx.stroke();
      }
    }
    if (partK > 0.1) {
      for (var j = 2; j < pts.length; j += 2) {
        var q = project(pts[j]);
        var d = j / (pts.length - 1);
        var sz = Math.max(2.2, (0.007 + 0.006 * d) * q.u);
        sprite(tone, q.x, q.y, sz * 1.8, alpha * partK * (0.25 + 0.6 * d));
        ctx.fillStyle = rgba(toneRGB(tone), Math.min(1, alpha * partK * 0.9));
        ctx.beginPath(); ctx.arc(q.x, q.y, Math.max(0.7, 0.0045 * q.u), 0, TAU); ctx.fill();
      }
    }
  }
  function flareGeom(f, t) {
    var age = f.age, life = f.life;
    var a = smooth(age / 0.45) * (1 - smooth((age - (life - 1.15)) / 1.15));
    if (a <= 0.012) return null;
    var prog = smooth(Math.min(1, age / (f.type === 0 ? 0.85 : f.type === 3 ? 0.32 : 1.15)));
    var n = f.n, tg = f.tang, bn = f.bin, an = f.anchor;
    var curves = [];
    var tip = null;
    var fillPts = null, fillAlpha = 0, axis5 = null, suction = null;
    if (f.type === 0) {
      var L0 = 0.6 * prog;
      for (var j = 0; j < 3; j++) {
        var pts = [];
        for (var i = 0; i <= 16; i++) {
          var s = i / 16;
          var p = vadd(vadd(an, vscale(n, L0 * s)), vadd(vscale(tg, 0.12 * s * s),
            vscale(bn, Math.sin(s * 5 - t * 2.6 + f.seed + j * 1.7) * (0.032 - 0.012 * j) * s)));
          pts.push(p);
        }
        curves.push({ pts: pts, tone: j === 1 ? "bright" : j === 0 ? "ivory" : "gold", alpha: (j === 1 ? 0.85 : 0.55) * a, width: j === 1 ? 1.4 : 1 });
        if (j === 1) tip = pts[16];
      }
    } else if (f.type === 1) {
      var L1 = 0.92 * prog;
      for (var side = -1; side <= 1; side += 2) {
        var pts2 = [];
        for (var k = 0; k <= 18; k++) {
          var s2 = k / 18;
          var p2 = vadd(vadd(an, vscale(n, L1 * s2)), vadd(vscale(bn, side * (0.028 + 0.03 * s2) + Math.sin(s2 * 2.4 - t * 0.9 + f.seed) * 0.016 * s2), vscale(tg, Math.sin(s2 * 1.7 + t * 0.4 + f.seed) * 0.03 * s2)));
          pts2.push(p2);
        }
        curves.push({ pts: pts2, tone: "gold", alpha: 0.55 * a, width: 1.05 });
        var flow = (t * 0.32 + (side > 0 ? 0.5 : 0) + f.seed * 0.1) % 1;
        if (flow < 1) {
          var fp = pts2[Math.min(18, Math.round(flow * 18))];
          curves.push({ pts: [fp], tone: "ivory", alpha: 0.75 * a, width: 0, dot: true });
        }
        if (side > 0) tip = pts2[18];
      }
    } else if (f.type === 2) {
      var n2 = vnorm(vadd(n, vadd(vscale(tg, 0.55), vscale(bn, 0.15))));
      var A = vscale(n, SUN_R * 0.95), B = vscale(n2, SUN_R * 0.95);
      var C1 = vadd(A, vadd(vscale(n, 0.42 * prog), vscale(bn, 0.12 * prog)));
      var C2 = vadd(B, vadd(vscale(n2, 0.42 * prog), vscale(bn, -0.12 * prog)));
      var pts3 = [], pts3b = [];
      for (var m = 0; m <= 20; m++) {
        var s3 = m / 20;
        var q3 = bez3(A, C1, C2, B, s3);
        pts3.push(q3);
        pts3b.push(vadd(q3, vscale(bn, 0.007)));
      }
      curves.push({ pts: pts3, tone: "gold", alpha: 0.6 * a, width: 1.1 });
      curves.push({ pts: pts3b, tone: "ivory", alpha: 0.32 * a, width: 0.8 });
      var flow2 = (t * 0.2 + f.seed * 0.2) % 1;
      curves.push({ pts: [pts3[Math.round(flow2 * 20)]], tone: "ivory", alpha: 0.8 * a, width: 0, dot: true });
      tip = pts3[10];
    } else if (f.type === 3) {
      var L3 = 0.36 * prog;
      for (var sd = -1; sd <= 1; sd += 2) {
        var pts4 = [];
        for (var kk = 0; kk <= 6; kk++) {
          var s4 = kk / 6;
          pts4.push(vadd(vadd(an, vscale(n, L3 * s4)), vscale(tg, sd * 0.005 * s4)));
        }
        curves.push({ pts: pts4, tone: "bright", alpha: (sd < 0 ? 0.85 : 0.5) * a, width: sd < 0 ? 1.2 : 0.8 });
        if (sd < 0) tip = pts4[6];
      }
    } else if (f.type === 4) {
      var L4 = 0.78 * prog;
      var spine = [];
      for (var v4 = 0; v4 <= 14; v4++) {
        var s5 = v4 / 14;
        spine.push(vadd(vadd(an, vscale(n, L4 * s5)), vscale(tg, 0.05 * s5 * s5)));
      }
      curves.push({ pts: spine, tone: "bright", alpha: 0.85 * a, width: 1.25 });
      for (var w4 = 0; w4 < 2; w4++) {
        var wrap = [];
        for (var w5 = 0; w5 <= 20; w5++) {
          var s6 = w5 / 20;
          var axisP = vadd(vadd(an, vscale(n, L4 * s6)), vscale(tg, 0.05 * s6 * s6));
          var angW = s6 * 10.5 - t * 3.4 + f.seed + w4 * Math.PI;
          var radW = 0.03 * Math.pow(Math.sin(Math.PI * s6 + 0.001), 0.65) * (1 - 0.35 * s6);
          wrap.push(vadd(axisP, vadd(vscale(bn, Math.cos(angW) * radW), vscale(tg, Math.sin(angW) * radW * 0.85))));
        }
        curves.push({ pts: wrap, tone: w4 ? "ivory" : "gold", alpha: 0.55 * a, width: 0.95 });
      }
      var flow4 = (t * 0.55 + f.seed * 0.1) % 1;
      curves.push({ pts: [spine[Math.round(flow4 * 14)]], tone: "ivory", alpha: 0.85 * a, width: 0, dot: true });
      tip = spine[14];
    } else {
      var L5 = 0.7 * prog;
      var rimA = [], rimB = [], axisArr = [];
      for (var r5 = 0; r5 <= 16; r5++) {
        var s7 = r5 / 16;
        var ap5 = vadd(vadd(an, vscale(n, L5 * s7)), vscale(tg, 0.04 * s7 * s7));
        var w5a = 0.062 * Math.pow(Math.sin(Math.PI * s7), 0.72) * (0.6 + 0.4 * prog);
        rimA.push(vadd(ap5, vscale(bn, w5a + 0.01 * Math.sin(s7 * 5 + t * 1.2 + f.seed) * s7)));
        rimB.push(vadd(ap5, vscale(bn, -w5a)));
        axisArr.push(ap5);
      }
      fillPts = rimA.concat(rimB.slice().reverse());
      fillAlpha = 0.86 * a;
      axis5 = axisArr;
      suction = [{ s: (t * 0.22 + 0.15) % 1, side: 0.6 }, { s: (t * 0.17 + 0.62) % 1, side: -0.6 }];
      curves.push({ pts: rimA, tone: "gold", alpha: 0.78 * a, width: 1.05 });
      curves.push({ pts: rimB, tone: "ivory", alpha: 0.5 * a, width: 0.9 });
      tip = axisArr[8];
    }
    return { curves: curves, alpha: a, tip: tip, fillPts: fillPts, fillAlpha: fillAlpha, axis: axis5, suction: suction };
  }
  function drawFlares(nearPass, t) {
    for (var i = 0; i < state.flares.length; i++) {
      var f = state.flares[i];
      var ap = project(f.anchor);
      if ((ap.z >= 0) !== nearPass) continue;
      var g = flareGeom(f, t);
      if (!g) continue;
      if (g.fillPts) {
        ctx.beginPath();
        for (var pk = 0; pk < g.fillPts.length; pk++) {
          var pj = project(g.fillPts[pk]);
          if (pk === 0) ctx.moveTo(pj.x, pj.y); else ctx.lineTo(pj.x, pj.y);
        }
        ctx.closePath();
        ctx.fillStyle = rgba(palette.bg, g.fillAlpha);
        ctx.fill();
      }
      for (var c = 0; c < g.curves.length; c++) {
        var cv = g.curves[c];
        if (cv.dot) {
          var dp = project(cv.pts[0]);
          sprite(cv.tone, dp.x, dp.y, Math.max(3.2, 0.014 * dp.u), cv.alpha);
          ctx.fillStyle = rgba(toneRGB(cv.tone), Math.min(1, cv.alpha + 0.15));
          ctx.beginPath(); ctx.arc(dp.x, dp.y, Math.max(0.9, 0.006 * dp.u), 0, TAU); ctx.fill();
        } else drawFlareCurve(cv.pts, cv.tone, cv.alpha, cv.width);
      }
      if (g.tip) {
        var tp = project(g.tip);
        sprite("ivory", tp.x, tp.y, Math.max(4, 0.02 * tp.u), 0.5 * g.alpha);
        ctx.fillStyle = rgba(toneRGB("ivory"), 0.9 * g.alpha);
        ctx.beginPath(); ctx.arc(tp.x, tp.y, Math.max(1, 0.006 * tp.u), 0, TAU); ctx.fill();
      }
      if (g.suction && g.axis) {
        for (var su = 0; su < g.suction.length; su++) {
          var sp = g.suction[su];
          var idx = clamp(Math.floor((1 - sp.s) * 16), 0, 16);
          var wpt = g.axis[idx];
          var spj = project(wpt);
          sprite("gold", spj.x, spj.y, Math.max(2.6, 0.012 * spj.u), 0.55 * g.alpha);
          ctx.fillStyle = rgba(toneRGB("bright"), 0.8 * g.alpha);
          ctx.beginPath(); ctx.arc(spj.x, spj.y, Math.max(0.8, 0.004 * spj.u), 0, TAU); ctx.fill();
        }
      }
    }
  }

  // ---------- MITM events ----------
  function eventPoint(ev, t, mf, gr) {
    var gate = mf.c, outward = vnorm(gate);
    var tang = vnorm(vcross(outward, [0.15, 1, 0.2]));
    var bin = vcross(outward, tang);
    var start = vadd(gate, vadd(vscale(outward, 0.62), vadd(vscale(tang, ev.side * 0.2), vscale(bin, 0.05))));
    var stage, fade = 1, p;
    var age = ev.age;
    if (age < MITM_T[0]) {
      var u = smooth(age / MITM_T[0]);
      var ctrl = vadd(vlerp(start, gate, 0.5), vadd(vscale(tang, ev.side * 0.16), vscale(bin, 0.08)));
      p = bez(start, ctrl, gate, u);
      stage = "approach";
    } else if (age < MITM_T[3]) {
      p = gate;
      stage = age < MITM_T[1] ? "split" : age < MITM_T[2] ? "rewrite" : "rewrap";
    } else {
      var u2 = smooth(clamp((age - MITM_T[3]) / (MITM_END - MITM_T[3]), 0, 1));
      var ctrl2 = vadd(gate, vadd(vscale(tang, -ev.side * 0.15), vscale(bin, 0.06)));
      p = bez(gate, ctrl2, [0, 0, 0], Math.min(1, u2 * 1.05));
      fade = 1 - smooth(clamp((u2 - 0.7) / 0.3, 0, 1));
      stage = "depart";
    }
    return { p: p, stage: stage, fade: fade, gate: gate, outward: outward, tang: tang, bin: bin };
  }
  function drawEvents(nearPass, t, mf) {
    for (var i = 0; i < state.events.length; i++) {
      var ev = state.events[i];
      var e = eventPoint(ev, t, mf);
      var pp = project(e.p);
      if ((pp.z >= 0) !== nearPass) continue;
      var age = ev.age, fade = e.fade;
      var g = Math.max(5, 0.045 * pp.u);
      var split = clamp((age - MITM_T[0]) / 0.4, 0, 1);
      var rewrap = clamp((age - MITM_T[2]) / 0.6, 0, 1);
      var leaving = age >= MITM_T[3];
      // TLS / packet
      sprite("ivory", pp.x, pp.y, g * 2.3, 0.5 * fade);
      ctx.lineWidth = 1.1;
      var shellA = 1 - split * (1 - rewrap);
      if (!leaving && shellA > 0.03) {
        var rg = g * (1.25 + split * (1 - rewrap) * 0.7);
        ctx.strokeStyle = rgba(toneRGB("ivory"), 0.82 * fade * shellA);
        ctx.beginPath(); ctx.arc(pp.x, pp.y, rg, 0, TAU); ctx.stroke();
        ctx.strokeStyle = rgba(toneRGB("gold"), 0.55 * fade * shellA);
        ctx.beginPath(); ctx.arc(pp.x, pp.y, rg * 1.22, 0, TAU); ctx.stroke();
      }
      // payload: either one dot (TLS) or three quarks (HTTP)
      var plain = (age >= MITM_T[0] && age < MITM_T[3]);
      if (plain) {
        var innerR = g * 0.62;
        for (var q = 0; q < 3; q++) {
          var qa = t * 1.6 + q * TAU / 3;
          var qx = pp.x + Math.cos(qa) * innerR, qy = pp.y + Math.sin(qa) * innerR * 0.75;
          var qTone = (age >= MITM_T[2] && q === 0) ? "bright" : (q === 1 ? "bright" : "ivory");
          sprite(qTone, qx, qy, g * 0.7, 0.65 * fade);
          ctx.fillStyle = rgba(toneRGB(qTone), 0.95 * fade);
          ctx.beginPath(); ctx.arc(qx, qy, Math.max(1, g * 0.24), 0, TAU); ctx.fill();
        }
        ctx.strokeStyle = rgba(toneRGB("gold"), 0.6 * fade);
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (var q2 = 0; q2 < 3; q2++) {
          var a1 = t * 1.6 + q2 * TAU / 3, a2 = t * 1.6 + (q2 + 1) * TAU / 3;
          ctx.moveTo(pp.x + Math.cos(a1) * innerR, pp.y + Math.sin(a1) * innerR * 0.75);
          ctx.lineTo(pp.x + Math.cos(a2) * innerR, pp.y + Math.sin(a2) * innerR * 0.75);
        }
        ctx.stroke();
      } else {
        ctx.fillStyle = rgba(toneRGB("bright"), 0.95 * fade);
        ctx.beginPath(); ctx.arc(pp.x, pp.y, Math.max(1.2, g * 0.3), 0, TAU); ctx.fill();
      }
      // split fragments flying off ring
      if (split > 0 && rewrap < 1) {
        var frag = split * (1 - rewrap);
        for (var f2 = 0; f2 < 2; f2++) {
          var fa = t * 0.7 + f2 * Math.PI + ev.seed;
          var fx = pp.x + Math.cos(fa) * g * (1.5 + frag * 0.9);
          var fy = pp.y + Math.sin(fa) * g * (1.0 + frag * 0.5);
          ctx.strokeStyle = rgba(toneRGB("ivory"), 0.55 * fade * (1 - frag * 0.6));
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(fx, fy, g * 0.35, fa, fa + 2.2); ctx.stroke();
        }
      }
      if (age >= MITM_T[2] && age < MITM_T[3]) {
        var rp = 1 - clamp((age - MITM_T[2]) / (MITM_T[3] - MITM_T[2]), 0, 1);
        ctx.strokeStyle = rgba(toneRGB("bright"), 0.6 * rp);
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(pp.x, pp.y, g * (1.4 + (1 - rp) * 1.6), 0, TAU); ctx.stroke();
      }
    }
  }

  // ---------- labels ----------
  function drawSingleLabels(t) {
    var fs = sm ? 8.2 : 10.2, ss = sm ? 7.1 : 9.2;
    // MITM stage text sits directly on the intercepted particle
    var evAlpha = Math.max(L1, L2, L3);
    if (evAlpha > 0.02) {
      var mf = mitmFrame(t);
      for (var evi = 0; evi < state.events.length; evi++) {
        var ev = state.events[evi], ep = eventPoint(ev, t, mf), pp = project(ep.p);
        if (!inSafe(pp.x, pp.y, 18) || pp.x < 10 || pp.x > W - 10) continue;
        var stageText = ev.age < MITM_T[0] ? "TLS" : ev.age < MITM_T[2] ? "HTTP" : ev.age < MITM_T[3] ? "REWRITE" : "TLS";
        var ex = pp.x + 14, eal = "left";
        if (ex + 58 > W - 8) { ex = pp.x - 14; eal = "right"; }
        var ey = clamp(pp.y - 14, TOP_IN + 12, H - BOT_IN - 12);
        var ea2 = evAlpha * ep.fade * 0.92;
        ctx.strokeStyle = rgba(toneRGB("bright"), 0.45 * ea2); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(pp.x + (eal === "left" ? 5 : -5), pp.y - 5); ctx.lineTo(ex - (eal === "left" ? 4 : -4), ey + 3); ctx.stroke();
        label(stageText, ex, ey, "bright", ea2, Math.max(8.2, fs - 0.8), { align: eal });
      }
    }
    if (L0 > 0.02) {
      var cp0 = project([0, 0, 0]);
      var R0 = SUN_R * cp0.u;
      var wordFs = Math.max(26, Math.min(42, W * 0.058));
      var wy = clamp(cp0.y + R0 * 1.15 + 20 + wordFs * 0.45, TOP_IN + 28, H - BOT_IN - 20);
      label("concord", CX, wy, "ivory", L0 * 0.95, wordFs, { align: "center", font: "400 " + Math.round(wordFs) + "px \"Playfair Display\", Georgia, serif", ls: 2.4 });
    }
    if (L1 > 0.02) {
      var placed = [];
      var objs = [];
      for (var i = 0; i < SYSTEMS.length; i++) objs.push({ name: SYSTEMS[i].name, pos: sysFrame(SYSTEMS[i], t).c, origin: i + 1, tone: SYSTEMS[i].key === "mitm" ? "bright" : "ivory" });
      objs.push({ name: "CLIENT", pos: clientPos(t), origin: 6, tone: "ivory" });
      for (var oi = 0; oi < objs.length; oi++) {
        var ob = objs[oi], p = project(ob.pos);
        if (p.x < -40 || p.x > W + 40 || p.y < TOP_IN - 10 || p.y > H - BOT_IN + 10) continue;
        var dx = p.x - CX, dy = p.y - CY, dl = Math.sqrt(dx * dx + dy * dy) || 1;
        var base = Math.atan2(dy, dx);
        var aLabel = L1 * (0.6 + 0.4 * p.near);
        var fsz = fs;
        var w = measureText(ob.name, labelFont(fsz), 1.3);
        var ok = false;
        var dists = [16, 26, 38, 52];
        var angs = [0, -0.55, 0.55, -1.05, 1.05, Math.PI / 2, -Math.PI / 2];
        for (var di = 0; di < dists.length && !ok; di++) {
          for (var ai = 0; ai < angs.length && !ok; ai++) {
            var ang = base + angs[ai];
            var lx = p.x + Math.cos(ang) * dists[di];
            var ly = p.y + Math.sin(ang) * dists[di];
            var alignL = Math.cos(ang) >= 0 ? "left" : "right";
            var bx = alignL === "left" ? lx : lx - w;
            var box = { l: bx - 4, r: bx + w + 4, t: ly - fsz * 0.62 - 2, b: ly + fsz * 0.55 + 2 };
            if (box.l < 8 || box.r > W - 8 || box.t < TOP_IN + 4 || box.b > H - BOT_IN - 4) continue;
            var hit = false;
            for (var pi = 0; pi < placed.length; pi++) { var pb = placed[pi]; if (!(box.r < pb.l || box.l > pb.r || box.b < pb.t || box.t > pb.b)) { hit = true; break; } }
            if (hit) continue;
            placed.push(box);
            var toneL = ob.origin === state.origin ? "bright" : ob.tone;
            ctx.strokeStyle = rgba(toneRGB("gold"), 0.45 * aLabel); ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x + Math.cos(ang) * (dists[di] - 8) * 0.75, p.y + Math.sin(ang) * (dists[di] - 8) * 0.75); ctx.lineTo(lx - (alignL === "left" ? 4 : -4), ly + 1); ctx.stroke();
            label(ob.name, lx, ly, toneL, aLabel, fsz, { align: alignL });
            ok = true;
          }
        }
        if (!ok) {
          var align2 = p.x < W * 0.5 ? "left" : "right";
          var lx2 = align2 === "left" ? Math.min(p.x + 14, W - 12 - w) : Math.max(p.x - 14, 12 + w);
          var ly2 = clamp(p.y, TOP_IN + 14, H - BOT_IN - 14);
          label(ob.name, lx2, ly2, ob.origin === state.origin ? "bright" : ob.tone, aLabel, fsz, { align: align2 });
        }
      }
    }
    if (L2 > 0.02) {
      var o2 = ORIGINS[state.origin];
      var wp2 = originWorld(state.origin, t);
      var pp2 = project(wp2);
      var by2;
      var safeH2 = H - TOP_IN - BOT_IN;
      if (state.origin === 0) by2 = pp2.y + Math.min(SUN_R * pp2.u * 1.2, safeH2 * 0.34) + 20;
      else by2 = pp2.y + Math.min(Math.max(28, 0.11 * pp2.u), safeH2 * 0.36);
      by2 = clamp(by2, TOP_IN + 28, H - BOT_IN - 28);
      var al2 = L2 * (0.72 + 0.28 * pp2.near);
      var mainSize = fs + 4, subSize = ss + 1;
      ctx.strokeStyle = rgba(toneRGB("bright"), 0.35 * al2); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pp2.x, pp2.y + (state.origin === 0 ? SUN_R * pp2.u * 1.05 : 8)); ctx.lineTo(pp2.x, by2 - mainSize * 0.75); ctx.stroke();
      label(o2.name, pp2.x, by2, "bright", al2, mainSize, { align: "center", font: labelFont(mainSize) });
      label(o2.sub, pp2.x, by2 + mainSize * 0.85 + 7, "muted", al2 * 0.9, subSize, { align: "center", font: serifFont(subSize), ls: 0.2 });
    }
    // module labels ride on their process particles
    if (state.origin !== 0 && MOD_LABELS.length) {
      for (var mi = 0; mi < MOD_LABELS.length; mi++) {
        var ml = MOD_LABELS[mi], mpp = project(ml.p);
        drawParticleLabel(ml.text, ml.sub, mpp, ml.tone, ml.alpha);
      }
    }
    // SUN origin: labels ride on whatever particles of the active streams / flares are in view
    if (state.origin === 0 && L3 > 0.02) {
      var bestIbP = null, bestIbNear = -1;
      for (var bi2 = 0; bi2 < state.inbounds.length; bi2++) {
        var ib2 = state.inbounds[bi2];
        if (ib2.age < 0.25) continue;
        for (var ti2 = ib2.trail.length - 1; ti2 >= 0; ti2--) {
          var tip2 = project(ib2.trail[ti2]);
          if (!inSafe(tip2.x, tip2.y, 26)) continue;
          if (tip2.near > bestIbNear) { bestIbNear = tip2.near; bestIbP = tip2; }
          break;
        }
      }
      if (bestIbP) {
        var ibDef = INBOUND[state.inType];
        drawParticleLabel(ibDef.name, "inbound \u00b7 " + (ibDef.sub || ""), bestIbP, "bright", L3 * (0.7 + 0.3 * bestIbP.near) * 0.95);
      }
      for (var fti = 0; fti < state.flareTypes.length; fti++) {
        var ftype = state.flareTypes[fti], fbestP = null, fbestNear2 = -1;
        for (var fli = 0; fli < state.flares.length; fli++) {
          var flr = state.flares[fli];
          if (flr.type !== ftype) continue;
          var fg = flareGeom(flr, t);
          if (!fg || fg.alpha < 0.2) continue;
          for (var cvi = 0; cvi < fg.curves.length && !fbestP; cvi++) {
            var cpoints = fg.curves[cvi].pts;
            for (var cpi = cpoints.length - 1; cpi >= 0; cpi--) {
              var fpp = project(cpoints[cpi]);
              if (!inSafe(fpp.x, fpp.y, 26)) continue;
              if (fpp.near > fbestNear2) { fbestNear2 = fpp.near; fbestP = fpp; }
              break;
            }
          }
          if (fbestP && fbestNear2 > 0.6) break;
        }
        if (fbestP) {
          var fdef = FLARES[ftype];
          drawParticleLabel(fdef.name, "outbound \u00b7 " + fdef.sub, fbestP, "bright", L3 * (0.65 + 0.35 * fbestNear2) * 0.95);
        }
      }
    }
  }

  // ---------- main render ----------
  function drawSingle(t) {
    MOD_LABELS = [];
    for (var i = 0; i < state.dust.length; i++) {
      var d = state.dust[i], dp = project([d.x, d.y, d.z]);
      if (dp.x < -12 || dp.x > W + 12 || dp.y < -12 || dp.y > H + 12) continue;
      var tw = 0.55 + 0.45 * Math.sin(t * d.rate + d.phase);
      ctx.fillStyle = rgba(toneRGB(d.tone), (0.1 + 0.4 * dp.near) * tw * (palette.light ? 0.8 : 1));
      ctx.beginPath(); ctx.arc(dp.x, dp.y, Math.max(0.35, d.size * (0.65 + 0.55 * dp.near) * K), 0, TAU); ctx.fill();
    }
    ctx.globalCompositeOperation = palette.light ? "source-over" : "lighter";
    drawQuarkSea(t);
    ctx.globalCompositeOperation = "source-over";
    var mf = mitmFrame(t);
    drawOrbits(false);
    ctx.globalCompositeOperation = palette.light ? "source-over" : "lighter";
    drawPairs(false, t);
    drawSystems(false, t);
    drawClient(t, false);
    drawFlares(false, t);
    drawInbounds(false, t);
    drawEvents(false, t, mf);
    ctx.globalCompositeOperation = "source-over";
    drawCore(t);
    drawOrbits(true);
    ctx.globalCompositeOperation = palette.light ? "source-over" : "lighter";
    drawPairs(true, t);
    drawSystems(true, t);
    drawClient(t, true);
    drawFlares(true, t);
    drawInbounds(true, t);
    drawEvents(true, t, mf);
    ctx.globalCompositeOperation = "source-over";
    drawSingleLabels(t);
  }
  function render() {
    if (!W || !H || !palette) return;
    var t = state.t;
    var reduced = isReduced();
    if (reduced) state.originBias = (state.origin === 0 || state.origin === 6) ? 1.0 : 1.18;
    updateDetail();
    if (!state.triWas && cam.zoomTarget < 0.46) { randomizeTriBase(); state.triWas = true; }
    else if (state.triWas && cam.zoomTarget > 0.6) state.triWas = false;
    if (reduced) state.focus = vscale(originWorld(state.origin, t), focusMix);
    var bob = reduced ? 0 : 0.03 * Math.sin(t * 0.083) + 0.02 * Math.sin(t * 0.029 + 1.2);
    view.yaw = cam.yaw;
    view.pitch = clamp(cam.pitch + bob, -0.5, 1.25);
    view.zoom = zoomView(cam.zoom) * (1 + (state.originBias - 1) * focusMix);
    view.focus = state.focus;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
    ALPHA_MUL = 1;
    if (TRI < 0.992) {
      ALPHA_MUL = 1 - TRI;
      drawSingle(t);
      ALPHA_MUL = 1;
    }
    if (TRI > 0.008) {
      ALPHA_MUL = TRI;
      drawTriView(t);
      ALPHA_MUL = 1;
    }
    var triFlag = TRI > 0.45 ? "1" : "0";
    if (frame.dataset.tri !== triFlag) frame.dataset.tri = triFlag;
    if (liveEl) {
      var pulse2 = 0.55 + 0.3 * Math.sin(t * 1.9 + Math.sin(t * 0.41) * 1.7) + Math.min(0.4, state.corePulse * 0.5);
      liveEl.style.setProperty("--live", clamp(pulse2, 0.2, 1).toFixed(3));
    }
  }

  // ---------- lifecycle ----------
  var rafId = 0, lastTs = 0, visible = true;
  function isReduced() {
    return !!(reducedQuery && reducedQuery.matches) || root.dataset.motion === "reduced" || root.dataset.motionEffective === "off";
  }
  function schedule() { if (!rafId) rafId = requestAnimationFrame(tick); }
  function tick(ts) {
    rafId = 0;
    if (!W) resize();
    if (!lastTs) lastTs = ts;
    var dt = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    if (!isReduced() && !document.hidden && visible) {
      step(dt); render(); state.frames++; schedule();
    } else render();
  }

  // ---------- input ----------
  var pointers = new Map(), drag = null, pinch = null;
  function pointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    if (pointers.size === 1) {
      drag = { id: e.pointerId, lx: e.clientX, ly: e.clientY, lt: performance.now(), t0: performance.now(), moved: 0, touch: e.pointerType === "touch", vx: 0, vy: 0 };
      cam.last = state.t;
    } else if (pointers.size === 2) {
      drag = null;
      var ps = Array.from(pointers.values());
      pinch = { d: Math.max(1, Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y)), z: cam.zoomTarget };
      cam.last = state.t;
    }
    canvas.style.cursor = "grabbing";
    if (e.pointerType === "mouse") e.preventDefault();
    if (!isReduced()) schedule();
  }
  function pointerMove(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2 && pinch) {
      var ps = Array.from(pointers.values());
      var d = Math.max(1, Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y));
      var nz = clamp(pinch.z * d / pinch.d, 0.32, 3.2);
      cam.zoomTarget = nz;
      if (isReduced()) cam.zoom = nz;
      cam.last = state.t;
      e.preventDefault();
      if (isReduced()) render(); else schedule();
      return;
    }
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.lx, dy = e.clientY - drag.ly;
    drag.lx = e.clientX; drag.ly = e.clientY;
    drag.moved += Math.abs(dx) + Math.abs(dy);
    if (dx === 0 && dy === 0) return;
    var now = performance.now();
    var dt = Math.max(0.008, (now - drag.lt) / 1000);
    drag.lt = now;
    cam.yaw -= dx * 0.006;
    if (!drag.touch) cam.pitch = clamp(cam.pitch + dy * 0.0052, -0.35, 1.1);
    drag.vx = -dx * 0.006 / dt;
    drag.vy = drag.touch ? 0 : dy * 0.0052 / dt;
    cam.last = state.t;
    if (e.pointerType === "mouse") e.preventDefault();
    if (isReduced()) render(); else schedule();
  }
  function pointerUp(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    if (drag && e.pointerId === drag.id) {
      var d = drag; drag = null;
      canvas.style.cursor = "grab";
      cam.last = state.t;
      cam.velYaw = clamp(d.vx, -2.2, 2.2);
      cam.velPitch = d.touch ? 0 : clamp(d.vy, -1.2, 1.2);
      if (d.moved < 9 && performance.now() - d.t0 < 450) {
        cam.velYaw = 0; cam.velPitch = 0;
        handleTap(e);
      }
    } else if (drag) {
      // pointer up during pinch
      drag = null;
      canvas.style.cursor = "grab";
    }
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0) { drag = null; canvas.style.cursor = "grab"; }
    if (isReduced()) render(); else schedule();
  }
  function pointerCancel(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (drag && drag.id === e.pointerId) drag = null;
    if (pointers.size < 2) pinch = null;
    canvas.style.cursor = "grab";
  }
  var originButtons = [];
  function updateOriginBar() {
    for (var i = 0; i < originButtons.length; i++) {
      var on = parseInt(originButtons[i].getAttribute("data-origin"), 10) === state.origin;
      originButtons[i].classList.toggle("is-active", on);
      originButtons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }
  function setOrigin(idx, silent) {
    idx = clamp(Math.round(idx), 0, ORIGINS.length - 1);
    if (state.origin === idx) return;
    state.origin = idx;
    updateOriginBar();
    if (!silent) cam.last = state.t;
    if (isReduced()) render(); else schedule();
  }
  function initOriginUI() {
    var bar = frame.querySelector(".origin-bar");
    if (!bar) { updateOriginBar(); return; }
    originButtons = Array.prototype.slice.call(bar.querySelectorAll("button"));
    originButtons.forEach(function (b) {
      b.addEventListener("click", function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        var idx = parseInt(b.getAttribute("data-origin"), 10);
        if (!isNaN(idx)) setOrigin(idx, false);
        if (isReduced()) render(); else schedule();
        try { canvas.focus({ preventScroll: true }); } catch (err) {}
      });
    });
    updateOriginBar();
  }
  function handleTap(e) {
    if (inTriView()) { triggerMitm(); return; }
    var rect = canvas.getBoundingClientRect();
    var mx = e.clientX - rect.left, my = e.clientY - rect.top;
    var best = -1, bestD = 1e9;
    for (var i = 0; i < ORIGINS.length; i++) {
      var wp = originWorld(i, state.t);
      var p = project(wp);
      var rad = i === 0 ? Math.max(28, SUN_R * p.u * 1.3) : 28;
      var d = Math.hypot(mx - p.x, my - p.y);
      if (d < rad && d < bestD) { bestD = d; best = i; }
    }
    if (best >= 0) setOrigin(best, false);
    else triggerMitm();
  }

  canvas.addEventListener("pointerdown", pointerDown);
  canvas.addEventListener("pointermove", pointerMove);
  canvas.addEventListener("pointerup", pointerUp);
  canvas.addEventListener("pointercancel", pointerCancel);
  canvas.addEventListener("wheel", function (e) {
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    var nz = clamp(cam.zoomTarget * Math.exp(-e.deltaY * 0.0022), 0.32, 3.2);
    cam.zoomTarget = nz;
    if (isReduced()) cam.zoom = nz;
    cam.last = state.t;
    if (isReduced()) render(); else schedule();
  }, { passive: false });
  canvas.addEventListener("keydown", function (e) {
    var handled = true;
    if (e.key === "ArrowLeft") cam.yaw += 0.16;
    else if (e.key === "ArrowRight") cam.yaw -= 0.16;
    else if (e.key === "ArrowUp") cam.pitch = clamp(cam.pitch - 0.1, -0.35, 1.1);
    else if (e.key === "ArrowDown") cam.pitch = clamp(cam.pitch + 0.1, -0.35, 1.1);
    else if (e.key === "+" || e.key === "=") { cam.zoomTarget = clamp(cam.zoomTarget * 1.18, 0.32, 3.2); if (isReduced()) cam.zoom = cam.zoomTarget; }
    else if (e.key === "-" || e.key === "_") { cam.zoomTarget = clamp(cam.zoomTarget / 1.18, 0.32, 3.2); if (isReduced()) cam.zoom = cam.zoomTarget; }
    else if (e.key === "0") { cam.zoomTarget = mode.zoom0; if (isReduced()) cam.zoom = mode.zoom0; }
    else if (e.key >= "1" && e.key <= "7") { setOrigin(parseInt(e.key, 10) - 1, true); }
    else if (e.key === " " || e.key === "Enter") triggerMitm();
    else handled = false;
    if (!handled) return;
    e.preventDefault();
    cam.last = state.t;
    if (isReduced()) render(); else schedule();
  });

  // ---------- init ----------
  palette = readPalette();
  buildWorld();
  state.inType = Math.floor(Math.random() * INBOUND.length);
  var deck = [0, 1, 2, 3, 4, 5];
  for (var sh = deck.length - 1; sh > 0; sh--) { var sw = Math.floor(Math.random() * (sh + 1)); var tmp = deck[sh]; deck[sh] = deck[sw]; deck[sw] = tmp; }
  state.flareTypes = [deck[0], deck[1]];
  randomizeTriBase();
  spawnInbound(state.inType, 1.34, false);
  spawnInbound(state.inType, 0, true);
  for (var sf = 0; sf < 16; sf++) spawnTriFlow(sf % 2, rand(0, 0.95));
  var pre = 0;
  while (pre < 170) { step(0.016); pre++; }
  var spread = [0.5, 1.78, 3.02, 4.26, 5.5];
  for (var spi = 0; spi < SYSTEMS.length; spi++) SYSTEMS[spi].phase = spread[spi] - SYSTEMS[spi].speed * state.t;
  cam.yaw = mode.yaw0; cam.pitch = mode.pitch0; cam.velYaw = 0; cam.velPitch = 0; cam.last = -10;
  cam.zoom = cam.zoomTarget = mode.zoom0;
  state.focus = [0, 0, 0];
  state.origin = 0;
  state.originBias = 1;
  state.nextOriginAt = state.t + 3.2;
  if (!state.events.length) spawnEvent(MITM_T[0] + 0.35);
  state.events.forEach(function (ev) { if (ev.age < 0.1) ev.age = 1.35; });
  var present = [false, false, false, false, false, false];
  for (var ffi = 0; ffi < state.flares.length; ffi++) present[state.flares[ffi].type] = true;
  for (var fti = 0; fti < state.flareTypes.length; fti++) {
    if (!present[state.flareTypes[fti]]) { spawnFlare(state.flareTypes[fti]); state.flares[state.flares.length - 1].age = 0.9; }
  }
  for (var bi = state.inbounds.length - 1; bi >= 0; bi--) if (state.inbounds[bi].type !== state.inType) state.inbounds.splice(bi, 1);
  var haveC = false, haveV = false;
  for (var bj = 0; bj < state.inbounds.length; bj++) { if (state.inbounds[bj].fromClient) haveC = true; else haveV = true; }
  if (!haveC) spawnInbound(state.inType, 0, true);
  if (!haveV) spawnInbound(state.inType, 1.25, false);
  resize();
  initOriginUI();
  render();
  state.frames = 1;
  canvas.dataset.ready = "true";
  if (!isReduced()) schedule();
  if (window.ResizeObserver) {
    new ResizeObserver(function () { resize(); render(); if (!isReduced()) schedule(); }).observe(frame);
  } else window.addEventListener("resize", function () { resize(); render(); });
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) { lastTs = 0; if (!isReduced()) schedule(); }
    }, { threshold: 0.04 }).observe(frame);
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden) { lastTs = 0; if (!isReduced()) schedule(); } });
  if (window.MutationObserver) {
    new MutationObserver(function () {
      palette = readPalette(); lastTs = 0;
      if (isReduced()) render(); else schedule();
    }).observe(root, { attributes: true, attributeFilter: ["data-theme", "data-tone", "data-motion", "data-motion-effective", "class", "style"] });
  }
  if (reducedQuery) {
    var onReduced = function () { lastTs = 0; if (isReduced()) render(); else schedule(); };
    if (reducedQuery.addEventListener) reducedQuery.addEventListener("change", onReduced);
    else if (reducedQuery.addListener) reducedQuery.addListener(onReduced);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { resize(); render(); });
  window.__northHero = {
    version: VER,
    getState: function () {
      return { version: VER, frames: state.frames, zoom: cam.zoom, zoomTarget: cam.zoomTarget, yaw: cam.yaw, pitch: cam.pitch,
        origin: state.origin, inType: state.inType, flareTypes: state.flareTypes.slice(), inbound: state.inbounds.length,
        inboundClient: state.inbounds.filter(function (x) { return x.fromClient; }).length,
        inboundVoid: state.inbounds.filter(function (x) { return !x.fromClient; }).length,
        flares: state.flares.length, events: state.events.length, flows: state.flows.length, captured: state.captured.slice(),
        tri: TRI, L0: L0, L1: L1, L2: L2, L3: L3, reduced: isReduced(), width: W, height: H };
    },
    triggerMitm: triggerMitm,
    getPalette: function () { return palette ? { light: palette.light, gold: palette.gold, bright: palette.bright, muted: palette.muted, fg: palette.fg, bg: palette.bg } : null; },
    originPoints: function () {
      var points = [];
      for (var oi = 0; oi < ORIGINS.length; oi++) {
        var pp = project(originWorld(oi, state.t));
        points.push({ origin: oi, x: pp.x, y: pp.y });
      }
      return points;
    },
    triggerModule: function (key) { if (!state.modEvents[key]) return; var dur = key === "script" ? 5.6 : key === "rules" ? 5.0 : key === "dns" ? 4.6 : 4.4; state.modEvents[key].push({ age: 0, dur: dur, seed: rand(0, TAU), pick: Math.floor(Math.random() * 3) }); },
    getMods: function () { var o = {}; Object.keys(state.modEvents).forEach(function (k) { o[k] = state.modEvents[k].map(function (e) { return { age: e.age, dur: e.dur, p: e.age / e.dur }; }); }); return o; },
    getTri: function () { var n = triNodes(state.t); return { client: n.client, node: n.node, target: n.target, centroid: [(n.client[0]+n.node[0]+n.target[0])/3, (n.client[1]+n.node[1]+n.target[1])/3, (n.client[2]+n.node[2]+n.target[2])/3], base: state.triBase }; },
    setOrigin: function (idx) { setOrigin(idx, true); },
    resize: function () { resize(); render(); }
  };
})();
