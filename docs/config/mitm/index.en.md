---
description: "Concord MITM: HTTPS interception and decryption, rewrite lines, Map Local, scripts, and Surge/Loon/Stash/Quantumult X module formats."
---

# MITM {#mitm}

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
```

MITM lets Concord inspect and modify HTTP/HTTPS traffic passing through the proxy, covering both requests and responses.

## `hostname` {#scope-https}

```yaml
hostname:
  - "api.example.com"
```

HTTPS connections listed in `hostname` have their TLS terminated and take part in subsequent rewrites.

## `http://api.example.com/` {#scope-http}

```text
http://api.example.com/
```

Plaintext HTTP is also read and rewritten. When the device does not trust the CA or TLS decryption is disabled, HTTPS connections are passed through as-is, and only plaintext requests are handled (see [`decrypt-tls`](module-keys.md#decrypt-tls)).

## `https://other.example.com/` {#scope-other}

```text
https://other.example.com/
```

Connections that do not match are not decrypted with TLS and are forwarded directly.

**Request header rewrite → URL rewrite and Map Local → request body mock → request body rewrite → request scripts**

**Response header rewrite → response body rewrite → response scripts**

Within the same stage, each subsequent step continues from the result modified by the previous step. For the kinds of rule lines, see [Rewrite lines](rewrite.md) and [Scripts](script.md).

## enable {#enable}

Whether to enable MITM. Boolean, default `false`; only when set to `true` are the capabilities listed in this section loaded and executed.

In an iOS Packet Tunnel host the core does not run MITM: the profile's `mitm` section is applied as off, and its scripts do not run.

- [hostname](hostname.md)
- [modules](module-keys.md)
- [limits](limits.md)

## url-rewrite {#url-rewrite}

```yaml
url-rewrite:
  - '^https://ads\.example\.com/ _ reject'
```

A list of rewrite lines, empty by default; used to replace the request URL, return a redirect, or generate a rejection response directly. For the field syntax, see [Rewrite lines](url-rewrite.md#url-rewrite).

## header-rewrite {#header-rewrite}

```yaml
header-rewrite:
  - 'http-request ^https://api\.example\.com/ header-add X-Client concord'
```

A list of rewrite lines, empty by default; used to add, delete, or replace request and response headers. For the field syntax, see [Rewrite lines](header-rewrite.md#header-rewrite).

## body-rewrite {#body-rewrite}

```yaml
body-rewrite:
  - 'http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))'
```

A list of rewrite lines, empty by default; modifies request bodies and response bodies with regular-expression replacements or jq expressions. For the field syntax, see [Rewrite lines](body-rewrite.md#body-rewrite).

## map-local {#map-local}

```yaml
map-local:
  - '^https://api\.example\.com/ping data-type=json data={"ok":true}'
```

A list of rewrite lines, empty by default; a matching request is answered directly with local data and is not sent upstream. For the field syntax, see [Rewrite lines](map-local.md#map-local).

## request-body-mock {#request-body-mock}

```yaml
request-body-mock:
  - '^https://api\.example\.com/ping data-type=json data={"ping":1}'
```

A list of rewrite lines, empty by default; replaces the request body with local data and then sends the request upstream. The parameters are the same as `map-local`, except there is no `status-code`. For the field syntax, see [Rewrite lines](request-body-mock.md#request-body-mock).

## script {#script}

```yaml
script:
  - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

A list of script lines, empty by default; each line declares a script executed by QuickJS. For the script line syntax and runtime API, see [Scripts](script.md).
