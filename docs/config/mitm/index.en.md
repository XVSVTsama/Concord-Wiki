---
description: "Concord MITM: HTTPS interception and decryption, rewrite lines, Map Local, scripts and Surge/Loon/Stash/Quantumult X module formats."
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

MITM inspects and modifies HTTP requests and responses. HTTPS hosts
written into `hostname` are decrypted, and plaintext HTTP is handled too;
other connections are forwarded as-is, without decryption.

Example `mitm` section:

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

When the CA is trusted, the example decrypts only `api.example.com`.
When the CA is not trusted, HTTPS is forwarded as-is and only plaintext
HTTP is handled (see [`decrypt-tls`](#decrypt-tls)).

## <span class="concord-new-field">Processing order</span> {#处理顺序}

As a request leaves the client, it passes through, in order:

**Request header rewrite → URL rewrite and Map Local → request body mock →
request body rewrite → request scripts**

Before a response reaches the client, it passes through, in order:

**Response header rewrite → response body rewrite → response scripts**

Later steps therefore see what earlier steps already changed. For each
kind of line, see [Rewrite lines](rewrite.md) and [Scripts](script.md).

## Enable (enable) {#enable}

The switch that turns MITM on. A boolean, `true/false`, default `false`.

## <span class="concord-new-field">Hostnames to decrypt (hostname)</span> {#hostname}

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

### <span class="concord-new-field">Hostname entry syntax (hostname)</span> {#hostname-语法}

Each item can hold several comma-separated host entries. Entries support
wildcard patterns (`*`, `?`); entries differing only in case are equivalent:

A `-` prefix means exclusion, as in `-ads.example.com`.

A `:port` suffix restricts the entry to that port, as in `api.example.com:8443`; IPv6 addresses use square brackets.

`<ip-address>`, `<ipv4-address>`, and `<ipv6-address>` mean servers connected to directly by IP address, with no SNI name.

`<simple-hostname>` means a name without dots.

The token entries above carry no port and can likewise be excluded with `-`.

A trailing `.` is equivalent to no trailing `.`, so `api.example.com.` is the same as `api.example.com`.

A bare IPv6 address (several `:`) does not restrict the port; square brackets restrict it, as in `[fd7a::1]:8443`.

## <span class="concord-new-field">Disabled hostnames (hostname-disabled)</span> {#hostname-disabled}

A list, empty by default. Entries identical to an entry in `hostname`,
including the exclusion marker and port, no longer take effect;
`hostname` entries that differ in writing and are only covered by an
entry here still take effect.

## Skip server certificate verification (skip-server-cert-verify) {#skip-server-cert-verify}

A boolean, `true/false`, default `false`. When on, upstream server
certificates are not verified.

## <span class="concord-new-field">Hostnames exempt from server certificate verification (skip-server-cert-verify-hostname)</span> {#skip-server-cert-verify-hostname}

A list, empty by default. When `skip-server-cert-verify` is off, this
lists hosts individually exempted from verification. Same syntax as
[`hostname`](#hostname).

## <span class="concord-new-field">Client source addresses (client-source-address)</span> {#client-source-address}

A list, empty by default, meaning all clients. Once filled in, only
clients from these source addresses or CIDRs are decrypted for; each item
can also hold several comma-separated addresses or CIDRs, and a `-`
prefix means exclusion.

Under TUN, local applications' source is the TUN address. When only
other clients are listed, local traffic is not decrypted.

## <span class="concord-new-field">Automatic QUIC blocking (auto-quic-block)</span> {#auto-quic-block}

A boolean, default `true`. When TLS can be decrypted and the source
satisfies `client-source-address`, all new UDP flows to the hosts and
ports matched by `hostname` are dropped, whether or not the payload is
QUIC; clients then use decryptable TCP/TLS. `hostname` entries without
a port cover only ports 80 and 443.

## <span class="concord-new-field">HTTP/2 for clients (h2)</span> {#h2}

A boolean, `true/false`, default `false`. When on, HTTP/2 is offered to
clients; it is always offered to servers.

## <span class="concord-new-field">URL rewriting (url-rewrite)</span> {#url-rewrite}

A list, empty by default; each item is one rule line. URL rewriting,
redirection, and request rejection. For the syntax, see
[Rewrite lines](rewrite.md#url-rewrite).

## <span class="concord-new-field">Header rewriting (header-rewrite)</span> {#header-rewrite}

A list, empty by default; each item is one rule line. Addition, removal,
and modification of request or response headers. For the syntax, see
[Rewrite lines](rewrite.md#header-rewrite).

## <span class="concord-new-field">Body rewriting (body-rewrite)</span> {#body-rewrite}

A list, empty by default; each item is one rule line. Request or
response body rewriting with regexes or jq. For the syntax, see
[Rewrite lines](rewrite.md#body-rewrite).

## <span class="concord-new-field">Local response mapping (map-local)</span> {#map-local}

A list, empty by default; each item is one rule line. Requests are
answered directly with local data, without going upstream. For the
syntax, see [Rewrite lines](rewrite.md#map-local).

## <span class="concord-new-field">Request body mocking (request-body-mock)</span> {#request-body-mock}

A list, empty by default; each item is one rule line. The request body
is replaced with local data, then sent upstream. Same parameters as
`map-local`, but without `status-code`. For the syntax, see
[Rewrite lines](rewrite.md#request-body-mock).

## <span class="concord-new-field">Script lines (script)</span> {#script}

A list, empty by default; each item is one rule line. QuickJS script
lines. For the syntax and runtime API, see [Scripts](script.md).

## <span class="concord-new-field">Module list (modules)</span> {#modules}

A list, empty by default: the modules to enable. For module declaration,
parameters, and policy mapping, see the [module overview](modules/index.md);
Surge, Loon, Quantumult X, and Stash formats are supported.

## <span class="concord-new-field">Module policy mapping (module-policy)</span> {#module-policy}

A mapping, empty by default. It maps policy names written in modules to
outbound names in the configuration. See the example in the
[module overview](modules/index.md).

## <span class="concord-new-field">TLS decryption (decrypt-tls)</span> {#decrypt-tls}

A boolean, unset by default. When off, HTTPS is forwarded as-is and only
plaintext HTTP is handled. The host application writes this field
according to the CA trust state.

## <span class="concord-new-field">CA fingerprint (ca-fingerprint)</span> {#ca-fingerprint}

A string, empty by default. It records the CA fingerprint the host has
verified; TLS is decrypted only with this CA. The host application
writes this field.

## <span class="concord-new-field">Module language (module-language)</span> {#module-language}

A string, empty by default. Module requirements are evaluated in this
language, such as `zh-Hans`.

## <span class="concord-new-field">Resource limits (limits)</span> {#limits}

A mapping, empty by default; its fields are MITM resource limits.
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
| `script-concurrency` | `4` | Upper limit of scripts running at once, counted across HTTP, task, and hook scripts |
| `max-body-size` | `10 MiB` | Body processing limit (bytes) |
| `body-buffer` | `80 MiB` | Combined buffer limit for request and response bodies |
| `script-memory` | `480 MiB` | Total script memory limit; the limit per concurrent script is this divided by `script-concurrency` |
| `capture-entries` | `2000` | Upper limit of retained HTTP capture records |
| `capture-bytes` | `64 MiB` | Upper limit of captured body bytes |
| `certificate-cache` | `1024` | Upper limit of cached leaf certificates |
| `max-sessions` | `0` (unlimited) | Upper limit of concurrent decrypted TLS sessions |

When `body-buffer` is unwritten, its limit is
`2 × script-concurrency × max-body-size`, and not less than
`max-body-size`. When `script-memory` is unwritten, its limit is
`12 × script-concurrency × max-body-size`.

Scripts also have the following fixed limits: `$persistentStore` totals
8 MiB, with a single value at most 4 MiB; `console.log` keeps at most
200 lines for manual runs; `$httpClient` follows at most 20 redirects,
and `timeout` defaults to 5 seconds, counted in seconds below 300 and in
milliseconds at 300 and above.

An example containing `enable`, `hostname`, `skip-server-cert-verify`,
`h2`, `url-rewrite`, `header-rewrite`, `body-rewrite`, `map-local`, and
`script`:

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
