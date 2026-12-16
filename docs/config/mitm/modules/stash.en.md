---
description: "Concord MITM Stash overrides (.stoverride): top-level keys, arguments, http, cron, rules, dns and hosts."
---

# <span class="concord-new-title">Stash overrides (.stoverride)</span> <span class="concord-new-badge">✦ New in Concord</span> {#stash}

A Stash override is a YAML document. With no section-header lines and
one of `http`, `script-providers`, `cron`, `rules`, `tiles`, `dns`,
`hosts` at the top level, it is read as a Stash override;
otherwise it is not read as this page describes.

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

## Top-level keys {#top-level}

| Name | Type | Default | Notes |
|---|---|---|---|
| `name` | String | Empty | Display name |
| `desc` | String | Empty | Display description |
| `icon` | String | Empty | Display icon |
| `category` | String | Empty | Display category |
| `author` | String | Empty | Display author |
| `homepage` | String | Empty | Display homepage |
| `openUrl`, `manual`, `date`, `version` | — | — | Not saved |
| `arguments-version` | — | — | No effect |
| `arguments` | Mapping | Empty | Argument declarations; see the next section |
| `http` | Mapping | Empty | Hosts, rewrites, mocks and scripts; see the `http` section |
| `cron` | Mapping | Empty | Scheduled scripts; see the `cron` section |
| `rules` | List | Empty | Rule lines; see the `rules` section |
| `rule-providers` | Mapping | Empty | Rule-set declarations; see the `rule-providers` section |
| `script-providers` | Mapping | Empty | Script sources; see the `script-providers` section |
| `dns` | Mapping | Empty | DNS lists; see the `dns` section |
| `hosts` | Mapping | Empty | Domain resolution; see the `hosts` section |
| `proxies`, `proxy-groups`, `proxy-providers` | — | — | Do not take effect: servers are not changed by an override |
| `tiles` | — | — | Does not take effect |
| Unlisted top-level keys | — | — | Do not take effect |

Display values are trimmed before saving, and empty values are not
saved; `${args.<name>}` references are not filled into display keys.

## arguments {#arguments}

`arguments` maps argument names to declarations.
Arguments whose declaration is not a mapping are skipped.

| Name | Values | Default | Notes |
|---|---|---|---|
| `type` | `input` / `select` / `switch` | `input` | Control form; other values or omission are read as `input` |
| `title` | String | Empty | Display name |
| `description` | String | Empty | Display description |
| `default` | Any scalar | Empty; `false` for `switch` | The value when the user gives none |
| `options` | List | Empty | The `select` choices; each entry is `{value, label}` or a bare value — only `value` is taken, `label` is not saved |
| `value-type` | `integer` | — | With `integer`, the argument is read as a number |

When all options are integers, the argument is also read as a number.
A `switch` without `default` defaults to `false`;
`input` and `select` without `default` default to empty.

```yaml
arguments:
  region:
    type: select
    title: Region
    default: HK
    options:
      - value: HK
        label: Hong Kong
      - JP
  retries:
    type: input
    value-type: integer
    default: 3
  verbose:
    type: switch
```

### Filling ${args.<name>} {#args-fill}

Except in display keys, `${args.<name>}` in all values is filled in
before reading, with the user's value or the declared default.
Mapping keys are not filled; references inside `arguments`
declarations do not take effect.

| Form | Notes |
|---|---|
| The whole string is one reference, as in `timeout: "${args.retries}"` | The argument's type is preserved: a `switch` fills a boolean, a number argument a number, the rest a string |
| A reference inside a string, as in `https://${args.region}.example.com/` | Filled as text |
| `${args.<name>\|json}` | Fills the value's JSON form |
| `$${args.<name>}` | Literal text, not filled |
| An undeclared reference | Kept as-is |

## YAML anchors and merge keys {#yaml-anchors}

Anchors (`&name`), aliases (`*name`), and merge keys (`<<`) are
expanded as YAML before reading. A merge key's value is a mapping or
a list of mappings; an explicitly written key wins over a merged one,
and in a list merge the earlier mapping wins.

