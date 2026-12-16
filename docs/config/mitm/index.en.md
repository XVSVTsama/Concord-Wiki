---
description: "Concord MITM: HTTPS interception and decryption, rewrite lines, Map Local, scripts and Surge/Loon/Stash/Quantumult X module formats."
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

`mitm` enables HTTPS interception. Hosts matched by `hostname` have their TLS decrypted and their HTTP requests and responses read.
Plaintext HTTP is handled the same way. Unmatched connections are forwarded as-is, without decryption.

!!! warning "Certificate trust"
    Decryption requires the device to trust Concord's CA. When the CA is not trusted, HTTPS is forwarded as-is,
    and only plaintext HTTP is handled (see `decrypt-tls`). Forged leaf certificates are valid for 45 days,
    take effect 1 hour early, and are reissued after 15 days. A generated CA is valid for 10 years.

## Processing order

| Stage | Request | Response |
|---|---|---|
| 1 | Request header rewrite | Response header rewrite |
| 2 | URL rewrite and Map Local | Response body rewrite |
| 3 | Request body mock | Response scripts |
| 4 | Request body rewrite | |
| 5 | Request scripts | |

For rewrite line syntax, see [Rewrite lines](rewrite.md); for scripts, see [Scripts](script.md);
for modules, see [Module overview](modules/index.md).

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

Each item in each list is one rule line; blank lines and lines starting with `#` are ignored. Lines that cannot be understood are skipped,
and the load report points out the line number and reason with a `mitm_line` warning; the other lines take effect as usual.
In a `hostname` line, an entry that cannot be understood is skipped alone and the other entries take effect as usual;
`client-source-address` keeps the entries before the erroneous one and does not read those after it.
If the whole `mitm` section cannot be understood, MITM is disabled.


| Field | Type | Default | Description |
|---|---|---|---|
| `enable` | boolean | `false` | Enable MITM |
| `hostname` | list | empty | Hosts to decrypt |
| `hostname-disabled` | list | empty | Entries removed from the merged `hostname` |
| `skip-server-cert-verify` | boolean | `false` | Do not verify upstream server certificates |
| `skip-server-cert-verify-hostname` | list | empty | Hosts individually exempted from verification |
| `client-source-address` | list | empty (all) | Decrypt only for clients from these sources |
| `auto-quic-block` | boolean | `true` | Drop UDP flows to matched hosts to force fallback to TCP |
| `url-rewrite` | list | empty | URL rewrite lines |
| `header-rewrite` | list | empty | Request/response header rewrite lines |
| `body-rewrite` | list | empty | Request/response body rewrite lines |
| `map-local` | list | empty | Answer directly with local data |
| `request-body-mock` | list | empty | Replace the request body with local data |
| `script` | list | empty | QuickJS script lines |
| `decrypt-tls` | boolean | unset | When off, only plaintext HTTP is handled |
| `ca-fingerprint` | string | empty | CA fingerprint verified by the host |
| `h2` | boolean | `false` | Offer HTTP/2 to clients |
| `limits` | mapping | empty | Resource limits |
| `modules` | list | empty | Active modules |
| `module-policy` | mapping | empty | Mapping from module policy names to outbound names |
| `module-language` | string | empty | Language read by module requirement evaluation |

## enable

Enable MITM. Disabled by default.

Allowed values: `true/false`. Default `false`

## <span class="concord-new-field">hostname</span>

List of hosts to decrypt. Default empty. For the syntax, see below.

## <span class="concord-new-field">hostname-disabled</span>

Entries removed from the merged `hostname`, matched verbatim, counting the exclusion marker and port as well.
Entries covered only by it are unaffected. Default empty.

```{.yaml linenums="1"}
mitm:
  hostname-disabled: []
```

## skip-server-cert-verify

Do not verify upstream server certificates. Disabled by default.

Allowed values: `true/false`. Default `false`

## <span class="concord-new-field">skip-server-cert-verify-hostname</span>

When `skip-server-cert-verify` is off, the list of hosts individually exempted from verification. Same syntax as `hostname`. Default empty.

```{.yaml linenums="1"}
mitm:
  skip-server-cert-verify-hostname: []
```

## <span class="concord-new-field">client-source-address</span>

Decrypt only for clients from these source addresses or CIDRs; a `-` prefix means exclusion. Empty means all clients.

```{.yaml linenums="1"}
mitm:
  client-source-address: []
```

## <span class="concord-new-field">auto-quic-block</span>

Enabled by default. When TLS can be decrypted and the source satisfies `client-source-address`,
new UDP flows to hosts and ports matched by `hostname` are dropped, without checking whether the payload is QUIC,
forcing clients to fall back to decryptable TCP/TLS. `hostname` entries without a port cover only ports 80 and 443.

```{.yaml linenums="1"}
mitm:
  auto-quic-block: true
```

## <span class="concord-new-field">url-rewrite</span>

