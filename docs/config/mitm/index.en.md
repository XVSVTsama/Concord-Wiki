---
description: "Concord MITM: HTTPS interception and decryption, rewrite lines, Map Local, scripts and Surge/Loon/Stash/Quantumult X module formats."
---

# <span class="concord-new-title">MITM</span> <span class="concord-new-badge">✦ New in Concord</span> {#mitm}

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

MITM inspects and modifies HTTP requests and responses.

## <span class="concord-new-field">Decryption scope</span> {#scope}

### <span class="concord-new-field">HTTPS in hostname</span> {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

HTTPS hosts written into `hostname` are decrypted.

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

**Request header rewrite → URL rewrite and Map Local → request body mock → request body rewrite → request scripts**; **Response header rewrite → response body rewrite → response scripts** Later steps therefore see what earlier steps already changed. For each kind of line, see [Rewrite lines](rewrite.md) and [Scripts](script.md).

## enable {#enable}

The switch that turns MITM on. A boolean, `true/false`, default `false`.

## <span class="concord-new-field">hostname</span> {#hostname}

```{.yaml linenums="1"}
mitm:
  hostname:
    - "*.example.com"
    - "-ads.example.com"
```

The list of hosts to decrypt, empty by default. HTTPS hosts not written here are not decrypted.

### <span class="concord-new-field">hostname syntax</span> {#hostname-语法}

```yaml
hostname:
  - "*.example.com, api.example.com"
  - "API.EXAMPLE.COM"
```

Entries differing only in case are equivalent. Token entries carry no port.

#### <span class="concord-new-field">-</span> {#hostname-exclude}

```yaml
- "-ads.example.com"
```

Exclusion.

#### <span class="concord-new-field">:8443</span> {#hostname-port}

```yaml
- "api.example.com:8443"
- "[fd7a::1]:8443"
```

Restricts the entry to that port.

#### <span class="concord-new-field">&lt;ip-address&gt;</span> {#hostname-ip-address}

```yaml
- "<ip-address>"
- "-<ip-address>"
```

`<ip-address>` means servers connected to directly by IP address, with no SNI name.

#### <span class="concord-new-field">&lt;ipv4-address&gt;</span> {#hostname-ipv4-address}

```yaml
- "<ipv4-address>"
- "-<ipv4-address>"
```

`<ipv4-address>` means servers connected to directly by IPv4 address, with no SNI name.

#### <span class="concord-new-field">&lt;ipv6-address&gt;</span> {#hostname-ipv6-address}

```yaml
- "<ipv6-address>"
- "-<ipv6-address>"
```

`<ipv6-address>` means servers connected to directly by IPv6 address, with no SNI name.

#### <span class="concord-new-field">&lt;simple-hostname&gt;</span> {#hostname-simple-hostname}

```yaml
- "<simple-hostname>"
- "-<simple-hostname>"
```

`<simple-hostname>` means a name without a dot.

#### <span class="concord-new-field">api.example.com.</span> {#hostname-trailing-dot}

```yaml
- "api.example.com."
- "api.example.com"
```

Equivalent to no trailing `.`.

#### <span class="concord-new-field">fd7a::1</span> {#hostname-bare-ipv6}

```yaml
- "fd7a::1"
- "[fd7a::1]:8443"
```

Does not restrict the port.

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

```yaml
skip-server-cert-verify: true
```

A boolean, `true/false`, default `false`. When on, upstream server certificates are not verified.

## <span class="concord-new-field">skip-server-cert-verify-hostname</span> {#skip-server-cert-verify-hostname}

```yaml
skip-server-cert-verify-hostname:
  - "api.example.com"
```

A list, empty by default. When `skip-server-cert-verify` is off, this lists hosts individually exempted from verification.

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

Once filled in, only clients from these source addresses or CIDRs are decrypted for.

### <span class="concord-new-field">TUN source</span> {#client-source-address-tun}

Under TUN, local applications have the TUN address as their source. When only other clients are listed, local traffic is not decrypted.

## <span class="concord-new-field">auto-quic-block</span> {#auto-quic-block}

```yaml
auto-quic-block: true
```

A boolean, default `true`.

### <span class="concord-new-field">true</span> {#auto-quic-block-true}

When TLS can be decrypted and the source satisfies `client-source-address`, all new UDP flows to the hosts and ports matched by `hostname` are dropped. Whether or not the payload is QUIC, clients then use decryptable TCP/TLS.

### <span class="concord-new-field">hostname entries without a port</span> {#auto-quic-block-no-port}

`hostname` entries without a port cover only ports 80 and 443.

## <span class="concord-new-field">h2</span> {#h2}

```yaml
h2: true
```

A boolean, `true/false`, default `false`. When on, HTTP/2 is offered to clients; it is always offered to servers.

## <span class="concord-new-field">url-rewrite</span> {#url-rewrite}

```yaml
url-rewrite:
  - '^https://ads\.example\.com/ _ reject'
```

