---
description: "Concord MITM Quantumult X snippets: sections and bare lines, MITM keys, filter rules, rewrites and task line forms."
---

# <span class="concord-new-title">Quantumult X snippets</span> <span class="concord-new-badge">✦ New in Concord</span> {#quantumult-x}

A Quantumult X snippet contains four line forms: decrypt hosts,
filter rules, rewrites, and scheduled tasks:

```text
hostname = *.example.com
^https://ads\.example\.com/ url reject-dict
host-suffix, ads.example.com, reject
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

- The first line is an **MITM key**: a host to decrypt.
- The second line is a **rewrite**: it replaces the ad endpoint's
  response with an empty JSON object.
- The third line is a **filter rule**: it rejects this domain suffix.
- The fourth line is a **task**: it runs a script every day at 9.

The effect of each of the four line forms does not change with the
section it sits in: a filter-rule line inside `[rewrite_local]`
still filters.

## <span class="concord-new-title">Sections and bare lines</span> {#sections}

The effect of each line form in `[rewrite_local]`,
`[filter_local]`, `[task_local]`, `[mitm]`, and as bare lines
before the first section.

[Sections and bare lines](sections.md)

## <span class="concord-new-title">MitM keys</span> {#mitm-keys}

MITM keys as bare lines and inside the `[mitm]` section:
`hostname`, `skip_validating_cert`, `skip_src_ip`,
`hostname-disabled`, `h2`, `skip-server-cert-verify`,
`client-source-address`.

[MitM keys](mitm.md)

## <span class="concord-new-title">Filter rules</span> {#filter}

Filter-rule line form and types that decide a connection's policy
by domain, IP, and similar conditions.

[Filter rules](filter.md)

## <span class="concord-new-title">Rewrites</span> {#rewrite}

Rewrites of requests or responses whose URL matches: line forms,
types, and script rewrites.

[Rewrites](rewrite.md)

## <span class="concord-new-title">Tasks</span> {#task}

Task line forms and parameters for scheduled, network-change, and
manual runs.

[Tasks](task.md)
