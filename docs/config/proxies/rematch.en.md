# Rematch

```{.yaml linenums="1"}
proxies:
- name: "rematch"
  type: rematch
  target-rematch-name: "rematch1"
  target-sub-rule: "sub-rule1"
```

[Common Fields](./index.md)

`server` and `port` do not need to be filled in for this type; at least one of `target-rematch-name` and `target-sub-rule` must be provided.

## target-rematch-name

Rewrites the original rematch-name in the incoming metadata, which can then be matched by the [REMATCH-NAME](../rules/index.md#rematch-name) rule; setting it to an empty string clears any existing rematch-name.

## target-sub-rule

Once specified, subsequent matching switches directly to that [sub-rule](../rules/sub-rule.md). If the name does not exist or is left empty, processing falls back to the main `rules`.

## Examples

### Mark and then continue matching main rules

```{.yaml linenums="1"}
proxies:
- name: "mark-streaming"
  type: rematch
  target-rematch-name: "streaming"
- name: "ss1"
  type: socks5
  server: server1
  port: 1080
- name: "ss2"
  type: socks5
  server: server2
  port: 1080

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


### Jump to a sub-rule

```{.yaml linenums="1"}
proxies:
- name: "use-ai-rules"
  type: rematch
  target-sub-rule: "ai-rules"
- name: "ss1"
  type: socks5
  server: server1
  port: 1080
- name: "ss2"
  type: socks5
  server: server2
  port: 1080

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

When a request hits `use-ai-rules`, subsequent rule matching is handled by the `ai-rules` sub-rule.
