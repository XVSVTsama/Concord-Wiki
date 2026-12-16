---
description: "Concord MITM Stash overrides (.stoverride): top-level keys, arguments, http, cron, rules, dns and hosts."
---

# <span class="concord-new-title">Stash overrides (.stoverride)</span> <span class="concord-new-badge">✦ New in Concord</span> {#stash}

A Stash override is a YAML document. One YAML document can
contain hosts to decrypt, URL and header/body rewrites, scripts,
rules, DNS and hosts, and can contain `arguments` declarations;
argument values are chosen when the override is enabled.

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

The example contains a `select` argument `region` (with
`default` `HK`), the `mitm` host `*.example.com`, a
`url-rewrite` `reject`, the `clean` script attached to API
responses, and one `REJECT` rule. `clean` has
`require-body: true`, and the script itself is given by
`script-providers.clean.url`.

A file with no section-header lines whose top level contains
one of `http`, `script-providers`, `cron`, `rules`, `tiles`,
`dns`, `hosts` takes effect as a Stash override.

## Top-level keys {#top-level}

| Name | Type | Default | Notes |
|---|---|---|---|
| `arguments` | Mapping | Empty | Argument declarations; see [`arguments`](#arguments) |
| `http` | Mapping | Empty | Hosts, rewrites, mocks and scripts; see [`http`](#http) |
| `cron` | Mapping | Empty | Scheduled scripts; see [`cron`](#cron) |
| `rules` | List | Empty | Rule lines; see [`rules`](#rules) |
| `rule-providers` | Mapping | Empty | Rule-set declarations; see [`rule-providers`](#rule-providers) |
| `script-providers` | Mapping | Empty | Script sources; see [`script-providers`](#script-providers) |
| `dns` | Mapping | Empty | DNS lists; see [`dns`](#dns) |
| `hosts` | Mapping | Empty | Domain resolution; see [`hosts`](#hosts) |

## arguments {#arguments}

`arguments` maps argument names to declarations; argument
values are chosen when the override is enabled:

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

The example contains the three `type` values `select`, `input`
and `switch`.

| Name | Values | Default | Notes |
|---|---|---|---|
| `type` | `input` / `select` / `switch` | `input` | Control form |
| `title` | String | Empty | Title |
| `description` | String | Empty | Description |
| `default` | Any scalar | Empty; `false` for `switch` | The default when no value is given |
| `options` | List | Empty | The `select` choices |
| `value-type` | `integer` | — | With `integer`, the argument value is a number |

- Each `options` entry is written as `{value, label}` or as a
  bare value; in `{value, label}`, `value` is the option value.
- When all options are integers, the argument value is a
  number.

### Filling ${args.<name>} {#args-fill}

The final content at an `${args.<name>}` reference is the
chosen value, or the declared `default` when no value is
chosen:

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      timeout: "${args.retries}"
      argument: "region=${args.region}"
```

| Form | Notes |
|---|---|
| The whole string is one reference, as in `timeout: "${args.retries}"` | The final value keeps the argument's type: a `switch` is a boolean, a number argument a number, the rest a string |
| A reference inside a string, as in `https://${args.region}.example.com/` | That place is the value as text |
| `${args.<name>\|json}` | That place is the value's JSON form |
| `$${args.<name>}` | The final content is literal text |
| An undeclared reference | The final content remains the reference text |

## YAML anchors and merge keys {#yaml-anchors}

The final content at an alias (`*name`) is the content at its
anchor (`&name`); a merge key (`<<`) brings the merged
mapping's keys into the current mapping:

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

The second entry above finally is `name: clean-copy`,
`type: response` and the anchored entry's `match`. A merge
key's value is a mapping or a list of mappings; a same-named
key finally has the explicitly written value, or, with a list
of mappings, the earlier mapping's value.

## http {#http}

Each key under `http` holds a list, one entry per item.

### mitm {#http-mitm}

Each entry is one host to decrypt. With no port, 443 is meant:

```yaml
http:
  mitm:
    - "*.example.com"
    - "api.example.org:8443"
```

| Form | Notes |
|---|---|
| `*.example.com` | No port means 443 |
| `*.example.com:*` | All ports |
| `*.example.com:8443` | Only that port |

### force-http-engine {#http-force-http-engine}

Each entry is one host, as in Surge `[General]`'s
`force-http-engine-hosts`. Matching plain HTTP goes through the
HTTP engine, and its TLS is not decrypted:

```yaml
http:
  force-http-engine:
    - "plain.example.net"
```

### url-rewrite {#http-url-rewrite}

The alias `rewrite` is the same as `url-rewrite`:

```yaml
http:
  url-rewrite:
    - ^https://ads\.example\.com/ - reject
    - ^http://example\.com/ https://example.com/ 302
```

Each entry is `<URL regex> [<replacement>] <type>`,
space-separated, with no spaces inside a part.

| Type | Replacement | Notes |
|---|---|---|
| `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` | Optional, or `-` | Answers with a rejection, in five shapes |
| `302`, `307` | Required | Redirects to the replacement target |
| `transparent`, `header` | Required | Rewrites the URL to the replacement and forwards |

### header-rewrite {#http-header-rewrite}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

Each entry is `<URL regex> <phase>-<action> <header name> [value]`,
with phase `request` or `response`.

| Action | Value | Notes |
|---|---|---|
| `add` | The remaining text to the end of the line, spaces allowed | Adds a header |
| `del` | None | Deletes the header |
| `replace` | The remaining text to the end of the line, spaces allowed | Replaces the header's value |
| `replace-regex` | `<regex> <replacement>` | Regex-replaces in the header's value; the replacement may contain spaces |

### body-rewrite {#http-body-rewrite}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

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
or `$.` prefix. The value written by `json-add` or
`json-replace` is the JSON value when written as JSON, and
that string otherwise.

### mock {#http-mock}

Each entry is a mapping:

```yaml
http:
  mock:
    - match: ^https://api\.example\.com/ping
      text: '{"ok":true}'
      headers:
        Content-Type: application/json
```

| Name | Type | Default | Notes |
|---|---|---|---|
| `match` | URL regex | Required | The requests matched |
| `text` | String | Empty | The response body |
| `base64` | String | — | The response body in base64 |
| `status-code` | Integer | `200` | The response status |
| `headers` | Mapping | Empty | Header names to values or value lists |

- The default `Content-Type` for `text` is
  `text/plain; charset=utf-8`; for `base64` it is
  `application/octet-stream`. If both are given, the body is
  the `base64` content; with neither, the body is empty.
- With a `Content-Type` entry in `headers`, the final
  `Content-Type` is its value.

### script {#http-script}

Each entry is a mapping, and `name` corresponds to the script
in the same-named [`script-providers`](#script-providers) entry:

```yaml
http:
  script:
    - match: ^https://api\.example\.com/
      name: clean
      type: response
      require-body: true
      timeout: 10
```

| Name | Type | Default | Notes |
|---|---|---|---|
| `name` | String | Required | The script name, also its `script-providers` key |
| `type` | `request` / `response` | Required | The phase |
| `match` | URL regex | Required | The requests matched |
| `require-body` | Boolean | `false` | With `true`, waits for the complete body |
| `binary-mode` | Boolean | `false` | With `true`, the body is handed to the script as bytes |
| `max-size` | Integer | `0` | Body size limit |
| `timeout` | Number (seconds) | Unset | Script timeout |
| `argument` | String | Empty | The argument handed to the script |

## cron {#cron}

Each `cron.script` entry is written as in
[`http.script`](#http-script), with a cron expression as the
trigger:

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

| Name | Notes |
|---|---|
| `cron` | The cron expression, required |

## script-providers {#script-providers}

`script-providers` gives each script's code by script name. The
key matches the `name` in `http.script` and `cron.script`:

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
```

| Name | Type | Default | Notes |
|---|---|---|---|
| `url` | String | — | The script URL |
| `path` | String | — | The script path |
| `payload` | String | — | The script's full text |

When all three are given, the effective script is the `url`
one; without `url` it is the `path` one; with neither `url`
nor `path` it is `payload`.

## rules {#rules}

Each `rules` entry is one rule line, with syntax as in Surge's
`[Rule]`. A rule set declared in `rule-providers` is referenced
as `RULE-SET,<name>,<policy>`:

```yaml
rules:
  - DOMAIN-SUFFIX,ads.example.com,REJECT
  - RULE-SET,extra,DIRECT
```

## rule-providers {#rule-providers}

`rule-providers` declares rule sets by name, for
[`rules`](#rules) to reference. A rule set's contents are
written inline or given by a URL:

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

| Name | Values | Default | Notes |
|---|---|---|---|
| `behavior` | `domain` / `ipcidr` / `classical` | Required | The shape of the contents |
| `format` | `yaml` / `text` / `mrs` | `yaml` | The content format |
| `type` | `inline` / `http` | `http` | The source |
| `payload` | List | — | The contents with `type: inline`; see below |
| `url` | String | — | Required with `type: http` or `type` omitted |
| `interval` | Integer (seconds) | — | The update interval |

With `type: inline`, each `payload` entry is, by `behavior`:

| `behavior` | Each entry |
|---|---|
| `domain` | One domain |
| `ipcidr` | One CIDR |
| `classical` | One policy-less rule |

## dns {#dns}

`dns` contains DNS servers, the fake-ip filter, and the server
for particular domains:

```yaml
dns:
  nameserver: #!append
    - 1.1.1.1
  fake-ip-filter:
    - "*.example.com"
  nameserver-policy:
    example.com: 8.8.8.8
```

| Name | Type | Default | Notes |
|---|---|---|---|
| `nameserver` | Server list or single value | Empty | DNS servers |
| `default-nameserver` | Server list or single value | Empty | Default DNS servers |
| `fake-ip-filter` | List or single value | Empty | The fake-ip filter list |
| `nameserver-policy` | Mapping | Empty | Domains to a server or server list |

Server forms are as in Surge's `[General]`: an IP (with optional
port, IPv6 in brackets), `system` / `syslib`, or a URL with
scheme `udp`, `tcp`, `tls`, `https`, `http`, `quic`, `system`,
`dhcp` or `rcode`.

The final order of the three list keys (`nameserver`,
`default-nameserver` and `fake-ip-filter`) is: by default this
list first and the profile's corresponding list after it; with
a `#!append` marker in a comment on the key's line, the
profile's list first and this list after it; with `#!replace`,
only this list remains. In the example above, `nameserver`
goes after the profile's `nameserver`.

## hosts {#hosts}

`hosts` maps domains to resolution targets, with one target or
a list of targets as the value:

```yaml
hosts:
  api.example.com: 203.0.113.10
  cdn.example.com:
    - 203.0.113.11
    - 203.0.113.12
  internal.example.com: server:1.1.1.1
```

| Value | Notes |
|---|---|
| An IP or alias domain, or a list of them | The domain resolves to these targets |
| `server:<DNS server>` | The domain's `nameserver-policy`; server forms as in `dns` |
| `script:<script name>` | Resolved by that `dns` script |
