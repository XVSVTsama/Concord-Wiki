# <span class="concord-new-title">Header Rewrite</span> <span class="concord-new-badge">✦ New in Concord</span> {#header-rewrite-page}

## <span class="concord-new-title">`[Header Rewrite]`</span> {#header-rewrite}

```text
[Header Rewrite]
http-request ^https://api\.example\.com/ header-add X-Client concord
http-response ^https://api\.example\.com/ header-del X-Powered-By
^https://api\.example\.com/ header-add X-Client concord
```

An omitted direction prefix means `http-request`; lines enter the configuration `mitm.header-rewrite` after the configuration's own lines (modules in module order, lines in line order, the list unchanged when this section is omitted), all matching lines run in order with later lines seeing the headers as changed by earlier ones, request header rewriting comes before URL rewriting, and response header rewriting before response body rewriting.
