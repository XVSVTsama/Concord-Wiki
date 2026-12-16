# <span class="concord-new-title">cron</span> <span class="concord-new-badge">✦ New in Concord</span> {#cron}

Each `cron.script` entry is written as in
[`http.script`](http.md#http-script), with a cron expression as the
trigger:

```yaml
cron:
  script:
    - name: daily
      cron: "0 9 * * *"
script-providers:
  daily:
    url: https://cdn.test/daily.js
```

| Name | Notes |
|---|---|
| `cron` | The cron expression, required |

## script-providers {#script-providers}

`script-providers` gives each script's code by script name. The
key matches the `name` in `http.script` and `cron.script`:

```yaml
script-providers:
  clean:
    url: https://cdn.test/clean.js
```

| Name | Type | Default | Notes |
|---|---|---|---|
| `url` | String | — | The script URL |
| `path` | String | — | The script path |
| `payload` | String | — | The script's full text |

When all three are given, the effective script is the `url`
one; without `url` it is the `path` one; with neither `url`
nor `path` it is `payload`.
