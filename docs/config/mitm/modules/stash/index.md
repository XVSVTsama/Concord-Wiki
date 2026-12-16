---
description: "Concord MITM Stash 覆写（.stoverride）：顶层键、arguments、http、cron、rules、dns 与 hosts 说明。"
---

# <span class="concord-new-title">Stash 覆写</span> <span class="concord-new-badge">✦ Concord 新增</span> {#stash}

## <span class="concord-new-title">YAML 文档</span> {#yaml-document}

```yaml
name: Example
```

Stash 覆写是 YAML 文档。同一份 YAML 可含下文各顶层键。

## <span class="concord-new-title">`arguments` 参数声明</span> {#arguments-declaration}

```yaml
arguments:
  region:
    type: select
```

同一份 YAML 可含 `arguments` 参数声明。参数值在启用时选定。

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

### <span class="concord-new-title">`region`</span> {#example-region}

```yaml
arguments:
  region:
    type: select
    default: HK
    options: [HK, JP]
```

上例含 `select` 参数 `region`。其 `default` 为 `HK`。

### <span class="concord-new-title">`*.example.com`</span> {#example-mitm-host}

```yaml
http:
  mitm:
    - "*.example.com"
```

上例的 `mitm` 主机为 `*.example.com`。

### <span class="concord-new-title">`reject`</span> {#example-reject}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

上例的 `url-rewrite` 为 `reject`。

### <span class="concord-new-title">`clean`</span> {#example-clean}

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
script-providers:
  clean:
    url: https://cdn.test/clean.js
```

`clean` 脚本挂在 API 响应上。其 `require-body` 为 `true`，脚本本体由 `script-providers.clean.url` 给出。

### <span class="concord-new-title">`REJECT` 规则</span> {#example-reject-rule}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

上例含一条 `REJECT` 规则。

## <span class="concord-new-title">生效形态</span> {#effective-form}

```yaml
http:
rules:
dns:
hosts:
```

无段头行的文件，顶层含有 `http`、`script-providers`、`cron`、`rules`、`tiles`、`dns`、`hosts` 之一时，生效为 Stash 覆写。

## <span class="concord-new-field">顶层键</span> {#top-level}

```yaml
arguments:
http:
cron:
rule-providers:
script-providers:
dns:
hosts:
```

以上各键是映射。

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

`rules` 是列表。各键默认为空。

## <span class="concord-new-title">覆写参数</span> {#arguments}

`arguments` 含参数声明、YAML 锚点与合并键。[覆写参数](arguments.md)

## <span class="concord-new-title">HTTP 引擎</span> {#http}

`http` 含主机、重写、mock 与脚本。[HTTP 引擎](http.md)

## <span class="concord-new-title">定时任务与管理脚本</span> {#cron}

`cron` 含定时脚本；[`script-providers`](cron.md#script-providers) 含脚本来源。
[定时任务与管理脚本](cron.md)

## <span class="concord-new-title">规则与规则集</span> {#rules}

`rules` 含规则行；[`rule-providers`](rules.md#rule-providers) 含规则集声明。
[规则与规则集](rules.md)

## <span class="concord-new-title">DNS 服务与 Hosts</span> {#dns}

`dns` 含 DNS 列表；[`hosts`](dns.md#hosts) 含域名解析。[DNS 服务与 Hosts](dns.md)
