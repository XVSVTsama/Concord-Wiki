# <span class="concord-new-title">Body Rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#body-rewrite-page}

## <span class="concord-new-title">`[Body Rewrite]`</span> {#body-rewrite}

```text
[Body Rewrite]
http-response-jq ^https://api\.example\.com/ .data |= map(select(.ad != true))
http-request ^https://api\.example\.com/login "password":"[^"]*" "password":""
```

The direction prefix is required, in regex or jq form; lines enter the configuration `mitm.body-rewrite` after the configuration's own lines (modules in module order, lines in line order, the list unchanged when this section is omitted), and all matching lines run in order, later lines seeing the body as changed by earlier ones.
