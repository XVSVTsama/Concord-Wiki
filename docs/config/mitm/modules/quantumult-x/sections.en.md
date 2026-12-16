# <span class="concord-new-title">Sections and bare lines</span> <span class="concord-new-badge">✦ New in Concord</span> {#sections}

### <span class="concord-new-title">Section header</span> {#section-header}

```text
[rewrite_local]
```

Section names are case-insensitive, and spaces around the name do not count.

### <span class="concord-new-title">Empty and comment lines</span> {#empty-and-comment}

Empty lines have no effect. Comment lines have no effect.

### <span class="concord-new-title">The four forms</span> {#four-forms}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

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
