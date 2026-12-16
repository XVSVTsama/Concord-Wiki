---
description: "Concord MITM rewrite line body-rewrite: regex and jq replacement in request and response bodies."
---

# <span class="concord-new-title">body-rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#body-rewrite}

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

## <span class="concord-new-field">Direction prefix</span> {#body-rewrite-direction}

The direction prefix is required.

## <span class="concord-new-field">Execution order</span> {#body-rewrite-order}

All matching lines run in list order. Later lines see the body as earlier lines changed it.

## <span class="concord-new-field">Compressed bodies</span> {#body-rewrite-compressed}

Compressed bodies take part in matching and rewriting as decoded text. The rewritten body is UTF-8 text without `Content-Encoding`.

## <span class="concord-new-field">Regex form</span> {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### <span class="concord-new-field">Pairs</span> {#body-regex-pairs}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
```

Body patterns and replacements come in pairs, and there may be several pairs. Pairs run in order, and a later pair sees the result of the earlier one.

### <span class="concord-new-field">^ and $</span> {#body-regex-line-anchors}

`^` and `$` match the start and end of each line.

### <span class="concord-new-field">. and (?s)</span> {#body-regex-dot}

`.` does not cross lines. `(?s)` makes it cross lines.

### <span class="concord-new-field">All matches</span> {#body-regex-all-matches}

All matches in the body are replaced. Replacements may reference capture groups.

### <span class="concord-new-field">Patterns and replacements with spaces</span> {#body-regex-quoting}

```text
http-response ^https://api\.example\.com/ "vip": false "vip": true
```

## <span class="concord-new-field">jq form</span> {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

### <span class="concord-new-field">Expression takes the rest of the line</span> {#body-jq-expression}

The jq expression takes all remaining text to the end of the line and may contain spaces and quotes. When enclosed as a whole in a pair of quotes, the quotes are removed.

### <span class="concord-new-field">Single JSON value</span> {#body-jq-single-value}

The body is a single JSON value. The first value the expression produces becomes the new body.

### <span class="concord-new-field">empty</span> {#body-jq-empty}

```text
http-response-jq ^https://api\.example\.com/ empty
```

When the expression produces no output, as with `empty`, the body stays as it was.

### <span class="concord-new-field">Nesting depth and time limit</span> {#body-jq-limits}

Body JSON nesting is limited to 128 levels. The whole stage has a 5-second time limit.