```yaml
http:
  script:
    - &clean
      name: clean
      type: response
      match: ^https://api\.example\.com/
    - <<: *clean
      name: clean-copy
```

A reference to an undefined anchor, a duplicated explicit key, or a
merge value that is not a mapping makes the whole document not be
read as a Stash override.

## http {#http}

Each key under `http` holds a list, one entry per item.
Keys whose value is not a list do not take effect;
among them, `ca` and `ca-passphrase` are managed by the host and
are not read. Every entry of an unlisted list key does not take effect.

### mitm {#http-mitm}

Each entry is one host to decrypt.

| Form | Notes |
|---|---|
| `*.example.com` | No port means 443 |
| `*.example.com:*` | All ports |
| `*.example.com:8443` | Only that port |

### force-http-engine {#http-force-http-engine}

Each entry is one host, as in Surge `[General]`'s
`force-http-engine-hosts`: matching plain HTTP goes through the
HTTP engine, and its TLS is not decrypted.

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
  force-http-engine:
    - "plain.example.net"
```

### url-rewrite {#http-url-rewrite}

The alias `rewrite` does the same. Each entry is
`<URL regex> [<replacement>] <type>`, space-separated, no spaces
inside a part.

| Type | Replacement | Notes |
|---|---|---|
| `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` | Optional, or `-` | Answers with a rejection, in five shapes; a written replacement is discarded |
| `302`, `307` | Required | Redirects to the replacement target |
| `transparent`, `header` | Required | Rewrites the URL to the replacement and forwards |

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
```

Unlisted types void the whole entry.

### header-rewrite {#http-header-rewrite}

Each entry is `<URL regex> <phase>-<action> <header name> [value]`.
The phase is `request` or `response`.

| Action | Value | Notes |
|---|---|---|
| `add` | The remaining text to the end of the line, spaces allowed | Adds a header |
| `del` | None | Deletes the header |
| `replace` | The remaining text to the end of the line, spaces allowed | Replaces the header's value |
| `replace-regex` | `<regex> <replacement>` | Regex-replaces in the header's value; the replacement may contain spaces |

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

### body-rewrite {#http-body-rewrite}

Each entry is `<URL regex> <phase>-<action> …`, with phase
`request` or `response`.

| Action | Parameters | Notes |
|---|---|---|
| `replace-regex` | Regex and replacement in pairs | Regex-replaces in the body; neither part of a pair contains spaces |
| `jq` | jq expression | Runs jq on the body; the expression is the remaining text |
| `json-add` | Key paths and values in pairs | Writes only paths that are missing or `null` |
| `json-replace` | Key paths and values in pairs | Touches only paths that are neither `null` nor `false` |
| `json-del` | Key paths | Deletes only paths that are neither `null` nor `false` |

Key paths are as in Loon: `data.ads[0].id`, with an optional `$`
or `$.` prefix. `json-add` and `json-replace` values are read as
JSON, or as a string when they do not parse as JSON.

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

### mock {#http-mock}

Each entry is a mapping answering directly with local data.

| Name | Type | Default | Notes |
|---|---|---|---|
| `match` | URL regex | Required | The requests matched; without it the entry does not take effect |
| `text` | String | Empty | The response body; the default `Content-Type` is `text/plain; charset=utf-8` |
| `base64` | String | — | The response body in base64; if both are given, `base64` is taken, and the default `Content-Type` is `application/octet-stream`; undecodable base64 voids the entry |
| `status-code` | Integer | `200` | The response status; an invalid status code voids the entry |
| `headers` | Mapping | Empty | Header names to values or value lists; a same-named header overrides the default `Content-Type` |

With neither `text` nor `base64`, the body is empty.

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      headers:
        Content-Type: application/json
