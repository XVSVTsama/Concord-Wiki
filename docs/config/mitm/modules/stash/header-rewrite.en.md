# header-rewrite {#http-header-rewrite}

`http.header-rewrite` adds, deletes, and modifies request or response headers. The configuration is a list of strings, each item one rule; matching rules execute in configuration order.

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

## `^https://api\.example\.com/ request-add X-Client stash` {#header-rewrite-form}

An action name consists of a phase prefix and an operation: the prefix `request-` or `response-` determines whether it acts on the request or the response, followed by `add`, `del`, `replace`, or `replace-regex`. All matching rules execute in list order, and each later rule sees the headers modified by the earlier one; header names match case-insensitively.

## add {#header-rewrite-add}

The value is the entire remainder of the line after the action and header name and may contain spaces. It appends one value to the header; if a header with the same name already exists, the new value coexists with the existing value.

## del {#header-rewrite-del}

No value needs to be written; the rule deletes all values of this header.

## replace {#header-rewrite-replace}

The value is likewise the remainder of the line and may contain spaces. When the header exists, all its old values are replaced by it; when the header does not exist, the rule makes no change.

## replace-regex {#header-rewrite-replace-regex}

The value has the format `<regex> <replacement>`. The regex acts on each value of that header and replaces all matches; the replacement text may contain spaces and supports capture groups. When the header does not exist or nothing matches, it stays unchanged.
