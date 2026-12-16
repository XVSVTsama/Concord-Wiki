---
description: "Concord MITM: HTTPS interception and decryption, rewrite lines, Map Local, scripts and Surge/Loon/Stash/Quantumult X module formats."
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

MITM inspects and modifies HTTP requests and responses.

An example `mitm` section:

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

## <span class="concord-new-field">Decryption scope</span> {#scope}

### <span class="concord-new-field">HTTPS in hostname</span> {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

HTTPS hosts written into `hostname` are decrypted. When the CA is trusted, the example decrypts only `api.example.com`.

### <span class="concord-new-field">Plaintext HTTP</span> {#scope-http}

```text
http://api.example.com/
```

Plaintext HTTP is handled too. When the CA is not trusted, HTTPS is forwarded as-is and only plaintext HTTP is handled (see [`decrypt-tls`](#decrypt-tls)).

### <span class="concord-new-field">Other connections</span> {#scope-other}

```text
https://other.example.com/
```

Other connections are forwarded as-is, without decryption.

## <span class="concord-new-field">Processing order</span> {#处理顺序}

As a request leaves the client, it passes through, in order:

**Request header rewrite → URL rewrite and Map Local → request body mock →
request body rewrite → request scripts**

Before a response reaches the client, it passes through, in order:

**Response header rewrite → response body rewrite → response scripts**

Later steps therefore see what earlier steps already changed. For each
kind of line, see [Rewrite lines](rewrite.md) and [Scripts](script.md).

## enable {#enable}

The switch that turns MITM on. A boolean, `true/false`, default `false`.

## <span class="concord-new-field">hostname</span> {#hostname}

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

### <span class="concord-new-field">hostname syntax</span> {#hostname-语法}

Each item can hold several comma-separated host entries. Entries support
wildcard patterns (`*`, `?`); entries differing only in case are equivalent:

```yaml
hostname:
  - "*.example.com, api.example.com"
  - "API.EXAMPLE.COM"
```

#### <span class="concord-new-field">-</span> {#hostname-exclude}

a `-` prefix means exclusion, as in `-ads.example.com`;

```yaml
- "-ads.example.com"
```

#### <span class="concord-new-field">:8443</span> {#hostname-port}

a `:port` suffix restricts the entry to that port, as in `api.example.com:8443`; IPv6 addresses use square brackets;

```yaml
- "api.example.com:8443"
- "[fd7a::1]:8443"
```

#### <span class="concord-new-field">&lt;ip-address&gt;</span> {#hostname-ip-address}

`<ip-address>` means servers connected to directly by IP address, with no SNI name.

```yaml
- "<ip-address>"
- "-<ip-address>"
```

Token entries carry no port. A `-` prefix means exclusion.

#### <span class="concord-new-field">&lt;ipv4-address&gt;</span> {#hostname-ipv4-address}

`<ipv4-address>` means servers connected to directly by IPv4 address, with no SNI name.

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

Token entries carry no port. A `-` prefix means exclusion.

#### <span class="concord-new-field">&lt;ipv6-address&gt;</span> {#hostname-ipv6-address}

`<ipv6-address>` means servers connected to directly by IPv6 address, with no SNI name.

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

Token entries carry no port. A `-` prefix means exclusion.

#### <span class="concord-new-field">&lt;simple-hostname&gt;</span> {#hostname-simple-hostname}

`<simple-hostname>` means a name without a dot.

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

Token entries carry no port. A `-` prefix means exclusion.

#### <span class="concord-new-field">api.example.com.</span> {#hostname-trailing-dot}

a trailing `.` is equivalent to no trailing `.`, so `api.example.com.` is the same as `api.example.com`;

```yaml
- "api.example.com."
- "api.example.com"
```

#### <span class="concord-new-field">fd7a::1</span> {#hostname-bare-ipv6}

a bare IPv6 address (several `:`) does not restrict the port; square brackets restrict it, as in `[fd7a::1]:8443`.

```yaml
- "fd7a::1"
- "[fd7a::1]:8443"
```

## <span class="concord-new-field">hostname-disabled</span> {#hostname-disabled}

A list, empty by default.

### <span class="concord-new-field">Entries identical to hostname</span> {#hostname-disabled-identical}

```yaml
hostname:
  - "*.example.com"
hostname-disabled:
  - "*.example.com"
```

Entries identical to an entry in `hostname` no longer take effect. Identity includes the `-` exclusion marker and port.

### <span class="concord-new-field">Entries written differently</span> {#hostname-disabled-different}

```yaml
hostname:
  - "api.example.com"
hostname-disabled:
  - "*.example.com"
```

`hostname` entries that differ in writing and are only covered by an entry here still take effect.

## skip-server-cert-verify {#skip-server-cert-verify}

A boolean, `true/false`, default `false`. When on, upstream server
certificates are not verified.

```yaml
skip-server-cert-verify: true
```

## <span class="concord-new-field">skip-server-cert-verify-hostname</span> {#skip-server-cert-verify-hostname}

A list, empty by default. When `skip-server-cert-verify` is off, this
lists hosts individually exempted from verification. Same syntax as
[`hostname`](#hostname).

```yaml
skip-server-cert-verify-hostname:
  - "api.example.com"
```

## <span class="concord-new-field">client-source-address</span> {#client-source-address}

A list, empty by default.

### <span class="concord-new-field">Empty list</span> {#client-source-address-empty}

```yaml
client-source-address: []
```

An empty list means all clients.

### <span class="concord-new-field">Source addresses and CIDRs</span> {#client-source-address-cidr}

```yaml
client-source-address:
  - "192.168.1.0/24"
  - "-192.168.1.10"
```

Once filled in, only clients from these source addresses or CIDRs are decrypted for. Each item can also hold several comma-separated addresses or CIDRs, and a `-` prefix means exclusion.

### <span class="concord-new-field">TUN source</span> {#client-source-address-tun}

Under TUN, local applications have the TUN address as their source. When only other clients are listed, local traffic is not decrypted.

## <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

A boolean, default `true`.

```yaml
auto-quic-block: true
```

### <span class="concord-new-field">true</span> {#auto-quic-block-true}

When TLS can be decrypted and the source satisfies `client-source-address`, all new UDP flows to the hosts and ports matched by `hostname` are dropped. Whether or not the payload is QUIC, clients then use decryptable TCP/TLS.

### <span class="concord-new-field">hostname entries without a port</span> {#auto-quic-block-no-port}

```yaml
hostname:
  - "api.example.com"
```

`hostname` entries without a port cover only ports 80 and 443.

## <span class="concord-new-field">h2</span> {#h2}

A boolean, `true/false`, default `false`. When on, HTTP/2 is offered to
clients; it is always offered to servers.

```yaml
h2: true
```

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

A list, empty by default; each item is one rule line. URL rewriting,
redirection, and request rejection. For the syntax, see
[Rewrite lines](rewrite.md#url-rewrite).

```yaml
url-rewrite:
  - '^https://ads\.example\.com/ _ reject'
```

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

A list, empty by default; each item is one rule line. Addition, removal,
and modification of request or response headers. For the syntax, see
[Rewrite lines](rewrite.md#header-rewrite).

```yaml
header-rewrite:
  - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
```

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

A list, empty by default; each item is one rule line. Request or
response body rewriting with regexes or jq. For the syntax, see
[Rewrite lines](rewrite.md#body-rewrite).

```yaml
body-rewrite:
  - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
```

## <span class="concord-new-field">map-local</span> {#map-local}

A list, empty by default; each item is one rule line. Requests are
answered directly with local data, without going upstream. For the
syntax, see [Rewrite lines](rewrite.md#map-local).

```yaml
map-local:
  - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
```

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

A list, empty by default; each item is one rule line. The request body
is replaced with local data, then sent upstream. Same parameters as
`map-local`, but without `status-code`. For the syntax, see
[Rewrite lines](rewrite.md#request-body-mock).

```yaml
request-body-mock:
  - '^https://api\.example\.com/ping data-type=json data={"ping":1}'
```

## <span class="concord-new-field">script</span> {#script}

A list, empty by default; each item is one rule line. QuickJS script
lines. For the syntax and runtime API, see [Scripts](script.md).

```yaml
script:
  - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

## <span class="concord-new-field">modules</span> {#modules}

A list, empty by default: the modules to enable.

```yaml
modules:
  - name: example
    path: example.sgmodule
```

For module declaration, parameters, and policy mapping, see the [module overview](modules/index.md).

- Surge
- Loon
- Quantumult X
- Stash

The four module formats above are supported.

## <span class="concord-new-field">module-policy</span> {#module-policy}

A mapping, empty by default. It maps policy names written in modules to
outbound names in the configuration. See the example in the
[module overview](modules/index.md).

```yaml
module-policy:
  Proxy: NodeGroupName
```

## <span class="concord-new-field">decrypt-tls</span> {#decrypt-tls}

A boolean, unset by default. When off, HTTPS is forwarded as-is and only
plaintext HTTP is handled. The host application writes this field
according to the CA trust state.

```yaml
decrypt-tls: true
```

## <span class="concord-new-field">ca-fingerprint</span> {#ca-fingerprint}

A string, empty by default. It records the CA fingerprint the host has
verified; TLS is decrypted only with this CA. The host application
writes this field.

```yaml
ca-fingerprint: "<fingerprint>"
```

## <span class="concord-new-field">module-language</span> {#module-language}

A string, empty by default. Module requirements are evaluated in this
language, such as `zh-Hans`.

```yaml
module-language: zh-Hans
```

## <span class="concord-new-field">Example</span> {#example}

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

## <span class="concord-new-field">limits</span> {#limits}

A mapping, empty by default; its fields are MITM resource limits. The defaults are the same on all platforms.

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

### <span class="concord-new-field">Positive values</span> {#limits-positive}

```yaml
script-concurrency: 4
```

Positive fields override the defaults.

### <span class="concord-new-field">Zero or negative values</span> {#limits-non-positive}

```yaml
max-sessions: 0
```

Zero or negative values keep the defaults.

### <span class="concord-new-field">Fixed script limits</span> {#limits-script-fixed}

#### <span class="concord-new-field">$persistentStore</span> {#limits-persistent-store}

```javascript
$persistentStore.write(value, key)
```

Total limit 8 MiB. Single-value limit 4 MiB.

#### <span class="concord-new-field">console.log</span> {#limits-console-log}

```javascript
console.log(message)
```

At most 200 lines are kept for manual runs.

#### <span class="concord-new-field">$httpClient</span> {#limits-http-client}

```javascript
$httpClient.get(url, callback)
```

At most 20 redirects are followed. `timeout` defaults to 5 seconds; below 300 it is in seconds, at 300 and above in milliseconds.

### <span class="concord-new-field">script-concurrency</span> {#script-concurrency}

Upper limit of scripts running at once, counted across HTTP, task, and hook scripts. Default `4`.

```yaml
script-concurrency: 4
```

### <span class="concord-new-field">max-body-size</span> {#max-body-size}

Body processing limit (bytes). Default `10 MiB`.

```yaml
max-body-size: 10485760
```

### <span class="concord-new-field">body-buffer</span> {#body-buffer}

The combined buffering limit for request and response bodies. Default `80 MiB`.

```yaml
body-buffer: 83886080
```

#### <span class="concord-new-field">body-buffer unset</span> {#body-buffer-unset}

The limit is `2 × script-concurrency × max-body-size`. It is also at least `max-body-size`.

### <span class="concord-new-field">script-memory</span> {#script-memory}

The total script memory limit. Default `480 MiB`.

```yaml
script-memory: 503316480
```

#### <span class="concord-new-field">Per concurrent script</span> {#script-memory-per-script}

Each concurrent script's limit is the total divided by `script-concurrency`.

#### <span class="concord-new-field">script-memory unset</span> {#script-memory-unset}

The limit is `12 × script-concurrency × max-body-size`.

### <span class="concord-new-field">capture-entries</span> {#capture-entries}

Upper limit of retained HTTP capture records. Default `2000`.

```yaml
capture-entries: 2000
```

### <span class="concord-new-field">capture-bytes</span> {#capture-bytes}

Upper limit of captured body bytes. Default `64 MiB`.

```yaml
capture-bytes: 67108864
```

### <span class="concord-new-field">certificate-cache</span> {#certificate-cache}

Upper limit of cached leaf certificates. Default `1024`.

```yaml
certificate-cache: 1024
```

### <span class="concord-new-field">max-sessions</span> {#max-sessions}

Upper limit of concurrent decrypted TLS sessions. Default `0` (unlimited).

```yaml
max-sessions: 0
```