```

### script {#http-script}

Each entry is a mapping. The script itself is found by `name` in
`script-providers`; with no provider of that name, the entry does
not take effect.

| Name | Type | Default | Notes |
|---|---|---|---|
| `name` | String | Required | The script name, also its `script-providers` key |
| `type` | `request` / `response` | Required | The phase; other values void the entry |
| `match` | URL regex | Required | The requests matched; without it the entry does not take effect |
| `require-body` | Boolean | `false` | With `true`, waits for the complete body |
| `binary-mode` | Boolean | `false` | With `true`, the body is handed to the script as bytes |
| `max-size` | Integer | `0` | Body size limit; a non-integer reads as `0` |
| `timeout` | Number (seconds) | Unset | Script timeout; non-positive values are not read |
| `argument` | String | Empty | The argument handed to the script |

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
      timeout: 10
```

## cron {#cron}

`cron` reads only the `script` list; other keys do not take effect,
and a non-list `script` does not take effect.
Each entry is as in `http.script`, with three differences:

| Name | Notes |
|---|---|
| `cron` | The cron expression, required; without it the entry does not take effect |
| `type` | Not read |
| `match` | Not read |

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

## script-providers {#script-providers}

Sources by script name; the key matches the `name` in `http.script`
and `cron.script`.

| Name | Type | Default | Notes |
|---|---|---|---|
| `url` | String | — | The script URL |
| `path` | String | — | The script path; if both are given, `url` is taken |
| `payload` | String | — | The script's full text; read only when neither `url` nor `path` is given |
| `interval` and other unlisted keys | — | — | Not read |

## rules {#rules}

Each entry is one rule line, with syntax as in Surge's `[Rule]`.
A rule set declared in `rule-providers` is referenced as
`RULE-SET,<name>,<policy>`.

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

## rule-providers {#rule-providers}

Rule sets declared by name. An unreadable declaration voids the
whole rule set.

| Name | Values | Default | Notes |
|---|---|---|---|
| `behavior` | `domain` / `ipcidr` / `classical` | Required | The shape of the contents; other values do not take effect |
| `format` | `yaml` / `text` / `mrs` | `yaml` | The content format; `classical` cannot be paired with `mrs` |
| `type` | `inline` / `http` | `http` | The source; `file` and other types do not take effect |
| `payload` | List | — | The contents with `type: inline`; see below |
| `url` | String | — | Required with `type: http` or `type` omitted |
| `interval` | Integer (seconds) | — | The update interval |

With `type: inline`, each `payload` entry reads by `behavior`:

| `behavior` | Each entry |
|---|---|
| `domain` | One domain |
| `ipcidr` | One CIDR; one bad entry voids the whole rule set |
| `classical` | One policy-less rule |

```yaml
rule-providers:
  extra:
    behavior: domain
    type: inline
    payload:
      - ads.example.com
      - tracker.example.net
  remote:
    behavior: ipcidr
    format: mrs
    url: https://cdn.test/remote.mrs
    interval: 86400
```

## dns {#dns}

| Name | Type | Default | Notes |
|---|---|---|---|
| `nameserver` | Server list or single value | Empty | DNS servers |
| `default-nameserver` | Server list or single value | Empty | Default DNS servers |
| `fake-ip-filter` | List or single value | Empty | The fake-ip filter list |
| `nameserver-policy` | Mapping | Empty | Domains to a server or server list |
| Unlisted keys | — | — | Do not take effect |

Server forms are as in Surge's `[General]`: an IP (with optional
port, IPv6 in brackets), `system` / `syslib`, or a URL with scheme
`udp`, `tcp`, `tls`, `https`, `http`, `quic`, `system`, `dhcp`,
or `rcode`. One unreadable entry voids the whole key.

The three list keys go before the profile's corresponding list by
default. A `#!append` comment on the key's line puts them after it,
and `#!replace` replaces the profile's list:

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

## hosts {#hosts}

A mapping from domains to resolution targets.
The value is one target or a list of targets.

| Value | Notes |
|---|---|
| An IP or alias domain, or a list of them | The domain resolves to these targets |
| `server:<DNS server>` | The domain's `nameserver-policy`; server forms as in `dns` |
| `script:<script name>` | Resolved by that `dns` script |

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

An entry whose target cannot be read does not take effect;
the rest are read as usual.
