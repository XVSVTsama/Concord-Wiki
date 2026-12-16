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

## <span class="concord-new-field">`hostname`</span> {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

HTTPS hosts written into `hostname` are decrypted.

## <span class="concord-new-field">`http://api.example.com/`</span> {#scope-http}

```text
http://api.example.com/
```

Plaintext HTTP is handled too. When the CA is not trusted, HTTPS is forwarded as-is and only plaintext HTTP is handled (see [`decrypt-tls`](module-keys.md#decrypt-tls)).

## <span class="concord-new-field">`https://other.example.com/`</span> {#scope-other}

```text
https://other.example.com/
```

Other connections are forwarded as-is, without decryption.

**Request header rewrite → URL rewrite and Map Local → request body mock → request body rewrite → request scripts**

**Response header rewrite → response body rewrite → response scripts**

Later steps see what earlier steps already changed. For each kind of line, see [Rewrite lines](rewrite.md) and [Scripts](script.md).

## enable {#enable}

The switch that turns MITM on. A boolean, `true/false`, default `false`.

- [hostname / hostname-disabled / skip-server-cert-verify / skip-server-cert-verify-hostname / client-source-address / auto-quic-block / h2](hostname.md)
- [modules / module-policy / decrypt-tls / ca-fingerprint / module-language](module-keys.md)
- [limits](limits.md)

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

## <span class="concord-new-field">Example</span> {#example}

See the field examples above.
