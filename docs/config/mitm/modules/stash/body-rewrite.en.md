# <span class="concord-new-title">body-rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#http-body-rewrite}

Type: list, one string per item. Omitted: no body-rewrite entries.

```yaml
http:
  body-rewrite:
    - ^https://api\.example\.com/ response-jq del(.ads)
    - ^https://api\.example\.com/ response-json-del data.ads
    - ^https://api\.example\.com/ response-replace-regex "ad":true "ad":false
```

## <span class="concord-new-title">`^https://api\.example\.com/ response-jq del(.ads)`</span> {#body-rewrite-form}

The stage is `request` or `response`; all matching items run in list order, later items seeing earlier body changes.

## <span class="concord-new-title">Key paths</span> {#body-rewrite-key-path}

Key paths follow Loon, as in `data.ads[0].id`, with an optional `$` or `$.` prefix; a value written by `json-add` or `json-replace` is that JSON value when written as JSON, otherwise that string.

## <span class="concord-new-title">replace-regex</span> {#body-rewrite-replace-regex}

Arguments are regex-and-replacement pairs, possibly several, each pair without spaces and the replacement able to reference capture groups; pairs run in turn, each seeing the previous result.

## <span class="concord-new-title">jq</span> {#body-rewrite-jq}

The argument is a jq expression, taken as the rest of the line and allowed to contain spaces; jq runs on the body.

## <span class="concord-new-title">json-add</span> {#body-rewrite-json-add}

Arguments are key-path-and-value pairs; only paths that are missing or `null` are written.

## <span class="concord-new-title">json-replace</span> {#body-rewrite-json-replace}

Arguments are key-path-and-value pairs; only paths neither `null` nor `false` are touched.

## <span class="concord-new-title">json-del</span> {#body-rewrite-json-del}

The argument is a key path; only paths neither `null` nor `false` are deleted.
