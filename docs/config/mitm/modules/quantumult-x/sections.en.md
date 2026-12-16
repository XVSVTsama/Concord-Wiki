# <span class="concord-new-title">Sections and bare lines</span> <span class="concord-new-badge">✦ New in Concord</span> {#sections}

Section names are case-insensitive. A section header is a line of
its own, `[name]`, and spaces around the name do not count. Empty
lines and comment lines have no effect.

Bare lines before the first section: Each of the four forms has its own effect.

`[rewrite_local]`, `[filter_local]`, `[task_local]`: Each line has the effect of its form.

`[mitm]`: MITM keys in `key = value` form have their effect.

The four forms are MITM keys, filter rules, rewrites, and tasks.
A line's form decides which list of the profile it lands in; the
section it sits in does not change that. A filter-rule line inside
`[rewrite_local]` still enters the rule table, and a rewrite line
inside `[filter_local]` still enters the corresponding rewrite
list. Within each list, lines keep their order in the snippet.

## <span class="concord-new-title">Bare lines</span> {#bare-lines}

Values: each line before the first section header is read as one of the four forms — MITM key, filter rule, rewrite, task. When omitted: in a snippet without bare lines, each line is read by the section it sits in, with the same effect.

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

The MITM keys among bare lines are `hostname`,
`skip_validating_cert`, and `skip_src_ip`; see
[MITM keys](mitm.md). Filter-rule, rewrite, and task lines are in
[Filter rules](filter.md), [Rewrites](rewrite.md), and
[Tasks](task.md). Bare lines and section lines enter the same
lists, ordered by their position in the snippet, not grouped by
position kind.

## <span class="concord-new-title">Local rewrite section ([rewrite_local])</span> {#rewrite-local}

Values: each line in the section is read as a filter rule, a rewrite, or a task, by its form. When omitted: rewrite lines may also sit as bare lines or in either of the other two `_local` sections, with the same effect.

```text
[rewrite_local]
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
```

The `rewrite` in the section name does not limit the forms: the
second line above is a filter rule and enters the rule table,
before the profile's rules; the first line enters
`mitm.url-rewrite`. MITM key lines are read as bare lines or in
the `[mitm]` section.

## <span class="concord-new-title">Local filter section ([filter_local])</span> {#filter-local}

Values: each line in the section is read as a filter rule, a rewrite, or a task, by its form. When omitted: filter-rule lines may also sit as bare lines or in either of the other two `_local` sections, with the same effect.

```text
[filter_local]
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
```

Filter-rule lines enter the rule table, before the profile's
rules, keeping their order in the snippet; see
[Filter rules](filter.md). Rewrite and task lines in the section
enter the rewrite lists and `mitm.script`. MITM key lines are
read as bare lines or in the `[mitm]` section.

## <span class="concord-new-title">Local task section ([task_local])</span> {#task-local}

Values: each line in the section is read as a filter rule, a rewrite, or a task, by its form. When omitted: task lines may also sit as bare lines or in either of the other two `_local` sections, with the same effect.

```text
[task_local]
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

Task lines enter `mitm.script` and run on a cron expression, on a
network change, or manually; see [Tasks](task.md). Filter-rule
and rewrite lines in the section enter the rule table and the
rewrite lists. MITM key lines are read as bare lines or in the
`[mitm]` section.

## <span class="concord-new-title">MITM decryption section ([mitm])</span> {#mitm}

Values: each line in the section is an MITM key in `key = value` form; key names are case-insensitive. When omitted: `hostname`, `skip_validating_cert`, and `skip_src_ip` may also sit as bare lines; the other keys sit in this section.

```text
[mitm]
hostname = *.example.com
skip_validating_cert = true
h2 = true
```

`[mitm]` has the same effect as Surge's `[MITM]`: its keys land
in `mitm.hostname`, `mitm.hostname-disabled`, `mitm.h2`,
`mitm.skip-server-cert-verify-hostname`, and
`mitm.client-source-address`. The keys' values and defaults are
in [MITM keys](mitm.md).

Other sections have the same effect as in
[Surge modules](../surge/index.md).