A list, empty by default. URL rewriting, redirection, and request rejection. For the syntax, see [Rewrite lines](url-rewrite.md#url-rewrite).

## <span class="concord-new-field">header-rewrite</span> {#header-rewrite}

```yaml
header-rewrite:
  - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
```

A list, empty by default. Addition, removal, and modification of request or response headers. For the syntax, see [Rewrite lines](header-rewrite.md#header-rewrite).

## <span class="concord-new-field">body-rewrite</span> {#body-rewrite}

```yaml
body-rewrite:
  - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
```

A list, empty by default. Request or response body rewriting with regexes or jq. For the syntax, see [Rewrite lines](body-rewrite.md#body-rewrite).

## <span class="concord-new-field">map-local</span> {#map-local}

```yaml
map-local:
  - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
```

A list, empty by default. Requests are answered directly with local data, without going upstream. For the syntax, see [Rewrite lines](map-local.md#map-local).

## <span class="concord-new-field">request-body-mock</span> {#request-body-mock}

```yaml
request-body-mock:
  - '^https://api\.example\.com/ping data-type=json data={"ping":1}'
```

A list, empty by default. The request body is replaced with local data, then sent upstream. Same parameters as `map-local`, but without `status-code`. For the syntax, see [Rewrite lines](request-body-mock.md#request-body-mock).

## <span class="concord-new-field">script</span> {#script}

```yaml
script:
  - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

A list, empty by default. QuickJS script lines. For the syntax and runtime API, see [Scripts](script.md).

## <span class="concord-new-field">modules</span> {#modules}

```yaml
modules:
  - name: example
    path: example.sgmodule
```

A list, empty by default. For module declaration, parameters, and policy mapping, see the [module overview](modules/index.md). Surge, Loon, Quantumult X, Stash

## <span class="concord-new-field">module-policy</span> {#module-policy}

```yaml
module-policy:
  Proxy: NodeGroupName
```

A mapping, empty by default. It maps policy names written in modules to outbound names in the configuration.

## <span class="concord-new-field">decrypt-tls</span> {#decrypt-tls}

```yaml
decrypt-tls: true
```

A boolean, unset by default. When off, HTTPS is forwarded as-is and only plaintext HTTP is handled. The host application writes this field according to the CA trust state.

## <span class="concord-new-field">ca-fingerprint</span> {#ca-fingerprint}

```yaml
ca-fingerprint: "<fingerprint>"
```

A string, empty by default. It records the CA fingerprint the host has verified; TLS is decrypted only with this CA. The host application writes this field.

## <span class="concord-new-field">module-language</span> {#module-language}

```yaml
module-language: zh-Hans
```

A string, empty by default. Module requirements are evaluated in this language, such as `zh-Hans`.

## <span class="concord-new-field">Example</span> {#example}

See the field examples above.

## <span class="concord-new-field">limits</span> {#limits}

```{.yaml linenums="1"}
mitm:
  limits:
    script-concurrency: 4
    max-body-size: 10485760
    max-sessions: 0
```

A mapping, empty by default; its fields are MITM resource limits. The defaults are the same on all platforms.

### <span class="concord-new-field">Positive values</span> {#limits-positive}

Positive fields override the defaults.

### <span class="concord-new-field">Zero or negative values</span> {#limits-non-positive}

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

```yaml
script-concurrency: 4
```

Upper limit of scripts running at once, counted across HTTP, task, and hook scripts. Default `4`.

### <span class="concord-new-field">max-body-size</span> {#max-body-size}

```yaml
max-body-size: 10485760
```

Body processing limit (bytes). Default `10 MiB`.

### <span class="concord-new-field">body-buffer</span> {#body-buffer}

```yaml
body-buffer: 83886080
```

The combined buffering limit for request and response bodies. Default `80 MiB`.

#### <span class="concord-new-field">body-buffer unset</span> {#body-buffer-unset}

The limit is `2 × script-concurrency × max-body-size`. It is also at least `max-body-size`.

### <span class="concord-new-field">script-memory</span> {#script-memory}

```yaml
script-memory: 503316480
```

The total script memory limit. Default `480 MiB`.

#### <span class="concord-new-field">Per concurrent script</span> {#script-memory-per-script}

Each concurrent script's limit is the total divided by `script-concurrency`.

#### <span class="concord-new-field">script-memory unset</span> {#script-memory-unset}

The limit is `12 × script-concurrency × max-body-size`.

### <span class="concord-new-field">capture-entries</span> {#capture-entries}

```yaml
capture-entries: 2000
```

Upper limit of retained HTTP capture records. Default `2000`.

### <span class="concord-new-field">capture-bytes</span> {#capture-bytes}

```yaml
capture-bytes: 67108864
```

Upper limit of captured body bytes. Default `64 MiB`.

### <span class="concord-new-field">certificate-cache</span> {#certificate-cache}

```yaml
certificate-cache: 1024
```

Upper limit of cached leaf certificates. Default `1024`.

### <span class="concord-new-field">max-sessions</span> {#max-sessions}

```yaml
max-sessions: 0
```

Upper limit of concurrent decrypted TLS sessions. Default `0` (unlimited).
