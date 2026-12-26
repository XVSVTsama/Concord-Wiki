# Sections and bare lines {#sections}

A Quantumult X snippet can contain sections beginning with `[section name]`, or only lines not assigned to a section (bare lines). Section headers and lines have separate roles: a section header marks the section in effect, and the line form decides which list the line enters.

### Section header {#section-header}

```text
[rewrite_local]
```

A section header must be written on its own line as `[section name]`; spaces on both sides of the name are stripped, and the name cannot contain `]` inside; section names are compared case-insensitively.

### Empty and comment lines {#empty-and-comment}

Empty lines and comment lines beginning with `#`, `;`, or `//` produce no configuration entries; leading whitespace on each line is stripped before reading.

### The four line forms {#four-forms}

```text
hostname = *.example.com
host-suffix, ads.example.com, reject
^https://ads\.example\.com/ url reject-dict
0 9 * * * https://cdn.test/daily.js, tag=Daily
```

These four lines correspond in order to MITM keys, filter rules, rewrites, and tasks. Each kind of line has a form that can be recognized independently, so it can be classified without relying on a section header.

### The form decides the list {#form-decides-list}

```text
[rewrite_local]
host-suffix, ads.example.com, reject
[filter_local]
^https://ads\.example\.com/ url reject-dict
```

In the three sections `[rewrite_local]`, `[filter_local]`, and `[task_local]`, the section name does not restrict the line form: filter-rule lines still enter the rule table, rewrite lines still enter the corresponding rewrite lists, and task lines still enter the script list. The `[mitm]` section is the exception: it reads only MITM keys; conversely, MITM key lines written into the three `_local` sections above are also ignored.

### Order within a list {#order-in-list}

Lines enter their respective lists in the order they appear in the snippet; bare lines and section lines mixed together are likewise counted by their position in the original text. Rewrite and script lines defined by the snippet come after the profile's own lines of the same kind; rule lines are placed before the profile's rules. The host list has a separate insertion position marker, see the MitM keys page.

## Bare lines {#bare-lines}

Valid lines before the first section header are bare lines; a snippet can also have no section headers at all and consist entirely of bare lines. Bare lines have the same effect as lines of the same kind written inside a section, differing only in position.

### Position {#bare-position}

All valid lines before the first section header are bare lines; once a section header is encountered, the lines after it belong to that section and do not return to bare lines.

### Classification by form {#bare-forms}

Bare lines are identified by their form: a line of `name = value` whose key is a MITM key is a MITM key; a comma-separated line whose first part is a filter type is a filter rule; a line beginning with `event-`, or a five- or six-part cron expression followed by a script, is a task; a line whose second whitespace-separated word is `url` with a type following, or a line containing ` url-and-header `, is a rewrite.

### When omitted {#bare-omitted}

A snippet may have no bare lines and contain only section headers and section lines; each line is still read according to its section and form, with the same effect as writing it as a bare line, except that MITM key lines cannot be written into the `_local` sections.

### MITM keys among bare lines {#bare-mitm-keys}

```text
hostname = *.example.com
skip_validating_cert = true
skip_src_ip = 192.168.1.10
```

See [MITM keys](mitm.md) for the decryption keys that can be written as bare lines and their values.

### The other forms {#bare-other-forms}

Filter-rule, rewrite, and task lines are described in [Filter rules](filter.md), [Rewrites](rewrite.md), and [Tasks](task.md) respectively.

### Merged order {#bare-order}

Bare lines and section lines enter the same set of lists, ordered entirely by each line's position in the original text; they are not regrouped by bare lines versus section lines.
