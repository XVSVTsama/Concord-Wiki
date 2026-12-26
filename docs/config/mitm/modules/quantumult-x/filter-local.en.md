# `[filter_local]` {#filter-local}

`[filter_local]` is the common section header for filter rules. It only marks a position; lines inside the section are still routed by their form.

```text
[filter_local]
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
```

### Reading by form {#filter-local-forms}

Lines inside the section are still sorted by form: filter-rule lines enter the rule table, rewrite lines enter the corresponding rewrite lists, and task lines enter `mitm.script`; other unrecognized lines are ignored.

### When omitted {#filter-local-omitted}

This section can be omitted: filter-rule lines written as bare lines, or placed in the other two `_local` sections, have the same effect.

### Filter-rule lines {#filter-local-filter}

Filter-rule lines enter the rule table, placed as a whole before the profile's rules, keeping their order in the snippet; see [Filter rules](filter.md) for the syntax.

### Rewrite and task lines {#filter-local-other}

If rewrite or task lines appear in this section, they enter the rewrite lists and `mitm.script` respectively according to their form, unchanged by the section name.

### MITM key lines {#filter-local-mitm-key}

MITM key lines are not read here: keys such as `hostname = …` written into this section are ignored as unreadable lines; such key lines are read only as bare lines or in the `[mitm]` section.
