# Rematch

```{.yaml linenums="1"}
proxies:
- name: "rematch"
  type: rematch
  target-rematch-name: "rematch1"
  target-sub-rule: "sub-rule1"
```

[Common Fields](./index.md)

No `server`/`port` is needed. At least one of `target-rematch-name` and `target-sub-rule` must be set.

## target-rematch-name

Overrides the rematch-name in the original metadata, which can be matched with the [REMATCH-NAME](../rules/index.md#rematch-name) rule. Setting an empty string clears the existing rematch-name.

## target-sub-rule

If set, matching subsequently uses the specified [sub-rule](../sub-rule.md) directly. If the name does not exist or is empty, it falls back to the main `rules`.

## Usage Examples

### Mark, then continue matching the main rules

```{.yaml linenums="1"}
proxies:
- name: "mark-streaming"
  type: rematch
  target-rematch-name: "streaming"

proxy-groups:
- name: "Streaming"
  type: select
  proxies:
    - ss1
    - ss2

rules:
  - REMATCH-NAME,streaming,Streaming
  - DOMAIN-SUFFIX,netflix.com,mark-streaming
  - MATCH,DIRECT
```

When a request first matches `DOMAIN-SUFFIX,netflix.com,mark-streaming`, `mark-streaming` writes `rematch-name: streaming` and re-enters rule matching. On re-matching, `REMATCH-NAME,streaming,Streaming` is matched first.

!!! note
    The `REMATCH-NAME` rule should be placed before the rule that triggers the rematch, to avoid matching the same rematch outbound again on re-matching and forming a loop.

### Jump to a sub-rule

```{.yaml linenums="1"}
proxies:
- name: "use-ai-rules"
  type: rematch
  target-sub-rule: "ai-rules"

proxy-groups:
- name: "AI"
  type: select
  proxies:
    - ss1
    - ss2

rules:
  - DOMAIN-SUFFIX,openai.com,use-ai-rules
  - MATCH,DIRECT

sub-rules:
  ai-rules:
    - DOMAIN-SUFFIX,openai.com,AI
    - MATCH,DIRECT
```

After a request matches `use-ai-rules`, matching continues using the `ai-rules` sub-rule. Setting a `MATCH` fallback in the sub-rule is recommended.
