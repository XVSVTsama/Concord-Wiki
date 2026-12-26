# Proxy Providers

A proxy provider loads nodes from a local file, a remote URL, or inline `payload`, for [proxy groups](../proxy-groups/index.md) to reference via `use` or `include-all`. For the format of the file or downloaded content, see [File Content](content.md).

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

Required. The key name under `proxy-providers`, such as `provider1`. Names must not be duplicated, and the reserved name `default` cannot be used.


## type

Required. Specifies the node source: `http`, `file`, or `inline`.

* `http` downloads from `url` and caches the content at `path`.
* `file` reads the local file specified by `path` and reloads whenever the file changes.
* `inline` writes nodes directly in `payload`.

## url

Required when `type: http`; the URL from which subscription content is downloaded.

## path

Required when `type: file`, specifying the file path to read; optional when `type: http`, serving as the cache path for downloaded content, with `proxies/<MD5 of the url>` under the home directory used when omitted. The path must fall inside the home directory, must not pass through a symbolic link, and must not be inside `etag-cache/`.

## interval

Only meaningful for `type: http`; the interval for scheduled updates, in seconds. With `0` or omitted, there are no scheduled updates and a failed first load is not retried; with a positive number, a failed first load is retried continuously until it succeeds.

An update of `type: http` uses ETag conditional requests controlled by [`etag-support`](../general.md#etag-support) (on by default).

## proxy

For `type: http`, downloads and updates are performed through the specified node or proxy group.

## size-limit

For `type: http`, limits the maximum number of bytes of downloaded content. A positive number is used as the limit; `0`, a negative number, or omitted means a limit of 64 MiB.

## header

Custom HTTP request headers added for `type: http`. Each header name corresponds to a list of strings; a single string can also be written directly.

## dialer-proxy

Sets [dialer-proxy](../proxies/index.md#dialer-proxy) for every node in the provider so they dial through the specified outbound. If `override.dialer-proxy` is also written, the value in `override` takes precedence.

## age-secret-key

When the provider content is age-encrypted, write the decryption private key here. The encrypted content must be in the ASCII armor format of [age-encryption.org/v1](https://age-encryption.org/v1), and the private key is the x25519 `AGE-SECRET-KEY-1...`; post-quantum keys starting with `AGE-SECRET-KEY-PQ-` are currently not supported.

## health-check

Performs health checks (latency tests) on the provider nodes.

### health-check.enable

Whether to enable health checks. The default is `false`; when disabled, no periodic testing is performed.

### health-check.url

The URL used for health checks. Set it when enabling; if left empty, no periodic testing is performed.

=== "Cloudflare"
    ```{.yaml linenums="1"}
    https://cp.cloudflare.com
    ```

=== "Google"
    ```{.yaml linenums="1"}
    https://www.gstatic.com/generate_204
    ```

### health-check.interval

The periodic check interval after enabling, in seconds. `0` or omitted means `300`.

### health-check.timeout

The timeout for each health check, in milliseconds. `0` or omitted uses the host latency test timeout, or `5000` if the host has not set one.

### health-check.lazy

The default is `true`. When enabled, the first test at startup still runs; afterward, the check is performed at the interval only when the provider nodes have been used recently.

### health-check.expected-status

Has the same meaning as [expected-status](../proxy-groups/index.md#expected-status) on the proxy groups page.

## override

Overrides fields of every node in the provider; fields not written keep the original values of the node. The following fields are supported:

### override.additional-prefix

Adds a fixed prefix to node names.

### override.additional-suffix

Adds a fixed suffix to node names.

### override.proxy-name

Renames nodes by regular expression. Rules in the list are executed one by one in order; each item must provide `pattern` (the matching regex) and `target` (the replacement text). The replacement text can use capture-group references such as `$1` and `${1}`; when followed by a letter, digit, or underscore, it is written as `${1}`. Renaming occurs before `additional-prefix` / `additional-suffix` are added.

### override.tfo

Overrides the [tfo](../proxies/index.md#tfo) switch of the node.

### override.mptcp

Overrides the [mptcp](../proxies/index.md#mptcp) switch of the node.

### override.udp

Overrides the [udp](../proxies/index.md#udp) switch of the node.

### override.udp-over-tcp

Overrides the [udp-over-tcp](../proxies/ss.md#udp-over-tcp) switch of a Shadowsocks node.

### override.up

Overrides the [up](../proxies/hysteria2.md#up) bandwidth of a Hysteria / Hysteria2 node.

### override.down

Overrides the [down](../proxies/hysteria2.md#down) bandwidth of a Hysteria / Hysteria2 node.

### override.skip-cert-verify

Overrides the [skip-cert-verify](../proxies/tls.md#skip-cert-verify) option of the node.

### override.name-cert-verify

Overrides the [name-cert-verify](../proxies/tls.md#name-cert-verify) option of the node.

### override.dialer-proxy

Overrides the [dialer-proxy](../proxies/index.md#dialer-proxy) option of the node.

### override.interface-name

Overrides the [interface-name](../proxies/index.md#interface-name) option of the node.

### override.routing-mark

Overrides the [routing-mark](../proxies/index.md#routing-mark) option of the node.

### override.ip-version

Overrides the [ip-version](../proxies/index.md#ip-version) option of the node.

## filter

Filters nodes by name; either keywords or regular expressions are accepted, and multiple regular expressions are separated by backticks.

Each segment is processed in the original order of the provider, and matching uses the name of the node at that time; within the same segment, the same name is output only once. Because `override` renames nodes in place, a later segment may match a new name produced by renaming, so the same original node is output and renamed again; as a result, multiple copies may appear in the final list.

Regular expressions in `filter`, `exclude-filter`, and `override.proxy-name` match with Rust `regex` semantics; `.NET`-only syntax (such as the `(?n)` option or a `\cA` control-character escape) is not supported, and such a pattern fails profile loading.

## exclude-filter

Excludes nodes by name; either keywords or regular expressions are accepted, and multiple regular expressions are separated by backticks; a node matching any segment is excluded.

## exclude-type

Excludes nodes by type; multiple types are separated with `|`. The comparison uses the `type` value in the configuration file (such as `ss` and `vmess`), case-insensitively.

## payload

The node list. When `type: inline`, it is the entire provider content; when `type: http` or `file`, it is fallback nodes used in place of the content until the provider content is loaded successfully for the first time.
