---
description: "Concord MITM Quantumult X snippets: sections and bare lines, MITM keys, filter rules, rewrites and task line forms."
---

# <span class="concord-new-title">Quantumult X snippets</span> <span class="concord-new-badge">✦ New in Concord</span> {#quantumult-x}

A Quantumult X snippet contains four line forms: decrypt hosts,
filter rules, rewrites, and scheduled tasks:

```text
hostname = *.example.com
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

- The first line is an **MITM key**: a host to decrypt.
- The second line is a **rewrite**: it replaces the ad endpoint's
  response with an empty JSON object.
- The third line is a **filter rule**: it rejects this domain suffix.
- The fourth line is a **task**: it runs a script every day at 9.

The effect of each of the four line forms does not change with the
section it sits in: a filter-rule line inside `[rewrite_local]`
still filters.

## Sections and bare lines {#sections}

Section names are case-insensitive.

| Position | Effect of the lines |
|---|---|
| `[rewrite_local]`, `[filter_local]`, `[task_local]` | Each line has the effect of its form |
| Bare lines before the first section | Each of the four forms has its own effect |
| `[mitm]` | MITM keys in `key = value` form have their effect |

- In the three `_local` sections, a filter-rule line in
  `[rewrite_local]` still filters, and likewise for the other
  forms. MITM key lines sit as bare lines or in the `[mitm]`
  section.
- Among bare lines before the first section, each of the four
  forms has its own effect; the MITM keys among them are in the
  next section.
- `[mitm]` has the same effect as Surge's `[MITM]`; its keys are
  in the next section.

Other sections have the same effect as in
[Surge modules](surge.md).

## MITM keys {#mitm-keys}

Key names are case-insensitive. The bare-line MITM keys are below;
`hostname` also takes effect inside the `[mitm]` section:

| Key | Values | Default |
|---|---|---|
| `hostname` | Comma-separated host list | Empty |
| `skip_validating_cert` | `true` / other | Verify |
| `skip_src_ip` | Comma-separated IP list | Empty |

```text
hostname = *.example.com, api.example.org
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

- `hostname` lists the hosts to decrypt.
- With `skip_validating_cert = true`, only hosts matched by this
  snippet's `hostname` are exempt from verification, and `*` entries
  do not count; any other value keeps verification on.
- Clients from the sources listed in `skip_src_ip` are not
  decrypted.

The keys below sit inside the `[mitm]` section:

| Key | Values | Default |
|---|---|---|
| `hostname-disabled` | Comma-separated host list | Empty |
| `h2` | `true` / other | Off |
| `skip-server-cert-verify` | `true` / other | Verify |
| `client-source-address` | Comma-separated source list | Empty (all) |

- The merged `hostname` does not contain the entries in
  `hostname-disabled`.
- With `h2 = true`, HTTP/2 is offered to clients.
- `skip-server-cert-verify` has the same effect as
  `skip_validating_cert`.
- `client-source-address` decrypts only for clients from these
  sources; a `-` prefix excludes.

## Filter rules {#filter}

A filter rule decides which policy a connection takes, by domain,
IP, and similar conditions. One per line:

```text
host-suffix, ads.example.com, reject
ip-cidr, 203.0.113.0/24, proxy, no-resolve
```

The full form is `<type>,<payload>,<policy>[,options…]`.
Types are case-insensitive; the policy is required.

| Type | Matches as Surge | Payload |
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

- Module rules go before the profile's rules.
- The policy `proxy` has the same effect as `PROXY`; other
  policies and options are as in Surge's `[Rule]` (such as
  `reject`, `direct`, and names mapped through
  `module-policy`).

## Rewrites {#rewrite}

A rewrite changes a request or response whose URL matches.
Two line forms:

```text
<URL regex> url <type> …
<URL regex> <request-header regex> url-and-header <type> …
```

`url-and-header` additionally requires the request headers to match
the second regex; the header regex may contain spaces, the URL regex
does not. Types are case-insensitive.

The lines below reject, redirect, change a response body, change a
response body with jq, and answer directly with a local file, in
that order:

```text
^https://ads\.example\.com/ url reject-dict
^http://example\.com/ url 302 https://example.com/
^https://api\.example\.com/ url response-body "ad":true response-body "ad":false
^https://api\.example\.com/ url jsonjq-response-body del(.ads)
^https://api\.example\.com/ping url text/plain\r\nX-From: snippet echo-response ping.txt
```

| Type | Parameters |
|---|---|
| `reject`, `reject-200`, `reject-img`, `reject-dict`, `reject-array` | None |
| `302`, `307` | One target |
| `request-header`, `response-header` | `<regex> <type> <replacement>` |
| `request-body`, `response-body` | `<regex> <type> <replacement>` |
| `jsonjq-request-body`, `jsonjq-response-body` | jq expression |
| `echo-response` | `<Content-Type>[\r\n<name>: <value>…] echo-response <file>` |

- The five `reject` kinds answer with a rejection, in five shapes.
- `302` and `307` redirect to the target, which contains no spaces.
- `request-header` and `response-header` regex-replace in the
  request / response header text; `request-body` and
  `response-body` regex-replace in the request / response body.
- `jsonjq-request-body` and `jsonjq-response-body` run jq on the
  request / response body; the expression is required and may be
  quoted.
- `echo-response` answers directly with that file as the body,
  status 200.

In the line form of the four `request-header`-style types, the
type appears again between the regex and the replacement; both
the regex and the replacement may contain spaces. In the
`echo-response` line form, the type appears again between the
response headers and the file; the first header segment is the
Content-Type, and each following segment, separated by a literal
`\r\n`, is `<name>: <value>`.

### Script rewrites {#rewrite-script}

The first field of the parameter is the script path; the script
name is the file-name part of the path.

```text
^https://api\.example\.com/ url script-response-body https://cdn.test/clean.js
```

| Type | Phase | Waits for the full body |
|---|---|---|
| `script-request-header` | Request | No |
| `script-request-body` | Request | Yes |
| `script-response-header` | Response | No |
| `script-response-body` | Response | Yes |
| `script-echo-response` | Request | No |
| `script-analyze-echo-response` | Request | Yes |

The two `echo` kinds run in the request phase, and the script
produces the response.

## Tasks {#task}

A task runs a script on a schedule, when the network changes, or
manually. Three line forms:

```text
<cron expression> <script>[,parameters…]
event-network <script>[,parameters…]
event-interaction <script>[,parameters…]
```

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

| Form | When it runs |
|---|---|
| cron | On the cron schedule |
| `event-network` | When the network changes |
| `event-interaction` | Manually |

A cron task line has a five- or six-field expression whose fields
consist only of letters, digits, and `*?/,-#`; the script contains
`.js` or `://`.

Parameters after the script are comma-separated `name=value` pairs:

| Parameter | Values | Default |
|---|---|---|
| `tag` | Name | Script file name |
| `enabled` | `false` / other | Enabled |

- `tag` is the task's display name.
- With `enabled` set to `false`, the task is disabled; other
  values correspond to the enabled state.

A task's run timeout is 60 seconds.
