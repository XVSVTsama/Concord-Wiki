---
description: "Concord MITM 模块：Surge、Loon、Quantumult X 与 Stash 格式的识别。"
---

# <span class="concord-new-field">`.sgmodule` / `[Rewrite]` / `[rewrite_local]` / `.stoverride`</span> <span class="concord-new-badge">✦ Concord 新增</span> {#recognition}

### <span class="concord-new-field">Stash</span> {#recognition-stash}

没有形如 `[…]` 的行、能按 YAML 读，且顶层含以下任一键：`http`、`script-providers`、`cron`、`rules`、`tiles`、`dns`、`hosts`

### <span class="concord-new-field">Loon</span> {#recognition-loon}

出现以下任一段：`[Rewrite]`、`[Argument]`、`[Remote Rule]`、`[Plugin]`

### <span class="concord-new-field">Quantumult X</span> {#recognition-quantumult-x}

出现以下任一段：`[rewrite_local]`、`[filter_local]`、`[task_local]`、`[rewrite_remote]`、`[filter_remote]`、`[server_remote]`。或第一个段之前有可识别的 Quantumult X 裸行。

### <span class="concord-new-field">Surge</span> {#recognition-surge}

其余段式文本的缺省。

### <span class="concord-new-field">跨格式的段</span> {#recognition-cross-format}

Surge 的段在 Loon 插件里同样生效。`[MITM]` 在 Quantumult X 片段里同样生效。
