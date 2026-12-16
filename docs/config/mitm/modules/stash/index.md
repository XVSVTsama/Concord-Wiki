---
description: "Concord MITM Stash 覆写（.stoverride）：顶层键、arguments、http、cron、rules、dns 与 hosts 说明。"
---

# <span class="concord-new-title">Stash 覆写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#stash}

Stash 覆写是 YAML 文档。同一份 YAML 可含要解密的主机、URL 与
头部/正文重写、脚本、规则、DNS 与 hosts，并可含 `arguments`
参数声明；参数值在启用时选定。

```yaml
name: Example
arguments:
  region:
    type: select
    default: HK
    options: [HK, JP]
http:
  mitm:
    - "*.example.com"
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
script-providers:
  clean:
    url: https://cdn.test/clean.js
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

上例含 `select` 参数 `region`（`default` 为 `HK`）、`mitm`
主机 `*.example.com`、`url-rewrite` 的 `reject`、挂在 API
响应上的 `clean` 脚本与一条 `REJECT` 规则。`clean` 的
`require-body` 为 `true`，脚本本体由
`script-providers.clean.url` 给出。

无段头行、顶层含有 `http`、`script-providers`、`cron`、
`rules`、`tiles`、`dns`、`hosts` 之一的文件，生效为
Stash 覆写。

## <span class="concord-new-field">顶层键</span> {#top-level}

| 名称 | 类型 | 默认 | 说明 |
|---|---|---|---|
| `arguments` | 映射 | 空 | 参数声明，见 [覆写参数](arguments.md#arguments) |
| `http` | 映射 | 空 | 主机、重写、mock 与脚本，见 [HTTP 引擎](http.md#http) |
| `cron` | 映射 | 空 | 定时脚本，见 [定时任务与管理脚本](cron.md#cron) |
| `rules` | 列表 | 空 | 规则行，见 [规则与规则集](rules.md#rules) |
| `rule-providers` | 映射 | 空 | 规则集声明，见 [规则与规则集](rules.md#rule-providers) |
| `script-providers` | 映射 | 空 | 脚本来源，见 [定时任务与管理脚本](cron.md#script-providers) |
| `dns` | 映射 | 空 | DNS 列表，见 [DNS 服务与 Hosts](dns.md#dns) |
| `hosts` | 映射 | 空 | 域名解析，见 [DNS 服务与 Hosts](dns.md#hosts) |

## <span class="concord-new-title">覆写参数</span> {#arguments}

`arguments` 含参数声明、YAML 锚点与合并键。[覆写参数](arguments.md)

## <span class="concord-new-title">HTTP 引擎</span> {#http}

`http` 含主机、重写、mock 与脚本。[HTTP 引擎](http.md)

## <span class="concord-new-title">定时任务与管理脚本</span> {#cron}

`cron` 含定时脚本；`script-providers` 含脚本来源。
[定时任务与管理脚本](cron.md)

## <span class="concord-new-title">规则与规则集</span> {#rules}

`rules` 含规则行；`rule-providers` 含规则集声明。
[规则与规则集](rules.md)

## <span class="concord-new-title">DNS 服务与 Hosts</span> {#dns}

`dns` 含 DNS 列表；`hosts` 含域名解析。[DNS 服务与 Hosts](dns.md)
