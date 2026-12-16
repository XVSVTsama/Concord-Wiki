---
description: "Concord MITM Quantumult X snippets: sections and bare lines, MITM keys, filter rules, rewrites and task line forms."
---

# <span class="concord-new-title">Quantumult X snippets</span> <span class="concord-new-badge">✦ New in Concord</span> {#quantumult-x}

A Quantumult X snippet is read line by line. Each line is recognized by
its form as one of four kinds — MITM key, filter rule, rewrite, or task —
not divided by the section it sits in.

```text
hostname = *.example.com
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

## Sections and bare lines {#sections}

Section names are case-insensitive.

| Section | How read | Notes |
|---|---|---|
| `[rewrite_local]`, `[filter_local]`, `[task_local]` | Each line by its form | The three sections do not divide the work: a filter rule may sit in `[rewrite_local]`, and so on. MITM key lines inside them do not take effect |
| Bare lines before the first section | Each line by its form | All four forms are recognized; MITM keys only the six below. Lines outside sections after the first section are not read |
| `[mitm]` | `key = value` per line | As Surge's `[MITM]`; keys in the next section |
| `[rewrite_remote]`, `[filter_remote]`, `[server_remote]` | Not read | Remote files are the host's business; the lines do not take effect |
| `[server_local]`, `[policy]` | Not read | Servers and policies are not changed by a snippet |
| `[http_backend]` | Not read | Does not take effect |

Other sections are read as in [Surge modules](surge.md);
unlisted sections do not take effect.
Unrecognizable lines inside a section do not take effect;
the rest are read as usual.

## MITM keys {#mitm-keys}

Bare lines recognize only six keys; the `[mitm]` section reads a few
more, in the second table. Key names are case-insensitive.

| Name | Values | Default | Notes |
|---|---|---|---|
| `hostname` | Comma-separated host list | Empty | Hosts to decrypt. Read both as a bare line and inside `[mitm]` |
| `skip_validating_cert` | `true` / other | Verify | With `true`, exempts from verification only hosts matched by this snippet's `hostname`; `*` entries do not count. Other values do not take effect |
| `skip_src_ip` | Comma-separated IP list | Empty | Each entry is read as an excluded `client-source-address`: clients from these sources are not decrypted |
| `skip_dst_ip` | — | — | Does not take effect |
| `p12` | — | — | The CA is managed by the host; not read |
| `passphrase` | — | — | The CA is managed by the host; not read |

```text
hostname = *.example.com, api.example.org
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

Keys read only inside the `[mitm]` section; as bare lines they do
not take effect:

| Name | Values | Default | Notes |
|---|---|---|---|
| `hostname-disabled` | Comma-separated host list | Empty | Entries removed from the merged `hostname` |
| `h2` | `true` / other | Off | With `true`, offers HTTP/2 to clients |
| `skip-server-cert-verify` | `true` / other | Verify | Same effect as `skip_validating_cert` |
| `client-source-address` | Comma-separated source list | Empty (all) | Decrypts only for clients from these sources; a `-` prefix excludes |
| `ca-p12`, `ca-passphrase`, `ca-keystore-name`, `keystore` | — | — | The CA is managed by the host; not read |

Unlisted keys inside `[mitm]` do not take effect.

## Filter rules {#filter}

One per line: `<type>,<payload>,<policy>[,options…]`.
Types are case-insensitive; the policy is required.

| Type | Surge type | Payload |
|---|---|---|
| `host` | `DOMAIN` | Domain |
| `host-suffix` | `DOMAIN-SUFFIX` | Domain suffix |
| `host-keyword` | `DOMAIN-KEYWORD` | Domain keyword |
| `host-wildcard` | `DOMAIN-WILDCARD` | Domain with `*` |
| `ip-cidr` | `IP-CIDR` | IPv4 CIDR |
| `ip6-cidr` | `IP-CIDR6` | IPv6 CIDR |
| `geoip` | `GEOIP` | Country code |
| `ip-asn` | `IP-ASN` | ASN |
| `user-agent` | `USER-AGENT` | User-Agent match string |
| `final` | — | Does not take effect: module rules go before the profile's, whose own rules carry the fallback |

The policy `proxy` is read as `PROXY`; other policies and options are
as in Surge's `[Rule]` (such as `reject`, `direct`, and names mapped
through `module-policy`).

These options pick an interface, which Concord's rules do not read;
they are discarded and the rule still takes effect:
`force-cellular`, `multi-interface`, `multi-interface-balance`,
`via-interface` (the `=<value>` form is discarded the same way).

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

## Rewrites {#rewrite}

Two line forms:

```text
<URL regex> url <type> …
<URL regex> <request-header regex> url-and-header <type> …
```

`url-and-header` additionally requires the request headers to match
the second regex; the header regex may contain spaces, the URL regex
does not. Types are case-insensitive.

| Type | Parameters | Notes |
|---|---|---|
| `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` | None | Answers with a rejection, in five shapes. With parameters the whole line does not take effect |
| `302`, `307` | One target | Redirects to the target. The target contains no spaces; a missing or extra target voids the line |
| `request-header`, `response-header` | `<regex> <type> <replacement>` | Regex-replaces in the request / response header text |
| `request-body`, `response-body` | `<regex> <type> <replacement>` | Regex-replaces in the request / response body |
| `jsonjq-request-body`, `jsonjq-response-body` | jq expression | Runs jq on the request / response body; the expression is required and may be quoted |
| `echo-response` | `<Content-Type>[\r\n<name>: <value>…] echo-response <file>` | Answers directly with that file as the body, status 200 |

For the four `request-header`-style types, the type is written again
between the regex and the replacement; both values may contain spaces.
`echo-response` is the same: the type is written again between the
response headers and the file; the first header segment is the
Content-Type, and each following segment, separated by a literal
`\r\n`, is `<name>: <value>`.

```text
^https://ads\.example\.com/ url reject-dict
^http://example\.com/ url 302 https://example.com/
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
^https://api\.example\.com/ping url text/plain\r\nX-From: snippet echo-response ping.txt
```

### Script rewrites {#rewrite-script}

The parameter is the script path; only the first field is taken and
anything after it is ignored. The script name is the path's file name.

| Type | Phase | Waits for the full body |
|---|---|---|
| `script-request-header` | Request | No |
| `script-request-body` | Request | Yes |
| `script-response-header` | Response | No |
| `script-response-body` | Response | Yes |
| `script-echo-response` | Request | No |
| `script-analyze-echo-response` | Request | Yes |

The two `echo` kinds are read as request scripts that produce
the response.

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

Unlisted rewrite types void the whole line.

## Tasks {#task}

Three line forms:

```text
<cron expression> <script>[,parameters…]
event-network <script>[,parameters…]
event-interaction <script>[,parameters…]
```

| Form | Notes |
|---|---|
| cron | The cron expression has five or six fields, and the script must contain `.js` or `://` to be recognized as a task; fields consist only of letters, digits, and `*?/,-#` |
| `event-network` | Runs when the network changes |
| `event-interaction` | Runs manually |
| Other `event-…` | Do not take effect |

Parameters after the script are comma-separated `name=value` pairs:

| Name | Values | Default | Notes |
|---|---|---|---|
| `tag` | Name | Script file name | The task's display name |
| `enabled` | `false` / other | Enabled | `enabled=false` voids the whole line |
| `require-devices` | Anything | — | Its presence voids the whole line |
| `img-url` | URL | — | Ignored |
| Unlisted parameters | — | — | Ignored |

Task timeouts are 60 seconds.

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily, img-url=https://cdn.test/daily.png
event-network https://cdn.test/on-network.js, tag=Network
```
