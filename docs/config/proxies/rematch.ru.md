# Rematch

```{.yaml linenums="1"}
proxies:
- name: "rematch"
  type: rematch
  target-rematch-name: "rematch1"
  target-sub-rule: "sub-rule1"
```

[Общие поля](./index.md)

Для этого типа `server` и `port` указывать не нужно; необходимо задать хотя бы одно из полей `target-rematch-name` и `target-sub-rule`.

## target-rematch-name

Перезаписывает rematch-name из входящих metadata, после чего он сопоставляется правилом [REMATCH-NAME](../rules/index.md#rematch-name); пустая строка очищает ранее установленный rematch-name.

## target-sub-rule

Если указан, дальнейшее сопоставление сразу переходит к соответствующему [sub-rule](../rules/sub-rule.md). Если такое имя не существует или поле пустое, выполняется возврат к основным `rules`.

## Примеры

### Пометка с продолжением сопоставления по основным правилам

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


### Переход к подправилу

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

Когда запрос совпадает с `use-ai-rules`, дальнейшее сопоставление правил выполняет подправило `ai-rules`.
