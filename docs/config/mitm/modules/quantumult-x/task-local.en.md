# <span class="concord-new-title">`[task_local]`</span> <span class="concord-new-badge">✦ New in Concord</span> {#task-local}

```text
[task_local]
0 9 * * * https://cdn.test/daily.js, tag=Daily
event-network https://cdn.test/on-network.js, tag=Network
```

### <span class="concord-new-title">Reading by form</span> {#task-local-forms}

### <span class="concord-new-title">When omitted</span> {#task-local-omitted}

Task lines may also sit as bare lines or in either of the other two `_local` sections; the effect is the same.

### <span class="concord-new-title">Task lines</span> {#task-local-task}

Task lines enter `mitm.script`; they run on a cron expression, on a network change, or manually; see [Tasks](task.md).

### <span class="concord-new-title">Filter-rule and rewrite lines</span> {#task-local-other}

Filter-rule lines in the section enter the rule table; rewrite lines enter the rewrite lists.

### <span class="concord-new-title">MITM key lines</span> {#task-local-mitm-key}
