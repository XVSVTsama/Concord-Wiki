# <span class="concord-new-title">header-rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-header-rewrite}

Type: list, one string per item. Omitted: no header-rewrite entries.

```yaml
http:
  header-rewrite:
    - ^https://api\.example\.com/ request-add X-Client stash
    - ^https://api\.example\.com/ response-del X-Ad
    - ^https://api\.example\.com/ response-replace-regex Server nginx concord
```

## <span class="concord-new-title">`^https://api\.example\.com/ request-add X-Client stash`</span> {#header-rewrite-form}

The stage is `request` or `response`; all matching items run in list order, later items seeing earlier header changes, and header names match case-insensitively.

## <span class="concord-new-title">add</span> {#header-rewrite-add}

The value is the rest of the line and may contain spaces; it appends one header, coexisting with an existing one of the same name.

## <span class="concord-new-title">del</span> {#header-rewrite-del}

No value is written; all values of the header are deleted.

## <span class="concord-new-title">replace</span> {#header-rewrite-replace}

The value is the rest of the line and may contain spaces; it replaces all values of the header with this one.

## <span class="concord-new-title">replace-regex</span> {#header-rewrite-replace-regex}

The value is `<regex> <replacement>`; regex replacement runs on each value of the header, replacing every match, and the replacement may contain spaces and capture-group references.
