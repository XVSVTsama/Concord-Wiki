# `[rewrite_local]` {#rewrite-local}

`[rewrite_local]` is used to hold rewrite lines, but the section name does not change the line form: filter-rule or task lines written here are still parsed by their own type.

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
```

### Reading by form {#rewrite-local-forms}

Lines inside the section are still identified by form: rewrite lines enter the rewrite lists by type, filter-rule lines enter the rule table, and task lines enter the script list.

### When omitted {#rewrite-local-omitted}

This section can be omitted: rewrite lines written as bare lines, or placed in the other two `_local` sections, work the same way.

### The name does not limit the line form {#rewrite-local-name}

`[rewrite_local]` only marks the position and does not limit the kind of line; filter-rule lines here still belong to the rule table, and task lines still belong to the script list.

### Filter-rule lines {#rewrite-local-filter}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

Filter-rule lines enter the rule table, placed before the profile's own rules.

### Rewrite lines {#rewrite-local-rewrite}

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
```

Rewrite lines are routed by type: URL rewrites enter `mitm.url-rewrite`, header rewrites enter `mitm.header-rewrite`, body rewrites enter `mitm.body-rewrite`, Map Local and `echo-response` enter `mitm.map-local`, and script lines enter `mitm.script`.

### MITM key lines {#rewrite-local-mitm-key}

MITM key lines are not read in this section and are ignored as unreadable lines when encountered; such key lines are read only as bare lines and in the `[mitm]` section.
