---
description: "Concord MITM Quantumult X snippets: sections and bare lines, MITM keys, filter rules, rewrites, and task line forms."
---

# Quantumult X snippets {#quantumult-x}

Quantumult X snippets describe MITM keys, filter rules, rewrites, and tasks in QX line forms. Section headers can be omitted, or only one of the sections can be written; when reading, each line's form decides where it goes, and lines are then merged by their position in the snippet. Below are examples of the four line forms and common section headers; see the following pages for the details of each topic.

### MITM key {#form-mitm-key}

```text
hostname = *.example.com
```

A setting line in `key = value` form can appear as a bare line or inside the `[mitm]` section.

### Rewrite {#form-rewrite}

```text
^https://ads\.example\.com/ url reject-dict
```

A URL regex followed by `url` and a specific type; the `url-and-header` form also matches request headers.

### Filter rule {#form-filter}

```text
host-suffix, ads.example.com, reject
```

A comma-separated rule line writing the type, payload, and policy in order, optionally followed by options.

### Task {#form-task}

```text
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

A cron expression or an `event-network` or `event-interaction` trigger word followed by a script path and optional arguments.

### Line form and section name {#form-and-section}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
```

A section header is written as `[section name]`; the section name itself does not limit the line form, and lines within the section are still classified by their form.

## Sections and bare lines {#sections}

```text
[rewrite_local]
[filter_local]
[task_local]
[mitm]
```

Section headers, bare lines, and merge order are in [Sections and bare lines](sections.md).

## `[rewrite_local]` {#rewrite-local}

[`[rewrite_local]`](rewrite-local.md)

## `[filter_local]` {#filter-local}

[`[filter_local]`](filter-local.md)

## `[task_local]` {#task-local}

[`[task_local]`](task-local.md)

## MitM section {#mitm-section}

[MitM section](mitm-section.md)

## MitM decryption keys {#mitm-keys}

Bare lines and the `[mitm]` section can both write `hostname`, `skip_validating_cert`, and `skip_src_ip`; `hostname-disabled`, `h2`, `skip-server-cert-verify`, and `client-source-address` can appear only inside the `[mitm]` section. See the page below for the values and defaults of each key.

[MitM decryption keys](mitm.md)

## Filter rules {#filter}

[Filter rules](filter.md)

## Rewrites {#rewrite}

[Rewrites](rewrite.md)

## Tasks {#task}

[Tasks](task.md)
