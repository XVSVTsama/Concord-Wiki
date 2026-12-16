---
hide:
  - navigation
  - toc
description: "Concord 内核非官方配置文档：配置、MITM、Mesh 与 API。"
---

# Concord 非官方文档

<div id="proj-hero-slot"></div>

!!! warning "非官方声明"
    本站为**第三方非官方文档**，与 [concord-net/concord](https://github.com/concord-net/concord) 官方项目无隶属关系，未经其背书。内容可能滞后或有误；字段与行为以官方仓库与源码为准。

Concord 是 Rust 编写的代理内核，读取 Clash 格式配置。

本站记录其配置字段与行为。

## 如何阅读本站 {#how-to-read}

<span class="concord-new-badge">✦ Concord 新增</span>：相对 mihomo 全新增加。

<span class="concord-new-badge">✦ Concord 架构</span>：对应概念的架构性重做。

<span class="concord-new-badge">✦ Concord 引入</span>：mihomo 没有的既有概念。

紫色标题：Concord 独有，或语义、行为差异足够大。

<div class="grid cards" markdown>

-   :material-cog:{ .lg .middle } __配置__

    ---

    全局、DNS、入站、出站代理、代理组与路由规则；手册含完整示例。

    [:octicons-arrow-right-24: 查看配置](config/index.md) · [完整示例](handbook/example.md)

-   :material-shield-lock:{ .lg .middle } __MITM__ <span class="concord-new-badge">✦ Concord 新增</span>

    ---

    HTTPS 拦截、重写、脚本与模块兼容。

    [:octicons-arrow-right-24: 查看 MITM](config/mitm/index.md)

-   :material-lan:{ .lg .middle } __Mesh__ <span class="concord-new-badge">✦ Concord 架构</span>

    ---

    整机加入 tailnet 并接管路由。

    [:octicons-arrow-right-24: 查看 Mesh](config/mesh/index.md)

-   :material-api:{ .lg .middle } __控制 API__

    ---

    JSON-RPC 2.0 与 Clash REST API。

    [:octicons-arrow-right-24: 查看 API](api/index.md)

-   :material-book-open-variant:{ .lg .middle } __如何阅读本站__

    ---

    新增、架构与引入三类标记。

    [:octicons-arrow-right-24: 阅读说明](#how-to-read)

</div>
