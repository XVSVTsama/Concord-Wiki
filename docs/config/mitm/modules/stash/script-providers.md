# <span class="concord-new-title">管理脚本</span> <span class="concord-new-badge">✦ Concord 新增</span> {#script-providers}

`script-providers` 按脚本名给出脚本本体。键与
`http.script`、`cron.script` 的 `name` 对应：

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

三者都给时最终生效的是 `url` 的脚本。

## <span class="concord-new-title">`path`</span> {#script-providers-path-next}

```yaml
script-providers:
  clean:
    path: clean.js
    payload: |
      $done();
```

不给 `url` 时为 `path` 的脚本。

## <span class="concord-new-title">`payload`</span> {#script-providers-payload-last}

```yaml
script-providers:
  daily:
    payload: |
      $done();
```

`url`、`path` 都不给时为 `payload`。

## <span class="concord-new-title">同一 `name` 多处引用</span> {#script-providers-shared}

```yaml
http:
  script:
    - name: clean
cron:
  script:
    - name: clean
```

同一 `script-providers` 项可被多个 `http.script` 与 `cron.script` 项以同一 `name` 引用。

## <span class="concord-new-field">url</span> {#url}

类型：字符串。省略时：取同项的 `path`，再无则取 `payload`。

```yaml
  clean:
    url: https://cdn.test/clean.js
```

## <span class="concord-new-field">path</span> {#path}

类型：字符串。省略时：取同项的 `payload`（`url` 已给时以 `url` 为准）。

```yaml
  clean:
    path: clean.js
```

## <span class="concord-new-field">payload</span> {#payload}

类型：字符串。省略时：脚本本体取同项的 `url` 或 `path`。

```yaml
  daily:
    payload: |
      $done();
```

`payload` 是脚本全文。

### <span class="concord-new-title">优先级</span> {#cron-payload-precedence}

```yaml
  daily:
    payload: |
      $done();
```

