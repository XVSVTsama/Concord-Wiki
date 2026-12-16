---
description: "Concord MITM Quantumult X snippets: sections and bare lines, MITM keys, filter rules, rewrites and task line forms."
---

# <span class="concord-new-title">Quantumult X snippets</span> <span class="concord-new-badge">✦ New in Concord</span> {#quantumult-x}

### <span class="concord-new-title">MITM key</span> {#form-mitm-key}

```text
hostname = *.example.com
```

### <span class="concord-new-title">Rewrite</span> {#form-rewrite}

```text
^https://ads\.example\.com/ url reject-dict
```

### <span class="concord-new-title">Filter rule</span> {#form-filter}

```text
host-suffix, ads.example.com, reject
```

### <span class="concord-new-title">Task</span> {#form-task}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

### <span class="concord-new-title">Line form and section name</span> {#form-and-section}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

## <span class="concord-new-title">Sections and bare lines</span> {#sections}

```text
[rewrite_local]
[filter_local]
[task_local]
[mitm]
```

[Sections and bare lines](sections.md)

## <span class="concord-new-title">`[rewrite_local]`</span> {#rewrite-local}

[`[rewrite_local]`](rewrite-local.md)

## <span class="concord-new-title">`[filter_local]`</span> {#filter-local}

[`[filter_local]`](filter-local.md)

## <span class="concord-new-title">`[task_local]`</span> {#task-local}

[`[task_local]`](task-local.md)

## <span class="concord-new-title">MitM section</span> {#mitm-section}

[MitM section](mitm-section.md)

## <span class="concord-new-title">MitM keys</span> {#mitm-keys}

MITM keys as bare lines and inside the `[mitm]` section: `hostname`, `skip_validating_cert`, `skip_src_ip`, `hostname-disabled`, `h2`, `skip-server-cert-verify`, `client-source-address`.

[MitM keys](mitm.md)

## <span class="concord-new-title">Filter rules</span> {#filter}

[Filter rules](filter.md)

## <span class="concord-new-title">Rewrites</span> {#rewrite}

[Rewrites](rewrite.md)

## <span class="concord-new-title">Tasks</span> {#task}

[Tasks](task.md)
