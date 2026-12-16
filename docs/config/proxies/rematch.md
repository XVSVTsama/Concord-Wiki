# Rematch

```{.yaml linenums="1"}
proxies:
- name: "rematch"
  type: rematch
  target-rematch-name: "rematch1"
  target-sub-rule: "sub-rule1"
```

[通用字段](./index.md)

无需 `server`/`port`。`target-rematch-name` 与 `target-sub-rule` 至少填写一项。

## target-rematch-name

覆盖原始 metadata 中的 rematch-name，可使用 [REMATCH-NAME](../rules/inbound-process.md#rematch-name) 规则匹配。填写空字符串会清除已有的 rematch-name。

## target-sub-rule

如果填写，后续会直接使用指定的 [sub-rule](../sub-rule.md) 匹配。如果名称不存在或为空，则回退到主 `rules`。

## 使用示例

### 标记后继续匹配主规则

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


### 跳转到子规则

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

请求匹配到 `use-ai-rules` 后，使用 `ai-rules` 子规则继续匹配。
