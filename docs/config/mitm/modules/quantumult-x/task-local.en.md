# `[task_local]` {#task-local}

`[task_local]` is the common section header for task lines; any line inside it is likewise routed by its form.

```text
[task_local]
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

### Reading by form {#task-local-forms}

Lines inside the section are read by form: task lines enter `mitm.script`, filter-rule lines enter the rule table, and rewrite lines enter the corresponding rewrite lists.

### When omitted {#task-local-omitted}

Task lines can also omit this section and be written directly as bare lines or in the other two `_local` sections; the parse result is the same.

### Task lines {#task-local-task}

Task lines here enter `mitm.script`; the leading cron expression, `event-network`, or `event-interaction` determines the trigger; see [Tasks](task.md) for details.

### Filter-rule and rewrite lines {#task-local-other}

Filter-rule lines in this section enter the rule table and rewrite lines enter the rewrite lists; they are not treated as tasks merely because the section name is `task_local`.

### MITM key lines {#task-local-mitm-key}

MITM key lines are not read here; written into this section they are ignored as unreadable lines; such key lines are read only as bare lines and in the `[mitm]` section.
