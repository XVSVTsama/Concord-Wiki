# Подправила

`sub-rules` определяет именованные наборы правил, на которые основные правила могут ссылаться через `SUB-RULE`.

Ключ каждой записи — имя подправила, значение — список строк правил; синтаксис правил см. в разделе [правила маршрутизации](index.md).

```{.yaml linenums="1"}
sub-rules:
  rule1:
    - DOMAIN-SUFFIX,baidu.com,DIRECT
    - DOMAIN-SUFFIX,ads.example.com,PASS-RULE # пропустить эту ветку, остаться в подправиле
    - DOMAIN-SUFFIX,skip.example.com,PASS # выйти из подправила к основному списку; без совпадения — так же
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
  - SUB-RULE,(OR,((DOMAIN-SUFFIX,example.org),(NETWORK,UDP))),sub-rule2
  - SUB-RULE,(NOT,((DOMAIN-SUFFIX,example.net))),sub-rule2
  - DOMAIN-SUFFIX,openai.com,use-rule1
  - MATCH,DIRECT

proxies:
  - name: use-rule1
    type: rematch
    target-sub-rule: rule1 # переход к подправилу через rematch

listeners:
  - name: in-name
    type: shadowsocks
    port: 10000
    rule: rule1 # сопоставление начинается с rule1
```