URL rewrite lines. Default empty. For the syntax, see [Rewrite lines](rewrite.md#url-rewrite).

## <span class="concord-new-field">header-rewrite</span>

Request/response header rewrite lines. Default empty. For the syntax, see [Rewrite lines](rewrite.md#header-rewrite).

## <span class="concord-new-field">body-rewrite</span>

Request/response body rewrite lines. Default empty. For the syntax, see [Rewrite lines](rewrite.md#body-rewrite).

## <span class="concord-new-field">map-local</span>

Lines answering requests directly with local data. Default empty. For the syntax, see [Rewrite lines](rewrite.md#map-local).

## <span class="concord-new-field">request-body-mock</span>

Lines replacing the request body with local data; same parameters as `map-local`, but without `status-code`. Default empty.

```{.yaml linenums="1"}
mitm:
  request-body-mock: []
```

## <span class="concord-new-field">script</span>

QuickJS script lines. Default empty. For the syntax, see [Scripts](script.md).

## <span class="concord-new-field">decrypt-tls</span>

When off, HTTPS is forwarded as-is and only plaintext HTTP is handled. Unset by default;
usually written by the host application according to the CA trust state.

```{.yaml linenums="1"}
mitm:
  # decrypt-tls: false
```

## <span class="concord-new-field">ca-fingerprint</span>

Fingerprint of the CA verified by the host; TLS is decrypted only with this CA. Default empty; usually written by the host application.

```{.yaml linenums="1"}
mitm:
  ca-fingerprint: ""
```

## h2

Offer HTTP/2 to clients. Disabled by default. Always offered to servers.

Allowed values: `true/false`. Default `false`

## <span class="concord-new-field">modules</span>

List of active modules. Default empty. See [Module overview](modules/index.md).

## <span class="concord-new-field">module-policy</span>

Mapping from module policy names to configuration outbound names. Default empty. See the example in [Module overview](modules/index.md).

## <span class="concord-new-field">module-language</span>

Language read by module requirement evaluation. Default empty.

```{.yaml linenums="1"}
mitm:
  module-language: zh-Hans
```

## <span class="concord-new-field">hostname syntax</span>

Each line is comma-separated host entries. Entries are wildcard patterns (`*`, `?`), case-insensitive:

- A `-` prefix means exclusion, as in `-ads.example.com`;
- A `:port` suffix restricts the entry to that port, as in `api.example.com:8443`; IPv6 addresses use square brackets;
- `<ip-address>`, `<ipv4-address>`, and `<ipv6-address>` mean servers connected to directly by IP address, with no SNI name;
- `<simple-hostname>` means a name without dots;
- Token entries carry no port and can likewise be excluded with `-`;
- A trailing `.` is ignored; `api.example.com.` is the same as `api.example.com`;
- A bare IPv6 address (multiple `:`) does not restrict the port; use square brackets to restrict the port, as in `[fd7a::1]:8443`.

Each `client-source-address` line is comma-separated addresses or CIDRs, with `-` prefix exclusion.
Under TUN, local applications' source is the TUN address, so a list naming only other clients will not decrypt local traffic.

## <span class="concord-new-field">limits</span>

Positive fields in `limits` override the defaults; zero or negative values keep the defaults. The defaults are the same on all platforms.

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

| Field | Default | Description |
|---|---|---|
| `script-concurrency` | `4` | Engine-level script concurrency |
| `max-body-size` | `10 MiB` | Body processing limit (bytes) |
| `body-buffer` | `80 MiB` | Shared buffer pool for bodies |
| `script-memory` | `480 MiB` | Total QuickJS heap |
| `capture-entries` | `2000` | Upper limit of retained HTTP capture records |
| `capture-bytes` | `64 MiB` | Upper limit of captured body bytes |
| `certificate-cache` | `1024` | Leaf certificate LRU capacity |
| `max-sessions` | `0` (unlimited) | Upper limit of concurrent decrypted TLS sessions |

- ***`script-concurrency`*** default `4`. Engine-level script concurrency, shared by HTTP, task, and hook scripts
- ***`max-body-size`*** default `10 MiB`. Body processing limit (bytes).
  Oversized responses pass through as-is, except when a module line carries its own `max-size`
- ***`body-buffer`*** default `80 MiB`. Shared buffer pool for request/response bodies.
  When unwritten, taken as `2 × script-concurrency × max-body-size`, and not less than `max-body-size`
- ***`script-memory`*** default `480 MiB`. Total QuickJS heap;
  the per-slot limit is this divided by `script-concurrency`.
  When unwritten, taken as `12 × script-concurrency × max-body-size`
- ***`capture-entries`*** default `2000`. Upper limit of retained HTTP capture records
- ***`capture-bytes`*** default `64 MiB`. Upper limit of captured body bytes
- ***`certificate-cache`*** default `1024`. LRU capacity of forged leaf certificates
- ***`max-sessions`*** default `0` (unlimited). Upper limit of concurrent decrypted TLS sessions; connections over the limit are forwarded as-is

Fixed script limits: `$persistentStore` totals 8 MiB, with a single value at most 4 MiB.
`console.log` keeps at most 200 lines for manual runs. `$httpClient` follows at most 20 redirects;
`timeout` defaults to 5 seconds, counted in seconds below 300 and in milliseconds at 300 and above.
