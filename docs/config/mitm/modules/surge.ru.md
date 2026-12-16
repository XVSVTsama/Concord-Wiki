---
description: "Модули Surge MITM в Concord (.sgmodule): разделы, ключи и синтаксис правил."
---

# <span class="concord-new-title">Модули Surge (.sgmodule)</span> <span class="concord-new-badge">✦ Новое в Concord</span> {#surge}

Аргументы объявляются через `#!arguments=имя:значение-по-умолчанию,…`; значение по умолчанию можно опустить,
и оно является переключателем, когда равно `true`/`false`, иначе текстом. `{{{имя}}}` в строках
заменяется перед чтением строки значением из `arguments` или значением по умолчанию; необъявленные заполнители сохраняются как есть.

```text
#!name=Example
#!arguments=host:api.example.com,on:true
[General]
always-real-ip = %APPEND% *.example.com
[Rule]
DOMAIN-SUFFIX,{{{host}}},Proxy
[MITM]
hostname = %APPEND% {{{host}}}
[Script]
clean = type=http-response,pattern=^https://api\.example\.com/,requires-body=true,script-path=https://cdn.test/clean.js
```

Читаются следующие разделы: `[General]`, `[Host]`, `[Rule]`, `[IP Rewrite]`,
`[URL Rewrite]`, `[Header Rewrite]`, `[Body Rewrite]`, `[Map Local]`,
`[MITM]`, `[Script]`, `[Ruleset <имя>]`.

- ***`[General]`*** читает только `force-http-engine-hosts` (совпадающий открытый HTTP
  идёт через HTTP-движок, TLS не расшифровывается; синтаксис хостов как у `hostname`), `dns-server`,
  `encrypted-dns-server`, `skip-proxy`, `tun-excluded-routes`,
  `tun-included-routes` и `always-real-ip`; остальные ключи не действуют.
  Значения — списки через запятую. `%INSERT%` ставится перед соответствующим списком конфигурации,
  `%APPEND%` — после него, а значения без маркера заменяют соответствующий список конфигурации;
  `force-http-engine-hosts` и `tun-included-routes` игнорируют маркеры и всегда добавляются.
  DNS-серверы записываются как IP (можно с портом; IPv6 в квадратных скобках), `system`/`syslib`
  или URL со схемой `udp`, `tcp`, `tls`, `https`, `http`, `quic`, `system`, `dhcp` или
  `rcode`; если одна запись непонятна, вся строка не действует.
  Когда даны и `dns-server`, и `encrypted-dns-server`,
  шифрованный становится `dns.nameserver`, а открытый — `dns.default-nameserver`;
  когда дан только один, он становится `dns.nameserver`. `skip-proxy` — список обхода прокси,
  `always-real-ip` — список фильтра fake-ip, а
  `tun-*-routes` записываются как CIDR или отдельные IP (читаются как /32, /128).
- ***`[Host]`*** каждая строка — `домен = цель`. Цель — IP или домены-псевдонимы через запятую,
  либо `server:<DNS-сервер>` (`nameserver-policy` этого домена),
  либо `script:<имя-скрипта>` (разрешается этим скриптом `dns`). Для одного домена поздние строки перекрывают ранние.
