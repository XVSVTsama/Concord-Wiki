# <span class="concord-new-title">`[rewrite_local]`</span> <span class="concord-new-badge">✦ New in Concord</span> {#rewrite-local}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
```

### <span class="concord-new-title">Reading by form</span> {#rewrite-local-forms}

Each line in the section is read as a filter rule, a rewrite, or a task, by its form.

### <span class="concord-new-title">When omitted</span> {#rewrite-local-omitted}

Rewrite lines may also sit as bare lines or in either of the other two `_local` sections. The effect is the same.

### <span class="concord-new-title">The name does not limit the forms</span> {#rewrite-local-name}

### <span class="concord-new-title">Filter-rule lines</span> {#rewrite-local-filter}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

A filter-rule line enters the rule table. Its place is before the profile's rules.

### <span class="concord-new-title">Rewrite lines</span> {#rewrite-local-rewrite}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
```

A rewrite line enters `mitm.url-rewrite`.

### <span class="concord-new-title">MITM key lines</span> {#rewrite-local-mitm-key}

MITM key lines are read as bare lines or in the `[mitm]` section.
