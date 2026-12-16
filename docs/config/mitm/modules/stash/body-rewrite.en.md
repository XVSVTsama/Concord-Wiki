# <span class="concord-new-title">body-rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-body-rewrite}

Type: list, each entry one string. Omitted: no body rewrite entries.

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

## <span class="concord-new-title">`<URL regex> <phase>-<action> …`</span> {#body-rewrite-form}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
```

The phase is `request` or `response`.

## <span class="concord-new-title">Execution order</span> {#body-rewrite-order}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
```

All matching entries run in list order. Later ones see the body earlier ones changed.

## <span class="concord-new-title">Key paths</span> {#body-rewrite-key-path}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-del data.ads[0].id
```

Key paths are as in Loon: `data.ads[0].id`, with an optional `$` or `$.` prefix.

## <span class="concord-new-title">Value written by `json-add`, `json-replace`</span> {#body-rewrite-json-value}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-add data.new true
```

The written value is the JSON value when written as JSON. Otherwise it is that string.

## <span class="concord-new-title">replace-regex</span> {#body-rewrite-replace-regex}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

The arguments are regex-and-replacement pairs, possibly several. The body is regex-replaced pair by pair, each pair seeing the previous result.

### <span class="concord-new-title">Form of each pair</span> {#body-replace-regex-pairs}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

Neither part of a pair contains spaces. The replacement may reference capture groups.

## <span class="concord-new-title">jq</span> {#body-rewrite-jq}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
```

The argument is a jq expression, the rest of the line, which may contain spaces. Runs jq on the body.

## <span class="concord-new-title">json-add</span> {#body-rewrite-json-add}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-add data.new true
```

The arguments are key-path-and-value pairs. Writes only paths that are missing or `null`.

## <span class="concord-new-title">json-replace</span> {#body-rewrite-json-replace}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-replace data.ad false
```

The arguments are key-path-and-value pairs. Touches only paths that are neither `null` nor `false`.

## <span class="concord-new-title">json-del</span> {#body-rewrite-json-del}

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-json-del data.ads
```

The argument is a key path. Deletes only paths that are neither `null` nor `false`.
