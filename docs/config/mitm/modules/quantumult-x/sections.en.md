# <span class="concord-new-title">Sections and bare lines</span> <span class="concord-new-badge">✦ New in Concord</span> {#sections}

Section names are case-insensitive.

| Position | Effect of the lines |
|---|---|
| `[rewrite_local]`, `[filter_local]`, `[task_local]` | Each line has the effect of its form |
| Bare lines before the first section | Each of the four forms has its own effect |
| `[mitm]` | MITM keys in `key = value` form have their effect |

- In the three `_local` sections, a filter-rule line in
  `[rewrite_local]` still filters, and likewise for the other
  forms. MITM key lines sit as bare lines or in the `[mitm]`
  section.
- Among bare lines before the first section, each of the four
  forms has its own effect; the MITM keys among them are in the
  next section.
- `[mitm]` has the same effect as Surge's `[MITM]`; its keys are
  in the next section.

Other sections have the same effect as in
[Surge modules](../surge/index.md).
