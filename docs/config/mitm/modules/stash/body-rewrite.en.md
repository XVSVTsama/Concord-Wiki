# body-rewrite {#http-body-rewrite}

HTTP body rewriting selects requests by URL regex and modifies the body in the request phase or response phase. The configuration is a list of strings; each item writes the URL regex, action, and action arguments in order. Matching rules execute in configuration order, and a later rule processes the body rewritten by the earlier rule. When the body is read, compressed content is decoded first; whenever the body changes, the old content-encoding header is removed and the result continues uncompressed.

```yaml
http:
  body-rewrite:
    - '^https://api\.example\.com/ response-replace-regex old new'
    - '^https://api\.example\.com/ response-jq del(.debug) | .name = "Stash"'
    - '^https://api\.example\.com/ response-json-replace data.name "Stash"'
    - '^https://api\.example\.com/ response-json-add meta.enabled true'
    - '^https://api\.example\.com/ response-json-del debug internal.trace'
```

## `^https://api\.example\.com/ response-jq del(.ads)` {#body-rewrite-form}

An action name starts with `request-` or `response-`, acting on the request body or response body respectively, and the rest determines how the body is rewritten; in the example above, `del(.ads)` is the expression of the `jq` action.

## Key paths {#body-rewrite-key-path}

Paths of JSON actions (`json-add`, `json-replace`, `json-del`) are not required to start with a dot and also support array-index notation such as `items[0].name`; common forms starting with `.` or `$` are recognized as well. Paths and values are separated by whitespace, so each path and each value must be a single argument containing no whitespace. When a value parses as JSON it is used as a JSON literal; otherwise it is treated as a string.

## replace-regex {#body-rewrite-replace-regex}

`request-replace-regex` and `response-replace-regex` accept one or more “regex replacement” argument pairs. Each pair replaces all matches in the body, and the pairs act in written order on the previous pair's result; both the regex and the replacement text are split by whitespace and cannot contain whitespace, and the replacement text supports capture and escape syntax such as `$1`, `${1}`, `$0`, and `$$`.

## jq {#body-rewrite-jq}

`request-jq` and `response-jq` parse the body as JSON, execute the jq expression, and serialize the result. The expression may include assignment, deletion, filtering, pipes, and other operations, and spaces are allowed. When the body is not valid JSON, the expression produces no output, or execution fails, this step leaves the body unchanged.

## json-add {#body-rewrite-json-add}

`request-json-add` and `response-json-add` use the format “path value [path value ...]”. The given value is written only when the target path is missing or its current value is `null`; an existing non-`null` value (including `false`) is not overwritten.

## json-replace {#body-rewrite-json-replace}

`request-json-replace` and `response-json-replace` likewise accept paired “path value” arguments. Replacement occurs only when the current value is neither `null` nor `false`; a missing path is not created automatically.

## json-del {#body-rewrite-json-del}

`request-json-del` and `response-json-del` accept “path [path ...]”. Deletion occurs only when the current value is neither `null` nor `false`; a path that does not exist produces no error.
