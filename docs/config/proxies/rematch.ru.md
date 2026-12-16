# Rematch

```{.yaml linenums="1"}
proxies:
- name: "rematch"
  type: rematch
  target-rematch-name: "rematch1"
  target-sub-rule: "sub-rule1"
```

[Общие поля](./index.md)

`server`/`port` не нужны. Нужно заполнить хотя бы одно из полей `target-rematch-name` и `target-sub-rule`.

## target-rematch-name

Переопределяет rematch-name в исходных метаданных, который можно сопоставлять правилом [REMATCH-NAME](../rules/index.md#rematch-name). Задание пустой строки очищает существующий rematch-name.

## target-sub-rule

Если задано, далее сопоставление напрямую использует указанное [подправило](../sub-rule.md). Если имя не существует или пусто, происходит откат к основным `rules`.

## Примеры использования

### Отметка и продолжение сопоставления основных правил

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

Когда запрос впервые совпадает с `DOMAIN-SUFFIX,netflix.com,mark-streaming`, `mark-streaming` записывает `rematch-name: streaming` и повторно входит в сопоставление правил. При повторном сопоставлении первым совпадает `REMATCH-NAME,streaming,Streaming`.

!!! note
    Правило `REMATCH-NAME` следует размещать перед правилом, запускающим rematch, чтобы при повторном сопоставлении снова не совпасть с тем же исходящим rematch и не образовать цикл.

### Переход к подправилу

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

После совпадения запроса с `use-ai-rules` сопоставление продолжается с использованием подправила `ai-rules`. В подправиле рекомендуется задать запасной вариант `MATCH`.
