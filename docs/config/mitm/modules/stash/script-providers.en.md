# <span class="concord-new-title">Script management</span> <span class="concord-new-badge">✦ New in Concord</span> {#script-providers}

`script-providers` gives each script's code by script name.
The key matches the `name` in `http.script` and `cron.script`:

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
  daily:
    payload: |
      $done();
```

## <span class="concord-new-title">`url`</span> {#script-providers-url-first}

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
    path: clean.js
    payload: |
      $done();
```

When all three are given, the effective script is the `url` one.

## <span class="concord-new-title">`path`</span> {#script-providers-path-next}

```yaml
script-providers:
  clean:
    path: clean.js
    payload: |
      $done();
```

Without `url` it is the `path` one.

## <span class="concord-new-title">`payload`</span> {#script-providers-payload-last}

```yaml
script-providers:
  daily:
    payload: |
      $done();
```

With neither `url` nor `path` it is `payload`.

## <span class="concord-new-title">One `name`, several references</span> {#script-providers-shared}

```yaml
http:
  script:
    - name: clean
cron:
  script:
    - name: clean
```

One `script-providers` entry may be referenced by several `http.script` and `cron.script` entries under the same `name`.

## <span class="concord-new-field">url</span> {#url}

Type: string. Omitted: the same entry's `path`, else its `payload`.

```yaml
  clean:
    url: https://cdn.test/clean.js
```

## <span class="concord-new-field">path</span> {#path}

Type: string. Omitted: the same entry's `payload` (`url`, when given, takes precedence).

```yaml
  clean:
    path: clean.js
```

## <span class="concord-new-field">payload</span> {#payload}

Type: string. Omitted: the code is the same entry's `url` or `path`.

```yaml
  daily:
    payload: |
      $done();
```

`payload` is the full script text.

### <span class="concord-new-title">Precedence</span> {#cron-payload-precedence}

```yaml
  daily:
    payload: |
      $done();
```

