---
description: "Concord MITM scripts: script line parameters, the http-request/http-response/rule/dns/cron/event types, and legacy lines."
---

# Scripts {#script}

```{.yaml linenums="1"}
mitm:
  enable: true
  hostname:
    - "api.example.com"
  script:
    - 'clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js'
```

```javascript
if (!$response.body) {
  $done({});
} else {
  const data = JSON.parse($response.body);
  delete data.ads;
  $done({ body: JSON.stringify(data) });
}
```

Scripts can process HTTP requests and responses and also support rule, DNS, cron, and event types. The example's `clean.js` is read from the resource directory (`mitm/resources/` under the home directory). An HTTPS script can read the decrypted request or response content only when the target host appears in [`hostname`](hostname.md#hostname) and the device trusts the CA.

## requires-body=true {#intro-requires-body-true}

With `requires-body` enabled, the script runs only after the complete body has been read, and can read the body in `$response.body` or `$request.body`.

## requires-body=false {#intro-requires-body-false}

With `requires-body` disabled (the default), the script runs as soon as the response headers arrive; `$response.body` (and `$request.body` in a request script) does not appear.

## $done {#intro-done}

```javascript
$done({})
```

A script submits its result through `$done(...)`. Calling `$done({})` means no changes, and the response is passed directly to the client.

## `clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js` {#script-line-form}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

### Name omitted {#script-line-name-omitted}

The name to the left of the equals sign may be omitted; the file name from the script path is then used as the name automatically.

### Parameter name case {#script-line-parameter-case}

Parameter names, like `type`, are case-insensitive.

### Quotes {#script-line-quotes}

A value containing spaces or commas is enclosed in quotes; commas inside quotes, character classes, or braces are not treated as separators.

### Comma separation {#script-line-commas}

```text
clean = type=http-response,pattern=^https://api\.example\.com/.{1,2},script-path=clean.js
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

### Same parameter several times {#script-line-duplicate-parameters}

When the same parameter appears repeatedly, a later value overrides an earlier one, and only the last written value takes effect.

- [type](script-type.md)
- [Script parameters](script-argument.md)
- [Match conditions](script-pattern.md)
- [Runtime options](script-body.md)
- [Scheduling and identifiers](script-cron-event.md)
- [`http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true`](script-legacy.md)
