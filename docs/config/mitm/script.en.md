---
description: "Concord MITM scripts: script line parameters, the http-request/http-response/rule/dns/cron/event types, and legacy lines."
---

# <span class="concord-new-title">Scripts</span> <span class="concord-new-badge">✦ New in Concord</span> {#script}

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

Scripts handle requests and responses. `clean.js` sits in the resource directory (`mitm/resources/` under the home directory). With the HTTPS host name in the [`hostname`](hostname.md#hostname) list and the device trusting the CA, a script reads the decrypted content.

## <span class="concord-new-field">requires-body=true</span> {#intro-requires-body-true}

The script runs after the complete response body has arrived.

## <span class="concord-new-field">requires-body=false</span> {#intro-requires-body-false}

The script runs when the response headers arrive. `$response.body` does not appear.

## <span class="concord-new-field">$done</span> {#intro-done}

```javascript
$done({})
```

`$done(...)` gives the result of the run. `$done({})` means no change, and the response reaches the client.

## <span class="concord-new-field">`clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js`</span> {#script-line-form}

```text
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=clean.js
daily = type=cron,cronexp="0 9 * * *",script-path=daily.js
```

### <span class="concord-new-field">Name omitted</span> {#script-line-name-omitted}

The name may be omitted. The script file name is then used as the name.

### <span class="concord-new-field">Parameter name case</span> {#script-line-parameter-case}

Parameter names are case-insensitive.

### <span class="concord-new-field">Quotes</span> {#script-line-quotes}

Values containing spaces are quoted.

### <span class="concord-new-field">Comma separation</span> {#script-line-commas}

```text
clean = type=http-response,pattern=^https://api\.example\.com/.{1,2},script-path=clean.js
clean = type=http-response,pattern=^https://api\.example\.com/,script-path=clean.js,argument="region=CN,level=2"
```

### <span class="concord-new-field">Same parameter several times</span> {#script-line-duplicate-parameters}

When the same parameter is written several times, the last one wins.

- [type](script-type.md)
- [script-path / timeout / argument / argument-json](script-argument.md)
- [pattern / request-head / response-head](script-pattern.md)
- [requires-body / binary-body-mode / full-header-mode / max-size](script-body.md)
- [cronexp / event-name / tag](script-cron-event.md)
- [`http-request ^https://api\.example\.com/ script-path=clean.js,tag=clean,requires-body=true`](script-legacy.md)