- ***`[Rule]`*** каждая строка — `тип,нагрузка,политика[,параметры…]`; комментарии `//`, `#` и `;`
  после пробела в конце строки игнорируются, а нагрузка в двойных кавычках может содержать запятые.
  Читаемые типы: `DOMAIN`, `DOMAIN-SUFFIX`, `DOMAIN-KEYWORD`, `DOMAIN-WILDCARD`,
  `DOMAIN-REGEX`, `IP-CIDR`, `IP-CIDR6`, `SRC-IP`, `SRC-IP-CIDR`,
  `DEST-PORT`, `DST-PORT`, `SRC-PORT`, `IN-PORT`, `PROCESS-NAME`,
  `PROCESS-PATH`, `GEOIP`, `IP-ASN`, `GEOSITE`, `NETWORK` (`TCP`/`UDP`),
  `URL-REGEX`, `USER-AGENT`, `SCRIPT`, `RULE-SET`, `DOMAIN-SET`,
  а также логические правила `AND`/`OR`/`NOT` (`AND,((тип,нагрузка),(тип,нагрузка))`,
  `NOT` берёт только одно) и `PROTOCOL` (`TCP`/`UDP`; `QUIC` читается только внутри логических правил,
  как UDP). Нагрузка IP может опускать длину префикса. Порты записываются одним значением, `80-90`, `80/443`
  или `>=8000`, `>8000`, `<=8000`, `<8000`.
  Политики записываются как `DIRECT`, `REJECT`, `REJECT-DROP`, `REJECT-NO-DROP`,
  `REJECT-TINYGIF`, `REJECT-IMG`, `REJECT-DICT`, `REJECT-ARRAY`,
  `REJECT-200`, `REJECT-VIDEO` или имя, сопоставленное через `module-policy`.
  Читаемые параметры: `no-resolve`, `extended-matching` (домен также сопоставляется с SNI и заголовком Host),
  `pre-matching` (принимается, без эффекта), `requires-resolve` (только для правил `SCRIPT`);
  остальные параметры игнорируются. `FINAL` и `MATCH` не действуют;
  `CELLULAR-RADIO`, `CELLULAR-CARRIER`, `SUBNET`, `DEVICE-NAME`,
  `MAC-ADDRESS`, `HOSTNAME-TYPE` и неперечисленные типы не действуют.
  Нагрузка `RULE-SET`/`DOMAIN-SET` записывается как URL (можно с `update-interval=<секунды>`,
  отрицательное число читается как 0, то есть без обновлений; `DOMAIN-SET` — один домен в строке), встроенный набор `LAN`/`SYSTEM`,
  имя раздела `[Ruleset <имя>]` (сопоставляется дословно)
  или относительный путь из `attachments`; иначе строка не действует.
- ***`[Ruleset <имя>]`*** каждая строка — одно правило без политики, типы те же, что у `[Rule]`;
  `no-resolve` сохраняется. `RULE-SET` и `DOMAIN-SET` внутри раздела не действуют.
- ***`[IP Rewrite]`*** каждая строка — `адрес[/префикс] = reject` или `= drop`,
  читаются как отклонение и молчаливый сброс соответственно. `reflect` и другие действия не действуют.
- ***`[URL Rewrite]`, `[Header Rewrite]`, `[Body Rewrite]`, `[Map Local]`***
  синтаксис строк как у `url-rewrite`, `header-rewrite`, `body-rewrite` и `map-local` в разделе [Строки перезаписи](../rewrite.md).
  Строки перезаписи URL, замена которых содержит `{{{GATEWAY_ADDRESS}}}`, не действуют.
- ***`[MITM]`*** читает только `hostname`, `hostname-disabled`, `h2`,
  `skip-server-cert-verify` и `client-source-address`; остальные ключи не действуют.
  Строки `%INSERT%` у `hostname` ставятся после `hostname` конфигурации и
  перед добавленными строками других модулей; строки `%APPEND%` и без маркера следуют за строками конфигурации;
  маркеры у `hostname-disabled` и `client-source-address` на позицию не влияют.
  `h2` и `skip-server-cert-verify` распознают только `true` (без учёта регистра);
  другие значения не меняют текущее состояние. `skip-server-cert-verify` освобождает от проверки только хосты,
  совпадающие с `hostname` этого модуля; записи `*` не учитываются, остальные записи действуют как обычно.
  `ca-p12`, `ca-passphrase`, `ca-keystore-name`, `keystore`, `p12` и
  `passphrase` управляются хостом и не читаются.
- ***`[Script]`*** синтаксис строк как в разделе [Скрипты](../script.md); читаемые типы: `http-request`,
  `http-response`, `cron`, `event`, `generic`, `rule`, `dns`;
  `event` распознаёт только `network-changed`, `engine-started` и `profile-reloaded`;
  другие события не действуют. Строки с `enable=false` или `enabled=false` не действуют.

`[Proxy]`, `[Proxy Group]`, `[proxy-groups]` и `[proxies]` не действуют.
Специфичные для приложений разделы, такие как `[Panel]`, `[Ponte]`, `[DHCP]`, `[SSID Setting]`, `[MTProto]`,
`[Snell Server]`, `[Replica]`, `[Tiles]`, `[Keystore]`, `[WireGuard]`,
`[WireGuard <имя>]` и `[Tailscale <имя>]`, а также неперечисленные разделы не действуют.
