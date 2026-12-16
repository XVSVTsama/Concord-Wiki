---
description: "Правила маршрутизации Concord: правила, порядок сопоставления, все типы правил и модификаторы, встроенные политики."
---

# Правила маршрутизации

Правила записываются в списке `rules`, каждое в форме `тип,условие,цель[,дополнительные-параметры]`.

Цель — имя узла, группы прокси или [встроенной политики](#内置策略). Имена типов нечувствительны к регистру. У `MATCH` нет условия, он записывается как `MATCH,цель`.

```{.yaml linenums="1"}
rules:
- DOMAIN,ad.com,REJECT
- DOMAIN-SUFFIX,google.com,auto
- DOMAIN-KEYWORD,google,auto
- DOMAIN-WILDCARD,*.google.com,auto
- DOMAIN-REGEX,^abc.*com,PROXY
- GEOSITE,youtube,PROXY

- IP-CIDR,127.0.0.0/8,DIRECT,no-resolve
- IP-CIDR6,2620:0:2d0:200::7/32,auto
- IP-SUFFIX,8.8.8.8/24,PROXY
- IP-ASN,13335,DIRECT
- GEOIP,CN,DIRECT

- SRC-GEOIP,cn,DIRECT
- SRC-IP-ASN,9808,DIRECT
- SRC-IP-CIDR,192.168.1.201/32,DIRECT
- SRC-IP-SUFFIX,192.168.1.201/8,DIRECT

- DST-PORT,80,DIRECT
- SRC-PORT,7777,DIRECT

- IN-PORT,7890,PROXY
- IN-TYPE,SOCKS/HTTP,PROXY
- IN-USER,user1,PROXY
- IN-NAME,ss,PROXY
- REMATCH-NAME,rematch1,PROXY

- PROCESS-PATH,/usr/bin/wget,PROXY
- PROCESS-PATH,C:\Program Files\Google\Chrome\Application\chrome.exe,PROXY
- PROCESS-PATH-WILDCARD,/usr/*/wget,PROXY
- PROCESS-PATH-REGEX,.*bin/wget,PROXY
- PROCESS-PATH-REGEX,(?i).*Application\\chrome.*,PROXY

- PROCESS-NAME,curl,PROXY
- PROCESS-NAME,chrome.exe,PROXY
- PROCESS-NAME,com.termux,PROXY
- PROCESS-NAME-WILDCARD,*telegram*,PROXY
- PROCESS-NAME-REGEX,curl$,PROXY
- PROCESS-NAME-REGEX,(?i)Telegram,PROXY
- PROCESS-NAME-REGEX,.*telegram.*,PROXY
- UID,1001,DIRECT

- NETWORK,udp,DIRECT
- DSCP,4,DIRECT

- URL-REGEX,"^https://example\.com/ads/",REJECT-TINYGIF
- USER-AGENT,*HttpDNS*,REJECT
- SCRIPT,ad-check,REJECT

- RULE-SET,providername,proxy
- AND,((DOMAIN,baidu.com),(NETWORK,UDP)),DIRECT
- OR,((NETWORK,UDP),(DOMAIN,baidu.com)),REJECT
- NOT,((DOMAIN,baidu.com)),PROXY
- SUB-RULE,(NETWORK,tcp),sub-rule

- MATCH,auto
```

## Приоритет

Правила сопоставляются сверху вниз; более ранние имеют приоритет.

Если запрос — UDP, а совпавшее исходящее подключение не поддерживает UDP, сопоставление продолжается вниз.


- [Правила доменов и IP](./domain-ip.md)
- [Правила входящих и процессов](./inbound-process.md)
- [Правила HTTP и логики](./http-logic.md)

### RULE-SET

Ссылается на коллекцию правил; должны быть настроены [rule-providers](../rule-providers/index.md).


## Встроенные политики {#内置策略}

Следующие имена можно использовать как цели правил без объявления; см. [встроенные исходящие подключения](../proxies/built-in.md): `DIRECT`, `REJECT`, `REJECT-DROP`, `PASS`, `PASS-RULE`, `COMPATIBLE`, `GLOBAL`, а также варианты REJECT: `REJECT-NO-DROP`, `REJECT-TINYGIF`, `REJECT-IMG`, `REJECT-DICT`, `REJECT-ARRAY`, `REJECT-200`, `REJECT-VIDEO`. При включённом `mesh.tailscale` есть также `TAILSCALE`.

Когда срабатывает `PASS`, текущее правило пропускается, и сопоставление продолжается вниз; срабатывание внутри подправила выходит из подправила. Когда `PASS-RULE` срабатывает внутри подправила, пропускается только текущее правило, и сопоставление продолжается со следующих правил подправила; когда он срабатывает в основных правилах, он трактуется как `REJECT`.

Варианты REJECT отклоняют подключение как `REJECT`, сохраняя собственные имена в цепочке; ответы ниже даются только при маршрутизации MITM по запросам, а обычное подключение сразу получает EOF. `REJECT-DROP` не входит в эти варианты: обычное TCP-подключение молча висит 60 секунд, прежде чем завершиться, маршрутизация MITM по запросам сразу его сбрасывает (Drop), и оно также сохраняет своё имя в цепочке.

#### REJECT / REJECT-NO-DROP

При маршрутизации MITM по запросам `REJECT` и `REJECT-NO-DROP` отвечают пустым ответом 404.

#### REJECT-TINYGIF / REJECT-IMG

При маршрутизации MITM по запросам `REJECT-TINYGIF` / `REJECT-IMG` отвечают GIF.

#### REJECT-DICT / REJECT-ARRAY

При маршрутизации MITM по запросам `REJECT-DICT` отвечает `{}`, `REJECT-ARRAY` отвечает `[]`.

#### REJECT-200 / REJECT-VIDEO

При маршрутизации MITM по запросам `REJECT-200` / `REJECT-VIDEO` отвечают пустым ответом 200.

#### REJECT-DROP

`REJECT-DROP` не отвечает: обычное TCP-подключение молча висит 60 секунд, а маршрутизация MITM по запросам сразу его сбрасывает (Drop).

## Дополнительные параметры

Дополнительные параметры записываются после цели через запятую.

### no-resolve

Поддерживается только для правил о целевом IP (например, `IP-CIDR`, `GEOIP`, `IP-ASN`, `RULE-SET`).

Сопоставление правила о целевом IP запускает разрешение DNS, чтобы проверить, соответствует ли целевой IP домена; `no-resolve` пропускает разрешение.

Если более раннее совпадение уже запустило разрешение, правила о целевом IP с `no-resolve` всё равно сопоставляются.

### src

Поддерживается только для правил о целевом IP.

Превращает сопоставление целевого IP в сопоставление IP источника.

### extended-matching

Используется только для правил `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD` и `DOMAIN-WILDCARD`.

Помимо целевого домена, сопоставляет также имя, использованное для подключения, и имя из сниффинга (для SNI требуется включённый сниффинг). Когда движок MITM маршрутизирует запросы по одному, сопоставляется также заголовок `Host` запроса. Совпадение любого из них засчитывается.

### requires-resolve

Используется только для правил `SCRIPT`; см. [SCRIPT](./http-logic.md#script).
