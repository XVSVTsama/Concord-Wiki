# Proxy Providers

Loads nodes from a file, an HTTP URL, or `payload`, for [proxy groups](../proxy-groups/index.md) to include via `use` or `include-all`. For the file content, see [File Content](content.md).

```{.yaml linenums="1"}
proxy-providers:
  provider1:
    type: http
    url: "https://example.com/subscription"
    path: ./proxy_providers/provider1.yaml
    interval: 3600
    proxy: DIRECT
    size-limit: 0
    header:
      User-Agent:
      - "concord"
      Authorization:
      - 'token 1231231'
    dialer-proxy: proxy
    age-secret-key: AGE-SECRET-KEY-1ZTQLLN0A4U3ZTT3DCZKYN0CGZEZQLWX2DFTXUWMT4ZHR0N2UG6LSW9NT0N
    health-check:
      enable: true
      url: https://www.gstatic.com/generate_204
      interval: 300
      timeout: 5000
      lazy: true
      expected-status: 204
    override:
      tfo: false
      mptcp: false
      udp: true
      udp-over-tcp: false
      down: "50 Mbps"
      up: "10 Mbps"
      skip-cert-verify: true
      name-cert-verify: example.com
      dialer-proxy: proxy
      interface-name: tailscale0
      routing-mark: 233
      ip-version: ipv4-prefer
      additional-prefix: "provider1 prefix |"
      additional-suffix: "| provider1 suffix"
      proxy-name:
      - pattern: "IPLC-(.*?)倍"
        target: "iplc x $1"
    filter: "(?i)港|hk|hongkong|hong kong"
    exclude-filter: "xxx"
    exclude-type: "ss|http"
    payload:
      - name: "ss1"
        type: ss
        server: server
        port: 443
        cipher: chacha20-ietf-poly1305
        password: "password"
```

## name

Required. The key name under `proxy-providers`, such as `provider1`. It must not be duplicated and must not be `default`.

If it has the same name as a [proxy group](../proxy-groups/index.md#name) that has `proxies` members, configuration loading fails.

## type

Required. The provider source type: `http` / `file` / `inline`.

* `http` downloads from `url` and caches to `path`.
* `file` reads from the local file at `path` and reloads automatically when the file changes.
* For `inline`, the nodes are written directly in `payload`.

## url

Required when `type: http`. The download URL.

## path

Required when `type: file`: the file path. Optional when `type: http`: the cache path for the downloaded content; when omitted, `proxies/<MD5 of the URL>` under the home directory is used.

The path must be inside the home directory (specified by the `-d` startup flag) and must not pass through a symbolic link. A path outside it makes configuration loading fail, identifying the provider and the path.

## interval

The periodic update interval when `type: http`, in seconds. `0` or omitted means no periodic updates; if the first load fails, it is retried until it succeeds.

## proxy

When `type: http`, downloads and updates through the specified node or proxy group.

## size-limit

When `type: http`, limits the maximum size of the downloaded content, in bytes. A positive value is the limit; `0`, a negative value, or omitted means a limit of 64 MiB.

## header

Custom HTTP request headers when `type: http`; values are lists of strings.

## dialer-proxy

Sets [dialer-proxy](../proxies/index.md#dialer-proxy) for every node in the provider, dialing through the specified outbound. When `override.dialer-proxy` is also set, the value in `override` takes precedence.

## age-secret-key

The decryption private key to provide when the content is age-encrypted. The encrypted content is in the ASCII armor format of [age-encryption.org/v1](https://age-encryption.org/v1).

The private key is an x25519 `AGE-SECRET-KEY-1...`; post-quantum private keys `AGE-SECRET-KEY-PQ-1...` are not supported. An incorrectly formatted private key makes configuration loading fail.

The core does not send the public key to the server on its own; when needed, set `X-Age-Public-Key` in `header` yourself, or pass it to the content provider by other means.

## health-check

Health check (latency test).

### health-check.enable

Whether to enable it. The default is `false`. When disabled, no periodic testing is performed.

### health-check.url

The health check URL, set when enabled. When omitted, no periodic testing is performed. One of the following URLs is recommended:

=== "Cloudflare"
    ```{.yaml linenums="1"}
    https://cp.cloudflare.com
    ```

=== "Google"
    ```{.yaml linenums="1"}
    https://www.gstatic.com/generate_204
    ```

### health-check.interval

The health check interval in seconds. When enabled, `0` or omitted means `300`.

### health-check.timeout

The health check timeout in milliseconds. `0` or omitted uses the host's latency test timeout, or `5000` if the host has not set one.

### health-check.lazy

Lazy mode, `true` by default: no testing is performed while the provider's nodes are not in use.

### health-check.expected-status

See [expected-status](../proxy-groups/index.md#expected-status).

## override

Overrides the content of every node in the provider. Fields that are not set keep the node's original values. The following fields are supported:

### override.additional-prefix

Adds a fixed prefix to node names.

### override.additional-suffix

Adds a fixed suffix to node names.

### override.proxy-name

Performs regular expression replacement on node names, applied in order. Both `pattern` and `target` are required: the matching regular expression and the replacement target, which can reference capture groups with `$1` and so on.

Replacement is performed before `additional-prefix` / `additional-suffix` are added.

### Other override options

The following fields are written directly into every node and have the same meaning as the node fields of the same name:

* [tfo](../proxies/index.md#tfo)
* [mptcp](../proxies/index.md#mptcp)
* [udp](../proxies/index.md#udp)
* [udp-over-tcp](../proxies/ss.md#udp-over-tcp) (Shadowsocks)
* [up / down](../proxies/hysteria2.md#updown) (Hysteria / Hysteria2)
* [skip-cert-verify](../proxies/tls.md#skip-cert-verify)
* [name-cert-verify](../proxies/tls.md#name-cert-verify)
* [dialer-proxy](../proxies/index.md#dialer-proxy)
* [interface-name](../proxies/index.md#interface-name)
* [routing-mark](../proxies/index.md#routing-mark)
* [ip-version](../proxies/index.md#ip-version)

## filter

Selects nodes whose names match a keyword or [regular expression](https://github.com/ziishaned/learn-regex/blob/master/translations/README-cn.md). Multiple regular expressions can be separated with `` ` ``.

Nodes are output grouped in segment order, and each node appears only once. If no nodes remain after filtering, loading the provider fails.

## exclude-filter

Excludes nodes whose names match a keyword or regular expression, written the same way as `filter`; multiple regular expressions can be separated with `` ` ``.

## exclude-type

Excludes nodes by type. Regular expressions are not supported; separate multiple types with `|`. The comparison uses the `type` value in the configuration file (such as `ss` and `vmess`), case-insensitively.

## payload

The node list. When `type: inline`, it is the provider content. When `type: http` / `file`, these are fallback nodes used until the provider content is loaded successfully for the first time.
