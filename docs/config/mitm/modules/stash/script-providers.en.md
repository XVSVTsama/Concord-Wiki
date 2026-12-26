# Managed scripts {#script-providers}

`script-providers` stores script bodies keyed by script name; the names correspond to `name` in `http.script` and `cron.script`, and one script name may be referenced from several places:

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
  daily:
    payload: |
      $done();
```

Within one item, the module chooses the script body in the order `url`, `path`, `payload`: first `url`, then `path` if absent, and finally `payload`.

## url {#url}

```yaml
    url: https://cdn.test/clean.js
```

Type: string. When set, it takes precedence over the same item's `path` and `payload`; the script body is loaded from this address, with the same address resolution rules as `path`. When omitted, the same item's `path` is checked next, and only if that is also absent is `payload` used.

## path {#path}

```yaml
    path: clean.js
```

Type: string. When starting with `http://` or `https://`, it is read as a remote URL; any other form must correspond to a module attachment, and a missing attachment causes the script to be ignored. When `url` is provided, `url` takes precedence; `payload` is used only when neither `url` nor `path` is provided.

## payload {#payload}

```yaml
    payload: |
      $done();
```

Type: string, containing the complete script source. It takes effect only when the same item has neither `url` nor `path`; the module writes the inline content as a resource file for script rules referencing that name to read.
