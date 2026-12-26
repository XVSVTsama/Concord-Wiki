---
description: "Concord MITM 模块：Surge、Loon、Quantumult X 与 Stash 格式的识别。"
---

# 格式识别 {#recognition}

### Stash {#recognition-stash}

文本中没有任何形如 `[…]` 的段头，能够按 YAML 解析，并且顶层至少包含 `http`、`script-providers`、`cron`、`rules`、`tiles`、`dns`、`hosts` 中的任意一个键。

### Loon {#recognition-loon}

文本中出现 `[Rewrite]`、`[Argument]`、`[Remote Rule]`、`[Plugin]` 中的任意一个分段（段名大小写不敏感）。

### Quantumult X {#recognition-quantumult-x}

文本中包含 `[rewrite_local]`、`[filter_local]`、`[task_local]`、`[rewrite_remote]`、`[filter_remote]`、`[server_remote]` 之一；或者在第一个分段出现之前就有能被识别为 Quantumult X 的裸行。

### Surge {#recognition-surge}

不满足上述条件的分段文本默认按 Surge 格式处理。

### 跨格式的段 {#recognition-cross-format}

格式识别不会阻止通用段生效：Surge 风格的分段在 Loon 插件中同样会被读取，`[MITM]` 段在 Quantumult X 片段里也会生效。
