---
hide:
  - navigation
  - toc
description: "Unofficial configuration documentation for the Concord core: configuration, MITM, Mesh and API."
---

# Concord Unofficial Documentation

<div id="proj-hero-slot"></div>

!!! warning "Unofficial notice"
    This is **third-party unofficial documentation**, not affiliated with or endorsed by the official [concord-net/concord](https://github.com/concord-net/concord) project. The content may lag behind or contain errors; for fields and behaviour, the official repository and source code prevail.

Concord is a proxy core written in Rust. It reads Clash-format configuration.

This site records its configuration fields and behaviour.

## How to read this site {#how-to-read}

<span class="concord-new-badge">✦ New in Concord</span>: entirely new relative to mihomo.

<span class="concord-new-badge">✦ Concord Architecture</span>: an architectural rework of a corresponding concept.

<span class="concord-new-badge">✦ Introduced in Concord</span>: an existing concept that mihomo does not have.

Purple titles: unique to Concord, or different enough in semantics or behaviour.

<div class="grid cards" markdown>

-   :material-cog:{ .lg .middle } __Configuration__

    ---

    General settings, DNS, inbound, outbound proxies, proxy groups and routing rules; the handbook covers a complete example.

    [:octicons-arrow-right-24: View configuration](config/index.md) · [Complete example](handbook/example.md)

-   :material-shield-lock:{ .lg .middle } __MITM__ <span class="concord-new-badge">✦ New in Concord</span>

    ---

    HTTPS interception, rewriting, scripts and module compatibility.

    [:octicons-arrow-right-24: View MITM](config/mitm/index.md)

-   :material-lan:{ .lg .middle } __Mesh__ <span class="concord-new-badge">✦ Concord Architecture</span>

    ---

    The whole machine joins the tailnet and takes over routing.

    [:octicons-arrow-right-24: View Mesh](config/mesh/index.md)

-   :material-api:{ .lg .middle } __Control API__

    ---

    JSON-RPC 2.0 and the Clash REST API.

    [:octicons-arrow-right-24: View API](api/index.md)

-   :material-book-open-variant:{ .lg .middle } __How to read this site__

    ---

    The new, architecture and introduced markers.

    [:octicons-arrow-right-24: Read the explanation](#how-to-read)

</div>
