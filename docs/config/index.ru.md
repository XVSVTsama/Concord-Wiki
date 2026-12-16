---
description: "Обзор конфигурации Concord: поля верхнего уровня формата Clash profile, минимальный пример и ссылки на главы конфигурации."
---

# Конфигурация

Файл конфигурации — это профиль Clash в формате YAML.

Поля верхнего уровня делятся на глобальные скаляры и разделы конфигурации. Глобальные скаляры — например, порты, режим и журналирование. Разделы конфигурации — например, `dns`, `tun`, `proxies` и `rules`.

<div class="grid cards" markdown>

- :material-cog-outline: &nbsp; __[Общие настройки][general]__

    Скалярные поля верхнего уровня, внешнее управление, данные Geo

- :material-login: &nbsp; __[Входящий трафик][inbound]__

    Прокси-порты, TUN, серверы `listeners`

- :material-logout: &nbsp; __[Исходящие прокси][proxie]__

    Протоколы узлов и общие поля

- :material-format-list-group: &nbsp; __[Группы прокси][proxy-group]__

    Группы выбора маршрута: select, url-test, smart и др.

- :material-shuffle-variant: &nbsp; __[Правила маршрутизации][rule]__

    Синтаксис правил и порядок сопоставления

- :material-dns-outline: &nbsp; __[DNS][dns]__

    Вышестоящие (upstream) серверы, fake-ip, hosts

- :material-shield-lock: &nbsp; __[MITM][mitm]__ <span class="concord-new-badge">✦ Новое в Concord</span>

    Перехват HTTPS, перезапись, скрипты и модули

- :material-lan: &nbsp; __[Mesh][mesh]__ <span class="concord-new-badge">✦ Архитектура Concord</span>

    Подключение к tailnet и перехват маршрутизации

</div>

## Минимальный пример

```{.yaml linenums="1"}
mixed-port: 7890
allow-lan: false
mode: rule
log-level: info
ipv6: true
external-controller: 127.0.0.1:9090
secret: ""

proxies:
- name: example
  type: socks5
  server: 127.0.0.1
  port: 1080

proxy-groups:
- name: PROXY
  type: select
  proxies:
  - example
  - DIRECT

rules:
- DOMAIN-SUFFIX,example.com,PROXY
- MATCH,DIRECT
```

Перед запуском конфигурацию можно проверить командой `concord -t -c config.yaml`. Полную конфигурацию с подписками, группой smart и закомментированными переключателями см. в [полном примере](../handbook/example.md), основные моменты синтаксиса — в разделе [синтаксис конфигурации](../handbook/syntax.md).

Узлы, которые не удаётся построить, откладываются и перечисляются в JSON-предупреждениях вывода. Остальная часть загружается как обычно.

## Структура верхнего уровня

| Поле | Описание | Раздел |
|---|---|---|
| `mixed-port`, `port`, `socks-port`, `redir-port`, `tproxy-port` | Входящие прокси-порты; `0` отключает | [Входящие](inbound/index.md) |
| `allow-lan`, `bind-address`, `lan-allowed-ips`, `lan-disallowed-ips`, `authentication`, `skip-auth-prefixes` | Доступ из локальной сети и аутентификация входящих подключений | [Общие настройки](general.md) |
| `mode`, `log-level`, `ipv6`, `find-process-mode` | Режим работы, журналирование и сопоставление процессов | [Общие настройки](general.md) |
| `unified-delay`, `tcp-concurrent`, `keep-alive-idle`, `keep-alive-interval`, `disable-keep-alive` | Замер задержки, параллельные TCP-подключения и Keep Alive | [Общие настройки](general.md) |
| `interface-name`, `routing-mark`, `global-ua` | Исходящий интерфейс, метка маршрутизации и UA для загрузок | [Общие настройки](general.md) |
| `external-controller`, `secret`, `external-controller-cors` | Прослушивание Clash REST API и контроль доступа | [Общие настройки](general.md), [API](../api.md) |
| `dns`, `hosts` | Разрешение DNS и статическое сопоставление хостов | [DNS](dns/index.md), [hosts](dns/hosts.md) |
| `tun` | Входящий TUN | [Tun](inbound/tun.md) |
| `sniffer` | Сниффинг доменов | [Сниффинг доменов](sniff/index.md) |
| `listeners`, `ss-config`, `vmess-config`, `tuic-server` | Серверные входящие подключения протоколов | [Входящие](inbound/index.md) |
| `tunnels` | Туннели перенаправления трафика | [Туннели](tunnels.md) |
| `proxies` | Исходящие узлы | [Исходящие прокси](proxies/index.md) |
| `proxy-providers` | Провайдеры прокси | [Провайдеры прокси](proxy-providers/index.md) |
| `proxy-groups` | Группы прокси | [Группы прокси](proxy-groups/index.md) |
| `rules`, `sub-rules` | Правила маршрутизации и подправила | [Правила маршрутизации](rules/index.md), [Подправила](sub-rule.md) |
| `rule-providers` | Провайдеры правил | [Провайдеры правил](rule-providers/index.md) |
| `geox-url`, `geo-auto-update`, `geo-update-interval` | Загрузка и обновление данных Geo | [Общие настройки](general.md) |
| `profile` | Сохранение выбора групп прокси и сопоставлений fake-ip | [Общие настройки](general.md) |
| `tls` | Пользовательские сертификаты CA | [Общие настройки](general.md) |
| `mitm` | Перехват HTTPS и модули | [MITM](mitm/index.md) |
| `mesh` | Сеть Tailscale | [Mesh](mesh/index.md) |
| `ntp` | Синхронизация времени NTP | [NTP](ntp/index.md) |
| `experimental` | Экспериментальные параметры | [Экспериментальные настройки](experimental.md) |
| `memory-watchdog`, `memory-limit`, `memory-safety-margin`, `memory-report-only` | Сторожевой таймер памяти процесса | [Общие настройки](general.md) |

[general]: ./general.md
[inbound]: ./inbound/index.md
[proxy-group]: ./proxy-groups/index.md
[proxie]: ./proxies/index.md
[rule]: ./rules/index.md
[dns]: ./dns/index.md
[mitm]: ./mitm/index.md
[mesh]: ./mesh/index.md
