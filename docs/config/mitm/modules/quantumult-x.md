---
description: "Concord MITM Quantumult X 片段：过滤规则、重写与任务行形。"
---

# <span class="concord-new-title">Quantumult X 片段</span> <span class="concord-new-badge">✦ Concord 新增</span> {#quantumult-x}

读 `[rewrite_local]`、`[filter_local]`、`[task_local]`，
以及第一个段之前的裸行。三个段内逐行按行形识别，不按段名分工；
段外的裸行只在第一个段之前读。`[rewrite_remote]`、`[filter_remote]`、
`[server_remote]` 的行不生效；`[server_local]`、`[policy]` 不生效，
`[http_backend]` 不生效。`[mitm]` 段同 Surge 的 `[MITM]`。

每行按以下行形识别：

- ***MITM 键*** `hostname = …`、`skip_validating_cert = true`、
  `skip_src_ip = <IP>[,…]`。`skip_src_ip` 的每项按排除的
  `client-source-address` 读；`skip_validating_cert` 只免校验
  本片段 `hostname` 命中的主机，`*` 条目不计入。
  `skip_dst_ip` 不生效，`p12`、`passphrase` 由宿主管理不读。
  裸行只认这六个键；`hostname-disabled`、`h2` 等键写在 `[mitm]` 段内才读。
- ***过滤规则*** `<类型>,<载荷>,<策略>[,选项…]`。类型读 `host`、
  `host-suffix`、`host-keyword`、`host-wildcard`、`ip-cidr`、`ip6-cidr`、
  `geoip`、`ip-asn`、`user-agent`，对应 Surge 的 `DOMAIN` 等类型；
  `final` 不生效。策略 `proxy` 按 `PROXY` 读，其余同 Surge 的 `[Rule]`。
  选项 `force-cellular`、`multi-interface`、`multi-interface-balance`、
  `via-interface` 丢弃，其余选项同 `[Rule]`。
- ***重写*** `<URL 正则> url <类型> …`，或
  `<URL 正则> <请求头正则> url-and-header <类型> …`
  （头部正则可含空格，URL 正则不含空格）。类型读：
  `reject`、`reject-200`、`reject-img`、`reject-dict`、`reject-array`（无参数）；
  `302`、`307`（后跟一个目标）；
  `request-header`、`response-header`、`request-body`、`response-body`
  （形如 `<正则> <类型> <替换>`，类型在两值之间再写一次，两值可含空格）；
  `jsonjq-request-body`、`jsonjq-response-body`（后跟 jq 表达式）；
  `echo-response`（形如
  `<Content-Type>[\r\n<名>: <值>…] echo-response <文件>`，
  以该文件为正文应答）；`script-request-header`、`script-request-body`、
  `script-response-header`、`script-response-body`、`script-echo-response`、
  `script-analyze-echo-response`（后跟脚本路径，取首个字段；
  带 `body` 的等完整正文，`echo` 两类按请求脚本读）。
- ***任务*** `<cron 表达式> <脚本>[,tag=<名>][,enabled=false][,img-url=<URL>]`，
  cron 表达式为五或六段，脚本须含 `.js` 或 `://` 才按任务识别；
  或 `event-network <脚本>[,参数…]`（网络变化事件）、
  `event-interaction <脚本>[,参数…]`（手动运行）。
  其他 `event-…` 不生效。`enabled=false` 不生效，
  `require-devices` 使该行不生效，`img-url` 与未列出的参数忽略。
  任务超时按 60 秒。

```text
hostname = *.example.com
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

不读的段与键同 Surge；未列出的段不生效，
`[rewrite_local]` 等段内识别不了的行不生效。
