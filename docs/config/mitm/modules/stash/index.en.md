---
description: "Concord MITM Stash overrides (.stoverride): top-level keys, arguments, http, cron, rules, dns and hosts."
---

# <span class="concord-new-title">Stash overrides</span> <span class="concord-new-badge">✦ New in Concord</span> {#stash}

## <span class="concord-new-title">YAML document</span> {#yaml-document}

```yaml
name: Example
```

A Stash override is a YAML document. One YAML document can contain the top-level keys below.

## <span class="concord-new-title">`arguments` declarations</span> {#arguments-declaration}

```yaml
arguments:
  region:
    type: select
```

One YAML document can contain `arguments` declarations. Argument values are chosen when the override is enabled.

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

The example contains a `select` argument `region`. Its `default` is `HK`.

### <span class="concord-new-title">`*.example.com`</span> {#example-mitm-host}

```yaml
http:
  mitm:
    - "*.example.com"
```

The example's `mitm` host is `*.example.com`.

### <span class="concord-new-title">`reject`</span> {#example-reject}

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
```

The example's `url-rewrite` is a `reject`.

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

The `clean` script is attached to API responses. It has `require-body: true`, and the script itself is given by `script-providers.clean.url`.

### <span class="concord-new-title">`REJECT` rule</span> {#example-reject-rule}

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

The example contains one `REJECT` rule.

## <span class="concord-new-title">Effective form</span> {#effective-form}

```yaml
http:
rules:
dns:
hosts:
```

A file with no section-header lines whose top level contains one of `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`, `hosts` takes effect as a Stash override.

## <span class="concord-new-field">Top-level keys</span> {#top-level}

```yaml
arguments:
http:
cron:
rule-providers:
script-providers:
dns:
hosts:
```

The keys above are mappings.

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
```

`rules` is a list. Each key is empty by default.

## <span class="concord-new-title">Override parameters</span> {#arguments}

`arguments` contains argument declarations, YAML anchors and
merge keys. [Override parameters](arguments.md)

## <span class="concord-new-title">HTTP engine</span> {#http}

`http` contains hosts, rewrites, mocks and scripts.
[HTTP engine](http.md)

## <span class="concord-new-title">Scheduled tasks and script management</span> {#cron}

`cron` contains scheduled scripts; [`script-providers`](cron.md#script-providers) contains
script sources. [Scheduled tasks and script management](cron.md)

## <span class="concord-new-title">Rules and rule sets</span> {#rules}

`rules` contains rule lines; [`rule-providers`](rules.md#rule-providers) contains rule-set
declarations. [Rules and rule sets](rules.md)

## <span class="concord-new-title">DNS service and hosts</span> {#dns}

`dns` contains DNS lists; [`hosts`](dns.md#hosts) contains domain resolution.
[DNS service and hosts](dns.md)
