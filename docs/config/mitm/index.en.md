---
description: "Concord MITM: HTTPS interception and decryption, rewrite lines, Map Local, scripts and Surge/Loon/Stash/Quantumult X module formats."
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

MITM lets you inspect and modify HTTP requests and responses. HTTPS hosts
written into `hostname` are decrypted, and plaintext HTTP is handled too;
other connections are forwarded as-is, without decryption.

Start with the smallest configuration:

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

This decrypts only `api.example.com`, provided your device already trusts
Concord's CA. If the CA is not trusted yet, HTTPS is forwarded as-is and
only plaintext HTTP is handled (see [`decrypt-tls`](#decrypt-tls)).
A generated CA is valid for 10 years; the leaf certificate issued for each
host is valid for 45 days, takes effect 1 hour early, and is reissued
after 15 days.

## First, pick what you want to do

- **Change a URL, reject a request, or redirect**: use
  [`url-rewrite`](rewrite.md#url-rewrite).
- **Add, remove, or change request or response headers**: use
  [`header-rewrite`](rewrite.md#header-rewrite).
- **Change a request or response body, including JSON**: use
  [`body-rewrite`](rewrite.md#body-rewrite).
- **Answer with local data without going upstream**: use
  [`map-local`](rewrite.md#map-local); to replace only the request body
  sent upstream, use [`request-body-mock`](rewrite.md#request-body-mock).
- **Handle complex logic in JavaScript**: see [Scripts](script.md).
- **Use ready-made modules directly**: see the
  [module overview](modules/index.md); Surge, Loon, Quantumult X, and
  Stash formats are supported.

## Processing order {#处理顺序}

As a request leaves the client, it passes through, in order:

**Request header rewrite → URL rewrite and Map Local → request body mock →
request body rewrite → request scripts**

Before a response reaches the client, it passes through, in order:

**Response header rewrite → response body rewrite → response scripts**

Later steps therefore see what earlier steps already changed. For how each
kind selects and runs its lines, see [Rewrite lines](rewrite.md) and
[Scripts](script.md).

## Common fields

### enable {#enable}

The switch that turns MITM on. A boolean, `true/false`, default `false`.

### <span class="concord-new-field">hostname</span> {#hostname}

The list of hosts to decrypt, empty by default. HTTPS hosts not written
here are not decrypted.

```{.yaml linenums="1"}
mitm:
  hostname:
    - "*.example.com"
    - "-ads.example.com"
```

This example decrypts subdomains of `example.com`, but excludes
`ads.example.com`.

#### <span class="concord-new-field">hostname syntax</span> {#hostname-语法}

Each item can hold several comma-separated host entries. Entries support
wildcard patterns (`*`, `?`) and are case-insensitive:

- a `-` prefix means exclusion, as in `-ads.example.com`;
- a `:port` suffix restricts the entry to that port, as in
  `api.example.com:8443`; IPv6 addresses use square brackets;
- `<ip-address>`, `<ipv4-address>`, and `<ipv6-address>` mean servers
  connected to directly by IP address, with no SNI name;
- `<simple-hostname>` means a name without dots;
- the token entries above carry no port and can likewise be excluded
  with `-`;
- a trailing `.` is ignored, so `api.example.com.` is the same as
  `api.example.com`;
- a bare IPv6 address (several `:`) does not restrict the port; use
  square brackets to restrict it, as in `[fd7a::1]:8443`.

## Adjust as needed

You only need to change the fields below when you run into the matching
situation.

### <span class="concord-new-field">hostname-disabled</span> {#hostname-disabled}

A list, empty by default. It takes the named entries out of the merged
`hostname`, matched verbatim, counting the exclusion marker and port as
well. Entries covered only by it are unaffected.

### skip-server-cert-verify {#skip-server-cert-verify}

A boolean, `true/false`, default `false`. When on, upstream server
certificates are not verified. Usually keep it off; you only need it when
the upstream certificate itself cannot pass verification and you know for
certain that the target is trustworthy.

### <span class="concord-new-field">skip-server-cert-verify-hostname</span> {#skip-server-cert-verify-hostname}

A list, empty by default. When `skip-server-cert-verify` is off, this
lists hosts individually exempted from verification. Same syntax as
[`hostname`](#hostname).

### <span class="concord-new-field">client-source-address</span> {#client-source-address}

A list, empty by default, meaning all clients. Once filled in, only
clients from these source addresses or CIDRs are decrypted for; each item
can also hold several comma-separated addresses or CIDRs, and a `-`
prefix means exclusion.

Under TUN, local applications' source is the TUN address. If you list
only other clients, local traffic is not decrypted.

### <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

A boolean, default `true`. When TLS can be decrypted and the source
satisfies `client-source-address`, it drops new UDP flows to the hosts
and ports matched by `hostname`, without checking whether the payload is
QUIC, forcing clients to fall back to decryptable TCP/TLS. `hostname`
entries without a port cover only ports 80 and 443.

### h2 {#h2}

A boolean, `true/false`, default `false`. When on, HTTP/2 is offered to
clients; it is always offered to servers.

## Rewrites, scripts, and modules

These lists are empty by default, and each item is one rule line. Blank
lines and lines starting with `#` are ignored.

### <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

Rewrite URLs, redirect, or reject requests. For the syntax, see
[Rewrite lines](rewrite.md#url-rewrite).

### <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

Add, remove, or change request or response headers. For the syntax, see
[Rewrite lines](rewrite.md#header-rewrite).

### <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

Rewrite request or response bodies with regexes or jq. For the syntax,
see [Rewrite lines](rewrite.md#body-rewrite).

### <span class="concord-new-field">map-local</span> {#map-local}

Answer requests directly with local data, without going upstream. For the
syntax, see [Rewrite lines](rewrite.md#map-local).

### <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

Replace the request body with local data, then send it upstream. Same
parameters as `map-local`, but without `status-code`. For the syntax, see
[Rewrite lines](rewrite.md#request-body-mock).

### <span class="concord-new-field">script</span> {#script}

QuickJS script lines. For the syntax and runtime API, see
[Scripts](script.md).

### <span class="concord-new-field">modules</span> {#modules}

The list of modules to enable. For how to declare modules, parameters,
and policy mapping, see the [module overview](modules/index.md).

### <span class="concord-new-field">module-policy</span> {#module-policy}

A mapping, empty by default. It maps policy names written in modules to
outbound names in your configuration. See the example in the
[module overview](modules/index.md).

## Usually not written by hand

The fields below are mainly filled in by the client, or used only when
adjusting resource limits. If you just want MITM working, you can skip
them for now.

### <span class="concord-new-field">decrypt-tls</span> {#decrypt-tls}

A boolean, unset by default. When off, HTTPS is forwarded as-is and only
plaintext HTTP is handled. Usually written by the host application
according to the CA trust state; you do not need to manage it.

### <span class="concord-new-field">ca-fingerprint</span> {#ca-fingerprint}

A string, empty by default. It records the CA fingerprint the host has
verified; TLS is decrypted only with this CA. Usually written by the host
application; you do not need to manage it.

### <span class="concord-new-field">module-language</span> {#module-language}

A string, empty by default. The language read by module requirement
evaluation, such as `zh-Hans`.

### <span class="concord-new-field">limits</span> {#limits}

A mapping, empty by default, for adjusting MITM's resource limits.
Positive fields in it override the defaults; zero or negative values keep
the defaults. The defaults are the same on all platforms.

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

| Field | Default | Description |
|---|---|---|
| `script-concurrency` | `4` | Engine-level script concurrency, shared by HTTP, task, and hook scripts |
| `max-body-size` | `10 MiB` | Body processing limit (bytes); oversized responses pass through as-is, except when a module line carries its own `max-size` |
| `body-buffer` | `80 MiB` | Shared buffer pool for request/response bodies |
| `script-memory` | `480 MiB` | Total QuickJS heap; the per-slot limit is this divided by `script-concurrency` |
| `capture-entries` | `2000` | Upper limit of retained HTTP capture records |
| `capture-bytes` | `64 MiB` | Upper limit of captured body bytes |
| `certificate-cache` | `1024` | LRU capacity of forged leaf certificates |
| `max-sessions` | `0` (unlimited) | Upper limit of concurrent decrypted TLS sessions; connections over the limit are forwarded as-is |

When `body-buffer` is unwritten, it is taken as
`2 × script-concurrency × max-body-size`, and not less than
`max-body-size`. When `script-memory` is unwritten, it is taken as
`12 × script-concurrency × max-body-size`.

There are also a few fixed script limits: `$persistentStore` totals
8 MiB, with a single value at most 4 MiB; `console.log` keeps at most
200 lines for manual runs; `$httpClient` follows at most 20 redirects,
and `timeout` defaults to 5 seconds, counted in seconds below 300 and in
milliseconds at 300 and above.

## Combined example

Put the common pieces together and it looks roughly like this:

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "*.example.com"
    - "-ads.example.com"
  skip-server-cert-verify: false
  h2: false
  url-rewrite:
    - '^https://ads\.example\.com/ _ reject'
  header-rewrite:
    - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
  body-rewrite:
    - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
  map-local:
    - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

## What happens when something is written wrong

When one rule line is written wrong, that line is skipped and the others
continue. The load report points out the line number and reason with a
`mitm_line` warning.

A wrongly written entry in `hostname` skips only that entry; the rest
continue. `client-source-address` keeps the entries before the erroneous
one and does not read those after it. If the whole `mitm` section cannot
be read, MITM is disabled.
