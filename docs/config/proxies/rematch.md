# Rematch

```{.yaml linenums="1"}
proxies:
- name: "rematch"
  type: rematch
  target-rematch-name: "rematch1"
  target-sub-rule: "sub-rule1"
```

[通用字段](./index.md)

`server` 与 `port` 在此类型中不需要填写；`target-rematch-name` 和 `target-sub-rule` 至少要给出其中一项。

## target-rematch-name

改写传入的 metadata 里原有的 rematch-name，之后可由 [REMATCH-NAME](../rules/index.md#rematch-name) 规则匹配；把它设为空字符串会清掉之前带有的 rematch-name。

## target-sub-rule

一旦指定，后续匹配会直接改用该 [sub-rule](../rules/sub-rule.md)。如果这个名称不存在或留空，则退回主 `rules` 处理。

## 示例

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

当请求命中 `use-ai-rules` 后，后续规则匹配交给 `ai-rules` 子规则完成。
