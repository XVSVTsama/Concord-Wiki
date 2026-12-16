# <span class="concord-new-title">[Script]</span> new-style lines <span class="concord-new-badge">✦ New in Concord</span> {#script-new}

The order of a new-style script line is trigger, `script(…)`, `with`
options:

```text
request if <condition> then script("<path>"[, <argument>]) [with <options…>]
response if <condition> then script("<path>"[, <argument>]) [with <options…>]
cron "<expression>" then script("<path>"[, <argument>]) [with <options…>]
generic then script("<path>"[, <argument>]) [with <options…>]
network-changed then script("<path>"[, <argument>]) [with <options…>]
```

| Trigger | Meaning |
|---|---|
| `request if <condition>` | Run when a request matches the condition |
| `response if <condition>` | Run when a response matches the condition |
| `cron "<expression>"` | Run on a cron schedule |
| `generic` | A generic script, run manually from the UI |
| `network-changed` | Run when the network changes |

Conditions are written as in [new-style rewrite lines](rewrite-new.md#condition).

- The path is a fixed string, a double-quoted or backtick string whose
  content is used literally.
- The argument is a string, or `{${name}, ${name}}`, with declared
  arguments corresponding by name and types preserved; an argument
  without a value is `null`.

Comma-separated options follow `with`:

| Option | Values | Default |
|---|---|---|
| `enable` | `true`/`false` or a switch argument `${name}` | `true` |
| `debug` | `true`/`false` or a switch argument | `false` |
| `tag` | A fixed string | The script's file name |
| `img_url` | A fixed string | None |
| `timeout` | A positive number of seconds, or a numeric / numeric-string argument | 20 for HTTP scripts, 300 for task scripts |
| `requires_body` | `true`/`false` | `false` |
| `binary_body_mode` | `true`/`false` | `false` |

- When `enable` is false, the line is not enabled; a switch argument
  without a value counts as `true`.
- `tag` is the script's name.
- `timeout` is the timeout in seconds; an argument without a value leaves
  the default.
- `requires_body` applies to HTTP scripts and means the script needs the
  body; `binary_body_mode` applies to HTTP scripts and means the body is
  passed as binary.

Legacy script lines are as in the Loon legacy lines under
[Scripts](../../script.md); in their `argument=[{name},{name}]` or
`argument={name,name}`, arguments correspond by name with types
preserved, and valueless arguments are `null`.
