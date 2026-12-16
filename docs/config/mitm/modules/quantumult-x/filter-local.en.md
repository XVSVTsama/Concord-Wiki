# <span class="concord-new-title">`[filter_local]`</span> <span class="concord-new-badge">✦ New in Concord</span> {#filter-local}

```text
[filter_local]
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Reading by form</span> {#filter-local-forms}

### <span class="concord-new-title">When omitted</span> {#filter-local-omitted}

Filter-rule lines may also sit as bare lines or in either of the other two `_local` sections; the effect is the same.

### <span class="concord-new-title">Filter-rule lines</span> {#filter-local-filter}

Filter-rule lines enter the rule table, before the profile's rules, keeping their order in the snippet; see [Filter rules](filter.md).

### <span class="concord-new-title">Rewrite and task lines</span> {#filter-local-other}

Rewrite lines in the section enter the rewrite lists; task lines enter `mitm.script`.

### <span class="concord-new-title">MITM key lines</span> {#filter-local-mitm-key}
