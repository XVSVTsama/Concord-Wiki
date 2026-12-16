# <span class="concord-new-title">header-rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-header-rewrite}

Type: list, each entry one string. Omitted: no header rewrite entries.

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

## <span class="concord-new-title">`<URL regex> <phase>-<action> <header name> [value]`</span> {#header-rewrite-form}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
```

The phase is `request` or `response`, deciding whether request or response headers are edited.

## <span class="concord-new-title">Execution order</span> {#header-rewrite-order}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
```

All matching entries run in list order. Later ones see the headers earlier ones changed.

## <span class="concord-new-title">Header-name matching</span> {#header-rewrite-name-matching}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-del X-Ad
```

Header names match case-insensitively.

## <span class="concord-new-title">add</span> {#header-rewrite-add}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
```

The value is the rest of the line and may contain spaces. Appends one header; an existing header of the same name coexists with it.

## <span class="concord-new-title">del</span> {#header-rewrite-del}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-del X-Ad
```

No value is written. Deletes all values of that header.

## <span class="concord-new-title">replace</span> {#header-rewrite-replace}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace Server concord
```

The value is the rest of the line and may contain spaces. Replaces all values of that header with this one.

## <span class="concord-new-title">replace-regex</span> {#header-rewrite-replace-regex}

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

The value is `<regex> <replacement>`. Regex-replaces each value of that header, all matches; the replacement may contain spaces and reference capture groups.
