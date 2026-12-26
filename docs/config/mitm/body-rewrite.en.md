---
description: "Concord MITM rewrite line body-rewrite: regex and jq replacement in request and response bodies."
---

# body-rewrite {#body-rewrite}

```text
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

## Direction prefix {#body-rewrite-direction}

The `http-request` or `http-response` prefix is required to specify whether the request body or the response body is processed.

## Execution order {#body-rewrite-order}

All matching lines take effect in list order, with each later line continuing from the body rewritten by the previous line.

## Compressed bodies {#body-rewrite-compressed}

A compressed body with `Content-Encoding` is first decoded into text before matching and rewriting; whenever the body is modified, `Content-Encoding` is removed on sending and the body is sent as uncompressed UTF-8 content.

## Regex form {#正则形式}

```text
http-response ^https://api\.example\.com/ "vip":false "vip":true "level":0 "level":9
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

### Pairs {#body-regex-pairs}

For each rule, body regular expressions and replacement texts must come in pairs, and multiple pairs may be written in succession; the pairs are applied in the order written, with each later pair processing the text produced by the previous pair.

### ^ and $ {#body-regex-line-anchors}

Body regular expressions are compiled in multiline mode by default, so `^` and `$` match the start and end of each line respectively.

### . and (?s) {#body-regex-dot}

The wildcard `.` does not match newline characters by default; adding `(?s)` allows `.` to match newlines, enabling multi-line matching.

### All matches {#body-regex-all-matches}

Every position matched by each regular expression is replaced, and replacement text supports capture-group references.

### Patterns and replacements containing spaces {#body-regex-quoting}

```text
http-response ^https://api\.example\.com/ "vip": false "vip": true
```

## jq form {#jq-形式}

```text
http-request-jq ^https://api\.example\.com/track del(.device_id)
http-response-jq ^https://api\.example\.com/user .vip = true | .level = 9
```

### Expression takes the rest of the line {#body-jq-expression}

The jq expression takes all content on the rule line after the URL up to the end of the line, so it may contain spaces and quotes; if the entire expression is wrapped in one pair of quotes (single or double), that pair is removed when parsing.

### Single JSON value {#body-jq-single-value}

The body must parse as a single JSON value; the jq expression may produce multiple results, but only the first result is serialized and used as the new body. If the body is not valid JSON, the line makes no change and leaves the body as it was.

### empty {#body-jq-empty}

```text
http-response-jq ^https://api\.example\.com/ empty
```

If the expression produces no result (for example `empty`), or evaluation fails, or the body is not JSON, the body is left unchanged.

### Nesting depth and time limit {#body-jq-limits}

Body JSON may have at most 127 levels of nesting; reaching 128 levels is treated as unparseable and the rewrite is skipped. The entire body-rewrite stage (all regex and jq rules in that stage) shares one 5-second budget. Collecting the body, waiting for a jq execution slot, and estimating the syntax-tree size happen before the timer starts and are not counted in those 5 seconds; waiting for the execution slot itself can take up to another 5 seconds, so the stage may take longer than 5 seconds in total.
