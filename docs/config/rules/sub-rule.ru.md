# Подправила

`sub-rules` определяет именованные наборы правил, на которые основные правила могут ссылаться через `SUB-RULE`.

Ключ каждой записи — имя подправила, значение — список строк правил; синтаксис правил см. в разделе [правила маршрутизации](index.md).

```{.yaml linenums="1"}
sub-rules:
  rule1:
    - DOMAIN-SUFFIX,baidu.com,DIRECT # нет совпадения: возврат к родительскому списку
  sub-rule2:
    - IP-CIDR,1.1.1.1/32,REJECT
    - IP-CIDR,8.8.8.8/32,ss1
    - DOMAIN,dns.alidns.com,REJECT
  rule2:
    - SUB-RULE,(NETWORK,UDP),rule1 # ссылка внутри подправила
    - MATCH,PROXY

rules:
  - SUB-RULE,(DOMAIN-SUFFIX,example.com),rule1
  - SUB-RULE,(AND,((DOMAIN-SUFFIX,example.com),(NETWORK,TCP))),rule2
  - MATCH,DIRECT

listeners:
  - name: in-name
    type: shadowsocks
    port: 10000
    rule: rule1 # сопоставление начинается с rule1
```
