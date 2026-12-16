# <span class="concord-new-title">Sections and bare lines</span> <span class="concord-new-badge">✦ New in Concord</span> {#sections}

### <span class="concord-new-title">Section header</span> {#section-header}

```text
[rewrite_local]
```

A section header is a line of its own, `[name]`. Section names are case-insensitive, and spaces around the name do not count.

### <span class="concord-new-title">Empty and comment lines</span> {#empty-and-comment}

Empty lines have no effect. Comment lines have no effect.

### <span class="concord-new-title">The four forms</span> {#four-forms}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

The four forms are MITM keys, filter rules, rewrites, and tasks.

### <span class="concord-new-title">The form decides the list</span> {#form-decides-list}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
[filter_local]
^https://ads\.example\.com/ url reject-dict
```

A line's form decides which list of the profile it lands in. The section it sits in does not change that: a filter-rule line inside `[rewrite_local]` still enters the rule table, and a rewrite line inside `[filter_local]` still enters the corresponding rewrite list.

### <span class="concord-new-title">Order within a list</span> {#order-in-list}

Within each list, lines keep their order in the snippet.

## <span class="concord-new-title">Bare lines</span> {#bare-lines}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### <span class="concord-new-title">Position</span> {#bare-position}

Each line before the first section header is a bare line.

### <span class="concord-new-title">Reading by form</span> {#bare-forms}

Bare lines are read as one of the four forms: MITM key, filter rule, rewrite, task.

### <span class="concord-new-title">When omitted</span> {#bare-omitted}

In a snippet without bare lines, each line is read by the section it sits in. The effect is the same.

### <span class="concord-new-title">MITM keys among bare lines</span> {#bare-mitm-keys}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

The MITM keys among bare lines are `hostname`, `skip_validating_cert`, and `skip_src_ip`; see [MITM keys](mitm.md).

### <span class="concord-new-title">The other forms</span> {#bare-other-forms}

Filter-rule, rewrite, and task lines are in [Filter rules](filter.md), [Rewrites](rewrite.md), and [Tasks](task.md).

### <span class="concord-new-title">Merged order</span> {#bare-order}

Bare lines and section lines enter the same lists. They are ordered by their position in the snippet, not grouped by position kind.

## <span class="concord-new-title">`[rewrite_local]`</span> {#rewrite-local}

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

The `rewrite` in the section name does not limit the forms.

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

## <span class="concord-new-title">`[filter_local]`</span> {#filter-local}

```text
[filter_local]
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Reading by form</span> {#filter-local-forms}

Each line in the section is read as a filter rule, a rewrite, or a task, by its form.

### <span class="concord-new-title">When omitted</span> {#filter-local-omitted}

Filter-rule lines may also sit as bare lines or in either of the other two `_local` sections. The effect is the same.

### <span class="concord-new-title">Filter-rule lines</span> {#filter-local-filter}

Filter-rule lines enter the rule table, before the profile's rules, keeping their order in the snippet; see [Filter rules](filter.md).

### <span class="concord-new-title">Rewrite and task lines</span> {#filter-local-other}

Rewrite lines in the section enter the rewrite lists. Task lines enter `mitm.script`.

### <span class="concord-new-title">MITM key lines</span> {#filter-local-mitm-key}

MITM key lines are read as bare lines or in the `[mitm]` section.

## <span class="concord-new-title">`[task_local]`</span> {#task-local}

```text
[task_local]
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

### <span class="concord-new-title">Reading by form</span> {#task-local-forms}

Each line in the section is read as a filter rule, a rewrite, or a task, by its form.

### <span class="concord-new-title">When omitted</span> {#task-local-omitted}

Task lines may also sit as bare lines or in either of the other two `_local` sections. The effect is the same.

### <span class="concord-new-title">Task lines</span> {#task-local-task}

Task lines enter `mitm.script`. They run on a cron expression, on a network change, or manually; see [Tasks](task.md).

### <span class="concord-new-title">Filter-rule and rewrite lines</span> {#task-local-other}

Filter-rule lines in the section enter the rule table. Rewrite lines enter the rewrite lists.

### <span class="concord-new-title">MITM key lines</span> {#task-local-mitm-key}

MITM key lines are read as bare lines or in the `[mitm]` section.

## <span class="concord-new-title">`[mitm]`</span> {#mitm}

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

### <span class="concord-new-title">Line form</span> {#mitm-form}

Each line in the section is an MITM key in `key = value` form. Key names are case-insensitive.

### <span class="concord-new-title">When omitted</span> {#mitm-omitted}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

`hostname`, `skip_validating_cert`, and `skip_src_ip` may also sit as bare lines. The other keys sit in this section.

### <span class="concord-new-title">As Surge `[MITM]`</span> {#mitm-surge}

`[mitm]` has the same effect as Surge's `[MITM]`.

### <span class="concord-new-title">Where the keys land</span> {#mitm-targets}

Its keys land in:

- `mitm.hostname`
- `mitm.hostname-disabled`
- `mitm.h2`
- `mitm.skip-server-cert-verify-hostname`
- `mitm.client-source-address`

The keys' values and defaults are in [MITM keys](mitm.md).

### <span class="concord-new-title">Other sections</span> {#other-sections}

Other sections have the same effect as in [Surge modules](../surge/index.md).
